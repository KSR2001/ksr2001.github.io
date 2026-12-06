import { cats, githubBase, papers, projects } from '../data/portfolio.js';
import { graphic } from './graphics.js';
import { renderSections } from './sections.js';
import { renderFooter } from './footer.js';
import { approvedVideo } from '../scripts/video';

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (value) => String(value).replace(/[&<>"']/g, (character) => entities[character]);

function link(destination, text, className = '') {
  const url = URL.parse(destination);
  if (!url || url.protocol !== 'https:' || url.username || url.password) return '';
  return `<a class="${esc(className)}" href="${esc(url.href)}" target="_blank" rel="noopener noreferrer">${esc(text)} ↗</a>`;
}

function repositoryLink(slug, text = 'GitHub', className = '') {
  if (!slug || !/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(slug)) return '';
  return link(githubBase + slug, text, className);
}

function tags(items) {
  return `<div class="tags">${items.map((item) => `<span class="tag">${esc(item)}</span>`).join('')}</div>`;
}

function head(number, title, description) {
  return `<div class="sectionhead"><div><div class="eyebrow">${esc(number)}</div>
    <h2>${esc(title)}</h2><p>${esc(description)}</p></div></div>`;
}

/** @param {'en' | 'de'} language */
export function createPortfolioView(language) {
  const tx = (de, en) => language === 'de' ? de : en;
  const tr = (value) => typeof value === 'string' ? value : value[language];
  const title = 'Kuldeep Singh — ' + tx('Forschung & Engineering', 'Research & Engineering');
  const description = tx(
    'Kuldeep Singh — Cybersicherheit, KI, Geodatenwissenschaft und digitale Zwillinge. Forschungs- und Engineering-Portfolio.',
    'Kuldeep Singh — Cybersecurity, AI, geospatial data science and digital twins. Research and engineering portfolio.',
  );
  function attendanceLabel(mode) {
    return { onsite: tx('Vor Ort', 'On-Site'), online: 'Online', hybrid: 'Hybrid' }[mode] ?? '';
  }

  function projectCards(filter) {
    const matches = filter === 'all' ? projects : projects.filter((project) => project.cat.includes(filter));
    return matches.map((project) => `<article class="card project reveal">
      ${graphic(project.art, project.id, tx)}
      <div class="pad">
        <div class="label">${esc(tr(project.sub))}</div>
        <h3>${esc(tr(project.title))}</h3>
        <p>${esc(tr(project.desc))}</p>
        ${tags(project.tags)}
        <div class="links">
          <button type="button" class="textbtn" data-project="${esc(project.id)}">${tx('Projekt ansehen', 'Explore project')} →</button>
          ${project.restricted ? '' : repositoryLink(project.repo)}
          ${approvedVideo(project.media) ? `<button type="button" class="textbtn video-link" data-watch="${esc(project.id)}">▶ ${tx('Video ansehen', 'Watch video')}</button>` : ''}
        </div>
      </div>
    </article>`).join('');
  }

  function videoOffer(project) {
    const media = approvedVideo(project.media);
    if (!media) return '';
    const disclosure = media.type === 'youtube'
      ? `<p>${tx('Beim Laden wird eine Verbindung zu YouTube hergestellt.', 'Loading connects to YouTube.')}</p>`
      : '';
    return `
      <h3>${tx('Videodemonstration', 'Video demonstration')}</h3>
      ${disclosure}
      <button type="button" class="btn" data-load-video="${esc(project.id)}">▶ ${tx('Video laden', 'Load video')}</button>
      <div class="video-player"></div>`;
  }

  function projectDetail(id, videoOnly = false) {
    const project = projects.find((entry) => entry.id === id);
    if (!project || (videoOnly && !approvedVideo(project.media))) return '';
    const title = esc(tr(project.title));
    if (videoOnly) {
      return `<div class="eyebrow">${tx('PROJEKTVIDEO', 'PROJECT VIDEO')}</div>
        <h2 id="detail-title">${title}</h2>${videoOffer(project)}`;
    }

    return `<div class="eyebrow">${esc(tr(project.sub))}</div>
      <h2 id="detail-title">${title}</h2>
      ${graphic(project.art, 'detail-' + project.id, tx)}
      <h3>${tx('Projektübersicht', 'Project overview')}</h3>
      <p>${esc(tr(project.detail ?? project.desc))}</p>
      <h3>${tx('Technologien', 'Technologies')}</h3>
      ${tags(project.tags)}
      ${videoOffer(project)}
      ${project.restricted
        ? `<p>${tx('Weitere Materialien und Quellcode werden nur nach Freigabe veröffentlicht.', 'Further materials and source code will be published only after approval.')}</p>`
        : `<div class="links">${repositoryLink(project.repo, 'GitHub', 'btn')}${repositoryLink(project.repo2, tx('Digital-Twin-Repository', 'Digital twin repository'), 'btn')}</div>`}`;
  }

  function paperDetail(number) {
    const paper = papers.find((entry) => entry.n === number);
    if (!paper) return '';
    return `<div class="eyebrow">PAPER ${esc(paper.n)} · ${esc(paper.code)}</div>
      <h2 id="detail-title">${esc(paper.title)}</h2>
      <p>${tx('Unabhängiges, nicht begutachtetes Manuskript', 'Independent, non-peer-reviewed manuscript')}</p>
      <h3>${tx('Forschungsschwerpunkt', 'Research focus')}</h3><p>${esc(tr(paper.focus))}</p>
      <h3>${tx('Konzeptioneller Rahmen', 'Conceptual framework')}</h3><p>${esc(tr(paper.desc))}</p>
      <p>${tx('PDF und öffentliche Repository-Links werden nach Freigabe ergänzt.', 'PDF and public repository links will be added after approval.')}</p>`;
  }

  function categoryDetail(id) {
    const category = cats.find((entry) => entry.id === id);
    if (!category) return '';
    const related = projects.filter((project) => project.cat.includes(id));
    return `<div class="eyebrow">EXPERTISE</div>
      <h2 id="detail-title">${esc(tr(category.title))}</h2><p>${esc(tr(category.desc))}</p>
      <h3>${tx('Technologien & Forschungsthemen', 'Technologies & research topics')}</h3>
      <div class="skills">${category.skills.map((skill) => `<span>${esc(skill)}</span>`).join('')}</div>
      <h3>${tx('Zugehörige Projekte', 'Related projects')}</h3>
      <div class="stack">${related.map((project) => `<button type="button" class="textbtn" data-project="${esc(project.id)}">${esc(tr(project.title))} →</button>`).join('')}</div>
      <button type="button" class="btn" data-view-category="${esc(category.id)}">${tx('Projektgalerie filtern', 'Filter project gallery')} →</button>`;
  }

  return {
    tx, title, description,
    sections: (filter = 'all') => renderSections({ tr, tx, esc, link, head, projectCards, attendanceLabel }, filter),
    footer: () => renderFooter({ link, tx }),
    projectCards, projectDetail, paperDetail, categoryDetail,
  };
}
