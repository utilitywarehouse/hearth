// The bump action's side effects: npm registry, package-manager install, git
// and the GitHub API. Tests replace this with a fake; see run.test.mjs.
import { execFile, spawn } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const sh = (cmd, args, cwd) =>
  new Promise((resolve, reject) =>
    spawn(cmd, args, { cwd, stdio: 'inherit' })
      .on('error', reject)
      .on('close', code =>
        code === 0 ? resolve() : reject(new Error(`${cmd} ${args.join(' ')} exited ${code}`))
      )
  );

// GitHub caps a PR body at 65,536 characters; keep the end, where the error is.
const MAX_INSTALL_OUTPUT = 20_000;

/**
 * Runs an install, echoing its output to the log. Resolves `{ ok: false, output }`
 * on a non-zero exit (the consumer's to fix); rejects only if it can't start.
 */
const install = (cmd, args, cwd, env = {}) =>
  new Promise((resolve, reject) => {
    let output = '';
    const child = spawn(cmd, args, {
      cwd,
      env: { ...process.env, ...env },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    for (const [stream, out] of [
      [child.stdout, process.stdout],
      [child.stderr, process.stderr],
    ])
      stream.on('data', chunk => {
        out.write(chunk);
        output += chunk;
      });
    child
      .on('error', reject)
      .on('close', code =>
        resolve(
          code === 0 ? { ok: true } : { ok: false, output: output.slice(-MAX_INSTALL_OUTPUT) }
        )
      );
  });

// pnpm and Yarn Berry freeze the lockfile when CI=true, which a bump must
// rewrite. Yarn 1 ignores the variable.
const INSTALL = {
  npm: [['install']],
  pnpm: [['install', '--no-frozen-lockfile']],
  yarn: [['install'], { YARN_ENABLE_IMMUTABLE_INSTALLS: 'false' }],
};

const fetchJson = async (url, init = {}) => {
  const res = await fetch(url, init);
  if (!res.ok)
    throw new Error(`${init.method ?? 'GET'} ${url} failed: ${res.status} ${await res.text()}`);
  return res.json();
};

/**
 * @param {object} opts
 * @param {string} opts.token GitHub token for the consumer repo, fetched from Vault (ADR 0007).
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

  const prMutation = async (mutation, nodeId) => {
    const { errors } = await fetchJson('https://api.github.com/graphql', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        query: `mutation($id: ID!) { ${mutation}(input: { pullRequestId: $id }) { clientMutationId } }`,
        variables: { id: nodeId },
      }),
    });
    if (errors) throw new Error(`${mutation} failed: ${JSON.stringify(errors)}`);
  };

  return {
    // A workflow command, so it shows as an annotation on the run.
    warn: message => console.warn(`::warning::${message}`),

    latestVersion: async name =>
      (await fetchJson(`https://registry.npmjs.org/${name}/latest`)).version,

    // `hearth changes` JSON contract: packages/cli/README.md.
    changes: async ({ name, from, to }) => {
      const { stdout } = await execFileAsync(
        'npx',
        [
          '-y',
          '@utilitywarehouse/hearth-cli',
          'changes',
          name,
          '--from',
          from,
          '--to',
          to,
          '--json',
        ],
        { maxBuffer: 16 * 1024 * 1024 }
      );
      return JSON.parse(stdout);
    },

    install: ({ repoDir, packageManager }) => {
      const [args, env] = INSTALL[packageManager];
      return install(packageManager, args, repoDir, env);
    },

    github: {
      defaultBranch: async () => (await github('')).default_branch,

      /** @returns {Promise<{ number: number, nodeId: string, draft: boolean, body: string } | null>} */
      findOpenPullRequest: async ({ branch }) => {
        const owner = repository.split('/')[0];
        const [pr] = await github(`/pulls?state=open&head=${owner}:${encodeURIComponent(branch)}`);
        return pr
          ? { number: pr.number, nodeId: pr.node_id, draft: pr.draft, body: pr.body ?? '' }
          : null;
      },

      // REST can't toggle an open PR's draft state; GraphQL can, by node ID.
      convertToDraft: ({ nodeId }) => prMutation('convertPullRequestToDraft', nodeId),
      markReadyForReview: ({ nodeId }) => prMutation('markPullRequestReadyForReview', nodeId),

      updatePullRequest: ({ number, title, body }) =>
        github(`/pulls/${number}`, { method: 'PATCH', body: JSON.stringify({ title, body }) }),

      // `org/team` slugs go to team_reviewers as the bare team slug.
      requestReviewers: ({ number, reviewers }) => {
        const teams = reviewers.filter(r => r.includes('/'));
        return github(`/pulls/${number}/requested_reviewers`, {
          method: 'POST',
          body: JSON.stringify({
            reviewers: reviewers.filter(r => !r.includes('/')),
            team_reviewers: teams.map(t => t.split('/')[1]),
          }),
        });
      },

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

      createPullRequest: ({ branch, base, title, body, draft }) =>
        github('/pulls', {
          method: 'POST',
          body: JSON.stringify({ head: branch, base, title, body, draft }),
        }),
    },
  };
};
