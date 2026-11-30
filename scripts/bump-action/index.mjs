// Entry point for .github/workflows/bump-action.yml.
import { createIo } from './io.mjs';
import { run } from './run.mjs';

const { REPO_DIR, TOKEN, GITHUB_REPOSITORY, IGNORE, REVIEWERS } = process.env;
if (!REPO_DIR || !TOKEN || !GITHUB_REPOSITORY) {
  throw new Error('REPO_DIR, TOKEN and GITHUB_REPOSITORY must be set');
}

// Workflow list inputs are comma- or newline-separated.
const list = value =>
  (value ?? '')
    .split(/[,\n]/)
    .map(s => s.trim())
    .filter(Boolean);

await run({
  repoDir: REPO_DIR,
  inputs: { token: TOKEN, ignore: list(IGNORE), reviewers: list(REVIEWERS) },
  io: createIo({ token: TOKEN, repository: GITHUB_REPOSITORY }),
});
