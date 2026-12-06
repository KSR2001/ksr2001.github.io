# Kuldeep Singh — Professional Portfolio

A portfolio of engineering projects and independent research for recruiters, engineering managers, research institutions, PhD supervisors and professional contacts. It covers cybersecurity and critical infrastructure, aerospace and satellite systems, AI and machine learning, geospatial data science, digital twins and IoT, and software engineering.

The approved public profile includes Kuldeep Singh’s name, professional photograph and Münster, Germany (Münster, Deutschland). LinkedIn is the professional contact channel. The GitHub profile and approved public project links support the technical portfolio.

## Development status

The stable site uses the Phase 5 implementation. It has ten sections, four palettes and stable links including `/#experience`, `/#projects` and `/#research`. The owner interrupted the Phase 6 content migration and paused further development for publication. The Version 10 prototype remains the visual reference. [Reference baseline](docs/REFERENCE_BASELINE.md) · [Phase 5 report](docs/PHASE_05_REPORT.md)

The implementation uses Astro 7.4.14, TypeScript, native CSS, JavaScript, SVG and Canvas. Playwright covers local browser verification.

## Run locally

Use Node.js 22.23.4 or newer and npm 9.6.5 or newer. Phase 5 was verified on Ubuntu with Node.js 24.21.0 and npm 11.19.0.

```bash
npm ci
npm run dev
```

Open [http://127.0.0.1:4321/](http://127.0.0.1:4321/). If Astro reports that a development server is already running, open the URL in its message. Use `npm run dev:status` from this repository to inspect a managed background server. To start one intentionally, run `npm run dev -- --background`.

To restart a managed development server, run `npm run dev:stop` followed by `npm run dev`. For a foreground dev server, press Ctrl+C in the terminal that started it, then rerun `npm run dev`. If the port is occupied by a different service, use a free loopback port such as `npm run dev -- --port 4331`. [Astro server commands](https://docs.astro.build/en/reference/cli-reference/#common-subcommands)

```bash
npm run check
npm run build
npm run preview -- --port 4322
```

Open [http://127.0.0.1:4322/](http://127.0.0.1:4322/) for production preview. Press Ctrl+C to stop a foreground preview. For an explicitly backgrounded preview from this project, use `ASTRO_TELEMETRY_DISABLED=1 npx astro preview status` and `ASTRO_TELEMETRY_DISABLED=1 npx astro preview stop`.

The Ubuntu npm scripts set `ASTRO_TELEMETRY_DISABLED=1` for dev, build, preview, check and development-server management. The inline assignment uses a POSIX shell. On native Windows use WSL or set the variable in the local shell before directly running Astro. The separate `npx astro telemetry disable` command changes telemetry preferences for the current CLI user. Visitor tracking is excluded under the [privacy policy](docs/PRIVACY_POLICY.md). [Astro telemetry documentation](https://docs.astro.build/en/reference/cli-reference/#astro-telemetry)

To reproduce the browser suite, install the Playwright Chromium headless shell with `npx playwright install chromium --only-shell` if needed. With preview running on port 4322, run `PORTFOLIO_SKIP_VISUAL=1 npm test` from a second terminal for the functional checks. Plain `npm test` also compares against the external Version 10 HTML when it is available and writes screenshots under `test-results/phase-05/`. [Testing plan](docs/TESTING_PLAN.md)

## Publish to GitHub Pages

The existing `KSR2001/ksr2001.github.io` repository is the sole publication repository. The production URL is `https://ksr2001.github.io`. Making the repository public exposes its source and Git history. The owner reviews those materials and performs all Git writes, visibility changes, Pages setup and manual dispatch. The workflow at `.github/workflows/deploy.yml` builds from the lockfile and publishes only `dist/`. [Release checklist](docs/RELEASE_CHECKLIST.md) · [Manual publication instructions](docs/FINAL_SECURITY_REPORT.md#manual-publication)

| Topic | Documentation |
| --- | --- |
| Scope and progress | [Roadmap](docs/DEVELOPMENT_ROADMAP.md) · [Phase 2 report](docs/PHASE_02_REPORT.md) · [Phase 3 report](docs/PHASE_03_REPORT.md) · [Phase 4 report](docs/PHASE_04_REPORT.md) · [Phase 5 report](docs/PHASE_05_REPORT.md) · [Changelog](CHANGELOG.md) |
| Design and behaviour | [Requirements](docs/REQUIREMENTS.md) · [Design system](docs/DESIGN_SYSTEM.md) |
| Maintenance | [Update guide](UPDATE_GUIDE.md) · [Architecture](docs/ARCHITECTURE.md) |
| Governance | [Agent instructions](AGENTS.md) · [Content policy](docs/CONTENT_POLICY.md) · [Internal privacy policy](docs/PRIVACY_POLICY.md) |
| Verification and publication | [Testing plan](docs/TESTING_PLAN.md) · [Release checklist](docs/RELEASE_CHECKLIST.md) · [Final security report](docs/FINAL_SECURITY_REPORT.md) |
