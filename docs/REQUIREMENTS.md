# Portfolio requirements

## Scope and precedence

The portfolio presents Kuldeep Singh’s engineering work and independent research to academic and industry audiences. Version 10 defines visual and interaction equivalence. Privacy requirements take precedence over conflicting source content. Resolve other [source and brief differences](REFERENCE_BASELINE.md) with the owner before changing the baseline. This document states future acceptance requirements.

## Appearance and navigation

**Owner-approved amendment, 2026-12-06.** Production supports Aerospace Blue (`blue`), Emerald Intelligence (`emerald`), Quantum Violet (`violet`) and Executive Gold (`amber`), in that order. The original eight-palette Version 10 reference remains the historical visual baseline.

- Preserve the aerospace and cybersecurity mission-control, premium professional research portfolio and interactive engineering laboratory concepts. Keep the approved typography, hierarchy, spacing, cards, portrait placements, header, button styling and mobile layout. Obtain owner approval for visual changes. [Design system](DESIGN_SYSTEM.md)
- A fresh load starts in German with Aerospace Blue, dark mode and galaxy enabled. The English language option remains available. Appearance and language persistence both default to false. The top-right menu independently controls the four palettes, light/dark mode and the galaxy. There are 8 palette/mode combinations, 16 appearance combinations and 32 appearance-and-language combinations. Reset reads the palette, mode and galaxy defaults and preserves the current language. Language, appearance and galaxy changes retain the visitor’s section and browsing context where possible.
- Keep the order below across body, section navigator and applicable header entries. Home is reached through the header brand with the professional portrait and full name, and through the section navigator. Preserve the larger introduction portrait.
- The typed section registry owns section order, bilingual navigation labels and stable IDs. Desktop navigation shows page position, remaining percentage, passed/current/upcoming sections, clickable anchors and Up Next. Compact navigation preserves the same order and the visible current section on smaller screens.
- Section links use native URL fragments. Keep headings visible below the sticky controls on link activation and allow Back/Forward navigation. Passive scrolling updates indicators without writing history. Language changes keep the current section where practical, and appearance changes preserve navigation state.
- Preserve the animated globe, including `IT/OT Cybersecurity` and `GEO/ GIS/ AEROSPACE`. Preserve theme-adaptive stars, twinkle, occasional shooting stars, light/dark brightness, lower mobile density, optional galaxy, reduced motion and canvas suspension when the page is hidden. Keep galaxy parameters editable through configuration. [Design system](DESIGN_SYSTEM.md)

| Order | English | German navigator | Anchor |
| --- | --- | --- | --- |
| 00 | Home | Startseite | `#home` |
| 01 | Expertise | Kompetenzen | `#expertise` |
| 02 | Experience | Erfahrung | `#experience` |
| 03 | Education | Ausbildung | `#education` |
| 04 | Certifications | Zertifikate | `#training` |
| 05 | Projects Lab | Projektlabor | `#projects` |
| 06 | Research | Forschung | `#research` |
| 07 | Events | Events | `#events` |
| 08 | Blog | Blog | `#blog` |
| 09 | Connect | Kontakt | `#contact` |

## Home, expertise and education

- Preserve the four homepage stat boxes. They show 120 completed master’s ECTS, the owner-confirmed final overall German master’s grade of 1,8 with the BSI thesis grade of 1,5 in the same box, 12 technical projects and three independent manuscripts.
- Preserve all six expertise cards, detail dialogs, tags, related project links and category shortcuts. The owner-approved maintenance update of 2026-12-19 sets their order to Cybersecurity, Agentic AI & Machine Learning, Aerospace & Geospatial Data Science, Cloud Technology & DevSecOps, Digital Twins & IoT, and Software Engineering & Project Management. The aerospace and geospatial project, research and event memberships are combined in one category. Distinguish skills covered in coursework from applied projects and research. Each expertise dialog links related training overviews and available certificate evidence; returning from the evidence viewer restores the selected expertise dialog and focus to the originating action.
- Keep the University of Münster M.Sc. in Geoinformatics and Spatial Data Science, completed coursework and thesis, 1,8 overall and 1,5 for the thesis. Keep the Amity University Bachelor of Computer Applications, 8.97/10 Indian CGPA, 1,6 German equivalent and the silver medal for ranking second in academic performance. Claim issuance of official certificates only with owner confirmation.
- Both degree cards link to their academic overviews and approved programme websites. Use the owner-supplied historical coursework. The master’s overview has four semesters totaling 120 ECTS, and the bachelor’s overview has six semesters.
- Preserve language proficiency order and use a single editable level record per language across interfaces.

| English | Deutsch |
| --- | --- |
| German — B1. Currently enrolled in a B2 course. | Deutsch — B1. Derzeit in einem B2-Kurs eingeschrieben. |
| English — C1 | Englisch — C1 |
| Hindi — Native | Hindi — Muttersprache |

## Experience

Keep the six entries in this order. The date range and explicit, localisable duration share a line. The employment type sits below the organisation in the theme’s secondary accent. Use approved bilingual titles, descriptions, organisation display and labels. Keep month ranges and stated durations as separate data.

