// Builds the bump PR body from `hearth changes --json` output, one document
// per bumped package. Pure: no I/O.

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : word.endsWith('h') ? 'es' : 's'}`;

/** How far `from` is behind `to`, counted in the largest part that differs. */
const drift = (from, to) => {
  const [a, b] = [from, to].map(v => v.split('.').map(Number));
  if (b[0] !== a[0]) return plural(b[0] - a[0], 'major');
  if (b[1] !== a[1]) return plural(b[1] - a[1], 'minor');
  return plural(b[2] - a[2], 'patch');
};

const COUNTS = ['breaking', 'feature', 'enhancement', 'fix', 'other'];

/** One row per package: installed → latest, drift and change counts by type. */
export const summaryTable = changes =>
  [
    '| Package | Installed → latest | Drift | Breaking | Features | Enhancements | Fixes | Other |',
    '| --- | --- | --- | --- | --- | --- | --- | --- |',
    ...changes.map(
      c =>
        `| \`${c.package.name}\` | ${c.from} → ${c.to} | ${drift(c.from, c.to)} | ${COUNTS.map(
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

export const prBody = changes => [summaryTable(changes), changelogDetails(changes)].join('\n\n');
