# Version 10 reference baseline

The approved interactive HTML is an external, read-only design reference at `../portfolio_reference/portfolio-v10.html`, relative to the repository root. Phase 2 resumed when the owner restored the file to that location.

| Property | Verified result |
| --- | --- |
| Version | 10 |
| Size | 102582 bytes |
| SHA-256 | `5899eb8dc78517c6a65d496c8606c69e54dae1e4d7fe80354fe41c2957070bff` |
| Integrity | Matched the owner’s expected size and checksum. |
| Source | 180 lines. One HTML shell, one inline CSS block, three inline script blocks and two embedded WebP portrait derivatives. |
| Inventory | 10 sections including Home, 8 palettes, 6 expertise categories, 6 experience entries, 2 degrees, 3 language rows, 11 projects, 3 manuscripts, 2 training entries and 5 events. |

## Extracted sections and UI

| Order | Anchor | Observed content and features |
| --- | --- | --- |
| 00 Home | `#home` | Availability pill, introductory identity and large portrait, approved city, Projects/Research jumps, LinkedIn, animated SVG globe and four stat boxes. Home is a hero div. |
| 01 Expertise | `#expertise` | Six domain buttons and dialogs with skills, related projects and a shortcut that filters and scrolls to the Projects Lab. |
| 02 Experience | `#experience` | Six jobs in approved order, timeline, duration alongside month range, employment beneath organisation and BSI related-project button. |
| 03 Education | `#education` | University of Münster and Amity University degree cards. Shared grade values, completed ECTS, bachelor’s CGPA and distinctions, plus German B1, English C1 and Hindi Native in that order. |
| 04 Projects Lab | `#projects` | All plus six domain filters, 11 projects, multi-category membership, SVG graphics, technology tags, Explore Project dialogs and configured repository links. |
| 05 Research | `#research` | Three literature-review cards with internal short labels, bilingual descriptions and overview dialogs. Independent and non-peer-reviewed. Public PDFs and links await approval. |
| 06 Certifications | `#training` | CPTS preparation at 40% with progressbar and update date of 5 December 2026. Completed Cisco Networking Academy Introduction to Cyber Security & IoT training, January 2021. |
| 07 Events | `#events` | CYSAT, AFCEA and Security Meetup in May 2026, European Defense Tech Hub in August 2026 and Berlin Security Conference in November 2026. Inline on-site attendance, bilingual location and external event links. |
| 08 Blog | `#blog` | Bilingual technical-blog intro and empty state. |
| 09 Connect | `#contact` | Bilingual invitation, Münster, Germany / Münster, Deutschland, and LinkedIn action. Footer also links to GitHub, LinkedIn and Back to top. |

## Projects in source order

Each row retains a source ID and source English card title so the migration can reconcile labels without conflating different projects. Each project has bilingual descriptions or copy, category IDs, tags and a conceptual graphic. The satellite description also mentions change detection. The IoT card’s subtitle identifies ESP32 and a 3D digital twin, and its description specifies CO₂ and temperature monitoring. The school card’s subtitle identifies vehicle and pedestrian simulation. The BSI project is restricted with an approved public-facing summary and materials-withheld notice.

| Source ID | English card title | Category IDs | Technology tags | Art |
| --- | --- | --- | --- | --- |
| `bhs` | Airport Baggage Handling System | cyber, ai, twin, space | Python, Unity, ML/DL, ICS/OT | network |
| `satellite` | Satellite Image Prediction | space, ai, gis | Deep Learning, Remote Sensing | map |
| `iot` | IoT Environmental Monitoring | twin, ai | ESP32, Unity, C# | cube |
| `tinysat` | TinySat | space, gis, twin | ESP32, IoT, Remote Sensing | orbit |
| `street` | GeoGami Street Morphology | gis, dev | QGIS, Python, NetworkX, OSMnx | map |
| `zebra` | Zebrafish Tracking | ai, dev | Computer Vision, Kalman Filter | track |
| `dashboard` | GeoGami Analytics Dashboard | gis, dev | R Shiny, R, JavaScript | chart |
| `school` | 3D School Environment | twin, dev | Unity, C#, NavMesh | cube |
| `breeze` | BreezePlan API | dev | Python, JavaScript, API | network |
| `spockly` | SPOCKLY Python | gis, dev | Blockly, Python, JavaScript | map |
| `racing` | Car Racing PyGame | dev | Python, PyGame | track |

Ten projects have a primary GitHub link assembled from a common profile base and repository slug. The IoT record adds a secondary digital twin repository link in its dialog. The BSI record has no repository link. The Phase 2 inspection counted configured destinations. Public availability and publication approval for individual destinations are release checks.

## Interaction and code inventory

