# Portfolio design system

The approved design blends aerospace and cybersecurity mission-control graphics, a professional research portfolio and an interactive engineering lab. Preserve its typography, spacing, hierarchy, portrait placement, cards, buttons, responsive layout and motion. The values below come from the verified [Version 10 source](REFERENCE_BASELINE.md).

## Colour and appearance

The owner approved four production palettes on 2026-12-06. Version 10 originally shipped with eight. Its historical inventory remains in the [reference baseline](REFERENCE_BASELINE.md).

The root uses `data-palette` and `data-theme`. Aerospace Blue is the CSS base at `:root` and `html[data-theme=light]`. The other palettes override the nine colour tokens using paired palette/mode selectors. `--bg` is the canvas base, `--surface` is the panel background, `--surface2` is the secondary fill, `--text` and `--muted` are text roles, `--line` is the border, `--cyan` is the primary accent, `--green` is the secondary accent and `--accentbg` is the tinted fill. The two accent names denote roles across all palettes.

| Palette | Mode | `--bg` | `--surface` | `--surface2` | `--text` | `--muted` | `--line` | `--cyan` | `--green` | `--accentbg` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Aerospace Blue | dark | `#08111f` | `#101e30` | `#14253b` | `#edf5ff` | `#a9bacd` | `#26394f` | `#67dcf8` | `#61e5b3` | `#132f43` |
| Aerospace Blue | light | `#f4f7fb` | `#fff` | `#e8eff7` | `#102039` | `#455b72` | `#cedbe9` | `#006d99` | `#067451` | `#dceef6` |
| Emerald Intelligence | dark | `#0a1616` | `#122321` | `#19312c` | `#eaf7f1` | `#acc5ba` | `#29443b` | `#70e3b2` | `#8ce5a2` | `#17372c` |
| Emerald Intelligence | light | `#f1f7f3` | `#ffffff` | `#e4efe8` | `#142c23` | `#456256` | `#cadfd2` | `#076b50` | `#176d35` | `#d8eee2` |
| Quantum Violet | dark | `#12101d` | `#1e192c` | `#2b233c` | `#f5efff` | `#c4b8d7` | `#3c3153` | `#c5a5ff` | `#7ce0b1` | `#322448` |
| Quantum Violet | light | `#f8f5fc` | `#ffffff` | `#eee8f7` | `#2d1f42` | `#615473` | `#ded3ee` | `#6940a8` | `#08764a` | `#ede2fc` |
| Executive Gold | dark | `#171512` | `#24211c` | `#302b23` | `#faf3e6` | `#c9bba5` | `#443b2e` | `#f2c579` | `#8cdea5` | `#3a2c19` |
| Executive Gold | light | `#faf6ee` | `#fffefa` | `#f1e9db` | `#302418` | `#665641` | `#e1d4be` | `#8c5412` | `#236c3b` | `#f4e4c9` |

| Palette | Source ID | Menu swatch |
| --- | --- | --- |
| Aerospace Blue | `blue` | `#67dcf8` |
| Emerald Intelligence | `emerald` | `#70e3b2` |
| Quantum Violet | `violet` | `#c8abff` |
| Executive Gold | `amber` | `#f3c878` |

Quantum Violet and Executive Gold intentionally record the source’s separate swatch values and dark accents. Shared `--shadow` is `0 20px 70px #0003` in dark mode and `0 18px 55px #18385612` in light mode. Native `color-scheme` follows mode. The LinkedIn button uses `#0a66c2` and hover `#084e96`, with white text. Light mode also uses white text on primary action and pressed filter accents.

The appearance panel offers the palette, light/dark mode and galaxy independently. `src/config/appearance.json` sets the approved defaults of `blue`, `dark`, `en`, and `galaxyEnabledByDefault: true`, with both persistence settings false. The panel reset restores palette, mode and galaxy while preserving language. Four palettes yield eight palette/mode pairs, 16 appearances and 32 appearance-and-language cases.

## Stylesheet organisation

`src/styles/portfolio.css` loads shared `tokens.css`, palette values in `themes.css`, layout and responsive cascade in `global.css`, the menu in `appearance.css` and both animation systems in `animations.css`. Shared tokens preserve the baseline font stacks, heading scale, body leading, spacing, radii, focus ring, surfaces, z-index layers and motion timings. Section and header breakpoints remain adjacent to their layout rules. The appearance disclosure shows a checkmark and pressed state for the selected palette and mode.

## Typography, layout and components

