import assert from 'node:assert/strict';
import { cp, mkdtemp, readFile, rename } from 'node:fs/promises';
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

const fakeIo = (latest = LATEST, { openPullRequest = null } = {}) => {
  const calls = [];
  return {
    calls,
    latestVersion: async name => latest[name],
    install: async args => {
      calls.push(['install', args]);
      return { ok: true };
    },
    github: {
      defaultBranch: async () => 'main',
      findOpenPullRequest: async ({ branch }) =>
        branch === 'hearth-bump' ? openPullRequest : null,
      pushBranch: async args => calls.push(['pushBranch', args]),
      createPullRequest: async args => calls.push(['createPullRequest', args]),
      updatePullRequest: async args => calls.push(['updatePullRequest', args]),
      comment: async args => calls.push(['comment', args]),
    },
  };
};

// Runs once with no bump PR open and returns the body the action wrote, as
// the open PR would carry it at the next run.
const firstRunBody = async latest => {
  const io = fakeIo(latest);
  await run({ repoDir: await fixtureRepo(), inputs: { token: 't' }, io });
  return io.calls.find(([name]) => name === 'createPullRequest')[1].body;
};

const readJson = async (dir, path) => JSON.parse(await readFile(join(dir, path), 'utf8'));

describe('run', () => {
  it('bumps every Hearth dependency to latest, keeping its range style', async () => {
    const repoDir = await fixtureRepo();
    await run({ repoDir, inputs: { token: 't' }, io: fakeIo() });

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

  it('pushes the bump branch after install and opens a bump PR from it', async () => {
    const repoDir = await fixtureRepo();
    const io = fakeIo();
    await run({ repoDir, inputs: { token: 't' }, io });

    assert.deepEqual(
      io.calls.map(([name]) => name),
      ['install', 'pushBranch', 'createPullRequest']
    );
    const [, push] = io.calls[1];
    const [, pr] = io.calls[2];
    assert.equal(push.branch, 'hearth-bump');
    assert.equal(push.repoDir, repoDir);
    assert.equal(pr.branch, 'hearth-bump');
    assert.equal(pr.title, 'Bump 3 Hearth packages');
    assert.ok(pr.body.length > 0);
  });

  it('opens no PR and installs nothing when every Hearth dependency is at latest', async () => {
    const repoDir = await fixtureRepo();
    const before = await readFile(join(repoDir, 'package.json'), 'utf8');
    const io = fakeIo({
      '@utilitywarehouse/hearth-react': '0.5.0',
      '@utilitywarehouse/hearth-react-native': '0.9.2',
      '@utilitywarehouse/hearth-tokens': '0.3.1',
    });
    await run({ repoDir, inputs: { token: 't' }, io });

    assert.deepEqual(io.calls, []);
    assert.equal(await readFile(join(repoDir, 'package.json'), 'utf8'), before);
  });

  it('opens the bump PR as a draft with the error output when install fails', async () => {
    const repoDir = await fixtureRepo();
    const io = fakeIo();
    io.install = async () => ({ ok: false, output: 'ERESOLVE could not resolve peer react@^20' });
    await run({ repoDir, inputs: { token: 't' }, io });

    const [, pr] = io.calls.find(([name]) => name === 'createPullRequest');
    assert.equal(pr.draft, true);
    assert.match(pr.body, /ERESOLVE could not resolve peer react@\^20/);
  });

  it('opens the bump PR ready for review when install succeeds', async () => {
    const repoDir = await fixtureRepo();
    const io = fakeIo();
    await run({ repoDir, inputs: { token: 't' }, io });

    const [, pr] = io.calls.find(([name]) => name === 'createPullRequest');
    assert.equal(pr.draft, false);
  });

  it('fails naming the package when its latest version lookup fails, touching no PR', async () => {
    const repoDir = await fixtureRepo();
    const io = fakeIo();
    io.latestVersion = async name => {
      if (name === '@utilitywarehouse/hearth-tokens') throw new Error('ECONNRESET');
      return LATEST[name];
    };

    await assert.rejects(run({ repoDir, inputs: { token: 't' }, io }), {
      message: /latest version of @utilitywarehouse\/hearth-tokens.*ECONNRESET/,
    });
    assert.deepEqual(io.calls, []);
  });

  it('fails before pushing when the GitHub default branch lookup fails', async () => {
    const repoDir = await fixtureRepo();
    const io = fakeIo();
    io.github.defaultBranch = async () => {
      throw new Error('GET /repos/o/r failed: 502');
    };

    await assert.rejects(run({ repoDir, inputs: { token: 't' }, io }), {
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
    await run({ repoDir, inputs: { token: 't' }, io });

    const [, pr] = io.calls.find(([name]) => name === 'createPullRequest');
    assert.equal(pr.base, 'trunk');
  });

  describe('when the bump PR is still open', () => {
    it('force-pushes, rewrites it and comments on each package whose target moved', async () => {
      const body = await firstRunBody({ ...LATEST, '@utilitywarehouse/hearth-react': '0.6.0' });
      const io = fakeIo(LATEST, { openPullRequest: { number: 42, body } });
      await run({ repoDir: await fixtureRepo(), inputs: { token: 't' }, io });

      assert.deepEqual(
        io.calls.map(([name]) => name),
        ['install', 'pushBranch', 'updatePullRequest', 'comment']
      );
      const [, update] = io.calls[2];
      assert.equal(update.number, 42);
      assert.equal(update.title, 'Bump 3 Hearth packages');
      assert.ok(update.body.includes('0.7.0'));
      const [, comment] = io.calls[3];
      assert.equal(comment.number, 42);
      assert.match(comment.body, /`@utilitywarehouse\/hearth-react` 0\.6\.0 → 0\.7\.0/);
      assert.doesNotMatch(comment.body, /hearth-tokens|hearth-react-native/);
    });

    it('posts no comment when no target moved', async () => {
      const body = await firstRunBody(LATEST);
      const io = fakeIo(LATEST, { openPullRequest: { number: 42, body } });
      await run({ repoDir: await fixtureRepo(), inputs: { token: 't' }, io });

      assert.deepEqual(
        io.calls.map(([name]) => name),
        ['install', 'pushBranch', 'updatePullRequest']
      );
    });
  });

  it('opens a fresh bump PR when none is open, as after one was closed unmerged', async () => {
    const io = fakeIo(LATEST, { openPullRequest: null });
    await run({ repoDir: await fixtureRepo(), inputs: { token: 't' }, io });

    assert.deepEqual(
      io.calls.map(([name]) => name),
      ['install', 'pushBranch', 'createPullRequest']
    );
  });

  for (const [lockfile, packageManager] of [
    ['yarn.lock', 'yarn'],
    ['package-lock.json', 'npm'],
    ['pnpm-lock.yaml', 'pnpm'],
  ]) {
    it(`updates the lockfile with ${packageManager} when the repo has ${lockfile}`, async () => {
      const repoDir = await fixtureRepo();
      if (lockfile !== 'yarn.lock')
        await rename(join(repoDir, 'yarn.lock'), join(repoDir, lockfile));
      const io = fakeIo();
      await run({ repoDir, inputs: { token: 't' }, io });

      assert.deepEqual(
        io.calls.filter(([name]) => name === 'install'),
        [['install', { repoDir, packageManager }]]
      );
    });
  }
});
