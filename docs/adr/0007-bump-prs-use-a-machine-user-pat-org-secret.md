---
status: accepted
---

# Bump PRs are opened with a machine-user PAT from an org secret

Supersedes ADR 0006. Bump PRs still can't use `GITHUB_TOKEN`, because its events don't trigger the consumer repo's CI (see ADR 0006 for why the `workflow_dispatch` workaround was rejected). ADR 0006 chose a GitHub App token passed in by the caller workflow, but a caller can't do that: a job that calls a reusable workflow has no steps of its own to mint the token, and GitHub drops masked values passed between jobs. Instead, a PAT for the existing machine user is stored as an organisation secret available to consumer repos, and each caller workflow passes it to the bump action's `token` secret.

## Considered options

- **GitHub App credentials passed to the bump action, which mints the token itself.** Rejected for now. It needs an App created or chosen with platform and installed on every consumer repo, and its private key shared with each repo. The org-secret PAT needs neither, and the action's single `token` secret would still accept an App token later.

## Consequences

- The PAT is a long-lived credential tied to a user account. Scope it to contents and pull requests on consumer repos only, and give it an expiry with an owner who rotates it.
- A repo can adopt the bump action only when it is on the org secret's repository access list, the machine user has write access to it, and the PAT's repository selection covers it. The PAT acts as the machine user, so it reaches only repos the machine user can.
- Bump PRs show as authored by the machine user.
- Combined with ADR 0005, new code on `hearth` `main` runs with this PAT in every consumer repo, so the PAT's scope is what bounds a bad change.
