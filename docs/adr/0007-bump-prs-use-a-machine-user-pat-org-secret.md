---
status: accepted
---

# Bump PRs fetch a short-lived GitHub token from Vault

Supersedes ADR 0006. Bump PRs still can't use `GITHUB_TOKEN`, because its events don't trigger the consumer repo's CI (see ADR 0006 for why the `workflow_dispatch` workaround was rejected). ADR 0006 chose a GitHub App token passed in by the caller workflow, but a caller can't do that: a job that calls a reusable workflow has no steps of its own to mint the token, and GitHub drops masked values passed between jobs. This ADR first chose a machine-user PAT stored as an organisation secret and passed in as the action's `token` secret. It now replaces that with a token the action fetches itself: the `bump` job authenticates to Vault with its OIDC token, reads a GitHub token from a per-repo `self_<repo-name>` role, and revokes it at the end of the run. Callers pass no GitHub token. They grant the job `id-token: write` (plus `contents: read` and `pull-requests: write`), and still pass the `npm_token` secret the install needs for private packages.

The file name still says "machine-user-pat-org-secret" so existing links keep working.

## Considered options

- **Machine-user PAT in an org secret, passed to the action's `token` secret.** The original choice of this ADR. Replaced: it is a long-lived credential tied to a user account, with an expiry someone has to rotate, and every adopting repo had to be added to the secret's access list.
- **GitHub App credentials passed to the bump action, which mints the token itself.** Rejected. It needs the App's private key shared with each repo. Vault holds the credential instead, so no repo does.

## Consequences

- The token is short-lived and revoked when the run ends, so there is nothing to rotate in consumer repos.
- The repos that can adopt the bump action are those listed in `self_token_repos` in the `terraform` repo (`github/sys-vault-workflow-access/repo_list.tf`), which gives each a `self_<repo-name>` role and permission sets. Adopting the action in a new repo means adding its name to that list. Each repo's token is scoped to that repo alone.
- Callers must set `permissions` with `id-token: write`, or the Vault login fails.
- Bump PRs show as authored by `sys-vault-plugin-secrets-github[bot]`, not a machine user.
- Combined with ADR 0005, new code on `hearth` `main` runs with this token in every consumer repo, so the token's scope is what bounds a bad change.
