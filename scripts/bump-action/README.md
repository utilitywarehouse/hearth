# Hearth bump action

The bump action keeps a consumer repo's `@utilitywarehouse/hearth-*` dependencies current. On the 1st and 15th of each month it opens a single bump PR that moves every Hearth dependency to its latest version. The PR body says what the repo gains and what breaks.

The action is the reusable workflow [`.github/workflows/bump-action.yml`](../../.github/workflows/bump-action.yml). It runs this directory's script from `hearth` `main`. Background is in ADRs [0003](../../docs/adr/0003-hearth-bump-action-not-dependabot.md) to [0007](../../docs/adr/0007-bump-prs-use-a-machine-user-pat-org-secret.md), and terms follow the root [`GLOSSARY.md`](../../GLOSSARY.md).

## Adopting it

1. Ask Design Systems to add your repo's name to `self_token_repos` in the `terraform` repo ([`repo_list.tf`](https://github.com/utilitywarehouse/terraform/blob/master/github/sys-vault-workflow-access/repo_list.tf)). That gives your repo the `self_<your-repo-name>` role and its permission sets. The action can't fetch its token until your repo is on the list.
2. Add a caller workflow, for example `.github/workflows/hearth-bump.yml`:

```yaml
name: Hearth bump

on:
  schedule:
    - cron: '0 7 1,15 * *'
  workflow_dispatch:

jobs:
  bump:
    permissions:
      contents: read
      pull-requests: write
      id-token: write
    uses: utilitywarehouse/hearth/.github/workflows/bump-action.yml@main
    secrets:
      npm_token: ${{ secrets.NPM_GLOBAL_READ_TOKEN }}
```

The cron runs at 07:00 UTC on the 1st and 15th. `workflow_dispatch` lets you run it from the Actions tab when you need a release straight away.

The caller references the action at `@main`, so fixes reach you without any change to this file (ADR 0005).

## Tokens

The GitHub token isn't passed in. The action fetches a GitHub token from Vault at run time, using your repo's own `self_<repo-name>` role (ADR 0007), and revokes it when the run ends. The caller job needs the `permissions` shown above. `id-token: write` lets the job request the OIDC token that Vault authenticates. Bump PRs show as authored by `sys-vault-plugin-secrets-github[bot]`.

The install needs an npm read token for your repo's private packages. Pass it as the `npm_token` secret (the `NPM_GLOBAL_READ_TOKEN` org secret). For npm and pnpm the action writes a user-level `~/.npmrc` that authenticates `registry.npmjs.org` with it, so your repo needs no `.npmrc` for the bump (one you commit still takes precedence). Yarn Berry doesn't read `.npmrc`, so reference `NPM_TOKEN` from `.yarnrc.yml`; the action exposes the token to the install under that name. Caller-level `env` isn't forwarded into a reusable workflow, and GitHub rejects `env` on a job that calls one, so set nothing there.

If the install needs more than `NPM_TOKEN`, for example a token that `.yarnrc.yml` reads for another registry scope, pass it in the optional `install_env` secret, one `NAME=value` per line (single-line values only). Each pair is masked and set in the install's environment:

```yaml
    secrets:
      npm_token: ${{ secrets.NPM_GLOBAL_READ_TOKEN }}
      install_env: |
        MEAWALLET_NPM_TOKEN=${{ secrets.MEAWALLET_NPM_TOKEN }}
```

Without it the variable is unset, and a `${NAME:-}` default makes Yarn fetch that scope anonymously and fail with `YN0041`.

Don't swap in `GITHUB_TOKEN`. GitHub doesn't run `pull_request` or `push` workflows for its events, so the bump PR would show no CI or visual checks.

Code merged to `hearth` `main` runs in your repo with this token, so the token's scope is what limits a bad change.

## Inputs

`ignore` and `reviewers` take a comma- or newline-separated list.

