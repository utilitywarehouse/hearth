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

const fakeIo = (latest = LATEST) => {
  const calls = [];
  return {
    calls,
    latestVersion: async name => latest[name],
    install: async args => calls.push(['install', args]),
    github: {
      pushBranch: async args => calls.push(['pushBranch', args]),
      createPullRequest: async args => calls.push(['createPullRequest', args]),
    },
  };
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
