# Owner update guide

## Current implementation

The local site is runnable. Changes to approved facts, presentation, or media still follow owner approval and the project release gates.

| What to update | Current file | What it controls |
| --- | --- | --- |
| Palette, mode, language, initial galaxy state and persistence | `src/config/appearance.json` | Fresh-load defaults and preference persistence. The four approved palette IDs and swatches are defined in `src/config/appearance.ts`. |
| Galaxy tuning | `src/config/galaxy.json` | Star density and caps, shooting-star delay range, and light/dark opacities. |
| Structured portfolio records | `src/data/portfolio.js` | Approved links, language levels and course enrolment, expertise, experience records, project cards, research and event cards. Keep project IDs and order stable. |
| Academic records | `src/data/education-overviews.ts` | Degree cards, degree overviews, academic grades and credits, semester coursework and programme links. |
| Technical project overviews | `src/data/project-overviews.ts` | Bilingual technical narratives, workflow steps, features, skill tags and evidence notes keyed by project ID. |
| Experience overviews | `src/data/experience-overviews.ts` | Bilingual professional overviews, contributions, skills, achievements and project references. Each overview is attached to its timeline entry in `src/data/portfolio.js`. |
| Certifications and training | `src/data/certifications.ts` | Course and credential records, categories, CPTS progress and evidence references. |
| Udemy course overviews | `src/data/udemy-overviews.ts` | Official course URLs, bilingual outcomes, skill groups, curriculum highlights and professional relevance. |
| Achievements | `src/data/achievements.ts` | Bilingual distinctions, grades, categories and optional evidence references. |
| Blog | `src/data/blog.ts` | Bilingual article records and draft or published status. |
| Filter categories | `src/data/categories.ts` | Category IDs and labels for Projects, Research, Certifications, Events, Achievements and Blog. |
| Original evidence images | `src/data/evidence-images.ts` and `public/assets/{certifications,achievements}/` | Approved local originals, intrinsic dimensions, bilingual descriptions and optional GitHub links. |
| Event overviews | `src/data/event-overviews.ts` | Edition details, programme links, themes and professional relevance, keyed by event ID. |
| Research library | `src/data/research-library.ts` | Bilingual document overviews, classifications, attribution, category filters and related project or experience IDs. |
| Original PDFs | `src/data/pdf-publication.ts` and `public/assets/{research,certifications,achievements}/` | Document publication status, exact GitHub sources and verified original bytes. |
| Navigation labels and order | `src/config/navigation.ts` | Stable IDs, English and German labels, section order and header inclusion. The sidebar, compact menu and Up Next use the same registry. |
| Bilingual interface and section copy | `src/views/sections.js`, `src/views/portfolio.js`, `src/views/education.js`, and the Astro shell components | Shared sections and dialogs. Check both locales after an edit. |
| Portraits | `public/assets/profile/` | The approved small header and larger introductory images extracted from Version 10. |
| Project thumbnails | `public/assets/projects/` and `src/data/portfolio.js` | Optional images, English and German alt text, and the image kind for project cards and detail dialogs. |
| Project videos | `src/data/portfolio.js` | Optional Google Drive, YouTube and local video demonstrations. |

