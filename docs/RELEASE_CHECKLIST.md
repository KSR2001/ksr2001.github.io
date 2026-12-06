# Public release checklist

Use this checklist for the owner-controlled release of the existing `KSR2001/ksr2001.github.io` repository. The final security report records the local evidence and the remaining remote checks. [Final security report](FINAL_SECURITY_REPORT.md)

- [x] **Local application and static output.** Run the Astro checks and build, verify essential browser interactions and review the generated files.
- [x] **Local security and privacy.** Review the dependency lockfile, rendering and URL handling, publication candidates, available Git history, ignored local artefacts and production images. Keep private reference material, local archives, test output and build caches out of the public tree.
- [x] **Workflow preparation.** Prepare a manual GitHub Actions workflow for `main` with verified action pins, scoped permissions and a `dist/`-only Pages artifact.
- [ ] **Public source and remote history.** Review the actual staged change, the repository’s current visibility and all remotely retained refs, commit metadata, logs, artifacts and releases in scope. Confirm that all material exposed by the visibility change is approved for publication. The historical GitHub-generated service committer identity requires no action based on the local audit. If prohibited data is found, the owner resolves it before changing visibility. Revoke or rotate any exposed credential.
- [ ] **German legal publication review.** Confirm the applicable Impressum, media-law and privacy obligations, review any required public notices and resolve conflicts with the approved privacy requirements before publication.
- [ ] **Owner publication and hosted verification.** The owner pushes the approved release to `main`, makes the existing repository public after the preceding gates, selects GitHub Actions as the Pages source, dispatches the workflow and verifies the hosted site at `https://ksr2001.github.io`. [Manual publication instructions](FINAL_SECURITY_REPORT.md#manual-publication)
