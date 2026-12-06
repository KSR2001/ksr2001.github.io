# Static architecture

## Current implementation

Astro 7.4.14 generates one static route at `/`. The user-level Pages canonical site is set in `astro.config.mjs`, and dev and preview bind to loopback. `MainLayout.astro` sets document defaults and imports the global Version 10 stylesheet. The header, section navigator and native detail dialog have their own Astro components. `index.astro` uses shared views to pre-render the default language’s full page and footer.

The shared JavaScript views retain the Version 10 markup and consume owner-approved records in `src/data/portfolio.js`. The client also uses these views for language switching, filters and detail content. Templates receive trusted project-local copy, escaped dynamic strings where required, and validated HTTPS destinations.

The 2026-12-06 appearance amendment limits production to four approved palettes. `src/config/appearance.json` owns the defaults and persistence settings. `src/config/appearance.ts` validates them and supplies the palette IDs, order and swatches. `src/config/galaxy.json` owns the tuning values, with validation in `src/config/galaxy.ts`. The Astro document, appearance disclosure and canvas start from these validated settings. `src/scripts/appearance.ts` handles session selections and reset. The canvas update uses one pending animation frame and suspends motion when hidden, disabled or reduced motion is requested.

The ordered CSS entry loads tokens, themes, global layout, appearance controls and animations. Responsive rules remain with the layout or control they affect. `GalaxyCanvas.astro` renders the decorative canvas, and `src/views/satellite.js` retains shared build-time and bilingual client-side access to the original SVG globe. Client initialisation registers navigation first, then portfolio and appearance controls, then the canvas.

The bilingual copy, collections and some DOM updates remain in the Phase 5 modules. The owner interrupted the Phase 6 extraction. The two WebP portrait derivatives are the only public media assets. The existing video controller has zero catalog sources.

## Section navigation

`src/config/navigation.ts` defines the approved section IDs, consecutive order, both labels and header inclusion. It validates IDs, order and labels. Astro uses it in `Header.astro` and `Journey.astro`. The shared views render sections in registry order, derive visible section numbers and fail a build if a registered renderer is missing or a renderer references an unregistered ID. The client also verifies that each mapped section target exists exactly once in the main content.

`src/scripts/navigation.ts` owns the two responsive disclosures, current section, progress and Up Next. `src/scripts/scroll-progress.ts` clamps page position to the scrollable range. The display is floored to whole percentages, with 100% within the last pixel or on a page that needs no scroll. A page at the top keeps Home current. The controller uses the last section crossed by a reading line 36 CSS pixels below the sticky header and any compact strip. The last section becomes current at the physical bottom. A visible explicit fragment target that was clamped by the bottom retains priority until the visitor scrolls again. Passed and upcoming states describe position only.

Native anchors handle link activation, direct URLs, refresh and Back/Forward. Scroll padding uses measured sticky heights with layout-appropriate CSS fallbacks. Passive scroll updates leave the URL and history alone. A registered expertise-to-project jump sets the native Projects Lab fragment and focuses the destination after applying the filter. Unrecognised fragments never become selectors or HTML.

The controller caches section positions and the scroll range. A shared `ResizeObserver` invalidates the cache for the header, strip, main content and individual sections. Viewport events invalidate the same cache. A passive scroll listener queues at most one navigation frame and updates DOM values only when the percentage or active section changes. Language switches update the existing links in place, replace the observed section nodes and restore the visitor's section and local offset within the new bounds. Appearance and galaxy logic remain independent from scroll scheduling.