| Position | Organisation | Period | Duration (EN / DE) | Employment type (EN / DE) |
| --- | --- | --- | --- | --- |
| Master’s Thesis Researcher – ICS/OT Cybersecurity & ML | BSI, Bonn | January 2026 – July 2026 | 6 Months / 6 Monate | Thesis \| Full-Time / Masterarbeit \| Vollzeit |
| Student Research Assistant (Geospatial Data Science) | Spatial Intelligence Lab, University of Münster | October 2025 – September 2026 | 1 Year / 1 Jahr | Part-Time / Teilzeit |
| Geospatial Data Analyst | Spatial Intelligence Lab, University of Münster | April 2025 – September 2025 | 6 Months / 6 Monate | Internship \| Full-Time / Praktikum \| Vollzeit |
| Programming Tutor | ZugZwang Academy | April 2023 – March 2024 | 1 Year / 1 Jahr | Part-Time / Teilzeit |
| Web Developer | Bhawani Bhog Private Limited | January 2023 – July 2023 | 6 Months / 6 Monate | Internship \| Full-Time / Praktikum \| Vollzeit |
| SEO - Digital Marketing Specialist | Educart | May 2022 – January 2024 | 1 Year 8 Months / 1 Jahr 8 Monate | Internship & Freelancing \| Part-Time / Praktikum & Freelancing \| Teilzeit |

## Projects Lab

The portfolio contains the following 12 projects. The [baseline](REFERENCE_BASELINE.md) records prototype display names and ordering where they differ.

1. Airport Baggage Handling System — Cybersecurity Digital Twin.
2. Satellite Image Prediction and Change Detection.
3. TinySat.
4. GeoGami QGIS Street Morphology.
5. Zebrafish Tracking.
6. ESP32 CO₂ and Temperature Monitoring Digital Twin.
7. 3D Spatial Interpolation Digital Twin.
8. GeoGami Analytics Dashboard.
9. School Environment Vehicle and Pedestrian Simulation.
10. BreezePlan API.
11. SPOCKLY Python.
12. Car Racing PyGame.

Preserve approved descriptions, categories, technology labels, filters (All plus the six expertise domains), multi-category membership, Explore Project dialogs, related-project entry points and approved public links. Support optional screenshots, architecture diagrams, separate case study routes and videos without requiring component edits for each item. Restricted projects show approved summaries and withheld-material notices.

Watch Video appears only for an explicitly approved and configured source. Support Google Drive, public or unlisted YouTube, and local MP4 or WebM, with a responsive in-page modal, playback controls, full screen, keyboard access, Escape, focus management and teardown on close. Load the player only on Watch Video and identify the provider. Explain the third-party connection in the video privacy notice. See the [internal privacy policy](PRIVACY_POLICY.md) and [testing plan](TESTING_PLAN.md).

## Research, training, events and blog

- Preserve the research overview cards and dialogs for **AI-Driven Multimodal Anomaly Detection for Space Systems**, **AI-Enabled Space Situational Awareness**, and **Resilient Architectures for LEO Mega-Constellations**. Identify them as independent, non-peer-reviewed manuscripts. Publish only cleared PDFs or public links.
- Present independent manuscripts and degree coursework in the bilingual Research Library, with category filters, review status, accurate attribution and related portfolio entries. Keep a Published Papers filter for verified formal publications. Open approved, byte-identical originals in a same-origin viewer that loads on visitor action, supports keyboard and mobile use, and releases document resources on close.
- Keep Hack The Box CPTS preparation at 40% and show its in-progress status. Preserve completed Cisco Networking Academy training as training. Maintain progress in central content and distinguish completed courses, earned credentials, preparation and future goals.
- The owner-approved featured training order is Hack The Box CPTS, Google Cybersecurity Professional Certificate, Microsoft Cybersecurity Analyst Professional Certificate, AWS Cloud Technology Consultant Professional Certificate, Google Project Management Professional Certificate and Google AI Essentials Certificate. The five Coursera records use complete, unedited on-demand PNG evidence and omit completion dates from their cards and course overviews. Their course overviews include the ordered module titles as printed on the certificate, with German translations in the German interface. All learning overviews use the owner's first-person voice, with detailed bilingual skills and curriculum grounded in available evidence and the official provider listings. Remaining training follows its existing order.
- Preserve CYSAT (Paris, France), AFCEA (Bonn, Germany), Security Meetup (Bonn, Germany), European Defense Tech Hub (Berlin, Germany) and Berlin Security Conference (Berlin, Germany). All five were on-site. Render attendance inline, e.g. `Paris, France | On-Site` or `Paris, Frankreich | Vor Ort`, and use `Deutschland` in German entries for German cities. Support on-site, online and hybrid for future events.
- Ground bilingual event overviews in dated primary sources. Describe the public programme and professional relevance without inferring which sessions the owner attended or claiming any speaker or organiser role.
- Keep the blog and its bilingual empty state until approved articles are ready. Support Markdown or MDX posts on the approved technical subjects. Preserve Connect with LinkedIn and the approved city, and the footer links and Back to top action.

## Cross-cutting acceptance

- Maintain complete EN/DE interfaces with bilingual content, accessible control labels and site metadata. Allow owner edits through the documented [content and configuration paths](../UPDATE_GUIDE.md).
- Preserve accessible responsive interaction, reduced motion and static functionality where feasible. Validate visual equivalence, content, keyboard and accessibility, performance, privacy, security and external links using the [testing plan](TESTING_PLAN.md).
- Apply the [privacy policy](PRIVACY_POLICY.md), including the approved name, portrait, city and contact rules. Complete the legal review and secure owner approval before any public release. [Release checklist](RELEASE_CHECKLIST.md)
