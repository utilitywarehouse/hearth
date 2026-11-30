// Entry point for .github/workflows/bump-action.yml.
import { createIo } from './io.mjs';
import { run } from './run.mjs';

const { REPO_DIR, TOKEN, GITHUB_REPOSITORY } = process.env;
if (!REPO_DIR || !TOKEN || !GITHUB_REPOSITORY) {
  throw new Error('REPO_DIR, TOKEN and GITHUB_REPOSITORY must be set');
}

await run({
  repoDir: REPO_DIR,
  inputs: { token: TOKEN },
  io: createIo({ token: TOKEN, repository: GITHUB_REPOSITORY }),
});
