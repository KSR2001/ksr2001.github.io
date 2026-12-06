# Phase 3 Completion Report

**Status — PASS WITH LIMITATIONS**  
**Date — 2026-12-05**

The approved Version 10 portfolio runs locally as a static Astro site. Type checks, production build, local development and preview, and the Chromium suite passed. Browser evidence covers Chromium. Actual video playback and release-level audits remain open.

## Environment and dependencies

| Item | Verified result |
| --- | --- |
| Repository | `KSR2001/ksr2001.github.io`, branch `main`. Both configured origin URLs matched the expected repository. Effective Git identity used GitHub noreply. |
| Toolchain | Git 2.53.0, Node.js 24.21.0, npm 11.19.0. |
| Astro | 7.4.14, the stable version published as `latest` by the official npm registry when checked. Its engine requires Node.js 22.23.4 or newer and npm 9.6.5 or newer. [Official installation guide](https://docs.astro.build/en/install-and-setup/) · [Selected release](https://github.com/withastro/astro/releases/tag/astro%407.4.14) |
| Type checking | TypeScript 6.0.3 and `@astrojs/check` 0.9.12. The checker accepts TypeScript 6, and the installed Node.js version meets both package requirements. |
| Browser tooling | Playwright 1.65.2 with project-local Chromium headless shell 159.0.8154.6 in an ignored directory. Chromium was selected to run repeatable functional tests and screenshot comparisons without using a personal browser profile. |
| Installation | All four direct dependencies are pinned and recorded in npm lockfile version 3. Installation succeeded with engine enforcement. Registry tarballs in the lockfile use the official npm registry and have integrity hashes. |
| Local network | Default sandbox denied loopback binding. Approved execution ran the development server and preview on loopback only. No local deployment workflows were present. |

## Reference and existing work

The original external `../portfolio_reference/portfolio-v10.html` measured **102582 bytes** before and after Phase 3. Its before and after SHA-256 values were both **`5899eb8dc78517c6a65d496c8606c69e54dae1e4d7fe80354fe41c2957070bff`**. Source inspection covered the shell, stylesheet, portraits and all three original script blocks. The standalone document remains independently available outside the repository. The historical [Phase 2 report](PHASE_02_REPORT.md) was preserved byte for byte.

## Architecture and files

| Created | Files and responsibilities |
| --- | --- |
| Project tooling | `astro.config.mjs`, `package.json`, `package-lock.json`, `tsconfig.json`. Static output for the user-level site, loopback development, and no repository base path. |
| Astro page and layout | `src/pages/index.astro`, `src/layouts/MainLayout.astro`. The built page contains the full default-language portfolio. The layout loads global CSS and starts the client functionality in a stable order. |
| Components | `src/components/Header.astro`, `Journey.astro`, and `DetailDialog.astro` within the same directory. |
| Data and config | `src/data/portfolio.js`, `src/config/appearance.ts`, `src/config/galaxy.ts`. Preserve the source records and centralise appearance settings. |
| Transitional views | `src/views/sections.js`, `portfolio.js`, `footer.js`, and `graphics.js`. Shared templates serve build-time and client-side rendering. They retain the source sections, project and research dialogs, and SVG graphics. |
| Interactive modules | `src/scripts/portfolio.js`, `journey.ts`, `galaxy.ts`, and `video.ts`. These manage browser state, scroll progress, canvas drawing, and the conditional player lifecycle. |
| CSS and portraits | `src/styles/portfolio.css` preserves the original stylesheet and cascade. `public/assets/profile/brand.webp` and `portrait.webp` are the original embedded derivatives, extracted byte for byte. |
| Tests and reporting | `tests/portfolio.test.mjs` and this report. |

Updated `.gitignore`, `README.md`, `CHANGELOG.md`, `UPDATE_GUIDE.md`, `docs/ARCHITECTURE.md`, `docs/TESTING_PLAN.md` and `docs/DEVELOPMENT_ROADMAP.md`. The remaining Phase 2 documents were preserved. Generated assets, local tools, logs and screenshots are ignored.

The initial Astro shell and shared views preserve the source markup while making the default content available in static HTML. The temporary JavaScript templates and combined data collection remain straightforward to trace back to Version 10. Further decomposition, typed content schemas, separate translation resources, case-study pages and blog content are later-phase work. [Architecture](ARCHITECTURE.md)

## Content inventory and reconciliations

| Inventory | Verified |
| --- | --- |
| Sections and expertise | 10 sections with the original anchors and 6 expertise categories. The clickable full-name brand and both portraits were preserved. |
| Experience and education | 6 roles with approved explicit durations and employment labels, 2 degrees, and 3 language rows in German, English, Hindi order. |
| Projects | 11 projects with Version 10 titles, IDs, order, artwork, categories and tags. The All view and six filters are present. Technical links follow the source, and the restricted BSI project exposes no repository link. |
| Research, training and events | 3 independent, non-peer-reviewed manuscripts, 2 training entries with CPTS at 40%, and 5 events with inline On-Site / Vor Ort. |
| Blog and contact | Bilingual blog empty state and Connect. LinkedIn is the sole contact action. |

- The homepage now displays `≈ 1,7` for the overall master’s grade and clarifies the thesis grade wording. The bachelor’s grade is labelled as a German equivalent. The approved numeric grades, ECTS, CGPA, silver medal and university rank are retained.
- The English thesis role and the university name in both English lab entries use the approved wording. Dates keep their compact month/year formatting and German experience copy remains available.
- The language switch updates document language, title, descriptive metadata and functional labels. Shared research titles, specialty labels, and intentional design eyebrows retain Version 10 wording. Complete bilingual copy review is deferred.
- A future YouTube player requires a trusted visitor click after the bilingual connection disclosure. Opening project information or a video dialog creates no remote frame. All 11 records currently have no video configuration.

## Build and visual verification

| Check | Result |
| --- | --- |
| `npm run check` | 0 errors, 0 warnings, 0 hints. |
| `npm run dev` | HTTP 200 on `http://127.0.0.1:4321/`. Chromium also verified the section count, project cards and live language switching in development. |
| `npm run build` | Succeeded, with `dist/index.html` and **126088 bytes** across five files. |
| Generated assets | `index.html`, one client JavaScript bundle, one global CSS file, and the two WebP portraits. |
| `npm run preview -- --port 4322` | HTTP 200 on `http://127.0.0.1:4322/`. |
| `npm test` | 4 Playwright-backed Node test cases passed in Chromium, including both language states, all 32 appearance combinations and visual captures. |

Chromium screenshots compared the verified reference and production preview at 1920 × 1080, 1440 × 900, 1280 × 800, 1024 × 768, 768 × 1024, and 390 × 844. Reduced motion and temporary canvas hiding made captures repeatable. The suite captured 44 screenshots, or 22 pairs, under `test-results/phase-03/`. It captured Home at all six sizes and the appearance panel, Expertise, Experience, Education, Projects Lab, Research, Events and Connect at 1440 and 390 pixels. The same directory contains `geometry.json`.

Measured positions and dimensions of the header, navigator, homepage, stat bar and sampled sections matched the reference at all six viewports. Eight pairs matched pixel for pixel under the capture conditions. The largest changed-pixel share was 1.99% in the 390 × 844 Experience capture, where the approved role and organisation text differs. Grade wording and accessible control names are intentional deviations. No additional Chromium layout discrepancy was identified in the captures. This evidence does not establish parity in Firefox or WebKit.

## Functional verification

| Scope | Chromium result |
| --- | --- |
| Appearance and language | Tested all 8 palettes × 2 modes × 2 galaxy states, exact accent tokens, reset, both interface languages, no preference storage with the approved settings, locale-aware document labels, and filter/scroll continuity during the language switch. |
| Navigation and responsive behaviour | Verified all anchors in order, desktop progress at top, middle and bottom, remaining percentage, current/passed state, Up next, brand/Home, and compact navigator and header interactions. No horizontal overflow at the six capture viewports. |
| Projects and dialogs | Verified each category count and All, original project order, project and research details, expertise-to-project and filter paths, native Escape, focus restoration, restricted-link exclusion, and hidden video actions. |
| Canvas and SVG | Verified both globe labels, reduced-motion orbit handling, no-motion galaxy state, shooting stars, mobile density and canvas resize at 699 and 700 pixels, and pause/resume on a simulated document visibility change. |
| Browser console | No uncaught application errors or console errors in the browser suite. No requests to third-party origins were observed during the exercised flows. |
| Deferred | Live public/unlisted YouTube and local MP4/WebM playback, Firefox/WebKit verification, device and assistive-technology testing, Lighthouse and release-level link validation. |

## Security and privacy

- Official `npm audit` reported **0 advisories** at all severities for the installed lockfile. No dependency remediation was needed.
- Production HTML contains no external script or image requests, media frames, contact forms, email or telephone links. Outbound links are validated as HTTPS with no userinfo, and project links are limited to repository slugs under the approved GitHub profile. Browser tests blocked and recorded off-origin resource requests, and none occurred.
- Source and build inspections found no common credential or personal contact patterns, machine-specific paths, analytics signatures, private CVs, transcripts, certificates, restricted research documents, or private repository contents. The two WebP portraits contain no EXIF, XMP or ICC metadata chunks. They are the only media assets in the local build.
- The transitional renderers use trusted repository copy and escaped dynamic values. The conditional media boundary validates the identifier or local path and removes remote frames or releases local video on close. Owner-approved media is needed to exercise actual playback.
- Repository visibility, GitHub Pages settings, approved outbound destination reachability, the full history and security audits, and applicable German publication obligations remain release gates. [Release checklist](RELEASE_CHECKLIST.md)

## Git, publication and owner review

The initial worktree contained the README modification and 13 untracked Phase 2 documents. The final worktree includes the local implementation and Phase 3 documentation. Files staged — 0. Commits — 0. Pushes — 0. Repository visibility changed — No. Public deployment — No.

Run `npm ci` if dependencies are missing, then `npm run dev` and open [http://127.0.0.1:4321/](http://127.0.0.1:4321/). To review production output, stop dev and run `npm run build` followed by `npm run preview`. For the browser suite, run `npm run preview -- --port 4322` after building, then `npm test` in a second terminal.

Review the grade and employment wording, both portraits, desktop and mobile navigation, and the filter and dialog interactions in English and German. The implementation is ready for **Phase 4 approval**. No owner input blocks local review. Publication and Phase 4 require their own approvals. Work stops at Phase 3.
