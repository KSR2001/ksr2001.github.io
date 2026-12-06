# Internal engineering privacy policy

This policy governs development and release of the portfolio. A legally reviewed public website privacy notice is a separate release deliverable.

## Public data and data minimisation

Approved personal profile data consists of Kuldeep Singh’s professional name and photograph, approved professional content and Münster, Germany (Münster, Deutschland). LinkedIn is the sole professional contact channel. GitHub may link to the public profile and approved public technical projects. Organisational and event locations describe approved professional activity.

Keep the following out of source, docs, comments, assets, generated output, Git history, commit metadata and GitHub Actions logs:

- Personal email or phone numbers, residential addresses, postal addresses without explicit approval, birth dates, passport or Aadhaar data, visa or residence permit details, university identifiers and handwritten signatures.
- Transcripts, degree certificates, private CVs or CV download links, contact forms, event tickets, QR codes, attendee identifiers and private training records.
- Private research repositories or their contents, unauthorised BSI material, credentials, API keys, access tokens and SSH private keys.
- System usernames, machine identifiers, absolute system-specific paths, unnecessary personal metadata, analytics and tracking scripts.

Access is limited to the authorised repository and reference. Leave unrelated repositories, browser profiles, credential stores and unrelated personal directories outside the investigation. Collect no additional personal data. Report findings with redacted categories and affected artifact types.

## Assets and external services

Use the approved portraits and reviewed local assets. Inspect metadata and visible content in photographs, images, diagrams, video, posters and PDFs. Remove unnecessary author, device, GPS, revision, attachment and similar metadata from approved publication copies. Verify generated output, including public files and build artefacts. Preserve the original external prototype.

Review all outbound links for HTTPS, expected destination, public availability and absence of embedded credentials. External tabs use appropriate opener and referrer isolation. Keep third-party scripts, analytics and remote resources off the page by default. Local video may have approved captions or transcripts and should load on demand.

YouTube is an optional third-party connection initiated by a visitor. Disclose it before loading and request the player only on explicit action. Use the privacy-enhanced embed where appropriate. Playback can disclose IP address, browser/device details and referrer information to the provider and may involve storage or tracking by the provider. Unlisted videos can be shared by anyone who learns the link, and an embedded identifier is published in the site. Review provider permissions, disclosures and any applicable consent obligations before enablement. Remove remote frames or stop and release local media on close.

## Git, verification and legal gate

The owner uses the approved GitHub noreply identity for future commits. Publication makes the existing repository's source and history public. Before changing visibility, review the complete remote history, author and committer fields, logs and deployment artefacts for prohibited disclosure. Classify GitHub service identities separately from personal contact data and document findings in redacted form. Only the owner may change Git identity, rewrite history or replace remote artefacts. [Release checklist](RELEASE_CHECKLIST.md)

Before publication, the owner must arrange review of applicable German Impressum, media-law and privacy obligations, including the public notice and any external video processing. The gate is unresolved. The owner must resolve conflicts between required disclosures and the approved privacy boundary before authorising publication. Publish no speculative legal disclosures or residential address. [Release checklist](RELEASE_CHECKLIST.md)
