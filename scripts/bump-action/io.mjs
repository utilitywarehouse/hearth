// The bump action's side effects: npm registry, package-manager install, git
// and the GitHub API. Tests replace this with a fake; see run.test.mjs.
import { spawn } from 'node:child_process';

const sh = (cmd, args, cwd) =>
  new Promise((resolve, reject) =>
    spawn(cmd, args, { cwd, stdio: 'inherit' })
      .on('error', reject)
      .on('close', code =>
        code === 0 ? resolve() : reject(new Error(`${cmd} ${args.join(' ')} exited ${code}`))
      )
  );

const fetchJson = async (url, init = {}) => {
  const res = await fetch(url, init);
  if (!res.ok)
    throw new Error(`${init.method ?? 'GET'} ${url} failed: ${res.status} ${await res.text()}`);
  return res.json();
};

/**
 * @param {object} opts
 * @param {string} opts.token GitHub App token or PAT for the consumer repo (ADR 0006).
 * @param {string} opts.repository `owner/name` of the consumer repo.
 */
export const createIo = ({ token, repository }) => {
  const github = (path, init = {}) =>
    fetchJson(`https://api.github.com/repos/${repository}${path}`, {
      ...init,
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'X-GitHub-Api-Version': '2022-11-28',
      },
    });

  return {
    latestVersion: async name =>
      (await fetchJson(`https://registry.npmjs.org/${name}/latest`)).version,

    install: ({ repoDir, packageManager }) => sh(packageManager, ['install'], repoDir),

    github: {
      /** @returns {Promise<{ number: number, body: string } | null>} */
      findOpenPullRequest: async ({ branch }) => {
        const owner = repository.split('/')[0];
        const [pr] = await github(`/pulls?state=open&head=${owner}:${encodeURIComponent(branch)}`);
        return pr ? { number: pr.number, body: pr.body ?? '' } : null;
      },

      updatePullRequest: ({ number, title, body }) =>
        github(`/pulls/${number}`, { method: 'PATCH', body: JSON.stringify({ title, body }) }),

      comment: ({ number, body }) =>
        github(`/issues/${number}/comments`, { method: 'POST', body: JSON.stringify({ body }) }),

      // The checkout step persists the token, so `origin` pushes with it.
      pushBranch: async ({ repoDir, branch, message }) => {
        const git = (...args) => sh('git', args, repoDir);
        await git('switch', '-C', branch);
        await git('add', '-A');
        await git(
          '-c',
          'user.name=hearth-bump-action',
          '-c',
          'user.email=hearth-bump-action@users.noreply.github.com',
          'commit',
          '-m',
          message
        );
        await git('push', '--force', 'origin', `HEAD:refs/heads/${branch}`);
      },

      createPullRequest: async ({ branch, title, body }) => {
        const { default_branch } = await github('');
        return github('/pulls', {
          method: 'POST',
          body: JSON.stringify({ head: branch, base: default_branch, title, body }),
        });
      },
    },
  };
};
