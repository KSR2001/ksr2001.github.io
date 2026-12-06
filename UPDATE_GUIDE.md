# Owner update guide

## Current implementation

The local site is runnable. Changes to approved facts, presentation, or media still follow owner approval and the project release gates.

| What to update | Current file | What it controls |
| --- | --- | --- |
| Palette, mode, language, initial galaxy state and persistence | `src/config/appearance.json` | Fresh-load defaults and preference persistence. The four approved palette IDs and swatches are defined in `src/config/appearance.ts`. |
| Galaxy tuning | `src/config/galaxy.json` | Star density and caps, shooting-star delay range, and light/dark opacities. |
| Structured Version 10 records | `src/data/portfolio.js` | Approved links, grades, language levels, training progress, expertise, the primary experience record, projects, research and events. Keep project IDs and order stable. |
| Navigation labels and order | `src/config/navigation.ts` | Stable IDs, English and German labels, section order and header inclusion. The sidebar, compact menu and Up Next use the same registry. |
| Bilingual interface and section copy | `src/views/sections.js`, `src/views/portfolio.js`, and the Astro shell components | Shared sections and dialogs, with some experience and education facts in the section renderer. Check both locales and any repeated summary facts after an edit. |
| Portraits | `public/assets/profile/` | The approved small header and larger introductory images extracted from Version 10. |

Use the [local commands](README.md#run-locally) to preview and verify changes. The implementation recognises approved YouTube IDs and local MP4/WebM files under `/assets/videos/`. No project has a media record. Add media only in an authorised phase.

### Change appearance defaults

Edit `src/config/appearance.json`, then build or preview a fresh page. The examples below show individual changes. The approved repository defaults are Aerospace Blue, dark mode, English, Galaxy On and both persistence settings false.

| Key | Example | Supported values and effect |
| --- | --- | --- |
| `defaultPalette` | `"blue"` → `"emerald"` | `blue`, `emerald`, `violet`, or `amber`. Set the fresh-load and Reset Appearance palette in one place. |
| `defaultMode` | `"dark"` → `"light"` | `dark` or `light`. The current palette keeps its original values for that mode. |
| `defaultLanguage` | `"en"` → `"de"` | `en` or `de`. Changes the initial page copy and document language. Reset Appearance leaves the visitor’s language choice in place. |
| `galaxyEnabledByDefault` | `true` → `false` | Boolean. Sets whether the background is visible on a fresh page and after Reset Appearance. |
| `rememberAppearance`, `rememberLanguage` | `false` | Booleans. Keep false under the approved fresh-load behaviour. |

### Tune the galaxy

Edit `src/config/galaxy.json`. Changes affect the native canvas after rebuilding. Appearance and language settings remain in the appearance file.

| Keys | Example | Supported values and effect |
| --- | --- | --- |
| `starsPerMegapixel` | `155` → `120` | Non-negative safe integer. Density scales with CSS viewport area. The existing 45-star minimum is still subject to the applicable cap. |
| `maxStars`, `mobileMaxStars` | `240`, `85` | Integers. Desktop cap is 0–10,000 and mobile cap is 0 to the desktop cap. The mobile cap applies below 700 CSS pixels. |
| `shootingStarDelayMin`, `shootingStarDelayMax` | `2800`, `6800` → `3500`, `8000` | Positive safe integers in milliseconds, with max at least min. Larger values mean fewer shooting stars. |
| `lightOpacity` | `0.36` → `0.28` | Number from 0 to 1. Multiplies the opacity of background stars in light mode. |
| `darkOpacity` | `0.85` → `0.70` | Number from 0 to 1. Multiplies the opacity of background stars in dark mode. |

Invalid values fail the build with the setting name. Test approved changes with `npm run check`, `npm run build` and a fresh preview in both languages.

### Maintain section navigation

- To change approved navigation wording, edit `label.en` and `label.de` independently in `src/config/navigation.ts`. For example, the Projects Lab record has `label: { en: 'Projects Lab', de: 'Projektlabor' }`. Section headings and paragraphs live in their section renderer.
- Preserve `id` values such as `projects`. An existing link such as `/#projects` works across both languages. The registry uses consecutive `order` values starting at zero. Home stays at zero and the header brand links to it.
- To add projects, experience entries, certifications or other content to an existing section, edit its approved content source. The controller measures updated heights automatically.
- To add an approved top-level section, add a unique URL-safe ID, its order, both navigation labels and its header flag to the registry. Add the matching renderer to `src/views/sections.js` and update the order of subsequent registry entries as necessary. The renderer must exist at build time. The shared section wrapper creates the anchor. Sidebar, compact menu and Up Next follow the registry automatically.
- Verify new content in both languages. Open and refresh the section fragment, scroll past it in both directions, and try the header link, sidebar link, Up Next and Back/Forward. At a phone width, open the compact menu, activate the destination and check that the heading appears below the sticky controls. Try Escape with keyboard focus in each menu.
- Run `npm run check` and `npm run build`. Start `npm run preview -- --port 4322` and run `npm test` in another terminal. Update the navigation inventory assertions in `tests/portfolio.test.mjs` when an approved section is added.

## Verify and publish updates

The owner interrupted the Phase 6 content migration. The current files above provide the data used by the build. When updating a professional fact, check the related summary and detail copy in both languages and review any changed links or media metadata. Run the local checks and review the generated files before publication.

The existing `KSR2001/ksr2001.github.io` repository serves `https://ksr2001.github.io` through GitHub Pages. Only the owner may stage, commit, push or dispatch the Pages workflow. The workflow runs on manual request from `main`. For the first release, review the entire repository and its history for public exposure before changing visibility. [Release checklist](docs/RELEASE_CHECKLIST.md) · [Manual publication instructions](docs/FINAL_SECURITY_REPORT.md#manual-publication)
