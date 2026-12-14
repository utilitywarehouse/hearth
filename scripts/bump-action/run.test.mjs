import assert from 'node:assert/strict';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, it } from 'node:test';
import { run } from './run.mjs';

const LATEST = {
  '@utilitywarehouse/hearth-react': '0.7.0',
  '@utilitywarehouse/hearth-react-native': '0.9.6',
  '@utilitywarehouse/hearth-tokens': '0.6.0',
};

// A copy of fixtures/consumer: a yarn workspace with Hearth deps in the root
// and in packages/app.
const fixtureRepo = async () => {
  const dir = await mkdtemp(join(tmpdir(), 'bump-action-'));
  await cp(new URL('./fixtures/consumer', import.meta.url), dir, { recursive: true });
  return dir;
};

// `hearth changes --json` output for each package's gap in the consumer fixture.
const CHANGES = Object.fromEntries(
  await Promise.all(
    ['react', 'react-native', 'tokens'].map(async short => [
      `@utilitywarehouse/hearth-${short}`,
      JSON.parse(await readFile(new URL(`./fixtures/changes/${short}.json`, import.meta.url))),
    ])
  )
);

const fakeIo = (latest = LATEST, { openPullRequest = null } = {}) => {
  const calls = [];
  const changesCalls = [];
  const warnings = [];
  return {
    calls,
    changesCalls,
    warnings,
    warn: message => warnings.push(message),
    latestVersion: async name => latest[name],
    changes: async args => {
      changesCalls.push(args);
      return CHANGES[args.name];
    },
    install: async args => {
      calls.push(['install', args]);
      return { ok: true };
    },
    github: {
      defaultBranch: async () => 'main',
      findOpenPullRequest: async ({ branch }) =>
        branch === 'hearth-bump' ? openPullRequest : null,
      pushBranch: async args => calls.push(['pushBranch', args]),
      createPullRequest: async args => {
        calls.push(['createPullRequest', args]);
        return { number: 7 };
      },
      requestReviewers: async args => calls.push(['requestReviewers', args]),
      updatePullRequest: async args => calls.push(['updatePullRequest', args]),
      comment: async args => calls.push(['comment', args]),
      convertToDraft: async args => calls.push(['convertToDraft', args]),
      markReadyForReview: async args => calls.push(['markReadyForReview', args]),
    },
  };
};

// Runs once with no bump PR open and returns the body the action wrote, as
// the open PR would carry it at the next run.
const firstRunBody = async latest => {
  const io = fakeIo(latest);
  await run({ repoDir: await fixtureRepo(), inputs: {}, io });
  return io.calls.find(([name]) => name === 'createPullRequest')[1].body;
};

const readJson = async (dir, path) => JSON.parse(await readFile(join(dir, path), 'utf8'));

const openPr = async (repoDir, io = fakeIo()) => {
  await run({ repoDir, inputs: {}, io });
  return io.calls.find(([name]) => name === 'createPullRequest')[1];
};

