import { glob, readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { prBody } from './body.mjs';
import { installedVersions } from './lockfile.mjs';

const HEARTH = /^@utilitywarehouse\/hearth-/;
const DEP_FIELDS = ['dependencies', 'devDependencies', 'peerDependencies'];
// `^1.2.3` or `1.2.3`; anything else (workspace:, ranges, tags) is left alone.
const RANGE = /^(\^?)\d/;

// Transient failures (network, registry, GitHub) fail the run so the next
// scheduled run retries; the message says which step failed.
const attempt = async (what, fn) => {
  try {
    return await fn();
  } catch (error) {
    throw new Error(`${what} failed: ${error.message}`, { cause: error });
  }
};

// The `packages:` list in pnpm-workspace.yaml: block-style entries only.
const pnpmWorkspaces = yaml => {
  const lines = yaml.split('\n');
  const start = lines.findIndex(l => /^packages:\s*(#.*)?$/.test(l));
  if (start === -1) return [];
  const patterns = [];
  for (const line of lines.slice(start + 1)) {
    if (/^\s*(#.*)?$/.test(line)) continue;
    const item = /^\s+-\s+(['"]?)(.+?)\1\s*(#.*)?$/.exec(line);
    if (!item) break;
    patterns.push(item[2]);
  }
  return patterns;
};

const workspacePatterns = async (repoDir, root) => {
  if (Array.isArray(root.workspaces)) return root.workspaces;
  if (root.workspaces?.packages) return root.workspaces.packages;
  const yaml = await readFile(join(repoDir, 'pnpm-workspace.yaml'), 'utf8').catch(() => '');
  return pnpmWorkspaces(yaml);
};

/** The root package.json and one per workspace package; nothing else in the repo. */
const findPackageJsons = async repoDir => {
  const root = JSON.parse(await readFile(join(repoDir, 'package.json'), 'utf8'));
  const patterns = await workspacePatterns(repoDir, root);
  const include = patterns.filter(p => !p.startsWith('!'));
  const exclude = patterns
    .filter(p => p.startsWith('!'))
    .flatMap(p => [p.slice(1), `${p.slice(1)}/package.json`]);
  const found = new Set(['package.json']);
  if (include.length > 0)
    for await (const path of glob(
      include.map(p => `${p}/package.json`),
      { cwd: repoDir, exclude: [...exclude, '**/node_modules/**'] }
    ))
      found.add(path);
  return [...found].map(p => join(repoDir, p));
};

/**
 * Bumps every Hearth dependency in a consumer repo to latest, updates the
 * lockfile and opens a bump PR.
 *
 * @param {object} opts
 * @param {string} opts.repoDir Consumer repo checkout.
 * @param {{ token: string, ignore?: string[], reviewers?: string[] }} opts.inputs
 *   Reusable workflow inputs.
 * @param {object} opts.io Side effects: see io.mjs for the real implementation.
 */
export const run = async ({ repoDir, inputs, io }) => {
  // `ignore` takes short (`tokens`) or full (`@utilitywarehouse/hearth-tokens`) names.
  const ignored = new Set(
    (inputs.ignore ?? []).map(n => (n.startsWith('@') ? n : `@utilitywarehouse/hearth-${n}`))
  );
  const manifests = await Promise.all(
    (await findPackageJsons(repoDir)).map(async path => ({
      path,
      json: JSON.parse(await readFile(path, 'utf8')),
    }))
  );

  const names = new Set(
    manifests.flatMap(({ json }) =>
      DEP_FIELDS.flatMap(field =>
        Object.keys(json[field] ?? {}).filter(n => HEARTH.test(n) && !ignored.has(n))
      )
    )
  );
  const latest = Object.fromEntries(
    await Promise.all(
      [...names].map(async name => [
        name,
        await attempt(`Looking up the latest version of ${name}`, () => io.latestVersion(name)),
      ])
    )
  );

  // Every declared range that lags latest.
  const lagging = manifests.flatMap(manifest =>
    DEP_FIELDS.flatMap(field =>
      Object.entries(manifest.json[field] ?? {}).flatMap(([name, range]) => {
        const prefix = names.has(name) ? RANGE.exec(range)?.[1] : undefined;
        return prefix === undefined || prefix + latest[name] === range
          ? []
          : [{ manifest, field, name, prefix, version: range.slice(prefix.length) }];
      })
    )
  );
  if (lagging.length === 0) return;

  // Package → the versions it was declared at.
  const declared = new Map();
  for (const { name, version } of lagging)
    declared.set(name, [...(declared.get(name) ?? []), version]);
  const packageManager = await detectPackageManager(repoDir);
  // Read before install rewrites the lockfile.
  const installed = await installedVersions({ repoDir, packageManager, declared });
  // A package the lockfile already resolves at latest has no gap to bump.
  const bumped = new Map([...declared].filter(([name]) => installed[name] !== latest[name]));
  if (bumped.size === 0) return;

  const changed = new Set();
  for (const { manifest, field, name, prefix } of lagging.filter(l => bumped.has(l.name))) {
    manifest.json[field][name] = prefix + latest[name];
    changed.add(manifest);
  }
  for (const { path, json } of changed)
    await writeFile(path, JSON.stringify(json, null, 2) + '\n');

  // Every read that can fail transiently happens before the first GitHub write.
  const changes = await Promise.all(
    [...bumped.keys()]
      .sort()
      .map(name =>
        attempt(`Reading hearth changes for ${name}`, () =>
          io.changes({ name, from: installed[name], to: latest[name] })
        )
      )
  );
  const base = await attempt('Looking up the GitHub default branch', () =>
    io.github.defaultBranch()
  );
  const open = await attempt('Looking up the open bump PR', () =>
    io.github.findOpenPullRequest({ branch: BRANCH })
  );

  // A failed install is the consumer's to fix, so it still gets a (draft) PR.
  // Only a package manager that can't start rejects; that's transient.
  const install = await attempt(`Installing with ${packageManager}`, () =>
    io.install({ repoDir, packageManager })
  );

  const breaking = changes.some(c => c.counts.breaking > 0);
  // Breaking changes or a failed install need a human before merge.
  const draft = breaking || !install.ok;
  const title =
    `Bump ${bumped.size} Hearth package${bumped.size === 1 ? '' : 's'}` +
    (breaking ? ' (breaking changes)' : '');
  const targets = Object.fromEntries([...bumped.keys()].map(name => [name, latest[name]]));
  let body = prBody(changes);
  if (!install.ok) body += `\n\n## Install failed\n\n\`\`\`\n${install.output}\n\`\`\``;
  body += '\n\n' + writeTargets(targets);

  // The PR is complete by now, so a failed request (say, a non-collaborator)
  // only warns.
  const requestReviewers = async number => {
    if (!inputs.reviewers?.length) return;
    try {
      await io.github.requestReviewers({ number, reviewers: inputs.reviewers });
    } catch (error) {
      io.warn(`Requesting reviewers on bump PR #${number} failed: ${error.message}`);
    }
  };

  await attempt(`Pushing the ${BRANCH} branch`, () =>
    io.github.pushBranch({ repoDir, branch: BRANCH, message: title })
  );
  if (!open) {
    const { number } = await attempt('Opening the bump PR', () =>
      io.github.createPullRequest({ branch: BRANCH, base, title, body, draft })
    );
    return requestReviewers(number);
  }

  await attempt(`Updating bump PR #${open.number}`, () =>
    io.github.updatePullRequest({ number: open.number, title, body })
  );
  if (draft && !open.draft)
    await attempt(`Turning bump PR #${open.number} into a draft`, () =>
      io.github.convertToDraft({ nodeId: open.nodeId })
    );
  if (!draft && open.draft)
    await attempt(`Marking bump PR #${open.number} ready for review`, () =>
      io.github.markReadyForReview({ nodeId: open.nodeId })
    );
  await requestReviewers(open.number);
  const previous = readTargets(open.body);
  const moved = Object.entries(targets).filter(([name, v]) => previous[name] !== v);
  if (moved.length === 0) return;
  await attempt(`Commenting on bump PR #${open.number}`, () =>
    io.github.comment({
      number: open.number,
      body: [
        'Targets moved since the last update:',
        '',
        ...moved.map(([name, v]) => `- \`${name}\` ${previous[name] ?? 'none'} → ${v}`),
      ].join('\n'),
    })
  );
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
