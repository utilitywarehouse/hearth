// Builds the bump PR body from `hearth changes --json` output, one document
// per bumped package. Pure: no I/O.
import { parse } from './semver.mjs';

export const plural = (n, word) => `${n} ${word}${n === 1 ? '' : word.endsWith('h') ? 'es' : 's'}`;

/** How far `from` is behind `to`, counted in the largest part that differs. */
const drift = (from, to) => {
  const [a, b] = [from, to].map(parse);
  if (b[0] !== a[0]) return plural(b[0] - a[0], 'major');
  if (b[1] !== a[1]) return plural(b[1] - a[1], 'minor');
  return plural(b[2] - a[2], 'patch');
};

// The summary table's change-type columns, in order.
const CHANGE_TYPE_ORDER = ['breaking', 'feature', 'enhancement', 'fix', 'other'];

/** One row per package: installed → latest, drift and change counts by type. */
export const summaryTable = changes =>
  [
    '| Package | Installed → latest | Drift | Breaking | Features | Enhancements | Fixes | Other |',
    '| --- | --- | --- | --- | --- | --- | --- | --- |',
    ...changes.map(
      c =>
        `| \`${c.package.name}\` | ${c.from} → ${c.to} | ${drift(c.from, c.to)} | ${CHANGE_TYPE_ORDER.map(
          k => c.counts[k]
        ).join(' | ')} |`
    ),
  ].join('\n');

/** One collapsed block per package with its changelog for the gap, newest version first. */
export const changelogDetails = changes =>
  changes
    .map(c =>
      [
        '<details>',
        `<summary><code>${c.package.name}</code> ${c.from} → ${c.to}</summary>`,
        '',
        ...c.versions.flatMap(v => [
          `### ${v.version}`,
          '',
          ...v.entries.map(e => `- ${e.text}`),
          '',
        ]),
        '</details>',
      ].join('\n')
    )
    .join('\n\n');

const DOCS = 'https://github.com/utilitywarehouse/hearth/blob/main/packages';

// Package → major → its migration codemod (packages/codemod/README.md).
// Breaking changes inside 0.x minors have none.
const CODEMODS = {
  '@utilitywarehouse/hearth-react': {
    1: { codemod: 'react/v1/migration', docs: `${DOCS}/react/docs/migration/v1.docs.mdx` },
  },
};

/** Migration codemods for each major the bump crosses. Never run, only named. */
const codemods = c => {
  const [from, to] = [c.from, c.to].map(v => parse(v)[0]);
  return Object.entries(CODEMODS[c.package.name] ?? {})
    .filter(([major]) => from < major && major <= to)
    .map(
      ([major, { codemod, docs }]) =>
        `Crossing v${major} has a migration codemod: \`npx @utilitywarehouse/hearth-codemod ${codemod} <path>\`. See the [v${major} migration docs](${docs}).`
    );
};

/** Every breaking entry in the gap and any migration codemods, by package; empty when there are none. */
export const breakingChanges = changes => {
  const packages = changes
    .map(c => ({
      name: c.package.name,
      entries: c.versions.flatMap(v => v.entries.filter(e => e.type === 'breaking')),
      codemods: codemods(c),
    }))
    .filter(p => p.entries.length > 0 || p.codemods.length > 0);
  if (packages.length === 0) return '';
  return [
    '## Breaking changes',
    ...packages.flatMap(p => [
      '',
      `### \`${p.name}\``,
      ...[p.entries.map(e => `- ${e.text}`).join('\n'), ...p.codemods]
        .filter(Boolean)
        .flatMap(block => ['', block]),
    ]),
  ].join('\n');
};

export const prBody = changes =>
  [summaryTable(changes), breakingChanges(changes), changelogDetails(changes)]
    .filter(Boolean)
    .join('\n\n');
