# Portfolio development instructions

## Scope and approvals

- Work only on the owner-authorised task and files. Phase 6 was interrupted and subsequent development phases are cancelled or postponed. The current task ends with local publication preparation. Read the [roadmap](docs/DEVELOPMENT_ROADMAP.md) and [requirements](docs/REQUIREMENTS.md) before any further authorised maintenance.
- Verify the worktree, branch, expected Git remote, effective Git identity and the external [Version 10 baseline](docs/REFERENCE_BASELINE.md) before migration. Preserve user changes. If the reference is missing or its checksum differs, stop at the reference gate and report the discrepancy.
- Preserve the approved design, section order, portraits, styling, responsiveness, themes, animations and interactions. Document source and brief differences for the owner. Apply the privacy rules to conflicting content. Obtain explicit owner approval for visual changes or unresolved content decisions before implementing them.
- Follow the 2026-12-06 [appearance amendment](docs/REQUIREMENTS.md#appearance-and-navigation). The current site uses Aerospace Blue, Emerald Intelligence, Quantum Violet and Executive Gold. Preserve the eight-theme reference and historical reports.
- Maintain section IDs, order and navigation labels through `src/config/navigation.ts`. Preserve existing public fragments and use native same-page links. Keep scroll and section state in the browser.

## Content, privacy and security

- Use verified, owner-approved facts and public links. Distinguish practical work, research interests, training and ongoing learning. Keep English and German complete and in sync. Keep LinkedIn as the sole professional contact channel and GitHub as a technical portfolio link.
- Follow the [content policy](docs/CONTENT_POLICY.md) and [internal privacy policy](docs/PRIVACY_POLICY.md) across source, docs, assets, generated files, Git history, commit metadata and CI logs. Redact findings. Keep private research, restricted BSI material and the prototype outside tracked content. Access only the authorised repository and reference. Keep credentials and unrelated directories outside the task.
- Use validated typed content, plain-text rendering by default, safe external URLs and escaped dynamic output. Load third-party video only after an explicit visitor action. Keep analytics and tracking out. Introduce dependencies or architecture beyond the agreed stack only with approval.
- Use the active content and configuration files in the [owner update guide](UPDATE_GUIDE.md). Preserve fresh-load defaults and session continuity.

## Git, testing and phase reporting

- All Git writes are permanently owner-only, including staging, commits, pushes, branch creation or merging, tags, releases, identity changes and history rewriting. Repository creation, renaming, visibility changes, Pages activation, manual workflow dispatch and public deployment are also owner-only. Agents may inspect Git and suggest commands. Agents must keep these restrictions across scripts, APIs, GitHub CLI and Actions.
- Use the existing `KSR2001/ksr2001.github.io` repository and root URL `https://ksr2001.github.io`. The two-repository plan is cancelled. The owner makes the existing repository public after reviewing the source, Git history and remote material for public exposure. The manually dispatched Pages workflow publishes only the generated `dist/` directory.
- Run the checks appropriate to the authorised task and record the results and limitations. Preserve historical phase reports. Follow the [release checklist](docs/RELEASE_CHECKLIST.md) and [manual publication instructions](docs/FINAL_SECURITY_REPORT.md#manual-publication). The owner reviews the German legal publication gate before changing visibility or publishing.