In the compact layout, each disclosure can open from the keyboard, dismiss on Escape, and transfer focus to a visible control when the breakpoint changes. The skip link focuses main content. Accessible labels describe the current section, passed/upcoming positions and progress without a live region. With JavaScript disabled, the compact section links remain available in the document flow. [W3C scroll-padding technique](https://www.w3.org/WAI/WCAG22/Techniques/css/C43) · [W3C current-item technique](https://www.w3.org/WAI/WCAG21/Techniques/aria/ARIA26)

## Stack and postponed work

The site uses Astro, TypeScript, semantic HTML5, native CSS, client JavaScript, SVG and HTML Canvas. Playwright supports browser verification. The content extraction and Markdown or MDX work are postponed. Current maintenance uses the active files in the [owner update guide](../UPDATE_GUIDE.md).

## Rendering and interaction

- Astro renders the semantic shell and approved content at build time. Keep stable section IDs and pre-render default English content, with planned bilingual support for the single-page browsing experience. Establish language-specific metadata and indexable paths where appropriate during implementation, while keeping the main entry point and every fresh load’s configured English default.
- Use reusable shell, header/portrait, section navigator, section heading, card, action, tag, timeline, stat, progress, event and native dialog components. Reuse Version 10’s native CSS rules, cascade and variable model. Extract the SVG globe and conceptual project graphics with accessible labels and unique IDs. Avoid introducing a styling framework.
- Small client modules manage appearance, locale switching, project filter, related-project flow, dialogs and media lifecycle, section progress and galaxy. Keep state in memory under the approved defaults. Appearance reset reads config. Preserve anchor, current filter, focus and scroll during locale and theme changes. Measure sticky heights and batch scroll updates with animation frames.
- Keep the decorative canvas independent from content and input. Read typed settings at initialisation and resolve theme colours from CSS. Suspend animated rendering when hidden, disabled or reduced motion is requested. Preserve usable content while scripts and optional media load or if they fail.
- Pre-render approved Markdown/MDX case studies and posts. Projects can link to case studies from their detail view while preserving in-page Explore Project interactions. Long-form content and media are optional and omitted when absent.

## Postponed content and translation plan

| Planned path | Responsibility and model |
| --- | --- |
| `src/data/profile.json` | Name, approved portrait reference and alt treatment, introduction, availability, bilingual city and approved LinkedIn/GitHub links. Reference canonical education data for stats and use collection counts for published projects and manuscripts. |
| `src/data/expertise.json` | Stable ID, order, icon, EN/DE titles/descriptions and skill or interest tags. Project membership is determined from project category IDs. |
| `src/data/experience.json` | Stable ID, ordered roles, bilingual title and organisation labels, start/end month, explicit bilingual duration and employment, approved descriptions and optional project ID. |
| `src/data/education.json` | Degree titles and approved institutional display, date ranges, ECTS, canonical grade values with scale and approximate status, distinctions, completed coursework/thesis and approved certificate wording. |
| `src/data/languages.json` | Fixed-order language IDs, bilingual display names and a single canonical level per record, including the native-level translation key. |
| `src/data/projects.json` | Stable ID, display order, bilingual summary and detail, category references, technology labels, art key, restricted flag and optional cleared links, assets, case study slug and video. |
| `src/data/research.json` | Stable ID, order, title, bilingual summary/focus, publication status and optional explicitly approved public PDF and repository. |
| `src/data/certifications.json` | Approved title/source, status, progress 0–100 when applicable, canonical update date and translated details. |
| `src/data/events.json` | Organisation and event names, month/date, bilingual location, approved public URL and attendance enum. |
| `src/i18n/en.json`, `src/i18n/de.json` | Matching interface keys for navigation, buttons, labels, accessibility, statuses, empty states and metadata. Content fields are controlled in their domain collections. |
| `src/content/projects/`, `src/content/blog/` | Approved Markdown/MDX with stable slug, locale association and validated metadata. Configure routes when their phases are authorised. |

Build-time checks cover required locale fields, stable unique IDs/order, known categories, in-range values, valid months/explicit durations, references between collections and asset existence. Formats such as dates and grade punctuation may depend on locale and approved editorial guidance. Validate media as either an approved public/unlisted YouTube ID or an approved local MP4/WebM asset. Use typed DOM/text rendering, safe URL checks and reviewed Markdown features. Prevent unapproved raw HTML or remote providers from entering generated pages.

## Media and static publishing

Keep the approved local portrait and optional assets in a reviewable pipeline. The Watch Video control is data-driven and omitted when there is no approved video. On request, open a responsive dialog, indicate the source before external connection, support controls, accessible focus and full screen, and release playback resources on close. Introductory SVG and galaxy should work independently of project media.

Astro builds the site for `https://ksr2001.github.io` at the domain root. The existing `KSR2001/ksr2001.github.io` repository contains the source and a workflow that the owner dispatches manually. GitHub Pages receives only `dist/`. Treat the public repository, its history and all generated static data as accessible to visitors. [Privacy policy](PRIVACY_POLICY.md) · [Release checklist](RELEASE_CHECKLIST.md) · [Manual publication instructions](FINAL_SECURITY_REPORT.md#manual-publication)