Use the [local commands](README.md#run-locally) to preview and verify changes.

### Maintain the hero Earth animation

The globe uses NASA Earth Observatory’s *Blue Marble: Next Generation with Topography and Bathymetry*, July 2004, produced by Reto Stöckli at NASA Goddard Space Flight Center. The local WebP is a resized copy of the global 5400 × 2700 JPEG. The static poster is rendered from the same texture and the portfolio’s generic spacecraft. Keep the **NASA Earth Observatory** credit in the footer’s **Image Credits** dialog. NASA allows reuse of this imagery with credit. [Source imagery](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography-bathymetry/#july) · [Data credits](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/#credits) · [NASA imagery reuse policy](https://science.nasa.gov/earth/faq/)

The local assets are in `public/assets/globe/`. Rotation, orbit duration and path geometry are set in `src/scripts/orbit-scene.ts`. If imagery or geometry changes, regenerate the static poster from the reduced-motion Canvas frame at a 500 × 450 aspect ratio. Keep the equirectangular texture in a 2:1 aspect ratio and export both WebP files without embedded metadata. Check the panel in both languages and theme modes before publishing.

### Maintain Experience Overviews

1. Find the role by its stable `id` in the `jobs` array in `src/data/portfolio.js`. Its `overview` field points to an entry in `experienceOverviews` in `src/data/experience-overviews.ts`. Edit the short timeline copy in `jobs` and the longer dialog copy in `experienceOverviews`. Keep `date` as `MM/YYYY – MM/YYYY` so the dialog can display localized month names. The dialog also reuses `duration`, `employment` and `org` from the timeline. Set an overview `title` or `organisation` only when the dialog needs a more detailed version.
2. Edit the overview `summary` and contribution `description` as arrays with one `T(german, english)` entry per paragraph. Add or remove objects in `contributions` to change the displayed order and count. Each contribution has a bilingual `title`. Set `teamSize` as a positive whole number when verified, and omit it when unavailable.
3. Update the overview or contribution `skills` array. Use a string for shared technology names such as `'Unity'` and `T(german, english)` for translated labels. The overview list contains the role’s consolidated skills.
4. Put existing project IDs from `projects` in a contribution's `relatedProjectIds` to show links beside that contribution and in the dialog's related-project list. Put IDs in the overview's `relatedProjectIds` for role-wide links. The timeline's `project` field also contributes a related project. The dialog reuses repository and video settings from each referenced project. Unknown IDs fail the build.
5. To add an overview, add an entry to `experienceOverviews` with `location` and a bilingual `summary`, then attach it with `overview: experienceOverviews.entryName` in the matching `jobs` record. Optional details include `department`, `thesisTitle`, `notice` and `achievements`. An achievement has a bilingual `label` and a `grade` key from `profile.grades`. Update `academicGrades.master` or `academicGrades.thesis` in `src/data/education-overviews.ts` for an approved master’s grade change. The geospatial internship grade is stored as `internshipProjectGrade` in `src/data/experience-overviews.ts`. To remove an overview, delete the role's `overview` field and its unused record. The timeline role still appears.
6. Run `npm run check` and `npm run build`, then start `npm run preview -- --port 4322`. Open [the Experience section](http://127.0.0.1:4322/#experience) and check the role in English and German at desktop and mobile widths. Open a related project, press Escape, and confirm focus returns to the timeline trigger. Run `PORTFOLIO_SKIP_VISUAL=1 npm test` while the preview is running and update the overview inventory expectations when adding or removing entries.

### Add a project and its GitHub links

Add a record to the `projects` array in `src/data/portfolio.js`. Give it a unique `id`, English and German `title`, `sub` and `desc`, existing category IDs in `cat`, and its `tags` and `art`. Add a bilingual `detail` when the dialog needs more than the short description. The homepage count follows the length of the array.

For one repository under the existing GitHub account, set `repo: 'repository-name'`. For one or more individually labelled links, use `repositories` entries with `label.en`, `label.de` and a full `https://github.com/owner/repository` URL. The labelled links appear on the card and in the detail dialog. The existing `repo2` field continues to add a secondary link in the detail dialog.

**Confirm clearance for both BSI thesis repositories, the project thumbnail and its footage before pushing.** A repository's public visibility does not establish permission to disclose its contents.

### Maintain degrees and language information

1. In `src/data/education-overviews.ts`, find `education` entries `master` and `bachelor`. Update `degree`, `cardTitle`, `date`, `institution`, `institute`, `location` and `summary` there. The master’s record also has `mode` and `intake`. Use `academicGrades` for shared grade values, `masterCredits` for the overall ECTS total and `bachelorCgpa` for the original Indian CGPA. Edit degree-specific distinctions in the relevant `achievements` or named constants.
2. Edit the consecutive `semesters` records. A semester's `modules` array uses `T(german, english)` for each historical course. Supply `credits` only for documented semester totals. The build compares their sum with the degree's `credits`. Add an existing `projectId` for a related project. For a practical semester, use `placement` with `experienceId`, bilingual `title` and `description`, and an optional `projectId` or `location`. Placement grades and the thesis title come from the corresponding experience and shared grade records.
3. Set `programmeUrl` to the approved HTTPS programme page, including its full query string where required. The same link appears in the card and dialog.
4. In `src/data/portfolio.js`, update `profile.languages[].level` for verified proficiency and `enrolment` via `T(german, english)` for current coursework. The German entry displays both fields. The Goethe credential has its own record in `src/data/certifications.ts`.

### Maintain structured project descriptions

1. In `src/data/project-overviews.ts`, find the exact `id` from the `projects` array in `src/data/portfolio.js`. For a new project, add the normal project record, then add a `projectOverviews` entry using the same ID. The card still uses the short `desc` in `portfolio.js`.
2. Enter both languages with `T(german, english)` for `summary`, `architecture`, `relevance`, each `workflow` step and each item in `features`. Keep `features` limited to supported functionality. For an evidence-limited overview, add a bilingual `evidenceNote` explaining the source limitation. In `technicalSkills`, use strings for shared technology names and translated pairs for other tags.
3. Edit the existing `repo`, `repo2`, `repositories`, `media` and `thumbnail` fields in the project record to update approved resources. The overview reuses those fields. Review the project source and keep private evidence outside published content.
4. Run `npm run check` and `npm run build`, then `npm run preview -- --port 4322`. Open the [Education](http://127.0.0.1:4322/#education) and [Projects](http://127.0.0.1:4322/#projects) sections in both languages and verify the dialogs, links, keyboard controls and mobile scrolling. Run `PORTFOLIO_SKIP_VISUAL=1 npm test` while the preview is running. Update the inventory assertions when adding a project.

### Add, replace or remove a project thumbnail

1. Review the image itself for private details, such as open tabs, identifiers, private research or notifications. Export a clean still image with metadata disabled. Keep the original outside the repository. Start the filename with a lowercase letter or digit. Use only lowercase letters, digits, hyphens and underscores before the extension `.webp`, `.png`, `.jpg` or `.jpeg`.
2. Save the clean export directly under `public/assets/projects/`. With the project's installed Astro image tooling, this command can export a WebP and drop embedded metadata. Replace the input path and output filename with your own.

   ```bash
   node --input-type=module -e 'import sharp from "sharp"; await sharp(process.argv[1]).autoOrient().toColourspace("srgb").toFile(process.argv[2])' "/path/to/approved-image.png" public/assets/projects/dashboard.webp
   ```

3. Find the project by `id` in `src/data/portfolio.js`. Replace its `thumbnail: null` with an object like this, using descriptions of what the image actually shows.

   ```js
   thumbnail: {
     src: '/assets/projects/dashboard.webp',
     alt: {
       en: 'Analytics dashboard with a map and a filter panel',
       de: 'Analysedashboard mit Karte und Filterbereich',
     },
     kind: 'screenshot',
   },
   ```

   The `src` starts with `/assets/projects/`. Supply both `alt.en` and `alt.de`. Use `kind: 'screenshot'` for an actual project capture, `'illustration'` for illustrative art, or `'generated'` for generated art. Illustrative and generated images get distinct labels. Screenshots have no illustration label.

4. To replace a thumbnail, export the new image and update its path, alt text and kind as needed. A new filename lets browsers pick up the replacement immediately. To remove it, set `thumbnail: null` or omit the field. The conceptual SVG then appears again. Delete any unneeded image file from `public/assets/projects/` because Astro copies every file in that directory, including images with no project record.
5. Run `npm run check` and `npm run build` before staging images. Validation checks the configured paths and scans the directory for embedded profiles, text, EXIF and other unsupported metadata. Preview the card and dialog in English and German after the build.

### Add, replace or remove a project video

1. Review the footage and confirm permission to share it. A push to the public repository exposes the file ID before a Pages deployment. If clearance for the BSI footage is pending, omit its `media` field from the version you publish.
2. For an approved public video, in Google Drive open **Share → General access → Anyone with the link**, choose **Viewer**, and save. Work or school administrators may restrict this setting. Copy the sharing link. [Google Drive sharing instructions](https://support.google.com/drive/answer/7166529)
3. In a link such as `https://drive.google.com/file/d/FILE_ID_HERE/view?usp=sharing`, copy only the value between `/d/` and `/view`. Add the following field to the existing or new project record in `src/data/portfolio.js`. The site derives the player URL from this ID.

   ```js
   media: { type: 'google-drive', fileId: 'FILE_ID_HERE' },
   ```

   To replace the video, update `fileId`. To remove it, set `media: null` or remove the field. This hides **Watch Video** in both the card and detail dialog. YouTube still uses `{ type: 'youtube', id: 'VIDEO_ID' }`, and local video uses `{ type: 'local', src: '/assets/videos/demo.mp4' }` with an MP4 or WebM file.

4. Open the sharing link in a private browser window while signed out of Google and try playback. Run `npm run dev` and open `http://127.0.0.1:4321/#projects` in that window. **Watch Video** opens and loads the player immediately. Use the player's controls to start playback. Check the embed separately from the sharing link because Drive or browser restrictions can affect embedding. The portfolio footer's **Video privacy** notice explains the third-party connection.
5. Run `npm run check` and `npm run build`. Once the footage and access are approved, manually commit and push to `main`, then dispatch the existing Pages workflow. [Manual publication instructions](docs/FINAL_SECURITY_REPORT.md#manual-publication)

### Add an event or edit its overview

1. Add a record to `events` in `src/data/portfolio.js` with a stable `id`, `name`, bilingual `city`, confirmed attendance `date`, official HTTPS `url`, `attendance` and a list of `categories` from `filterGroups.events` in `src/data/categories.ts`.
2. Add the same ID to `eventOverviews` in `src/data/event-overviews.ts` with a bilingual `period`, `organiser`, `programme` URL, `overview` paragraphs, `themes` and `relevance`. Optional fields include `edition`, `venue`, `type`, `conferencePeriod` and a custom `resourceLabel`.
3. Verify dates and locations against the organiser’s archive. Use the actual attendance period for the card or leave `date` unset to use the bilingual `period` from the overview. Describe separately any wider conference dates and the owner’s attendance.

### Maintain the Research Library

1. For an independent manuscript, give the existing card in `papers` a unique two-digit `n` and add a matching `independentOverviews` entry in `src/data/research-library.ts`. The home count follows `papers` automatically. For a coursework document, add an `academicResearch` record with a stable `id`, a verified source title and year where available, a `kind`, `status: 'coursework'`, a degree `level`, categories and accurate authorship.
2. Provide both languages with `T(german, english)` for the summary, objective, methodology, contribution and relevance. Use existing project and role IDs in `projects` and `experiences` where applicable. Keep group attribution and the distinction between an author's work and a team project's output.
3. Use `status: 'published'` and `kind: 'published'` for verified formal publications. Supply `publication.authors`, `venue` and `year`. Supply `peerReviewed`, `doi` and `publisherUrl` when verified. The Published Papers filter currently has no entries.
4. Register reports with unresolved publication questions as `publication: 'awaiting-owner-confirmation'`. Their overview stays visible on the public site. The owner-review preview also opens the exact original for inspection.

### Open the local owner-review preview

Run `npm run review:pdfs` and open [Research on port 4323](http://127.0.0.1:4323/#research) or [Certifications on port 4323](http://127.0.0.1:4323/#training). Keep that terminal running during the review. The command can run alongside the regular dev server on port 4321 and the production preview on port 4322. Press Ctrl+C in the review terminal when finished.

The review server verifies cached originals in `.local/research-document-review/` and serves them through the existing PDF viewer over loopback. Keep the cached originals and private evidence in that directory. The regular dev server and production preview show only PDFs with public approval.

| `publication` in `src/data/pdf-publication.ts` | Where the PDF opens |
| --- | --- |
| `'public'` | Owner review and regular site. Place the original in `public` at the registered `path`. |
| `'local-only'` | Owner review. Set `cacheFile` to the verified original's filename in the ignored review directory. |
| `'awaiting-owner-confirmation'` | Owner review while privacy or redistribution remains under review. Set `cacheFile` as above and keep the findings in the private evidence register. |

After clearing a document for publication, set its `publication` field to `'public'` and copy the verified original to `public` at its registered `path`. The build verifies public files against their registered checksums and rejects unapproved PDFs in the research, certifications and achievements folders. The viewer controls and card actions follow the registry automatically.

### Add or replace an original PDF

1. Use the owner-supplied original or the exact file from the authorised GitHub repository. For a GitHub file, record the repository, full commit SHA and case-sensitive path and download from that revision. For a local file, record the supplied filename, byte size and SHA-256 before copying or renaming it. Check the `%PDF-` header and retain provenance in the ignored review directory.
2. Review the visible pages, extracted text, metadata and embedded objects without changing the file. Check for active credentials, confidential information about others, and permission to redistribute figures, screenshots and collaborative material. Record findings by category in the private review notes. The owner decides whether to include their own personal information. Keep a document with unresolved third-party concerns in the ignored review directory. [Privacy policy](docs/PRIVACY_POLICY.md)
3. Add or update the `documents` entry in `src/data/pdf-publication.ts` under the matching research, training or achievement evidence ID. Set `path`, `pages` and `sha256` for the verified original. Set `revision` to the verified commit SHA when the original has a GitHub source. Use the status table above to decide where to store the PDF and how to set `publication`. Compare the checksum and byte size with the source after copying. Remove an obsolete portfolio copy once the replacement has been verified.
4. If there is a verified and approved GitHub original, set `source` to its exact PDF page, with capitalisation and underscores preserved and spaces and apostrophes URL-encoded. Omit `source` for an owner-supplied local original. The research card and overview link to it in the modes where the PDF is available. The shared viewer supports reading, page navigation, zoom, fullscreen and an **Open on GitHub** link when a source is configured. Keep a branch link only while it points to the reviewed version, or pin the link to the reviewed commit.
5. Run `npm run check`, `npm run build` and `npm audit`. Start `npm run preview -- --port 4322`, then run `PORTFOLIO_SKIP_VISUAL=1 npm test` in a second terminal. To include owner review in the tests, also start `npm run review:pdfs` and run `PORTFOLIO_OWNER_REVIEW_URL=http://127.0.0.1:4323/ PORTFOLIO_SKIP_VISUAL=1 npm test`. Verify navigation, zoom, fullscreen, focus and both interface languages. Compare the checksum of the PDF served to the viewer with the registered original. [Manual publication instructions](docs/FINAL_SECURITY_REPORT.md#manual-publication)

The Amity Product Development certificate has an owner-approved public copy with both signature marks removed. Leave the signed original in the ignored evidence archive. The public registry entry hashes the redacted copy, and its course record sets `document.signaturesRedacted: true`. Keep the original GitHub link out of that public entry. For any future authorised derivative, record original and public-copy checksums separately and verify the intended edits before publishing.

### Update CPTS training progress or replace the report

- Find **Hack The Box — CPTS** in the `training` array in `src/data/certifications.ts`. Set `progress.percentage` to the verified overall learning-path percentage from 0 to 100 and `progress.updated` to `T(germanDate, englishDate)` for that measurement. Keep the recorded value and date when a new report shows individual module percentages only.
- The CPTS button opens the original `public/assets/certifications/HTB Academy Student Transcript - Kuldeep.pdf` in the shared viewer. For a replacement, verify the unmodified GitHub original using the checklist above and update the `htb-cpts` registry entry. Keep `document.id: 'htb-cpts'` and `document.type: 'progress-report'`. Set `document.date` to the verified report date when available.

### Add a certification or training record

1. Add a record to `trainingRecords` in `src/data/certifications.ts` with a stable `id`, `title`, `issuer`, bilingual `description` and `overview`. Set `status` to `'certified'` for an earned certification, `'completed'` for a completed course and `'in-progress'` for continuing training. Add verified `completedOn` in YYYY-MM-DD format, `duration`, `evidenceType`, `instructor` and `skills` where available. `featuredTraining` defines the six owner-approved leading records in their explicit order, followed by the remaining in-progress items, dated completions from newest to oldest and undated records. Leave `completedOn` and `dateLabel` unset for the five Coursera credentials. Use `dateLabel` for other bilingual display overrides such as a date range. In this file, `t(english, german)` creates bilingual values.
2. Assign one or more category IDs from `filterGroups.training` in `src/data/categories.ts`. The **All** filter lists every record automatically. Matching expertise dialogs link the relevant course overview and available evidence using the same category IDs. Update the associated `courseworkSkills` in `src/data/portfolio.js` with verified training skills.
3. For an approved PDF, follow the original-PDF checklist above. Register it in `src/data/pdf-publication.ts`, copy it under `public/assets/certifications/` and set `document: { type: 'certificate', id: 'your-registry-id' }`. Use the publication controls for any unresolved third-party concerns. A restricted PDF’s view and source actions are absent from production.
4. For an approved JPG, JPEG, PNG or WebP, follow the evidence-image checklist and set `imageId` to the registered ID. A listing can also have a course overview without a supporting document.

For the five owner-supplied Coursera PDFs, generate complete PNG renderings at 210 DPI, preserving all issuer signature marks, dates and verification information under the owner's explicit approval. The originals and conversion record (source and derivative sizes and SHA-256 values) are in the ignored `.local/coursera-pdf-review/` directory. For a replacement, verify the supplied original, record both checksums and review the rendered image.

### Add or update a Coursera or Udemy course

1. In `src/data/coursera-overviews.ts` or `src/data/udemy-overviews.ts`, add a `CourseDetails` record with the canonical provider course URL without query parameters. Add a `summary`, grouped `learningOutcomes` with `title` and `items`, grouped `skills` with `title` and `tags`, `curriculumHighlights` with `title` and `text`, and `professionalRelevance`. For the Coursera records, transcribe the `modules` in their certificate-image order and provide German translations. The original English titles remain visible in both languages. Use `t(english, german)` for equivalent bilingual wording. Product names can be shared as plain strings in skill tags.
2. Review the official listing and paraphrase verified course content in the owner's first-person voice. Distinguish course exercises from professional experience or separate certification exams. Keep the review date and any source limitations in an ignored local evidence note. Use certificate metadata for any approved completion date or duration because providers can update their listings later. Use `estimatedHours` in the training record for owner-supplied estimated course hours, which are labelled as estimates in the card and overview.
3. In `src/data/certifications.ts`, add a stable record with the certificate's title, issuer, status and evidence type, and link its `course` field to the structured record. For Udemy, use the verified instructor, completion date and duration. Leave the dates unset for the five featured Coursera credentials. Choose existing IDs from `filterGroups.training`. The same official course URL serves both the card and overview.
4. For a PDF, use the [original PDF checklist](#add-or-replace-an-original-pdf) and set `document: { type: 'certificate', id: 'your-registry-id' }`. For an image, add the approved original to the [evidence image registry](#add-an-achievement-or-evidence-image) and set `imageId`. Compare the SHA-256 of your starting file, its public copy and the built asset with `sha256sum`.
5. Run `npm run check` and `npm run build`, then `npm run preview -- --port 4322`. Open the [production Certifications section](http://127.0.0.1:4322/#training), check the categories and resource links in both languages and view the certificate through its card and overview.

### Add an achievement or evidence image

1. Add a record to `achievements` in `src/data/achievements.ts` with `id`, bilingual `title`, `context`, `description`, `overview` and IDs from `filterGroups.achievements`. Optional `facts` contain bilingual label and value pairs. Reuse an existing academic grade or distinction where available.
2. For PDF evidence, use the same PDF checklist and registry. Place the cleared original under `public/assets/achievements/` and set `pdfId` to its registry ID. For image evidence, set `imageId` to a matching entry in `src/data/evidence-images.ts`.
3. For certificate and achievement images, verify the authorised GitHub original in read-only mode, including visible content and metadata. Record the source commit, source path, byte size and SHA-256. Copy the original bytes to `public/assets/certifications/` or `public/assets/achievements/` and compare the checksum of the local file and the built asset. Keep the source cache and inspection notes outside `public/`.
4. Register the image in `src/data/evidence-images.ts` with an approved local `path`, true pixel `width` and `height`, bilingual `alt` and an optional GitHub blob `source`. Verify fit, zoom, fullscreen, focus return and loading on demand in the production preview.

### Add a future blog article

Add an entry to `articles` in `src/data/blog.ts` with a unique `id`, bilingual `title`, `summary` and `content` paragraphs, an ISO `date`, a positive `readingMinutes`, `tags` and IDs from `filterGroups.blog`. Optional fields are bilingual `references` with HTTPS destinations, existing `relatedProjects` and `relatedResearch` IDs, and a `thumbnail` under `/assets/blog/` with bilingual `alt`. Set `status: 'draft'` during review and `status: 'published'` after owner approval. The page renders only published records, and article prose is treated as plain text.

### Change appearance defaults

Edit `src/config/appearance.json`, then build or preview a fresh page. The examples below show individual changes. The approved repository defaults are Aerospace Blue, dark mode, German, Galaxy On and both persistence settings false.

| Key | Example | Supported values and effect |
| --- | --- | --- |
| `defaultPalette` | `"blue"` → `"emerald"` | `blue`, `emerald`, `violet`, or `amber`. Set the fresh-load and Reset Appearance palette in one place. |
| `defaultMode` | `"dark"` → `"light"` | `dark` or `light`. The current palette keeps its original values for that mode. |
| `defaultLanguage` | `"de"` → `"en"` | `en` or `de`. Changes the initial page copy and document language. Reset Appearance leaves the visitor’s language choice in place. |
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

Run `npm run check`, `npm run build` and `npm audit`. Start `npm run preview -- --port 4322` and open [the production preview](http://127.0.0.1:4322/). Run `PORTFOLIO_SKIP_VISUAL=1 npm test` in another terminal. Verify the approved asset inventory under `dist/assets/` and compare SHA-256 values with the source record.

The existing `KSR2001/ksr2001.github.io` repository serves `https://ksr2001.github.io` through GitHub Pages. Only the owner may stage, commit, push or dispatch the Pages workflow. The workflow runs on manual request from `main`. For the first release, review the entire repository and its history for public exposure before changing visibility. [Release checklist](docs/RELEASE_CHECKLIST.md) · [Manual publication instructions](docs/FINAL_SECURITY_REPORT.md#manual-publication)