| Area | Source behaviour and extraction points |
| --- | --- |
| Shell | HTML sets English, dark and blue. It provides the decorative canvas, skip link, full-name clickable brand with small portrait, header menus, navigator container, main, footer and a native detail dialog. WebP image derivatives are 128 × 128 and 480 × 480. |
| Rendering and bilingual content | `T(de,en)` creates language pairs. `tr` resolves a string or pair and `tx` resolves interface fragments. `render` changes the root language and title and regenerates header links, main and footer. The header language control toggles EN/DE in memory. Some labels are fixed strings. `esc` escapes HTML text/attribute characters and `link` adds new-tab isolation. |
| Data and reusable renderers | `profile` contains grades, language levels and CPTS progress/date. `cats`, `projects`, `papers`, `jobs` and `events` hold collections. `graphic`, `globe`, `head`, `tags`, `projectCards` and `attendanceLabel` render repeated patterns. `graphic` generates unique SVG pattern IDs. |
| Header and appearance | Brand and skip link target Home. Header navigation collapses and closes when a link is chosen. Appearance popover supports click-outside, Escape, selected state and focus on selection; palette, mode and galaxy have separate controls. Reset restores palette, mode and galaxy. Conditional local storage paths exist, with both persistence settings disabled. |
| Project and expertise flow | `updateFilter` matches category IDs and preserves selected state. `project`, `paper` and `category` share `show` and one native dialog. It supports focus on close control, native Escape, close button and outside-backdrop dismissal. Close clears contents and restores trigger focus when the trigger still exists. Expertise can reveal associated project details or close and jump to a filtered gallery. |
| Video scaffolding | `videoAvailable` validates an 11-character YouTube identifier or an MP4/WebM asset path under the video directory. `watchProject` opens a dedicated player dialog and `media` supports an embedded project-detail player with a separate YouTube load button. The YouTube embed uses the privacy-enhanced host. Dialog teardown pauses local video, drops the source and removes iframes. No project currently has a media record. |
| Progress navigator | The second script builds section links from Home plus header items, with English/German labels. It floors percent of scrollable distance, snaps to 100% within 2px of the end, calculates remaining percent, marks passed and active links, and offers Up next or Back to top. It measures sticky offsets and responds to scroll, resize, content mutations and header size. Compact mode expands, dismisses on outside click or Escape, and closes on link selection. |
| Galaxy | The third script maintains star/meteor state, theme colours, DPR-resized canvas, reduced-motion and tab visibility handling. It updates on language/theme changes and has a static reduced-motion option. Separate from the SVG orbital animation. |

## Themes, breakpoints and values

Aerospace Blue (`blue`), Emerald Intelligence (`emerald`), Quantum Violet (`violet`), Executive Gold (`amber`), Graphite Silver (`graphite`), Burgundy Rose (`burgundy`), Solar Copper (`copper`) and Arctic Teal (`teal`) each support dark and light with optional galaxy. The defaults are English, Aerospace Blue, dark and galaxy enabled. Appearance and language selections are session-only under the approved configuration.

CSS width breakpoints are 1279, 1190, 1050, 850, 650, 520 and 350 pixels. The galaxy mobile cap uses width below 700px. A separate CSS reduced-motion query also applies. Galaxy config in source has `enabledByDefault: true`, `starsPerMegapixel: 155`, `maxStars: 240`, `mobileMaxStars: 85`, `shootingStarDelayMin: 2800`, `shootingStarDelayMax: 6800`, `lightOpacity: 0.36` and `darkOpacity: 0.85`. [Exact tokens and effective cascade](DESIGN_SYSTEM.md)

## Differences for owner review

| Finding | Source evidence and decision needed |
| --- | --- |
| Project identifiers, titles and ordering | The source places IoT Environmental Monitoring third, before TinySat. The brief lists the corresponding ESP32 project sixth, and uses expanded titles for BHS, satellite, street morphology, IoT and school projects. Confirm which displayed titles and order carry forward. |
| Grade wording and format | The education card says the master’s grade is approximate. The homepage overall grade lacks the qualifier and its English thesis subline says “overall German Grade”. The English thesis detail uses 1.5 while the stat uses 1,5. Confirm final wording, punctuation and grade localisation while keeping the four-box layout. The English bachelor’s card uses “German grade” where the brief specifies a German equivalent. |
| Experience terminology and localisation | Dates in source are shared numeric month ranges. The English prototype uses German university naming in the two lab organisations and lower-case formatting in the thesis role and speciality. Confirm approved display strings against the brief. The underlying dates, durations, employment types and order agree. |
| Bilingual coverage | The English master’s coursework stat and German master’s stat use different scope wording. The nav and modal close labels and detail-loaded iframe title have fixed strings. The description metadata stays in English and some research titles, section eyebrows, labels and proper names are shared. Confirm intentional shared terms and complete functional localisation in the relevant phase. |
| Video notice and readiness | No project has a video record, so there is no visible Watch Video action. In the dedicated Watch Video path the explanatory text is shown alongside the iframe after its creation, whereas the detail path discloses the connection before loading. Future production requires an explanation before an external request and owner-approved assets. |

## Prototype limitations and migration risks

- HTML depends on JS to populate content. Its shared rendering function and mutation observers couple locale switching, section state and focus. Replacing the main subtree can change scroll position when translations differ in height. A related project can replace dialog content before the prior trigger is reusable. Preserve session state and explicitly test scroll and focus transitions.
- The native dialog has focus handling but no explicit accessible name linked to its dynamic title. The header disclosure has fewer dismissal controls than the progress navigator and appearance panel. Verify accessible naming, focus restoration, keyboard paths and clipped/overflow content in later browser testing.
- The overlapping responsive selectors depend on source order. The early event rule is superseded by auto-fit, then the narrow one-column rule. Moving rules or extracting components can alter cascade or scroll offsets. Confirm layout across boundaries and all themes, including accent contrast.
- The implementation uses string templates and `innerHTML`. Escaping text is present, while URL safety relies on trusted hard-coded destinations and media patterns. Migration must validate URLs and content separately and preserve only intentional trusted markup. Validate approved image types/metadata and video lifecycle. Avoid transfer of restricted source materials, private URLs or the full prototype.
- No standalone project routes, authored blog posts, optional project screenshots or separate architecture diagram assets are present. Current project graphics are conceptual SVGs. No configured media validates the video branches at runtime.
- The galaxy handles visibility explicitly. The globe animation is CSS-controlled with reduced-motion treatment and browser scheduling while hidden. Check rendering and resource use on real devices in later phases.
- Phase 2 inspected the source offline. Visual equivalence, browser behaviour, link reachability and legal obligations remain publication or implementation checks. [Testing plan](TESTING_PLAN.md) · [Release checklist](RELEASE_CHECKLIST.md)
