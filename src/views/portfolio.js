import { achievements } from '../data/achievements';
import { matchesCategory } from '../data/categories';
import { training } from '../data/certifications';
import { evidenceImage } from '../data/evidence-images';
import { createAdditionalSections } from './additional-sections.js';
import { renderImageViewer } from './image-viewer.js';
import { cats, events, githubBase, jobs, profile, projects } from '../data/portfolio.js';
import { relatedExperienceProjectIds } from '../data/experience-overviews';
import { visiblePdf } from '../data/visible-pdf-documents';
import { eventOverviews } from '../data/event-overviews';
import { createResearchView, researchTitle } from './research.js';
import { renderPdfViewer } from './pdf-viewer.js';
import { isGitHubRepositoryUrl } from '../data/project-repositories';
import { isProjectThumbnail } from '../data/project-thumbnails';
import { projectOverviews } from '../data/project-overviews';
import { graphic } from './graphics.js';
import { createEducationView } from './education.js';
import { renderSections } from './sections.js';
import { renderFooter } from './footer.js';
import { approvedVideo } from '../scripts/video';

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (value) => String(value).replace(/[&<>"']/g, (character) => entities[character]);

function link(destination, text, className = '') {
  const url = URL.parse(destination);
  if (!url || url.protocol !== 'https:' || url.username || url.password) return '';
  return newTabLink(url.href, text, className);
}

function newTabLink(href, text, className = '') {
  return `<a class="${esc(className)}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(text)} ↗</a>`;
}

function repositoryLink(slug, text = 'GitHub', className = '') {
  const destination = githubBase + slug;
  return slug && isGitHubRepositoryUrl(destination) ? link(destination, text, className) : '';
}

function tags(items) {
  return `<div class="tags">${items.map((item) => `<span class="tag">${esc(item)}</span>`).join('')}</div>`;
}

function head(number, title, description = '') {
  return `<div class="sectionhead"><div><div class="eyebrow">${esc(number)}</div>
    <h2>${esc(title)}</h2>${description ? `<p>${esc(description)}</p>` : ''}</div></div>`;
}

/** @param {'en' | 'de'} language */
export function createPortfolioView(language) {
  const tx = (de, en) => language === 'de' ? de : en;
  const tr = (value) => typeof value === 'string' ? value : value[language];
  const { degreeCards, degreeDetail } = createEducationView({ tr, tx, esc, link, language });
  const { researchCards, researchCount, researchDetail, relatedResearch } = createResearchView({ tr, tx, esc, link, tags });
  const title = 'Kuldeep Singh — ' + tx('Forschung & Engineering', 'Research & Engineering');
  const description = tx(
    'Kuldeep Singh — Cybersicherheit, KI, Geodatenwissenschaft und digitale Zwillinge. Forschungs- und Engineering-Portfolio.',
    'Kuldeep Singh — Cybersecurity, AI, geospatial data science and digital twins. Research and engineering portfolio.',
  );
  function attendanceLabel(mode) {
    return { onsite: tx('Vor Ort', 'On-Site'), online: 'Online', hybrid: 'Hybrid' }[mode] ?? '';
  }

  const additional = createAdditionalSections({ tr, tx, esc, link, tags, attendanceLabel, language });

  function matchingProjects(filter) {
    return projects.filter((project) => matchesCategory(project.cat, filter));
  }

  function cards(group, active) {
    if (group === 'projects') return projectCards(active);
    if (group === 'research') return researchCards(active);
    return additional.cards(group, active);
  }

  function count(group, active) {
    if (group === 'projects') return matchingProjects(active).length;
    if (group === 'research') return researchCount(active);
    return additional.count(group, active);
  }

  function projectGraphic(project, id, lazy = false) {
    const thumbnail = project.thumbnail;
    if (!isProjectThumbnail(thumbnail)) return graphic(project.art, id, tx);

    const label = {
      screenshot: '',
      illustration: tx('PROJEKTILLUSTRATION', 'PROJECT ILLUSTRATION'),
      generated: tx('GENERIERTE ILLUSTRATION', 'GENERATED ILLUSTRATION'),
    }[thumbnail.kind];
    return `<div class="thumb thumb--image">
      <img src="${esc(thumbnail.src)}" alt="${esc(thumbnail.alt[language])}" decoding="async"${lazy ? ' loading="lazy"' : ''}>
      ${label ? `<span class="thumblabel">${label}</span>` : ''}
    </div>`;
  }

  function projectCards(filter) {
    const matches = matchingProjects(filter);
    if (!matches.length) return `<div class="empty">${tx('In dieser Kategorie sind derzeit keine Projekte aufgeführt.', 'No projects listed in this category yet.')}</div>`;
    return matches.map((project) => `<article class="card project reveal">
      ${projectGraphic(project, project.id, true)}
      <div class="pad">
        <div class="label">${esc(tr(project.sub))}</div>
        <h3>${esc(tr(project.title))}</h3>
        <p>${esc(tr(project.desc))}</p>
        ${tags(project.tags)}
        <div class="links">
          <button type="button" class="textbtn" data-project="${esc(project.id)}">${tx(project.id === 'bhs' ? 'Projekt erkunden' : 'Projekt ansehen', 'Explore project')} →</button>
          ${projectRepositoryLinks(project)}
          ${watchButton(project, 'textbtn video-link')}
        </div>
      </div>
    </article>`).join('');
  }

  function watchButton(project, className) {
    if (!approvedVideo(project.media)) return '';
    return `<button type="button" class="${esc(className)}" data-watch="${esc(project.id)}">▶ ${tx('Video ansehen', 'Watch Video')}</button>`;
  }

  function projectRepositoryLinks(project, detail = false) {
    const className = detail ? 'btn' : '';
    const labelled = (project.repositories ?? []).map(({ url, label }) =>
      isGitHubRepositoryUrl(url) ? link(url, tr(label), className) : '').join('');
    if (project.restricted) return labelled;
    const secondary = detail
      ? repositoryLink(project.repo2, tx('Digital-Twin-Repository', 'Digital twin repository'), className) : '';
    return labelled + repositoryLink(project.repo, 'GitHub', className) + secondary;
  }

  function projectVideo(project, media) {
    const provider = { 'google-drive': 'Google Drive', youtube: 'YouTube' }[media.type];
    return `<div class="eyebrow">${tx('Projektdemonstration', 'Project Demonstration')}</div>
      <h2 id="detail-title">${esc(tr(project.title))}</h2>
      ${provider ? `<div class="label">${provider}</div>` : ''}
      <div class="video-player" role="group" aria-label="${tx('Videoplayer', 'Video player')}">
        <p data-video-error role="status" hidden>${tx('Das Video konnte nicht geladen werden.', 'The video could not be loaded.')}</p>
      </div>`;
  }

  function videoPrivacy() {
    return `<h2 id="detail-title">${tx('Datenschutz bei Videos', 'Video privacy')}</h2>
      <p>${tx(
        'Wenn Sie „Video ansehen“ wählen, lädt diese Website den angegebenen Videoplayer. Bei Google Drive und YouTube wird dabei eine Verbindung zu Google hergestellt. Google kann Ihre IP-Adresse und technische Browser- und Gerätedaten verarbeiten sowie Cookies oder ähnliche Speichertechniken verwenden.',
        'Selecting Watch Video loads the indicated player. For Google Drive and YouTube, this connects to Google. Google may process your IP address and technical browser and device data, and may use cookies or similar storage.',
      )}</p>
      ${link('https://policies.google.com/privacy', tx('Google-Datenschutzerklärung', 'Google Privacy Policy'))}`;
  }

  function projectDetail(id) {
    const project = projects.find((entry) => entry.id === id);
    if (!project) return '';
    const overview = Object.hasOwn(projectOverviews, id) ? projectOverviews[id] : undefined;
    const repositories = projectRepositoryLinks(project, true);
    const watch = watchButton(project, 'btn');
    const textList = (element, items) => `<${element}>${items.map((item) => `<li>${esc(tr(item))}</li>`).join('')}</${element}>`;
    return `<div class="long-detail project-detail">
      <div class="eyebrow">${esc(tr(project.sub))}</div>
      <h2 id="detail-title">${esc(tr(project.title))}</h2>
      ${projectGraphic(project, 'detail-' + project.id)}
      <h3>${tx('Projektübersicht', 'Project Overview')}</h3>
      <p>${esc(tr(overview?.summary ?? project.detail ?? project.desc))}</p>
      ${overview?.evidenceNote ? `<p>${esc(tr(overview.evidenceNote))}</p>` : ''}
      ${overview ? `
        <h3>${tx('Technische Architektur und Implementierung', 'Technical Architecture & Implementation')}</h3>
        <p>${esc(tr(overview.architecture))}</p>
        <h3>${tx('Datenverarbeitung und Arbeitsablauf', 'Data Processing & Workflow')}</h3>
        ${textList('ol', overview.workflow)}
        <h3>${esc(overview.evidenceNote ? tx('Beschriebener Funktionsumfang', 'Documented Project Scope')
          : tx('Wesentliche implementierte Funktionen', 'Key Implemented Features'))}</h3>
        ${textList('ul', overview.features)}
        ${overview.roadmap ? `<h4>${esc(tr(overview.roadmap.heading))}</h4>${textList('ul', overview.roadmap.items)}` : ''}` : ''}
      <h3>${tx('Technische Kompetenzen', 'Technical Skills Demonstrated')}</h3>
      ${tags(overview ? overview.technicalSkills.map(tr) : project.tags)}
      ${overview ? `<h3>${tx('Anwendungs- und Forschungsrelevanz', 'Application & Research Relevance')}</h3>
        <p>${esc(tr(overview.relevance))}</p>` : ''}
      ${relatedResearch('projects', id)}
      ${watch || repositories ? `<h3>${tx('Projektressourcen', 'Project Resources')}</h3>` : ''}
      ${watch}
      ${repositories ? `<div class="links">${repositories}</div>` : ''}
      ${project.restricted
        ? `<p>${tx('Weitere Materialien und Quellcode werden nur nach Freigabe veröffentlicht.', 'Further materials and source code will be published only after approval.')}</p>`
        : ''}
    </div>`;
  }

  function pdfDetail(id, back) {
    const pdf = visiblePdf(id);
    const record = training.find((entry) => entry.document?.id === id);
    const title = researchTitle(id) ?? record?.title ??
      achievements.find((entry) => entry.pdfId === id)?.title;
    const note = record?.document?.signaturesRedacted
      ? tx('Öffentliche Kopie mit entfernten Unterschriften.', 'Public copy with signatures removed.')
      : '';
    return pdf && title ? renderPdfViewer({ tr, tx, esc, link }, title, pdf, back, note) : '';
  }

  function imageDetail(id, back) {
    const image = evidenceImage(id);
    const title = training.find((entry) => entry.imageId === id)?.title ??
      achievements.find((entry) => entry.imageId === id)?.title;
    return image && title ? renderImageViewer({ tr, tx, esc, link }, title, image, back) : '';
  }

  function eventDetail(id) {
    const event = events.find((entry) => entry.id === id);
    const overview = event && eventOverviews[event.id];
    if (!overview) return '';
    const facts = [
      [tx('Ort', 'Location'), tr(event.city)],
      [tx('Datum', 'Date'), tr(overview.period)],
      [tx('Teilnahme', 'Attendance'), attendanceLabel(event.attendance)],
      [tx('Veranstalter', 'Organiser'), overview.organiser],
      ...(overview.venue ? [[tx('Veranstaltungsort', 'Venue'), tr(overview.venue)]] : []),
      ...(overview.type ? [[tx('Format', 'Format'), tr(overview.type)]] : []),
      ...(overview.conferencePeriod ? [[tx('Hauptkonferenz', 'Main conference'), tr(overview.conferencePeriod)]] : []),
    ];
    return `<div class="long-detail event-detail">
      <h2 id="detail-title">${esc(event.name)}</h2>
      ${overview.edition ? `<p>${esc(overview.edition)}</p>` : ''}
      ${overview.venue ? `<h3>${tx('Veranstaltungsdaten', 'Event Information')}</h3>` : ''}
      <dl class="experience-facts">${facts.map(([label, value]) => `<div><dt class="label">${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>
      <h3>${tx('Veranstaltungsübersicht', 'Event Overview')}</h3>
      ${overview.overview.map((text) => `<p>${esc(tr(text))}</p>`).join('')}
      <h3>${tx('Themenschwerpunkte', 'Key Themes')}</h3>
      <ul>${overview.themes.map((text) => `<li>${esc(tr(text))}</li>`).join('')}</ul>
      <h3>${tx('Berufliche und wissenschaftliche Relevanz', 'Professional & Research Relevance')}</h3>
      <p>${esc(tr(overview.relevance))}</p>
      <h3>${tx('Offizielle Ressourcen', 'Official Resources')}</h3>
      <div class="links">${link(event.url, tx('Event-Website', 'Event website'))}
        ${link(overview.programme, overview.resourceLabel ? tr(overview.resourceLabel) : tx('Informationen zur Ausgabe 2026', '2026 edition information'))}</div>
    </div>`;
  }

  function experienceDetail(id) {
    const job = jobs.find((entry) => entry.id === id);
    if (!job?.overview) return '';
    const overview = job.overview;
    const dateFormat = new Intl.DateTimeFormat(language, { month: 'long', year: 'numeric', timeZone: 'UTC' });
    const period = job.date.replace(/\b(0[1-9]|1[0-2])\/(\d{4})\b/g, (_date, month, year) => (
      dateFormat.format(new Date(`${year}-${month}-01T00:00:00Z`))
    ));
    const facts = [
      [tx('Organisation', 'Organisation'), tr(overview.organisation ?? job.org).replace(' · ', ', ')],
      [tx('Standort', 'Location'), tr(overview.location)],
      [tx('Zeitraum', 'Employment Period'), period],
      [tx('Dauer', 'Duration'), tr(job.duration)],
      [tx('Beschäftigungsart', 'Employment Type'), tr(job.employment)],
    ];
    if (overview.department) facts.push([tx('Fachbereich', 'Department'), tr(overview.department)]);

    const related = relatedExperienceProjectIds(job).map((projectId) => projects.find((project) => project.id === projectId));
    const paragraphs = (items) => items.map((item) => `<p>${esc(tr(item))}</p>`).join('');
    const skillTags = (skills) => tags(skills.map(tr));
    const contributions = (overview.contributions ?? []).map((contribution) => {
      const links = related.filter((project) => contribution.relatedProjectIds?.includes(project.id))
        .map((project) => `<button type="button" class="textbtn" data-project="${esc(project.id)}">${esc(tr(project.title))} →</button>`)
        .join('');
      return `<article class="card pad experience-contribution">
        <h4>${esc(tr(contribution.title))}</h4>
        ${contribution.teamSize === undefined ? '' : `<div class="label experience-team">${tx('Teamgröße', 'Team size')}: ${esc(contribution.teamSize)}</div>`}
        ${paragraphs(contribution.description)}
        ${contribution.skills?.length ? skillTags(contribution.skills) : ''}
        ${links ? `<div class="links">${links}</div>` : ''}
      </article>`;
    });

    return `<div class="experience-detail">
      <h2 id="detail-title">${esc(tr(overview.title ?? job.title))}</h2>
      <dl class="experience-facts">${facts.map(([label, value]) => `<div><dt class="label">${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>
      ${overview.thesisTitle ? `<h3>${tx('Titel der Masterarbeit', 'Master’s Thesis Title')}</h3>
        <p lang="en"><strong>${esc(overview.thesisTitle.en)}</strong></p>
        ${language === 'de' ? `<p>${esc(overview.thesisTitle.de)}</p>` : ''}` : ''}
      ${overview.notice ? `<p><strong>${esc(tr(overview.notice))}</strong></p>` : ''}
      <h3>${tx('Tätigkeitsübersicht', 'Professional Overview')}</h3>
      ${paragraphs(overview.summary)}
      ${contributions.length ? `<h3>${tx('Forschungs- und Entwicklungsbeiträge', 'Research & Engineering Contributions')}</h3>
        <div class="stack">${contributions.join('')}</div>` : ''}
      ${overview.skills?.length ? `<h3>${tx('Technische Kompetenzen', 'Technical Skills')}</h3>${skillTags(overview.skills)}` : ''}
      ${overview.achievements?.length ? `<h3>${tx('Akademische Leistungen', 'Academic Achievement')}</h3>
        <div class="statbar experience-grades">${overview.achievements.map(({ label, grade }) => `<div class="stat">
          <strong>${esc(profile.grades[grade])}</strong><span>${esc(tr(label))}</span></div>`).join('')}</div>` : ''}
      ${relatedResearch('experiences', id)}
      ${related.length ? `<h3>${tx('Zugehörige Projekte', 'Related Projects')}</h3>
        <div class="stack">${related.map((project) => `<article class="card pad experience-project">
          <h4>${esc(tr(project.title))}</h4>
          <div class="links">
            <button type="button" class="textbtn" data-project="${esc(project.id)}">${tx('Projekt ansehen', 'Explore Project')} →</button>
            ${projectRepositoryLinks(project, true)}
            ${watchButton(project, 'textbtn video-link')}
          </div>
        </article>`).join('')}</div>` : ''}
    </div>`;
  }

  function categoryDetail(id) {
    const category = cats.find((entry) => entry.id === id);
    if (!category) return '';
    const related = projects.filter((project) => project.cat.includes(id));
    const skillList = (skills) => `<div class="skills">${skills.map((skill) => `<span>${esc(tr(skill))}</span>`).join('')}</div>`;
    return `<div data-overview-kind="categoryDetail" data-overview-id="${esc(id)}"><div class="eyebrow">EXPERTISE</div>
      <h2 id="detail-title" class="expertise-title">${esc(tr(category.title))}</h2><p>${esc(tr(category.desc))}</p>
      <h3>${tx('Technologien & Forschungsthemen', 'Technologies & research topics')}</h3>
      ${skillList(category.skills)}
      ${category.courseworkSkills?.length ? `<h4>${tx('Kenntnisse aus Kursen und Weiterbildungen', 'Skills covered in coursework & training')}</h4>${skillList(category.courseworkSkills)}` : ''}
      ${additional.relatedTraining(category.id)}
      <h3>${tx('Zugehörige Projekte', 'Related projects')}</h3>
      ${related.length ? `<div class="stack">${related.map((project) => `<button type="button" class="textbtn" data-project="${esc(project.id)}">${esc(tr(project.title))} →</button>`).join('')}</div>` : `<p>${tx('In diesem Fachgebiet sind derzeit keine Projekte aufgeführt.', 'No projects listed in this domain yet.')}</p>`}
      <button type="button" class="btn" data-view-category="${esc(category.id)}">${tx('Projektgalerie filtern', 'Filter project gallery')} →</button></div>`;
  }

  function imageCredits() {
    return `<div class="long-detail"><h2 id="detail-title">${tx('Bildnachweise', 'Image Credits')}</h2>
      <p>${tx('Erdtextur', 'Earth texture')} · Blue Marble: Next Generation with Topography and Bathymetry (${tx('Juli 2004', 'July 2004')}). NASA Earth Observatory, Reto Stöckli (NASA Goddard Space Flight Center).</p>
      <div class="links">${link('https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography-bathymetry/', tx('Bildquelle bei der NASA', 'NASA image source'))}
      ${link('https://science.nasa.gov/earth/faq/', tx('Hinweise zur Nutzung', 'NASA image usage guidance'))}</div></div>`;
  }

  return {
    tx, title, description,
    sections: (selected = {}) => renderSections({ tr, tx, esc, link, head, cards, count, degreeCards }, selected),
    footer: () => renderFooter({ link, tx }),
    cards, projectDetail, projectVideo, videoPrivacy, imageCredits, researchDetail, pdfDetail, imageDetail,
    eventDetail, experienceDetail, categoryDetail, degreeDetail,
    courseDetail: additional.courseDetail, achievementDetail: additional.achievementDetail, articleDetail: additional.articleDetail,
  };
}
