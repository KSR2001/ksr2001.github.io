import { achievements } from '../data/achievements';
import { publishedArticles } from '../data/blog';
import { filterGroups, matchesCategory } from '../data/categories';
import { evidenceImage } from '../data/evidence-images';
import { eventOverviews } from '../data/event-overviews';
import { events, projects } from '../data/portfolio.js';
import { training } from '../data/certifications';
import { visiblePdf } from '../data/visible-pdf-documents';
import { researchTitle } from './research.js';

export function createAdditionalSections({ tr, tx, esc, link, tags, attendanceLabel, language }) {
  const overviewLabels = {
    training: tx('Kursübersicht', 'Course Overview'),
    achievements: tx('Leistungsübersicht', 'Achievement Overview'),
    events: tx('Veranstaltungsübersicht', 'Event Overview'),
    blog: tx('Artikel lesen', 'Read Article'),
  };
  const labels = {
    'in-progress': tx('In Bearbeitung', 'In progress'),
    completed: tx('Abgeschlossen', 'Completed'),
    certified: tx('Zertifiziert', 'Certified'),
  };
  const button = (action, id, label) =>
    `<button type="button" class="textbtn" data-${action}="${esc(id)}">${esc(label)} →</button>`;
  const facts = (items) => `<dl class="experience-facts">${items.map(([label, value]) =>
    `<div><dt class="label">${esc(tr(label))}</dt><dd>${esc(tr(value))}</dd></div>`).join('')}</dl>`;
  const empty = (message) => `<div class="empty">${esc(message)}</div>`;
  const imageActions = (id, label) => {
    const image = id && evidenceImage(id);
    return image ? button('image', id, label) + (image.source ? link(image.source, 'GitHub') : '') : '';
  };
  const pdfActions = (id, label) => {
    const pdf = id && visiblePdf(id);
    return pdf ? button('pdf', id, label) + (pdf.source ? link(pdf.source, 'GitHub') : '') : '';
  };
  const categoryTags = (group, { categories }) => tags(filterGroups[group]
    .filter(({ id }) => categories.includes(id)).map(({ title }) => tr(title)));

  function trainingResources(record) {
    const document = record.document;
    if (document?.type === 'progress-report') {
      const pdf = visiblePdf(document.id);
      if (!pdf) return '';
      return `<div class="links">${button('pdf', document.id, tx('Lernfortschritt ansehen', 'View Progress Report'))}
        ${document.date ? `<small>${esc(tr(document.date))}</small>` : ''}
        ${pdf.source ? link(pdf.source, tx('Auf GitHub öffnen', 'Open on GitHub')) : ''}</div>`;
    }
    const label = tx('Zertifikat ansehen', 'View Certificate');
    return [document && pdfActions(document.id, label), imageActions(record.imageId, label)].filter(Boolean).join('');
  }

  function trainingCard(record) {
    const progress = record.progress;
    const percentage = progress?.percentage;
    const hasProgress = Number.isFinite(percentage) && percentage >= 0 && percentage <= 100;
    const summary = [record.issuer, record.date && tr(record.date), record.duration && tr(record.duration)].filter(Boolean);
    return `<article class="card pad" data-training-card="${esc(record.id)}">
      <div class="label">${esc(labels[record.status])}</div><h3>${esc(tr(record.title))}</h3>
      <p>${esc(summary.join(' · '))}</p><p>${esc(tr(record.description))}${hasProgress ? ' · ' + tx('Stand', 'Updated') + ' ' + esc(tr(progress.updated)) : ''}</p>
      ${categoryTags('training', record)}
      ${hasProgress ? `<div class="progress" role="progressbar" aria-label="${esc(progress.label)}" aria-valuenow="${percentage}" aria-valuemin="0" aria-valuemax="100"><span style="width:${percentage}%"></span></div><strong>${percentage}%</strong><p>${esc(tr(progress.note))}</p>` : ''}
      ${record.overview ? `<div class="links">${button('course', record.id, overviewLabels.training)}${trainingResources(record)}</div>` : trainingResources(record)}
    </article>`;
  }

  function courseDetail(id) {
    const record = training.find((entry) => entry.id === id);
    if (!record?.overview) return '';
    const fields = [
      [tx('Anbieter', 'Issuer'), record.issuer],
      [tx('Status', 'Status'), labels[record.status]],
      [tx('Nachweis', 'Evidence type'), record.evidenceType],
      [tx('Datum', 'Date'), record.date],
      [tx('Dauer', 'Duration'), record.duration],
      [tx('Kursleitung', 'Instructor'), record.instructor],
    ].filter(([, value]) => value);
    return `<div class="long-detail course-detail" data-overview-kind="courseDetail" data-overview-id="${esc(id)}">
      <h2 id="detail-title">${esc(tr(record.title))}</h2>${facts(fields)}
      <h3>${overviewLabels.training}</h3><p>${esc(tr(record.overview))}</p>
      ${record.skills?.length ? tags(record.skills.map(tr)) : ''}
      ${record.document?.signaturesRedacted ? `<p>${tx('In der öffentlichen Kopie wurden beide Unterschriften entfernt.', 'Both signatures were removed from the public copy.')}</p>` : ''}
      <div class="links">${trainingResources(record)}</div>
    </div>`;
  }

  function eventCard(event) {
    return `<article class="card event"><div class="eyebrow">${esc(event.date ?? tr(eventOverviews[event.id].period))}</div>
      <h3>${esc(event.name)}</h3>
      <p class="cityline">${esc(tr(event.city))} <span aria-hidden="true">|</span> <span class="attendance">${esc(attendanceLabel(event.attendance))}</span></p>
      <div class="links">${button('event', event.id, overviewLabels.events)}
      ${link(event.url, tx('Event-Website', 'Event website'))}</div></article>`;
  }

  function achievementResources(record) {
    return imageActions(record.imageId, record.id === 'silver-medal' ? tx('Medaille ansehen', 'View Medal') : tx('Nachweis ansehen', 'View Evidence')) +
      pdfActions(record.pdfId, tx('Nachweis ansehen', 'View Evidence'));
  }

  function achievementCard(record) {
    return `<article class="card pad" data-achievement-card="${esc(record.id)}">
      <h3>${esc(tr(record.title))}</h3><p>${esc(tr(record.context))}</p>
      ${categoryTags('achievements', record)}<p>${esc(tr(record.description))}</p>
      <div class="links">${button('achievement', record.id, overviewLabels.achievements)}${achievementResources(record)}</div>
    </article>`;
  }

  function achievementDetail(id) {
    const record = achievements.find((entry) => entry.id === id);
    if (!record) return '';
    return `<div class="long-detail achievement-detail" data-overview-kind="achievementDetail" data-overview-id="${esc(id)}">
      <h2 id="detail-title">${esc(tr(record.title))}</h2>
      <p>${esc(tr(record.context))}</p>${categoryTags('achievements', record)}
      ${record.facts?.length ? facts(record.facts) : ''}
      <h3>${overviewLabels.achievements}</h3><p>${esc(tr(record.overview))}</p>
      <div class="links">${achievementResources(record)}</div></div>`;
  }

  function articleDate(date) {
    const parsed = new Date(date + 'T00:00:00Z');
    return /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(parsed.getTime())
      ? new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeZone: 'UTC' }).format(parsed)
      : '';
  }

  function articleCard(article) {
    const thumbnail = article.thumbnail;
    return `<article class="card pad">
      ${thumbnail && /^\/assets\/blog\/[a-z0-9][a-z0-9_-]*\.(jpg|jpeg|png|webp)$/.test(thumbnail.src)
        ? `<img class="blog-thumbnail" src="${esc(thumbnail.src)}" alt="${esc(tr(thumbnail.alt))}" loading="lazy" decoding="async">` : ''}
      <div class="label">${esc(articleDate(article.date))} · ${esc(article.readingMinutes)} ${tx('Min. Lesezeit', 'min read')}</div>
      <h3>${esc(tr(article.title))}</h3><p>${esc(tr(article.summary))}</p>${tags(article.tags)}
      <div class="links">${button('article', article.id, overviewLabels.blog)}</div>
    </article>`;
  }

  function articleDetail(id) {
    const article = publishedArticles.find((entry) => entry.id === id);
    if (!article) return '';
    const references = (article.references ?? []).map(({ title, url }) => link(url, tr(title))).join('');
    const related = [
      ...(article.relatedProjects ?? []).flatMap((key) => {
        const project = projects.find((entry) => entry.id === key);
        return project ? [button('project', key, tr(project.title))] : [];
      }),
      ...(article.relatedResearch ?? []).flatMap((key) => {
        const title = researchTitle(key);
        return title ? [button('paper', key, tr(title))] : [];
      }),
    ];
    return `<div class="long-detail"><h2 id="detail-title">${esc(tr(article.title))}</h2>
      ${article.content.map((text) => `<p>${esc(tr(text))}</p>`).join('')}
      ${references ? `<div class="links">${references}</div>` : ''}
      ${related.length ? `<div class="links">${related.join('')}</div>` : ''}</div>`;
  }

  const grids = {
    training: [training, trainingCard, tx('In dieser Kategorie sind derzeit keine Zertifikate oder Weiterbildungen aufgeführt.', 'No certifications or training listed in this category yet.')],
    events: [events, eventCard, tx('In dieser Kategorie sind derzeit keine Veranstaltungen aufgeführt.', 'No events listed in this category yet.')],
    achievements: [achievements, achievementCard, tx('In dieser Kategorie sind derzeit keine Erfolge aufgeführt.', 'No achievements listed in this category yet.')],
    blog: [publishedArticles, articleCard, tx('In dieser Kategorie wurden bisher keine Artikel veröffentlicht.', 'No articles published in this category yet.')],
  };
  function cards(group, active) {
    const [records, render, emptyMessage] = grids[group];
    const matches = records.filter(({ categories }) => matchesCategory(categories, active));
    return matches.length ? matches.map(render).join('') : empty(emptyMessage);
  }
  return { cards, courseDetail, achievementDetail, articleDetail };
}
