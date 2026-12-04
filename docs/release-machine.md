# Release machine

This repository documents the CLI version in `README.md` and `skills/`. The train is inactive until the repository variable `BRIK64_RELEASE_TRAIN_ENABLED` is the string `true`. Nothing here deploys.

## Sync workflow

File: `.github/workflows/sync-release.yml`

Triggers:

- `repository_dispatch` of type `brik64-cli-release`. The payload field this workflow reads is `version` (semver). Other payload fields are ignored.
- `workflow_dispatch` input `version`.

Job `sync` runs only when `vars.BRIK64_RELEASE_TRAIN_ENABLED` is `true`. It checks out `main`, runs `scripts/sync-cli-version.mjs` with that version, runs `scripts/check-public-text.mjs`, and opens a pull request with `peter-evans/create-pull-request@v7`.

The script reads the current version from the `Aligned to BRIK64 CLI v<semver>.` line in `README.md`. It replaces that exact version token in `README.md` and `skills/**`, including a changelog heading that uses the same token. Older headings stay. It does not edit other numbers, hashes, or wording. A leading `v` on the argument is accepted and stripped. `MAJOR.MINOR.PATCH` with an optional prerelease is valid. Anything else, including build metadata, exits 1.

The pull request branch is `chore/sync-cli-<version>`. The job does not push `main`. It does not use a GitHub Environment. Merging the pull request is the human GO.

Permissions: workflow `contents: read`. Job `sync`: `contents: write`, `pull-requests: write`.

Secrets: none.

Variable: `BRIK64_RELEASE_TRAIN_ENABLED`.

## Public text workflow

File: `.github/workflows/public-text.yml`

Trigger: `pull_request` only. Permissions: `contents: read`. It runs `scripts/check-public-text.mjs` over `skills/`, `README.md`, and `docs/`. It does not need `BRIK64_RELEASE_TRAIN_ENABLED`.

The scan rejects banned public-content tokens and the private host suffix, requires BRIK64 GitHub repository-root links to end with `#readme`, and rejects letters outside the Latin script. Prose in those paths is English.

## Activate

1. Keep pull request reviews required on `main`.
2. Set the repository variable `BRIK64_RELEASE_TRAIN_ENABLED` to `true`.

Until that variable exists and equals `true`, `sync` is skipped.

## Roll back

This repository does not deploy. Close the sync pull request, or revert its merge on `main`. The documented version stays at the previous token until another sync pull request is merged.
