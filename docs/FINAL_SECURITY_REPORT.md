# Final security and deployment readiness report

**6 December 2026 · READY WITH LIMITATIONS**

The local site and deployment workflow are prepared. Before exposing the existing repository, the owner must review remotely retained material, confirm repository and Pages settings, and clear the open German legal publication gate. GitHub has yet to run the workflow. [Release checklist](RELEASE_CHECKLIST.md)

## Interrupted Phase 6

The interrupted work included nine draft JSON collections, type definitions, a loader, formatting helpers and a validation script. The validation script failed on an unsupported experience category. The renderer had a new content parameter while its callers still used the Phase 5 interface. The live sections still drew from the Phase 5 data and templates, so activating the draft data would also have duplicated some professional facts.

The production build uses the working Phase 5 renderer and content. The draft files were preserved in an ignored local archive, and the package check again runs Astro directly. The draft data and temporary fixtures are absent from the source intended for publication and from the build. The HTML inventory matched the saved working baseline after normalising the generated asset name. The external Version 10 reference remains 102,582 bytes with its expected SHA-256. The baseline document and Phase 2–5 reports retained their original hashes. [Reference baseline](REFERENCE_BASELINE.md) · [Phase 5 report](PHASE_05_REPORT.md)

## Application and dependency security

- `npm audit` reported zero advisories across the current lockfile. No packages were upgraded. This is a point-in-time result limited to the advisories and dependencies checked.
- The bilingual sections interpolate trusted local records into HTML. Several record fields and the link helper’s class argument previously bypassed the existing escape helper. The renderer now escapes those arguments and fields, including labels, summaries, titles, identifiers and filter attributes. Approved formatting and displayed text were preserved.
- The link helper accepts HTTPS URLs without embedded credentials. Repository names are validated before constructing their GitHub URLs. Fragment handling is limited to the section registry and leaves unrecognised values inert. Review found no dynamic code execution, remote script loaders, tracking or embedded credentials in the application.
- The dormant video controller validates YouTube IDs and local media paths. It builds YouTube frames for a fixed privacy-enhanced host only after explicit visitor action. There are zero configured media records. The homepage contains no automatic external resource requests.
- Astro emits a static site at the domain root. It needs no backend, database, authentication or deployment secrets. Development and preview bind to loopback. The Astro scripts and workflow disable telemetry. HTTP response headers and hosted behaviour depend on GitHub Pages and remain to be verified after owner publication.

## Repository privacy

The local review covered tracked and non-ignored publication candidates, generated output, relevant ignored files, and five available refs. The refs reached one unique commit, 17 trees and 71 blobs, including two tree-valued tool refs. The review found no prohibited private data, credential signatures, restricted documents or unapproved media in publication candidates, reachable blobs, commit messages or generated output. No known credential requires rotation. This focused review can detect the patterns and material available locally. Remote-only refs, repository logs, Actions artifacts and releases remain outside the verified scope.

The historical author used a GitHub users-noreply address linked to the approved public handle. The display alias matches the prefix of that handle. The historical non-noreply committer address belongs to a GitHub-generated service identity. That service identity requires no remediation. The effective author and committer use GitHub’s users-noreply format, and the local origin fetch and push URLs point to the expected repository without embedded credentials. Owner verification before public exposure still applies to all remote history. If a prohibited disclosure is found, the owner resolves it before opening the repository and revokes or rotates any exposed credentials.

Machine-specific markers were found in two ignored local artifacts. They are excluded from both the publication candidates and the generated output. The reference, local archive, build cache, dependencies, logs and browser test artifacts are excluded by location or ignore rules.

## Application and output verification

