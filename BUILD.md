# Releasing

## For major releases

- [ ] Create and update the latest _What's New_ documentation in `src/Help/Releases/en`.
  - If you're working in a beta branch, make sure this done is in the `master` branch (or cherry picked from the branch).
- [ ] Update versions in `package.json`:
  - [ ] `releaseVersion`: updates reference to release notes for the What's New view
  - [ ] `settingsVersion`: update when settings structure changes to trigger migrations

## Release process

The branch you run the workflow from decides the channel: `master` is a stable release, any other branch is a prerelease (beta). The version is the next number after the highest existing version tag, with the last component zero-padded to two digits (for example, after beta tags `1.37.01` and `1.37.02`, the stable release from `master` is `1.37.03`). To start a new series, enter a version override (for example, `1.38.01`); it must be greater than the highest existing tag.

1. Run the **Prepare release** workflow from the [Actions tab](https://github.com/chrisgurney/obsidian-note-toolbar/actions/workflows/prepare-release.yml), selecting `master` for a stable release or the beta branch for a prerelease. Leave the version override empty unless starting a new series; use the dry-run option to preview the resolved version and channel without committing, tagging, or creating a release.
2. Wait for the Prepare release and Release workflows to finish. A stable release updates and commits the version files on `master` before tagging. A prerelease tags the selected branch's current commit without changing its version files, and the Release workflow sets the uploaded `manifest.json` version to the tag and marks the draft as a pre-release.
3. Edit and publish the release [on GitHub](https://github.com/chrisgurney/obsidian-note-toolbar/releases).

Local fallback: run `npm run check:install` if any dependencies were updated since the latest release, then run `npm run release VERSIONNUMBER`.

## Betas

Test with the [BRAT plugin ↗](https://github.com/TfTHacker/obsidian42-brat). See also the [BRAT Guide for Plugin Developers](https://github.com/TfTHacker/obsidian42-brat/blob/main/BRAT-DEVELOPER-GUIDE.md).

Betas always come from a branch, since running from `master` is a stable release:

1. Create a branch and make the beta changes. Update `releaseVersion` in `package.json` if needed; the branch `manifest.json` may already carry the beta version, but it does not have to.
1. Run **Prepare release** from the beta branch. The version is assigned automatically; enter an override only to start a new series.
1. Edit and publish the draft pre-release [on GitHub](https://github.com/chrisgurney/obsidian-note-toolbar/releases).
1. Use the [BRAT plugin](https://github.com/TfTHacker/obsidian42-brat/) to get the latest version.
