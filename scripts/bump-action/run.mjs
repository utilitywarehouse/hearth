import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const HEARTH = /^@utilitywarehouse\/hearth-/;
const DEP_FIELDS = ['dependencies', 'devDependencies', 'peerDependencies'];
// `^1.2.3` or `1.2.3`; anything else (workspace:, ranges, tags) is left alone.
const RANGE = /^(\^?)\d/;

const findPackageJsons = async dir =>
  (await readdir(dir, { recursive: true, withFileTypes: true }))
    .filter(e => e.isFile() && e.name === 'package.json')
    .map(e => join(e.parentPath, e.name))
    .filter(p => !/[/\\](node_modules|\.git)[/\\]/.test(p));

/**
 * Bumps every Hearth dependency in a consumer repo to latest, updates the
 * lockfile and opens a bump PR.
 *
 * @param {object} opts
 * @param {string} opts.repoDir Consumer repo checkout.
 * @param {{ token: string }} opts.inputs Reusable workflow inputs.
 * @param {object} opts.io Side effects: see io.mjs for the real implementation.
 */
export const run = async ({ repoDir, io }) => {
  const manifests = await Promise.all(
    (await findPackageJsons(repoDir)).map(async path => ({
      path,
      json: JSON.parse(await readFile(path, 'utf8')),
    }))
  );

  const names = new Set(
    manifests.flatMap(({ json }) =>
      DEP_FIELDS.flatMap(field => Object.keys(json[field] ?? {}).filter(n => HEARTH.test(n)))
    )
  );
  const latest = Object.fromEntries(
    await Promise.all([...names].map(async name => [name, await io.latestVersion(name)]))
  );

  const bumped = new Set();
  for (const { path, json } of manifests) {
    let changed = false;
    for (const field of DEP_FIELDS) {
      for (const [name, range] of Object.entries(json[field] ?? {})) {
        const prefix = names.has(name) ? RANGE.exec(range)?.[1] : undefined;
        if (prefix === undefined || prefix + latest[name] === range) continue;
        json[field][name] = prefix + latest[name];
        bumped.add(name);
        changed = true;
      }
    }
    if (changed) await writeFile(path, JSON.stringify(json, null, 2) + '\n');
  }
  if (bumped.size === 0) return;

  await io.install({ repoDir, packageManager: await detectPackageManager(repoDir) });

  const title = `Bump ${bumped.size} Hearth package${bumped.size === 1 ? '' : 's'}`;
  const targets = Object.fromEntries([...bumped].map(name => [name, latest[name]]));
  const open = await io.github.findOpenPullRequest({ branch: BRANCH });
  await io.github.pushBranch({ repoDir, branch: BRANCH, message: title });
  // Placeholder body: the summary table and changelogs come later (UWDS-5396).
  const body =
    [...bumped].map(name => `- \`${name}\` → ${latest[name]}`).join('\n') +
    '\n\n' +
    writeTargets(targets);
  if (!open) return io.github.createPullRequest({ branch: BRANCH, title, body });

  await io.github.updatePullRequest({ number: open.number, title, body });
  const previous = readTargets(open.body);
  const moved = Object.entries(targets).filter(([name, v]) => previous[name] !== v);
  if (moved.length === 0) return;
  await io.github.comment({
    number: open.number,
    body: [
      'Targets moved since the last update:',
      '',
      ...moved.map(([name, v]) => `- \`${name}\` ${previous[name] ?? 'none'} → ${v}`),
    ].join('\n'),
  });
};

// The bump PR body carries its targets in a hidden comment, so the next run
// can tell what moved without keeping state elsewhere.
const TARGETS = /<!-- hearth-bump-targets (.*?) -->/;
const writeTargets = targets => `<!-- hearth-bump-targets ${JSON.stringify(targets)} -->`;
const readTargets = body => JSON.parse(TARGETS.exec(body ?? '')?.[1] ?? '{}');

/** The fixed branch that identifies a consumer repo's bump PR. */
export const BRANCH = 'hearth-bump';

const LOCKFILES = { 'yarn.lock': 'yarn', 'pnpm-lock.yaml': 'pnpm', 'package-lock.json': 'npm' };

const detectPackageManager = async repoDir => {
  const files = await readdir(repoDir);
  const lockfile = Object.keys(LOCKFILES).find(f => files.includes(f));
  if (!lockfile) throw new Error(`No yarn, pnpm or npm lockfile in ${repoDir}`);
  return LOCKFILES[lockfile];
};
