# Releasing Kwenzio UI

This file tells how a new version of `kwenzio-ui` goes to npm and to the documentation site.

Only the maintainer releases. A release needs the maintainer's npm account and 2FA.

## Overview

| Step | Who | What |
| --- | --- | --- |
| 1. Release PR | Maintainer | Change the version and the CHANGELOG. CI checks the PR. |
| 2. Tag | Maintainer | Push the tag `vX.Y.Z` on the merge commit. |
| 3. Stage | `publish.yml` | Checks the release, builds it, and stages it on npm with provenance. |
| 4. Approve | Maintainer | Approves the staged version on npmjs.com with 2FA. The version is then public. |
| 5. GitHub Release | Maintainer | Publishes a GitHub Release for the tag. |
| 6. Docs | `docs.yml` | Deploys ui.kwenzio.com from the tag. |

Never run `npm publish` or `pnpm publish` on your computer. Only `publish.yml` publishes.

- Why: the workflow uses npm trusted publishing (OIDC), so no npm token is stored. npm adds provenance, which links each version to its source commit and its build.

## Choose the version

Kwenzio UI is in version `0.x`:

- **Minor** (`0.1.0` → `0.2.0`): new components or features, or a breaking change.
- **Patch** (`0.1.0` → `0.1.1`): bug fixes only.

List each breaking change under **Breaking** in the CHANGELOG.

## Steps

### 1. Make the release PR

1. Update `master`, and make a branch, for example `release/v0.2.0`.
2. In `package.json`, change `version`.
3. In `CHANGELOG.md`:
   1. Move the entries under `## [Unreleased]` to a new section `## [X.Y.Z] - YYYY-MM-DD`. Keep an empty `## [Unreleased]` heading above it.
   2. At the bottom, update the `[Unreleased]` compare link, and add a link for the new version.
4. Run the checks:
   ```sh
   pnpm typecheck
   pnpm test:run
   pnpm build
   pnpm pack --dry-run
   ```
   Check the file list of `pnpm pack --dry-run`: `dist/`, `CHANGELOG.md`, `LICENSE`, `README.md` and `package.json`, and no story or test files.
5. Commit (`chore: release vX.Y.Z`), push, and open a PR. Merge it when CI passes.

### 2. Push the tag

Tag the merge commit of the release PR on `master`:

```sh
git checkout master
git pull
git tag vX.Y.Z
git push origin vX.Y.Z
```

### 3. Wait for `publish.yml`

The workflow stops the release if one of these checks fails:

| Check | Fix |
| --- | --- |
| The tag is the version in `package.json`. | Delete the tag, and tag the correct commit. |
| The tagged commit is on `master`. | Delete the tag, and tag a merge commit of `master`. |
| `CHANGELOG.md` has the section `## [X.Y.Z] - YYYY-MM-DD`. | Fix the CHANGELOG in a PR, then tag the new merge commit. |
| The type check, the tests and the build pass. | Fix the code in a PR, then tag the new merge commit. |

To delete a tag: `git tag -d vX.Y.Z` and `git push origin :refs/tags/vX.Y.Z`.

When the workflow passes, npm says: `kwenzio-ui@X.Y.Z (staged with id …)`.

### 4. Approve on npm

On npmjs.com, approve the staged version with 2FA. Then check it:

```sh
npm view kwenzio-ui version
```

### 5. Publish the GitHub Release

```sh
gh release create vX.Y.Z --verify-tag --title "vX.Y.Z" --prerelease --notes-file <the CHANGELOG section>
```

Use the text of the version's CHANGELOG section, without its heading. Versions `0.x` are pre-releases.

### 6. Check the docs

Publishing the GitHub Release starts `docs.yml`. It deploys the docs of the tag to ui.kwenzio.com.

- Why: the site shows the released version. If it showed `master`, users would read about components that `npm install` does not give them.

## Special cases

### A docs fix between releases

The docs of `master` go to the site only with the next release. If a fix cannot wait:

- Run **Deploy docs** by hand (Actions → Deploy docs → Run workflow). In **Use workflow from**, choose a tag.
- A run from `master` also shows the pages of unreleased components. Do this only if `master` has no unreleased components.

### A bad release

Do not unpublish. npm permits it only in some cases (for example in the first 72 hours), and a version number can never be used again.

1. Deprecate the version. Users then see a warning when they install it:
   ```sh
   npm deprecate kwenzio-ui@X.Y.Z "Do not use: <the problem>. Use X.Y.Z+1."
   ```
2. Fix the problem, and release a patch version.

## One-time repository settings

These settings must be on. Only an admin can change them.

| Setting | Where | Value |
| --- | --- | --- |
| npm trusted publisher | npmjs.com → kwenzio-ui → Settings | The repository `Kwenzio/kwenzio-ui` and the workflow `publish.yml` |
| Required checks on `master` | Settings → Rules → Rulesets → master | `check`, `audit`, `dependency-review` |
| Who can create tags | Settings → Rules → Rulesets → a tag ruleset | Target `v*`. Restrict creations, updates and deletions to admins. |
| Docs deployments from tags | Settings → Environments → github-pages → Deployment branches and tags | The branch `master` and the tag `v*` |