| Input       | Default         | Description |
| ----------- | --------------- | ----------- |
| `ignore`    | `''` (none)     | Hearth packages to hold back. Short (`tokens`) or full (`@utilitywarehouse/hearth-tokens`) names. Held-back packages are left at their current version; the others are still bumped. |
| `reviewers` | `''` (nobody)   | Users or `org/team` slugs to request on the bump PR, on top of CODEOWNERS. Teams must belong to the repo's organisation. |
| `node_options` | `''` (unset) | Value for `NODE_OPTIONS` during the install, for example `--max_old_space_size=4096` when the install runs out of memory. A caller can't set `env` on a reusable workflow, so this is the way in. |

```yaml
jobs:
  bump:
    permissions:
      contents: read
      pull-requests: write
      id-token: write
    uses: utilitywarehouse/hearth/.github/workflows/bump-action.yml@main
    with:
      ignore: tokens, svg-icons
      reviewers: |
        some-user
        utilitywarehouse/some-team
      node_options: --max_old_space_size=4096
    secrets:
      npm_token: ${{ secrets.NPM_GLOBAL_READ_TOKEN }}
```

## What gets bumped

- Every `@utilitywarehouse/hearth-*` entry in `dependencies`, `devDependencies` and `peerDependencies` of the root `package.json` and each workspace package, except held-back packages. Workspaces come from `workspaces` in the root `package.json` or `packages` in `pnpm-workspace.yaml`. Any other `package.json`, such as a test fixture, is left alone.
- Each one is set to the latest version on npm and keeps its range style: `1.2.3` stays exact, `^1.2.3` keeps the `^`. Other ranges, such as `~1.2.3`, `workspace:*` or tags, are left alone.
- The lockfile is updated with `install` from your repo's package manager, picked from the lockfile at the repo root: `yarn.lock`, `pnpm-lock.yaml` or `package-lock.json`. The run fails if there is none. Yarn and pnpm run at the version in your `packageManager` field, through Corepack, on Node 24.

A package whose lockfile already resolves the latest version is skipped, even if its declared range is lower. If every Hearth dependency that isn't held back is already at latest, the run does nothing: no PR is opened and an open one isn't touched.

## The bump PR

The bump PR comes from the `hearth-bump` branch. Its title says how many Hearth packages it bumps, for example `Bump 3 Hearth packages`, with `(breaking changes)` added when the gap has any. The body has:

1. A table with one row per bumped package: installed → latest, drift, and counts of breaking changes, features, enhancements, fixes and other entries. "Installed" is the version your lockfile resolved before the bump.
2. When the gap has breaking changes, every breaking entry grouped by package, with the migration codemod command and a link to its docs when a bump crosses a major version that has one. Codemods are never run for you.
3. One folded `<details>` block per package with its changelog for the gap, from [`hearth changes`](../../packages/cli/README.md).
4. When install fails, an "Install failed" section with the end of the install output.

The body ends with a hidden `hearth-bump-targets` comment that records the versions the PR targets. Leave it in place: the next run reads it to tell what moved.

### Drafts

The bump PR opens as a draft when:

- install fails, for example on peer-dependency resolution. The error is in the body.
- the gap contains a breaking change, so nobody merges it before the migration work is done.

Otherwise it opens ready for review. Each run sets an open bump PR's draft state from the current gap. It turns the PR into a draft when either condition appears, and marks it ready for review once neither holds. If you mark a draft ready yourself, the next run turns it back into a draft while either condition still holds.

### Updates in place

There is at most one bump PR open at a time. When one is open, the next run force-pushes the `hearth-bump` branch, rewrites the title and body, and adds a comment listing the packages whose target moved since the last update. Don't push your own commits to that branch, because the next run overwrites them.

If you close a bump PR without merging it, the next run opens a new one. Closing a PR doesn't opt you out.

### Reviewers

Your CODEOWNERS decide who reviews the bump PR. GitHub doesn't request code owners on a draft until it is marked ready for review. Anyone in the `reviewers` input is requested on every run. If GitHub refuses the request, for example for someone who isn't a collaborator, the run logs a warning and still succeeds. Design Systems isn't added.

## Failures

If the npm registry, GitHub or `hearth changes` can't be reached, the run fails before it pushes the branch or touches the PR, and the next scheduled run tries again. GitHub emails scheduled-run failures to whoever last edited the caller workflow's cron line.

## Opting out

Delete the caller workflow. To keep getting bumps for most packages but not one, hold that one back with `ignore` instead.