| Element | Source convention |
| --- | --- |
| Typography | Body `16px/1.65` in system UI, Apple system, BlinkMacSystemFont, Segoe UI and sans-serif. Monospace utility/eyebrow uses UI monospace, SFMono-Regular, Consolas. Eyebrows are 11px, uppercase, `.14em` tracking, weight 750. |
| Headings | Global H1 `clamp(46px,6.1vw,86px)`, weight 770, line height 1.04, `-.07em` tracking. Identity H1 `clamp(42px,5.3vw,76px)`, then `clamp(41px,10vw,54px)` at 650px and below. H2 `clamp(29px,4vw,47px)`, line height 1.16. H3 is 20px with line height 1.35. Dialog H2 is 32px. |
| Page frame | `.wrap` up to 1230px with 32px horizontal padding. Sections have 65px vertical padding, a 1px top rule and a 28px gap below section headings. Standard grid is three columns with 16px gaps. Sticky header uses 16px backdrop blur and a 90% background mix. |
| Header and portraits | Sticky header has 74px minimum height, 66px at 520px and below. Home brand uses the full name and 36px square portrait (32px at 520px and 28px at 350px). Intro portrait is square, width `clamp(84px,11vw,142px)` and 22px radius, with 96px width and 16px radius at 650px and below. |
| Hero and statistics | Hero columns are `1.18fr 1fr`, with 590px minimum height, 30px gap and `70px 0 42px` padding at wide widths. Status pill, identity, role, lead, city and action buttons precede the globe. Four outlined stat boxes share a 14px-radius bar. The BSI thesis grade is a subline of the master’s grade box. |
| Cards and buttons | 1px themed lines, 14px card corners, 21px standard card padding, 20px education and 17px event padding. Cards move up 3px on hover. Primary/default buttons use 8px corners, `11px 16px` padding and 2px upward hover motion. Accent focus outlines are usually 2px with a 5px offset. Forms of this component include pills, disclosure controls and text-action buttons. |
| Projects and research | SVG conceptual thumbnails have map, cube, chart, track, orbit and default network variants. Thumbnails are 160px high (150px at 520px), with 25px SVG grid spacing and unique pattern IDs. Tags wrap. Research cards pair accent numbers with status and a detail action. |
| Experience and events | Timeline has accent dots, two columns with 26px by 36px gaps and one column at 650px and below. Duration sits inline with dates. Employment is secondary-accent text below organisation. Event location and attendance share one line of text, with the approved separator and no badge. |
| Desktop navigator | `.journey-layout` caps at 1480px, with 24px left padding and a 208px sidebar. Sidebar is sticky at header height + 22px, with a 5px progress track, passed green dots, primary accent active state and neutral upcoming dots. `--journey-header` and `--journey-offset` initialise to 74px and 95px, and JS measures the actual scroll offset. |
| Dialogs and disclosures | Appearance panel is 300px wide, viewport-capped and scrollable. Native dialogs use `min(720px,calc(100% - 28px))`, an 88vh height cap, 16px radius, 28px padding and a `#0009` backdrop with 4px blur. Dedicated video frame is 16:9. Preserve keyboard focus cues and dismissal behaviour. |

## Responsive cascade

All width rules shown are inclusive unless noted. Later source rules control the overlapping header and event layouts.

| Boundary | Effective behaviour |
| --- | --- |
| 1279px | Sidebar becomes a sticky compact progress strip beneath the header. It shows current section and percent with a 3px track and expandable overlay. The desktop remaining-percent text is hidden in compact mode. |
| 1190px | Header links become a compact button-controlled menu with the full-name brand retained. This is the effective header breakpoint. |
| 1050px | Earlier header density/collapse and three-column event declarations remain in source. The later 1190px header and event auto-fit declarations govern their outcomes. |
| 850px | Main padding becomes 22px. Hero becomes one column with globe width capped at 520px. Standard grids and stat bar become two columns, and split columns stack. |
| Below 700px | Canvas mobile star cap applies via JavaScript. At 700px, the desktop star cap applies. |
| 650px | Experience timeline becomes one column and portrait/identity scale down. |
| 520px | Main and navigator padding become 16px, sections use 42px vertical padding, card/event grids become one column and Connect stacks. Four stats remain in a two-column grid. Appearance panel becomes fixed below the measured header. |
| 350px | Header brand becomes 15px and portrait 28px. |
| Reduced motion | CSS disables animation and transition and removes smooth scrolling. Canvas shows static stars when enabled. |

The effective event grid above 520px is `repeat(auto-fit,minmax(min(100%,200px),1fr))`.

The desktop navigator and both responsive breakpoints retain the approved placement and styling. In a short viewport, the expanded header and section lists scroll inside their own panels. Sticky-bar height contributes to scroll padding so section targets stay visible. The compact navigator provides section links in the document flow when scripts are disabled.

## Motion and galaxy configuration

The SVG globe uses a 500 × 450 viewBox, orbital groups rotating around (250, 225) at 24s and 34s (reverse), and theme-linked glow/grid/orbits. It includes `AI / ML`, `IT/OT Cybersecurity`, `GEO/ GIS/ AEROSPACE` and `DIGITAL TWINS` with a bilingual conceptual illustration caption. Project entry reveal fades and moves from 9px offset over 0.5s. The journey fill uses a 0.12s width transition.

| Galaxy setting | Approved value |
| --- | --- |
| `galaxyEnabledByDefault` in `appearance.json` | `true` |
| `starsPerMegapixel` | `155` |
| `maxStars` | `240` |
| `mobileMaxStars` | `85` |
| `shootingStarDelayMin` | `2800` ms |
| `shootingStarDelayMax` | `6800` ms |
| `lightOpacity` | `0.36` |
| `darkOpacity` | `0.85` |

The tuning values above live in `src/config/galaxy.json`. The fixed, assistive-technology-hidden canvas sits behind content and ignores pointer input. Its radial tint follows the theme. The engine caps pixel ratio at 2, floors the density at 45 stars before capping, and redraws animated frames around every 32ms. Dark mode uses white for most stars and accent for larger stars, while light mode uses the primary accent. Stars twinkle, themed meteors fade, and the canvas stops scheduling animated frames when hidden, disabled or reduced motion is requested. When 2D context is unavailable, the source hides the canvas control. The SVG globe has its own CSS animation and reduced-motion handling.

The canvas lifecycle starts at most one frame loop and cancels pending work when disabled or hidden. Language changes update labels without restarting the loop. Reduced motion keeps a static star field while CSS stops the satellite orbits and reveal animations.
