// Reads the versions a consumer repo's lockfile resolves for its Hearth
// dependencies, so drift runs from what is installed today, not the range.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const LOCKFILE = { yarn: 'yarn.lock', pnpm: 'pnpm-lock.yaml', npm: 'package-lock.json' };

const escape = s => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');

const compare = (a, b) => {
  const [x, y] = [a, b].map(v => v.split('.').map(Number));
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
};
const lowest = versions => [...versions].sort(compare)[0];

// yarn v1 (`version "1.2.3"`) and berry (`version: 1.2.3`): one block per
// resolution, headed by its comma-separated descriptors.
const yarn = (text, name) =>
  text.split(/\n\s*\n/).flatMap(block => {
    const [header] = block.split('\n');
    const descriptors = header.replace(/:$/, '').split(', ');
    if (!descriptors.some(d => d.replace(/^"/, '').startsWith(`${name}@`))) return [];
    const version = /^\s+version:? "?([^"\s]+)"?$/m.exec(block)?.[1];
    return version ? [version] : [];
  });

// Package keys: `/name/1.2.3` (v5), `/name@1.2.3` (v6), `'name@1.2.3'` (v9),
// with an optional `(peer@x)` suffix.
const pnpm = (text, name) =>
  [...text.matchAll(new RegExp(`^\\s+'?/?${escape(name)}[@/](\\d[^('":\\s]*)`, 'gm'))].map(
    m => m[1]
  );

const npm = (text, name) =>
  Object.entries(JSON.parse(text).packages ?? {})
    .filter(([path]) => path === `node_modules/${name}` || path.endsWith(`/node_modules/${name}`))
    .map(([, { version }]) => version);

const PARSERS = { yarn, pnpm, npm };

/**
 * The version each package is installed at: the lowest the lockfile resolves,
 * or the lowest declared version when the lockfile doesn't resolve it.
 *
 * @param {object} opts
 * @param {string} opts.repoDir
 * @param {'yarn' | 'pnpm' | 'npm'} opts.packageManager
 * @param {Map<string, string[]>} opts.declared Declared versions (range prefix stripped) per package.
 * @returns {Promise<Record<string, string>>}
 */
export const installedVersions = async ({ repoDir, packageManager, declared }) => {
  const text = await readFile(join(repoDir, LOCKFILE[packageManager]), 'utf8');
  return Object.fromEntries(
    [...declared].map(([name, versions]) => {
      const locked = PARSERS[packageManager](text, name);
      return [name, lowest(locked.length > 0 ? locked : versions)];
    })
  );
};
