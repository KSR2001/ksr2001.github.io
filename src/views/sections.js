import { masterCredits } from '../data/education-overviews';
import { cats, events, jobs, linkedInUrl, papers, profile, projects, training } from '../data/portfolio.js';
import { globe } from './satellite.js';
import { sectionHref, sectionNumber, sections } from '../config/navigation';

// The section templates preserve the Version 10 markup and approved bilingual copy.
export function renderSections({ tr, tx, esc, link, head, projectCards, attendanceLabel, paperLinks, trainingDocument, degreeCards }, filter) {
  function trainingCard(record) {
    const status = {
      'in-progress': tx('In Bearbeitung', 'In progress'),
      completed: tx('Abgeschlossen', 'Completed'),
      certified: tx('Zertifiziert', 'Certified'),
    }[record.status];
    const progress = record.progress;
    const percentage = progress?.percentage;
    const showProgress = Number.isFinite(percentage) && percentage >= 0 && percentage <= 100;

    return `<article class="card pad"><div class="label">${esc(status)}</div><h3>${esc(tr(record.title))}</h3>
      <p>${esc(tr(record.description))}${record.date ? ' · ' + esc(tr(record.date)) : ''}${showProgress ? ' · ' + tx('Stand', 'Updated') + ' ' + esc(tr(progress.updated)) : ''}</p>
      ${showProgress ? `<div class="progress" role="progressbar" aria-label="${esc(progress.label)}" aria-valuenow="${percentage}" aria-valuemin="0" aria-valuemax="100"><span style="width:${percentage}%"></span></div><strong>${percentage}%</strong><p>${esc(tr(progress.note))}</p>` : ''}
      ${record.document ? trainingDocument(record.document) : ''}</article>`;
  }

  const renderers = {
    home: (id) => `<div class="hero" id="${esc(id)}" tabindex="-1"><div><div class="status"><i></i>${tx('Offen für Berufseinstieg & Promotion','Open to job & PhD opportunities')}</div><div class="eyebrow">${tx('Forschung · Engineering · Technologie','Research · Engineering · Technology')}</div><div class="identity"><img class="portrait" src="/assets/profile/portrait.webp" alt="Kuldeep Singh" width="480" height="480"><h1>Kuldeep<br>Singh<b>.</b></h1></div><div class="role">${tx('Cybersicherheit & KI<br>Geodatenwissenschaft · Digitale Zwillinge','Cybersecurity & AI<br>Geospatial Data Science · Digital Twins')}</div><p class="lead">${tx('Ich entwickle und erforsche sichere, intelligente und resiliente Systeme an der Schnittstelle von KI, räumlichen Daten und Simulation.','I build and investigate secure, intelligent and resilient systems at the intersection of AI, spatial data and simulation.')}</p><div class="location">◎ ${tx('Münster, Deutschland','Münster, Germany')}</div><div class="buttons"><a class="btn primary" href="${sectionHref('projects')}">${tx('Projekte entdecken','Explore projects')} ↓</a><a class="btn" href="${sectionHref('research')}">${tx('Forschung ansehen','Explore research')} →</a>${link(linkedInUrl,'LinkedIn','btn linkedin')}</div></div>${globe(tx)}</div>
<div class="statbar"><div class="stat"><strong>${masterCredits} ECTS</strong><span>${tx('Masterstudium abgeschlossen','Master’s coursework completed')}</span></div><div class="stat"><strong>${esc(profile.grades.master)}</strong><span>${tx('Master-Gesamtnote','M.Sc. overall German grade')}</span><span class="stat-sub">${tx('Masterarbeit mit BSI – '+profile.grades.thesis+' (deutsche Note)','M.Sc. thesis with BSI – '+profile.grades.thesis+' (German thesis grade)')}</span></div><div class="stat"><strong>${projects.length}</strong><span>${tx('Technische Projekte','Technical projects')}</span></div><div class="stat"><strong>03</strong><span>${tx('Forschungsmanuskripte','Research manuscripts')}</span></div></div>`,
    expertise: (_id, number) => `${head(number + ' / EXPERTISE',tx('Fachgebiete entdecken','Explore my expertise'),tx('Sechs Fachgebiete, verbunden durch angewandte Forschung und technische Projekte.','Six technical domains connected through applied research and engineering projects.'))}<div class="grid">${cats.map(c=>`<button class="expert card" data-cat="${esc(c.id)}"><span class="icon">${esc(c.icon)}</span><h3>${esc(tr(c.title))}</h3><p>${esc(tr(c.desc))}</p><span>${tx('Details & Projekte','Skills & projects')} →</span></button>`).join('')}</div>`,
    experience: (_id, number) => `${head(number + ' / EXPERIENCE',tx('Berufserfahrung','Experience'),tx('M.Sc. in Geoinformatics and Spatial Data Science, Universität Münster. Abgeschlossene Masterarbeit mit dem BSI und Forschungserfahrung am Spatial Intelligence Lab.','M.Sc. in Geoinformatics and Spatial Data Science, University of Münster. Completed master’s thesis with BSI and research experience at the Spatial Intelligence Lab.'))}<div class="experience-layout"><div class="timeline">${jobs.map(j=>`<article class="time" id="experience-${esc(j.id)}" tabindex="-1"><small>${esc(j.date)} <span class="job-duration">(${esc(tr(j.duration))})</span></small><h3>${esc(tr(j.title))}</h3><div class="label">${esc(tr(j.org))}</div><div class="label job-employment">${esc(tr(j.employment))}</div><p>${esc(tr(j.desc))}</p>${j.overview || j.project ? `<div class="links">
      ${j.overview ? `<button type="button" class="textbtn" data-experience="${esc(j.id)}">${tx('Tätigkeitsübersicht','Experience Overview')} →</button>` : ''}
      ${j.project ? `<button type="button" class="textbtn" data-project="${esc(j.project)}">${tx('Zugehöriges Projekt','Related project')} →</button>` : ''}
    </div>` : ''}</article>`).join('')}</div></div>`,
    education: (_id, number) => `${head(number + ' / EDUCATION',tx('Ausbildung & Sprachen','Education & languages'),tx('Akademischer Werdegang und Sprachkenntnisse.','Academic background and language proficiency.'))}<div class="grid">${degreeCards()}<article class="card edu"><div class="eyebrow">${tx('Sprachen','Languages')}</div>${profile.languages.map(l=>`<div class="langrow"><span>${esc(tr(l.name))}</span><b>${esc(tr(l.level))}</b></div>${l.enrolment ? `<p class="language-enrolment">${esc(tr(l.enrolment))}</p>` : ''}`).join('')}</article></div>`,
    projects: (_id, number) => `${head(number + ' / PROJECT LAB',tx('Projektlabor','Projects Lab'),tx('Von KI-gestützter Cybersicherheit bis zu interaktiven Simulationen. Wählen Sie ein Fachgebiet oder öffnen Sie ein Projekt.','From AI-enabled cybersecurity to interactive simulations. Filter by domain or open a project to learn more.'))}<div class="filters" id="filters">${[['all',tx('Alle','All')],...cats.map(c=>[c.id,tr(c.title)])].map(([id,t])=>`<button class="filter" data-filter="${esc(id)}" aria-pressed="${filter===id}">${esc(t)}</button>`).join('')}</div><div class="grid" id="projectgrid">${projectCards(filter)}</div>`,
    research: (_id, number) => `${head(number + ' / RESEARCH LIBRARY',tx('Unabhängige Forschung','Independent research'))}<div class="grid">${papers.map(p=>`<article class="card pad research"><div class="num">${esc(p.n)}</div><div class="label">${esc(p.code)} / ${tx('Literaturarbeit','Literature review')}</div><h3>${esc(p.title)}</h3><p>${esc(tr(p.desc))}</p><div class="links"><button class="textbtn" data-paper="${esc(p.n)}">${tx('Forschungsüberblick','Research Overview')} →</button>${paperLinks(p)}</div></article>`).join('')}</div>`,
    training: (_id, number) => `${head(number + ' / CERTIFICATIONS',tx('Zertifikate & Weiterbildung','Certifications & training'),tx('Erworbene Zertifikate, abgeschlossene Kurse und laufende Vorbereitung.','Earned certifications, completed courses and ongoing preparation.'))}<div class="grid">${training.map(trainingCard).join('')}</div>`,
    events: (_id, number) => `${head(number + ' / FIELD NOTES',tx('Konferenzen & Events','Conferences & events'),tx('Teilnahme an Fachveranstaltungen zu Cybersicherheit, Verteidigung und Raumfahrt.','Participation in cybersecurity, defence and space-industry events.'))}<div class="eventgrid">${events.map(e=>`<article class="card event"><div class="eyebrow">${esc(e.date)}</div><h3>${esc(e.name)}</h3><p class="cityline">${esc(tr(e.city))}${e.attendance?` <span aria-hidden="true">|</span> <span class="attendance">${esc(attendanceLabel(e.attendance))}</span>`:''}</p>${link(e.url,tx('Event-Website','Event website'))}</article>`).join('')}</div>`,
    blog: (_id, number) => `${head(number + ' / NOTES',tx('Technischer Blog','Technical blog'),tx('Ein Bereich für technische Artikel, Forschungsnotizen und Projekteinblicke.','A space for technical articles, research notes and project insights.'))}<div class="empty">${tx('Noch keine Artikel veröffentlicht.','No articles published yet.')}</div>`,
    contact: (_id, number) => `<div class="contact"><div><div class="eyebrow">${number} / CONNECT</div><h2>${tx('Lassen Sie uns vernetzen.','Let’s connect.')}</h2><p>${tx('Für berufliche Möglichkeiten, Forschungskooperationen und fachlichen Austausch.','For career opportunities, research collaboration and technical conversations.')}</p><p>◎ ${tx('Münster, Deutschland','Münster, Germany')}</p></div>${link(linkedInUrl,tx('Auf LinkedIn vernetzen','Connect on LinkedIn'),'btn linkedin')}</div>`,
  };

  for (const id of Object.keys(renderers)) sectionHref(id);
  return sections.map(({ id, order }) => {
    if (!Object.hasOwn(renderers, id)) throw new Error('Registered section has no renderer: ' + id);
    const content = renderers[id](id, sectionNumber(order));
    return id === 'home' ? content : `<section id="${esc(id)}" tabindex="-1">${content}</section>`;
  }).join('\n');
}
