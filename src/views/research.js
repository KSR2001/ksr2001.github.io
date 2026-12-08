import { cats, jobs, papers, projects } from '../data/portfolio.js';
import { visiblePdf } from '../data/visible-pdf-documents';
import { academicResearch, independentOverviews } from '../data/research-library';

const records = [
  ...papers.map((paper) => ({
    ...independentOverviews[paper.n],
    id: paper.n,
    title: paper.title,
    code: paper.code,
    summary: paper.desc,
    focus: paper.focus,
    kind: 'manuscript',
    status: 'independent',
    authorship: 'Kuldeep Singh',
  })),
  ...academicResearch,
];

export function createResearchView({ tr, tx, esc, link, tags }) {
  const overviewLabel = tx('Forschungsüberblick', 'Research Overview');
  const readLabel = tx('PDF lesen', 'Read PDF');

  const groups = [
    ['independent', tx('Unabhängige Forschungsmanuskripte', 'Independent Research Manuscripts')],
    ['masters', tx('Akademische Arbeiten aus dem Masterstudium', 'Master’s Academic Reports')],
    ['bachelors', tx('Akademische Arbeiten aus dem Bachelorstudium', 'Bachelor’s Academic Reports')],
    ['published', tx('Veröffentlichte Fachartikel', 'Published Papers')],
  ];
  const publicationStatus = {
    independent: tx('Unabhängiges, nicht begutachtetes Manuskript', 'Independent, non-peer-reviewed manuscript'),
    coursework: tx('Akademische Kursarbeit', 'Academic coursework'),
    published: tx('Formal veröffentlicht', 'Formally published'),
  };
  const kindLabels = {
    manuscript: tx('Forschungsmanuskript', 'Research manuscript'),
    review: tx('Literaturübersicht', 'Literature review'),
    proposal: tx('Forschungsexposé', 'Research proposal'),
    study: tx('Studienprojektbericht', 'Study project report'),
    technical: tx('Technischer Projektbericht', 'Technical project report'),
    internship: tx('Praktikumsbericht', 'Internship report'),
    presentation: tx('Akademische Präsentation', 'Academic presentation'),
    published: tx('Veröffentlichter Fachartikel', 'Published paper'),
  };
  const levels = {
    masters: tx('Masterstudium', 'Master’s'),
    bachelors: tx('Bachelorstudium', 'Bachelor’s'),
  };
  const institutions = {
    masters: tx('Universität Münster', 'University of Münster'),
    bachelors: 'Amity University Noida',
  };
  const groupOf = (record) => record.status === 'coursework' ? record.level : record.status;

  function resources(record, fromOverview = false) {
    const pdf = visiblePdf(record.id);
    if (!pdf) {
      return `<span class="research-unavailable">${tx('PDF wartet auf Freigabe zur Veröffentlichung', 'PDF pending publication review')}</span>`;
    }
    const back = fromOverview ? ` data-pdf-back="${esc(record.id)}"` : '';
    return `<button type="button" class="textbtn" data-pdf="${esc(record.id)}"${back}>${readLabel} →</button>
      ${pdf.source ? link(pdf.source, 'GitHub') : ''}`;
  }

  function researchCards(filter) {
    const matches = records.filter((record) => filter === 'all' ||
      (filter === 'published' ? record.status === 'published' : record.categories.includes(filter)));
    if (!matches.length) {
      return `<div class="empty">${filter === 'published'
        ? tx('Derzeit sind keine formal veröffentlichten wissenschaftlichen Fachartikel aufgeführt.', 'No formally published academic papers listed yet.')
        : tx('In dieser Kategorie sind keine Arbeiten aufgeführt.', 'No documents listed in this category.')}</div>`;
    }
    return groups.map(([id, label]) => {
      const items = matches.filter((record) => groupOf(record) === id);
      if (!items.length) return '';
      return `<div class="research-group" data-research-group="${id}">
        <h3>${label} <small>(${items.length})</small></h3>
        <div class="grid">${items.map((record) => {
    const label = [record.code, kindLabels[record.kind], levels[record.level], record.year].filter(Boolean).join(' · ');
    return `<article class="card pad research">
              ${record.code ? `<div class="num">${esc(record.id)}</div>` : ''}
              <div class="label">${esc(label)}</div>
              <h4>${esc(tr(record.title))}</h4>
              <p>${esc(tr(record.summary))}</p>
              <small>${publicationStatus[record.status]}</small>
              ${tags(record.tags)}
              <div class="links"><button type="button" class="textbtn" data-paper="${esc(record.id)}">${overviewLabel} →</button>${resources(record)}</div>
            </article>`;
  }).join('')}</div>
      </div>`;
    }).join('');
  }

  function researchFilters(active) {
    const choices = [
      ['all', tx('Alle', 'All')],
      ...cats.map((category) => [category.id, tr(category.title)]),
      ['published', tx('Veröffentlichte Fachartikel', 'Published Papers')],
    ];
    return `<div class="filters" role="group" aria-label="${tx('Forschungsarbeiten filtern', 'Filter research documents')}">
      ${choices.map(([id, label]) => `<button type="button" class="filter" data-research-filter="${esc(id)}" aria-pressed="${active === id}">${esc(label)}</button>`).join('')}
    </div>`;
  }

  function relatedResearch(key, id) {
    const related = records.filter((record) => record[key]?.includes(id));
    if (!related.length) return '';
    return `<h3>${tx('Zugehörige Forschungsarbeiten', 'Related Research')}</h3>
      <div class="stack">${related.map((record) => `<button type="button" class="textbtn" data-paper="${esc(record.id)}">${esc(tr(record.title))} →</button>`).join('')}</div>`;
  }

  function researchDetail(id) {
    const record = records.find((entry) => entry.id === id);
    if (!record) return '';
    const isProposal = record.kind === 'proposal';
    const facts = [
      [tx('Dokumenttyp', 'Document type'), kindLabels[record.kind]],
      [tx('Akademisches Niveau', 'Academic level'), levels[record.level]],
      [tx('Hochschule', 'Institution'), institutions[record.level]],
      [tx('Jahr', 'Year'), record.year],
      [tx('Urheberschaft', 'Authorship'), tr(record.authorship)],
      [tx('Publikationsstatus', 'Publication status'), publicationStatus[record.status]],
    ];
    if (record.publication) {
      const metadata = record.publication;
      facts.push([tx('Autorinnen und Autoren', 'Authors'), metadata.authors.join(', ')],
        [tx('Zeitschrift oder Konferenz', 'Journal or conference'), metadata.venue],
        [tx('Publikationsjahr', 'Publication year'), metadata.year],
        ['DOI', metadata.doi]);
      if (metadata.peerReviewed !== undefined) facts.push([tx('Begutachtet', 'Peer-reviewed'),
        metadata.peerReviewed ? tx('Ja', 'Yes') : tx('Nein', 'No')]);
    }
    const sections = [
      [overviewLabel, record.summary],
      [tx('Forschungsziel', 'Research Objective'), record.objective],
      [isProposal ? tx('Vorgeschlagene Methodik', 'Proposed Methodology') : tx('Methodik', 'Methodology'), record.methodology],
      [isProposal ? tx('Erwartete Forschungsbeiträge', 'Expected Research Contributions') : tx('Ergebnisse oder Beiträge', 'Key Findings or Contributions'), record.contribution],
    ];
    const related = [
      ...(record.projects ?? []).map((projectId) => {
        const project = projects.find((entry) => entry.id === projectId);
        return project ? `<button type="button" class="textbtn" data-project="${esc(project.id)}">${esc(tr(project.title))} →</button>` : '';
      }),
      ...(record.experiences ?? []).map((experienceId) => {
        const job = jobs.find((entry) => entry.id === experienceId);
        if (!job) return '';
        return job.overview
          ? `<button type="button" class="textbtn" data-experience="${esc(job.id)}">${esc(tr(job.title))} →</button>`
          : `<a href="#experience-${esc(job.id)}" data-dialog-link>${esc(tr(job.title))} →</a>`;
      }),
    ].filter(Boolean);
    return `<div class="long-detail research-detail">
      ${record.code ? `<div class="eyebrow">PAPER ${esc(record.id)} · ${esc(record.code)}</div>` : ''}
      <h2 id="detail-title">${esc(tr(record.title))}</h2>
      ${record.sourceTitle && record.sourceTitle !== tr(record.title) ? `<p lang="en">${esc(record.sourceTitle)}</p>` : ''}
      <dl class="experience-facts">${facts.filter(([, value]) => value).map(([label, value]) =>
    `<div><dt class="label">${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>
      ${sections.map(([heading, copy]) => `<h3>${esc(heading)}</h3><p>${esc(tr(copy))}</p>`).join('')}
      ${record.focus ? `<h3>${tx('Forschungsschwerpunkt', 'Research focus')}</h3><p>${esc(tr(record.focus))}</p>` : ''}
      <h3>${tx('Technische Kompetenzen', 'Technical Skills')}</h3>
      ${tags(record.tags)}
      <h3>${tx('Forschungsrelevanz', 'Research Relevance')}</h3><p>${esc(tr(record.relevance))}</p>
      ${related.length ? `<h3>${tx('Zugehörige Projekte und Tätigkeiten', 'Related Projects and Experience')}</h3><div class="links">${related.join('')}</div>` : ''}
      <h3>${tx('Dokumentressourcen', 'Document Resources')}</h3>
      <div class="links">${resources(record, true)}
        ${record.publication?.publisherUrl ? link(record.publication.publisherUrl, tx('Verlagswebsite', 'Publisher website')) : ''}
      </div>
    </div>`;
  }

  return { researchCards, researchFilters, researchDetail, relatedResearch };
}

export function researchTitle(id) {
  return records.find((entry) => entry.id === id)?.title;
}