| Check | Result |
| --- | --- |
| `npm run check` | 26 files checked. Zero errors, warnings or hints. |
| `npm run build` | Static build succeeded. |
| Local production preview | HTTP 200 on loopback. Eight functional tests passed with the bundled visual case skipped in the final run. Tests covered navigation, English and German, palette and mode changes, project filtering, project and research dialogs, and browser error and outbound request checks. |
| Production output | 134,241 bytes across five files. One HTML file, one JavaScript bundle, one CSS bundle and two WebP portraits. All 25 native fragment links had unique targets and all automatic asset references resolved locally. Both portraits matched the approved source files byte for byte and contained no EXIF, XMP or ICC metadata chunks. |

The first test attempts included the bundled visual case because the Node filters failed to apply. They exposed a timing issue in the test for the translated “Up Next” label. That assertion now waits for the scheduled DOM update. The suite accepts `PORTFOLIO_SKIP_VISUAL=1` for focused testing and preserves the existing default behavior.

## Deployment workflow

The local workflow at [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) uses `workflow_dispatch`, limits builds to `main` and checks the repository owner’s identity for dispatch and reruns. It uses Node.js 24.21.0, installs from `package-lock.json` with `npm ci --engine-strict`, builds with telemetry disabled and uploads only `dist/`. The five official actions are pinned to verified full commit SHAs. Checkout leaves credentials unpersisted. The build job can read contents and Pages configuration, while the deployment job can write Pages and request an identity token. The workflow uses GitHub’s built-in credentials and the `github-pages` environment. Local YAML and permission checks passed. [GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [Astro GitHub Pages documentation](https://docs.astro.build/en/guides/deploy/github/)

## Manual publication

1. **Review what will become public.** From the repository root, run `git status --short --untracked-files=all` and review the local files intended for publication. In GitHub, verify the existing repository’s visibility and review remote branches, tags, history, releases, Actions logs and artifacts in scope. Review the German legal gate in the release checklist before changing visibility. Stop if you find prohibited data or an unresolved disclosure. The repository and approved source will be public alongside its history. [Release checklist](RELEASE_CHECKLIST.md)
2. **Reproduce the build locally.** Use Node.js 24.21.0 and run the commands below. Visit `http://127.0.0.1:4322/` and stop the preview with Ctrl+C when finished. To repeat the focused tests while the preview is running, run `PORTFOLIO_SKIP_VISUAL=1 npm test` from a second terminal.
   ```bash
   npm ci --engine-strict
   npm run check
   npm run build
   npm run preview -- --port 4322
   ```
3. **Stage, review, commit and push as the owner.** Confirm the checkout is on `main`. Stage the audited files below only after reviewing them. Check the index for unexpected files and review the actual staged diff before committing. The whitespace check excludes the preserved phase reports because their opening metadata uses Markdown hard breaks. Keep ignored local material and generated output out of the commit.
   ```bash
   git branch --show-current
   git add -- .gitignore AGENTS.md README.md CHANGELOG.md UPDATE_GUIDE.md astro.config.mjs package.json package-lock.json tsconfig.json src public docs tests .github/workflows/deploy.yml
   git diff --cached --name-status
   git diff --cached --check -- . ':(exclude)docs/PHASE_0[2-5]_REPORT.md'
   git diff --cached
   git commit -m "Prepare portfolio for manual GitHub Pages publication"
   git push origin main
   ```
4. **Make the existing repository public after the checks pass.** In `KSR2001/ksr2001.github.io`, verify the approved commit is on the default branch `main`. If the repository is private, open **Settings → General → Danger Zone → Change visibility** and choose **Public**. [GitHub repository visibility documentation](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility)
5. **Select the Pages source.** Open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**. [GitHub Pages source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
6. **Dispatch and verify.** Open **Actions → Publish portfolio to GitHub Pages → Run workflow**, select **main**, and click **Run workflow**. After the build and deploy jobs succeed, visit `https://ksr2001.github.io` and verify the homepage and its key interactions. Repeat the manual dispatch for later approved releases. [GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

This preparation staged zero files, created zero commits and repositories, and pushed nothing. Repository visibility and Pages settings were left untouched. No public deployment was performed.