describe('run', () => {
  it('bumps every Hearth dependency to latest, keeping its range style', async () => {
    const repoDir = await fixtureRepo();
    await run({ repoDir, inputs: {}, io: fakeIo() });

    const root = await readJson(repoDir, 'package.json');
    assert.deepEqual(root.dependencies, {
      '@utilitywarehouse/hearth-react': '^0.7.0',
      react: '^19.0.0',
    });
    assert.deepEqual(root.devDependencies, { '@utilitywarehouse/hearth-tokens': '^0.6.0' });

    const app = await readJson(repoDir, 'packages/app/package.json');
    assert.deepEqual(app.dependencies, { '@utilitywarehouse/hearth-react-native': '0.9.6' });
    assert.deepEqual(app.peerDependencies, { '@utilitywarehouse/hearth-tokens': '^0.6.0' });
  });

  describe('only the root package.json and workspace packages', () => {
    // A test fixture that pins an old Hearth on purpose.
    const STRAY = { name: 'stray', dependencies: { '@utilitywarehouse/hearth-react': '0.1.0' } };
    const withStray = async () => {
      const repoDir = await fixtureRepo();
      await mkdir(join(repoDir, 'e2e/fixture'), { recursive: true });
      await writeFile(join(repoDir, 'e2e/fixture/package.json'), JSON.stringify(STRAY));
      return repoDir;
    };
    const setWorkspaces = async (repoDir, workspaces) => {
      const root = await readJson(repoDir, 'package.json');
      await writeFile(join(repoDir, 'package.json'), JSON.stringify({ ...root, workspaces }));
    };

    for (const [style, arrange] of [
      ['a workspaces array', () => {}],
      ['workspaces.packages', repoDir => setWorkspaces(repoDir, { packages: ['packages/*'] })],
      [
        'pnpm-workspace.yaml',
        async repoDir => {
          await setWorkspaces(repoDir, undefined);
          await writeFile(
            join(repoDir, 'pnpm-workspace.yaml'),
            '# workspace\npackages:\n  - \'packages/*\'\n  - "!**/test/**"\n\ncatalog:\n  react: ^19.0.0\n'
          );
        },
      ],
    ]) {
      it(`bumps the packages ${style} names and leaves any other package.json alone`, async () => {
        const repoDir = await withStray();
        await arrange(repoDir);
        const io = fakeIo();
        await run({ repoDir, inputs: {}, io });

        const app = await readJson(repoDir, 'packages/app/package.json');
        assert.deepEqual(app.dependencies, { '@utilitywarehouse/hearth-react-native': '0.9.6' });
        assert.deepEqual(await readJson(repoDir, 'e2e/fixture/package.json'), STRAY);
        assert.ok(!io.changesCalls.some(({ from }) => from === '0.1.0'));
      });
    }
  });

  it('pushes the bump branch after install and opens a bump PR from it', async () => {
    const repoDir = await fixtureRepo();
    const io = fakeIo();
    await run({ repoDir, inputs: {}, io });

    assert.deepEqual(
      io.calls.map(([name]) => name),
      ['install', 'pushBranch', 'createPullRequest']
    );
    const [, push] = io.calls[1];
    const [, pr] = io.calls[2];
    assert.equal(push.branch, 'hearth-bump');
    assert.equal(push.repoDir, repoDir);
    assert.equal(pr.branch, 'hearth-bump');
    assert.equal(pr.title, 'Bump 3 Hearth packages (breaking changes)');
    assert.ok(pr.body.length > 0);
  });

  it('opens the PR body with a summary table of drift and change counts per package', async () => {
    const { body } = await openPr(await fixtureRepo());

    assert.ok(
      body.startsWith(
        [
          '| Package | Installed → latest | Drift | Breaking | Features | Enhancements | Fixes | Other |',
          '| --- | --- | --- | --- | --- | --- | --- | --- |',
          '| `@utilitywarehouse/hearth-react` | 0.5.2 → 0.7.0 | 2 minors | 1 | 1 | 0 | 1 | 1 |',
          '| `@utilitywarehouse/hearth-react-native` | 0.9.2 → 0.9.6 | 4 patches | 0 | 0 | 1 | 1 | 0 |',
          '| `@utilitywarehouse/hearth-tokens` | 0.3.4 → 0.6.0 | 3 minors | 0 | 2 | 0 | 0 | 0 |',
          '',
        ].join('\n')
      ),
      body
    );
  });

  it('counts drift to a prerelease by its major, minor and patch', async () => {
    const name = '@utilitywarehouse/hearth-react-native';
    const io = fakeIo({ ...LATEST, [name]: '0.9.6-rc.1' });
    io.changes = async args =>
      args.name === name ? { ...CHANGES[name], to: '0.9.6-rc.1' } : CHANGES[args.name];
    const { body } = await openPr(await fixtureRepo(), io);

    assert.match(
      body,
      /\| `@utilitywarehouse\/hearth-react-native` \| 0\.9\.2 → 0\.9\.6-rc\.1 \| 4 patches \|/
    );
  });

  it('opens no PR and installs nothing when every Hearth dependency is at latest', async () => {
    const repoDir = await fixtureRepo();
    const before = await readFile(join(repoDir, 'package.json'), 'utf8');
    const io = fakeIo({
      '@utilitywarehouse/hearth-react': '0.5.0',
      '@utilitywarehouse/hearth-react-native': '0.9.2',
      '@utilitywarehouse/hearth-tokens': '0.3.1',
    });
    await run({ repoDir, inputs: {}, io });

    assert.deepEqual(io.calls, []);
    assert.equal(await readFile(join(repoDir, 'package.json'), 'utf8'), before);
  });

  it('skips a package the lockfile already resolves at latest, though its range is lower', async () => {
    const repoDir = await fixtureRepo();
    // yarn.lock resolves `^0.5.0` to 0.5.2.
    const io = fakeIo({ ...LATEST, '@utilitywarehouse/hearth-react': '0.5.2' });
    await run({ repoDir, inputs: {}, io });

    const root = await readJson(repoDir, 'package.json');
    assert.equal(root.dependencies['@utilitywarehouse/hearth-react'], '^0.5.0');
    assert.ok(!io.changesCalls.some(({ name }) => name === '@utilitywarehouse/hearth-react'));
    const [, pr] = io.calls.find(([name]) => name === 'createPullRequest');
    assert.equal(pr.title, 'Bump 2 Hearth packages');
  });

  // The consumer fixture's yarn.lock is yarn v1; the others swap it for
  // fixtures/lockfiles/<fixture>, resolving the same versions.
  const withLockfile = async (lockfile, fixture) => {
    const repoDir = await fixtureRepo();
    if (fixture) {
      await rm(join(repoDir, 'yarn.lock'));
      await cp(
        new URL(`./fixtures/lockfiles/${fixture}`, import.meta.url),
        join(repoDir, lockfile)
      );
    }
    return repoDir;
  };

  for (const [lockfile, packageManager, fixture] of [
    ['yarn.lock', 'yarn v1'],
    ['yarn.lock', 'yarn berry', 'yarn-berry.lock'],
    ['package-lock.json', 'npm', 'package-lock.json'],
    ['pnpm-lock.yaml', 'pnpm', 'pnpm-lock.yaml'],
  ]) {
    it(`reads changes from the version the ${packageManager} lockfile resolves to latest`, async () => {
      const io = fakeIo();
      await run({ repoDir: await withLockfile(lockfile, fixture), inputs: {}, io });

      assert.deepEqual(io.changesCalls, [
        { name: '@utilitywarehouse/hearth-react', from: '0.5.2', to: '0.7.0' },
        { name: '@utilitywarehouse/hearth-react-native', from: '0.9.2', to: '0.9.6' },
        { name: '@utilitywarehouse/hearth-tokens', from: '0.3.4', to: '0.6.0' },
      ]);
    });
  }

  it('reads changes from the declared version when the lockfile does not resolve it', async () => {
    const repoDir = await fixtureRepo();
    await writeFile(join(repoDir, 'yarn.lock'), '# yarn lockfile v1\n');
    const io = fakeIo();
    await run({ repoDir, inputs: {}, io });

    assert.deepEqual(
      io.changesCalls.map(({ from }) => from),
      ['0.5.0', '0.9.2', '0.3.1']
    );
  });

  it('folds each package changelog for the gap into a details block, newest version first', async () => {
    const { body } = await openPr(await fixtureRepo());

    assert.ok(
      body.includes(
        [
          '<details>',
          '<summary><code>@utilitywarehouse/hearth-react</code> 0.5.2 → 0.7.0</summary>',
          '',
          '### 0.7.0',
          '',
          '- 💔 [BREAKING CHANGE] `Button`: `size` prop removed',
          '- 🌟 [FEATURE] `Tooltip` component',
          '',
          '### 0.6.0',
          '',
          '- 🐛 [FIX] `Modal` focus returns to the trigger',
          '- Updated dependencies',
          '',
          '</details>',
        ].join('\n')
      ),
      body
    );
    assert.equal(body.match(/<details>/g).length, 3);
    assert.ok(body.indexOf('| Package |') < body.indexOf('<details>'));
  });

  it('keeps the PR body under the GitHub limit, dropping the oldest versions first', async () => {
    const io = fakeIo();
    const react = CHANGES['@utilitywarehouse/hearth-react'];
    const long = {
      ...react,
      versions: Array.from({ length: 2000 }, (_, i) => ({
        version: `0.${2000 - i}.0`,
        entries: [{ type: 'fix', text: `entry ${'x'.repeat(100)}` }],
      })),
    };
    const changes = io.changes;
    io.changes = async args => (args.name === long.package.name ? long : changes(args));
    const { body } = await openPr(await fixtureRepo(), io);

    assert.ok(body.length <= 65_536, `${body.length}`);
    assert.match(body, /### 0\.2000\.0/);
    assert.doesNotMatch(body, /### 0\.1\.0/);
    assert.match(body, /older versions omitted/);
    assert.ok(body.includes('/packages/react/CHANGELOG.md#'), body.slice(-600));
    assert.match(body, /<!-- hearth-bump-targets /);
  });

  it('opens the bump PR as a draft with the error output when install fails', async () => {
    const repoDir = await fixtureRepo();
    const io = fakeIo();
    io.install = async () => ({ ok: false, output: 'ERESOLVE could not resolve peer react@^20' });
    await run({ repoDir, inputs: {}, io });

    const [, pr] = io.calls.find(([name]) => name === 'createPullRequest');
    assert.equal(pr.draft, true);
    assert.match(pr.body, /ERESOLVE could not resolve peer react@\^20/);
  });

  it('fails, touching no PR, when the package manager cannot start', async () => {
    const io = fakeIo();
    io.install = async () => {
      throw new Error('spawn yarn ENOENT');
    };

    await assert.rejects(run({ repoDir: await fixtureRepo(), inputs: {}, io }), {
      message: /Installing with yarn failed: spawn yarn ENOENT/,
    });
    assert.ok(!io.calls.some(([name]) => name === 'pushBranch' || name === 'createPullRequest'));
  });

  it('fails naming the package when its latest version lookup fails, touching no PR', async () => {
    const repoDir = await fixtureRepo();
    const io = fakeIo();
    io.latestVersion = async name => {
      if (name === '@utilitywarehouse/hearth-tokens') throw new Error('ECONNRESET');
      return LATEST[name];
    };

    await assert.rejects(run({ repoDir, inputs: {}, io }), {
      message: /latest version of @utilitywarehouse\/hearth-tokens.*ECONNRESET/,
    });
    assert.deepEqual(io.calls, []);
  });

  it('fails before installing or touching GitHub when hearth changes fails', async () => {
    const repoDir = await fixtureRepo();
    const io = fakeIo();
    io.changes = async () => {
      throw new Error('npx exited 3');
    };

    await assert.rejects(run({ repoDir, inputs: {}, io }), {
      message: /hearth changes for @utilitywarehouse\/hearth-react.*exited 3/,
    });
    assert.deepEqual(io.calls, []);
  });

  it('fails before pushing when the GitHub default branch lookup fails', async () => {
    const repoDir = await fixtureRepo();
    const io = fakeIo();
    io.github.defaultBranch = async () => {
      throw new Error('GET /repos/o/r failed: 502');
    };

    await assert.rejects(run({ repoDir, inputs: {}, io }), {
      message: /default branch.*502/,
    });
    assert.deepEqual(
      io.calls.filter(([name]) => name === 'pushBranch' || name === 'createPullRequest'),
      []
    );
  });

  it('opens the bump PR against the default branch', async () => {
    const repoDir = await fixtureRepo();
    const io = fakeIo();
    io.github.defaultBranch = async () => 'trunk';
    await run({ repoDir, inputs: {}, io });

    const [, pr] = io.calls.find(([name]) => name === 'createPullRequest');
    assert.equal(pr.base, 'trunk');
  });

  describe('when the bump PR is still open', () => {
    it('force-pushes, rewrites it and comments on each package whose target moved', async () => {
      const body = await firstRunBody({ ...LATEST, '@utilitywarehouse/hearth-react': '0.6.0' });
      const io = fakeIo(LATEST, { openPullRequest: { number: 42, body } });
      await run({ repoDir: await fixtureRepo(), inputs: {}, io });

      assert.deepEqual(
        io.calls.map(([name]) => name),
        ['install', 'pushBranch', 'updatePullRequest', 'convertToDraft', 'comment']
      );
      const [, update] = io.calls[2];
      assert.equal(update.number, 42);
      assert.equal(update.title, 'Bump 3 Hearth packages (breaking changes)');
      assert.ok(update.body.includes('0.7.0'));
      const [, comment] = io.calls[4];
      assert.equal(comment.number, 42);
      assert.match(comment.body, /`@utilitywarehouse\/hearth-react` 0\.6\.0 → 0\.7\.0/);
      assert.doesNotMatch(comment.body, /hearth-tokens|hearth-react-native/);
    });

    it('posts no comment when no target moved', async () => {
      const body = await firstRunBody(LATEST);
      const io = fakeIo(LATEST, { openPullRequest: { number: 42, body } });
      await run({ repoDir: await fixtureRepo(), inputs: {}, io });

      assert.deepEqual(
        io.calls.map(([name]) => name),
        ['install', 'pushBranch', 'updatePullRequest', 'convertToDraft']
      );
    });
  });

  it('opens a fresh bump PR when none is open, as after one was closed unmerged', async () => {
    const io = fakeIo(LATEST, { openPullRequest: null });
    await run({ repoDir: await fixtureRepo(), inputs: {}, io });

    assert.deepEqual(
      io.calls.map(([name]) => name),
      ['install', 'pushBranch', 'createPullRequest']
    );
  });

  describe('ignore', () => {
    it('leaves held-back packages, by short or full name, untouched and out of the PR', async () => {
      const repoDir = await fixtureRepo();
      const io = fakeIo();
      await run({
        repoDir,
        inputs: { ignore: ['tokens', '@utilitywarehouse/hearth-react-native'] },
        io,
      });

      const root = await readJson(repoDir, 'package.json');
      assert.equal(root.dependencies['@utilitywarehouse/hearth-react'], '^0.7.0');
      assert.deepEqual(root.devDependencies, { '@utilitywarehouse/hearth-tokens': '^0.3.1' });
      const app = await readJson(repoDir, 'packages/app/package.json');
      assert.deepEqual(app.dependencies, { '@utilitywarehouse/hearth-react-native': '0.9.2' });

      const [, pr] = io.calls.find(([name]) => name === 'createPullRequest');
      assert.equal(pr.title, 'Bump 1 Hearth package (breaking changes)');
      assert.doesNotMatch(pr.body, /hearth-tokens|hearth-react-native/);
    });

    it('opens no PR when every drifted package is held back', async () => {
      const io = fakeIo();
      await run({
        repoDir: await fixtureRepo(),
        inputs: { ignore: ['react', 'react-native', 'tokens'] },
        io,
      });

      assert.deepEqual(io.calls, []);
    });
  });

  describe('reviewers', () => {
    const reviewers = ['octocat', 'utilitywarehouse/design-systems'];

    it('requests them on a new bump PR', async () => {
      const io = fakeIo();
      await run({ repoDir: await fixtureRepo(), inputs: { reviewers }, io });

      assert.deepEqual(io.calls.at(-1), ['requestReviewers', { number: 7, reviewers }]);
    });

    it('requests them again when updating the open bump PR', async () => {
      const body = await firstRunBody(LATEST);
      const io = fakeIo(LATEST, { openPullRequest: { number: 42, body } });
      await run({ repoDir: await fixtureRepo(), inputs: { reviewers }, io });

      assert.deepEqual(io.calls.at(-1), ['requestReviewers', { number: 42, reviewers }]);
    });

    it('warns, without failing the run, when the request fails', async () => {
      const io = fakeIo();
      io.github.requestReviewers = async () => {
        throw new Error('422 Reviews may only be requested from collaborators');
      };
      await run({ repoDir: await fixtureRepo(), inputs: { reviewers }, io });

      assert.ok(io.calls.some(([name]) => name === 'createPullRequest'));
      assert.equal(io.warnings.length, 1);
      assert.match(io.warnings[0], /reviewers on bump PR #7.*only be requested from collaborators/);
    });

    it('requests nobody without the input', async () => {
      const io = fakeIo();
      await run({ repoDir: await fixtureRepo(), inputs: {}, io });

      assert.ok(!io.calls.some(([name]) => name === 'requestReviewers'));
    });
  });

  describe('when the open bump PR is ready for review', () => {
    const openReady = async () => ({
      number: 42,
      nodeId: 'PR_kwDOA',
      draft: false,
      body: await firstRunBody(LATEST),
    });
    const drafted = io => io.calls.filter(([name]) => name === 'convertToDraft');

    it('turns it into a draft when the gap now has a breaking change', async () => {
      const io = fakeIo(LATEST, { openPullRequest: await openReady() });
      await run({ repoDir: await fixtureRepo(), inputs: {}, io });

      assert.deepEqual(drafted(io), [['convertToDraft', { nodeId: 'PR_kwDOA' }]]);
    });

    it('turns it into a draft when install now fails', async () => {
      const io = fakeIo(LATEST, { openPullRequest: await openReady() });
      io.install = async () => ({ ok: false, output: 'ERESOLVE' });
      await run({ repoDir: await fixtureRepo(), inputs: { ignore: ['react'] }, io });

      assert.deepEqual(drafted(io), [['convertToDraft', { nodeId: 'PR_kwDOA' }]]);
    });

    it('leaves it ready for review for a clean gap that installs', async () => {
      const io = fakeIo(LATEST, { openPullRequest: await openReady() });
      await run({ repoDir: await fixtureRepo(), inputs: { ignore: ['react'] }, io });

      assert.deepEqual(drafted(io), []);
    });

    it('does not convert a bump PR that is already a draft', async () => {
      const io = fakeIo(LATEST, { openPullRequest: { ...(await openReady()), draft: true } });
      await run({ repoDir: await fixtureRepo(), inputs: {}, io });

      assert.deepEqual(drafted(io), []);
    });
  });

  describe('when the open bump PR is a draft', () => {
    const openDraft = async () => ({
      number: 42,
      nodeId: 'PR_kwDOA',
      draft: true,
      body: await firstRunBody(LATEST),
    });
    const readied = io => io.calls.filter(([name]) => name === 'markReadyForReview');

    it('marks it ready for review for a clean gap that installs', async () => {
      const io = fakeIo(LATEST, { openPullRequest: await openDraft() });
      await run({ repoDir: await fixtureRepo(), inputs: { ignore: ['react'] }, io });

      assert.deepEqual(readied(io), [['markReadyForReview', { nodeId: 'PR_kwDOA' }]]);
    });

    it('leaves it a draft when the gap has a breaking change', async () => {
      const io = fakeIo(LATEST, { openPullRequest: await openDraft() });
      await run({ repoDir: await fixtureRepo(), inputs: {}, io });

      assert.deepEqual(readied(io), []);
    });

    it('leaves it a draft when install fails', async () => {
      const io = fakeIo(LATEST, { openPullRequest: await openDraft() });
      io.install = async () => ({ ok: false, output: 'ERESOLVE' });
      await run({ repoDir: await fixtureRepo(), inputs: { ignore: ['react'] }, io });

      assert.deepEqual(readied(io), []);
    });
  });

  // The react fixture's gap (0.5.2 → 0.7.0) has a breaking entry; the others don't.
  describe('breaking changes', () => {
    it('opens the bump PR as a draft and flags breaking changes in the title', async () => {
      const pr = await openPr(await fixtureRepo());

      assert.equal(pr.draft, true);
      assert.equal(pr.title, 'Bump 3 Hearth packages (breaking changes)');
    });

    it('lists every breaking entry by package between the summary table and the details', async () => {
      const io = fakeIo();
      // Give tokens two breaking entries in different versions too.
      const tokens = structuredClone(CHANGES['@utilitywarehouse/hearth-tokens']);
      tokens.counts.breaking = 2;
      tokens.versions[0].entries.push({
        type: 'breaking',
        text: '💔 [BREAKING CHANGE] `color.grey` tokens removed',
      });
      tokens.versions[1].entries.push({
        type: 'breaking',
        text: '💔 [BREAKING CHANGE] `space.xxs` renamed to `space.2xs`',
      });
      io.changes = async args =>
        args.name === '@utilitywarehouse/hearth-tokens' ? tokens : CHANGES[args.name];
      const { body } = await openPr(await fixtureRepo(), io);

      const section = [
        '## Breaking changes',
        '',
        '### `@utilitywarehouse/hearth-react`',
        '',
        '- 💔 [BREAKING CHANGE] `Button`: `size` prop removed',
        '',
        '### `@utilitywarehouse/hearth-tokens`',
        '',
        '- 💔 [BREAKING CHANGE] `color.grey` tokens removed',
        '- 💔 [BREAKING CHANGE] `space.xxs` renamed to `space.2xs`',
      ].join('\n');
      assert.ok(body.includes(section), body);
      assert.ok(body.indexOf('| Package |') < body.indexOf(section));
      assert.ok(body.indexOf(section) < body.indexOf('<details>'));
    });

    it('names the migration codemod and its docs when the bump crosses a major that has one', async () => {
      const io = fakeIo({ ...LATEST, '@utilitywarehouse/hearth-react': '1.0.0' });
      io.changes = async ({ name }) =>
        name === '@utilitywarehouse/hearth-react'
          ? {
              package: { name, version: '0.5.2' },
              from: '0.5.2',
              to: '1.0.0',
              counts: { breaking: 1, feature: 0, enhancement: 0, fix: 0, other: 0 },
              versions: [
                {
                  version: '1.0.0',
                  entries: [
                    {
                      type: 'breaking',
                      text: '💔 [BREAKING CHANGE] `Modal`: `loadingText` removed',
                    },
                  ],
                },
              ],
            }
          : CHANGES[name];
      const { body } = await openPr(await fixtureRepo(), io);

      assert.ok(
        body.includes(
          [
            '### `@utilitywarehouse/hearth-react`',
            '',
            '- 💔 [BREAKING CHANGE] `Modal`: `loadingText` removed',
            '',
            'Crossing v1 has a migration codemod: `npx @utilitywarehouse/hearth-codemod react/v1/migration <path>`. See the [v1 migration docs](https://github.com/utilitywarehouse/hearth/blob/main/packages/react/docs/migration/v1.docs.mdx).',
          ].join('\n')
        ),
        body
      );
      assert.ok(body.indexOf('hearth-codemod') < body.indexOf('<details>'));
    });

    it('puts the codemod one blank line under the package heading when the gap lists no breaking entry', async () => {
      const name = '@utilitywarehouse/hearth-react';
      const io = fakeIo({ ...LATEST, [name]: '1.0.0' });
      io.changes = async args =>
        args.name === name
          ? { ...CHANGES[name], to: '1.0.0', versions: [{ version: '1.0.0', entries: [] }] }
          : CHANGES[args.name];
      const { body } = await openPr(await fixtureRepo(), io);

      assert.ok(
        body.includes(
          '### `@utilitywarehouse/hearth-react`\n\nCrossing v1 has a migration codemod'
        ),
        body
      );
    });

    it('names no codemod when the gap stays within a major', async () => {
      const { body } = await openPr(await fixtureRepo());

      assert.doesNotMatch(body, /hearth-codemod/);
    });

    it('opens the bump PR ready for review, with no breaking section, for a clean gap', async () => {
      const io = fakeIo();
      await run({ repoDir: await fixtureRepo(), inputs: { ignore: ['react'] }, io });

      const [, pr] = io.calls.find(([name]) => name === 'createPullRequest');
      assert.equal(pr.draft, false);
      assert.equal(pr.title, 'Bump 2 Hearth packages');
      assert.doesNotMatch(pr.body, /Breaking changes/);
    });
  });

  for (const [lockfile, packageManager] of [
    ['yarn.lock', 'yarn'],
    ['package-lock.json', 'npm'],
    ['pnpm-lock.yaml', 'pnpm'],
  ]) {
    it(`updates the lockfile with ${packageManager} when the repo has ${lockfile}`, async () => {
      const repoDir = await withLockfile(lockfile, lockfile === 'yarn.lock' ? undefined : lockfile);
      const io = fakeIo();
      await run({ repoDir, inputs: {}, io });

      assert.deepEqual(
        io.calls.filter(([name]) => name === 'install'),
        [['install', { repoDir, packageManager }]]
      );
    });
  }
});
