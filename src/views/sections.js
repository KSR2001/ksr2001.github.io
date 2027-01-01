import { masterCredits } from '../data/education-overviews';
import { cats, jobs, linkedInUrl, papers, profile, projects } from '../data/portfolio.js';
import { renderFilters } from './filters.js';
import { expertiseIcon } from './graphics.js';
import { globe } from './satellite.js';
import { sectionHref, sectionNumber, sections } from '../config/navigation';

// The section templates preserve the Version 10 markup and approved bilingual copy.
export function renderSections({ tr, tx, esc, link, head, cards, count, degreeCards }, selected) {
  function filtered(group, gridClass, label) {
    const active = selected[group] ?? 'all';
    return `${renderFilters({ tr, esc }, group, active, label, count)}
      <div id="${group === 'projects' ? 'projectgrid' : group + 'grid'}" class="${gridClass}" data-filter-grid="${group}">${cards(group, active)}</div>`;
  }

  const renderers = {
    home: (id) => `<div class="hero" id="${esc(id)}" tabindex="-1"><div><div class="status"><i></i>${tx('Offen für Berufseinstieg & Promotion','Open to job & PhD opportunities')}</div><div class="eyebrow">${tx('Forschung · Engineering · Technologie','Research · Engineering · Technology')}</div><div class="identity"><img class="portrait" src="/assets/profile/portrait.webp" alt="Kuldeep Singh" width="480" height="480"><h1>Kuldeep<br>Singh<b>.</b></h1></div><div class="role">${tx('KI-gestützte Cybersicherheit & GRC · IAM & Cloud · IoT & Geodatenwissenschaft','AI-Driven Cybersecurity & GRC · IAM & Cloud · IoT & Geospatial Data Science')}</div><p class="lead">${tx('Ich erforsche und entwickle innovative Lösungen in den Bereichen KI-gestützte Cybersicherheit, Governance, Risk und Compliance (GRC), Identity and Access Management (IAM) sowie digitale Resilienz.','I explore and develop innovative solutions in AI-driven cybersecurity, governance, risk and compliance (GRC), identity and access management (IAM) and digital resilience.')}</p><div class="location">◎ ${tx('Münster, Deutschland','Münster, Germany')}</div><div class="buttons"><a class="btn primary" href="${sectionHref('projects')}">${tx('Projekte entdecken','Explore projects')} ↓</a><a class="btn" href="${sectionHref('research')}">${tx('Forschung ansehen','Explore research')} →</a>${link(linkedInUrl,'LinkedIn','btn linkedin')}</div></div>${globe(tx)}</div>
<div class="statbar"><div class="stat"><strong>${masterCredits} ECTS</strong><span>${tx('Masterstudium abgeschlossen','Master’s coursework completed')}</span></div><div class="stat"><strong>${esc(profile.grades.master)}</strong><span>${tx('Master-Gesamtnote','M.Sc. overall German grade')}</span><span class="stat-sub">${tx('Masterarbeit mit BSI – '+profile.grades.thesis+' (deutsche Note)','M.Sc. thesis with BSI – '+profile.grades.thesis+' (German thesis grade)')}</span></div><div class="stat"><strong>${projects.length}</strong><span>${tx('Technische Projekte','Technical projects')}</span></div><div class="stat"><strong>${String(papers.length).padStart(2, '0')}</strong><span>${tx('Forschungsmanuskripte','Research manuscripts')}</span></div></div>`,
    expertise: (_id, number) => `${head(number + ' / EXPERTISE',tx('Fachgebiete entdecken','Explore my expertise'),tx('Sechs Fachgebiete, verbunden durch angewandte Forschung und technische Projekte.','Six technical domains connected through applied research and engineering projects.'))}<div class="grid">${cats.map(c=>`<button class="expert card" data-cat="${esc(c.id)}">${expertiseIcon(c.icon)}<h3>${esc(tr(c.title))}</h3><p>${esc(tr(c.desc))}</p><span>${tx('Details & Projekte','Skills & projects')} →</span></button>`).join('')}</div>`,
    experience: (_id, number) => `${head(number + ' / EXPERIENCE',tx('Berufserfahrung','Experience'),tx('M.Sc. in Geoinformatics and Spatial Data Science, Universität Münster. Abgeschlossene Masterarbeit mit dem BSI und Forschungserfahrung am Spatial Intelligence Lab.','M.Sc. in Geoinformatics and Spatial Data Science, University of Münster. Completed master’s thesis with BSI and research experience at the Spatial Intelligence Lab.'))}<div class="experience-layout"><div class="timeline">${jobs.map(j=>`<article class="time" id="experience-${esc(j.id)}" tabindex="-1"><small>${esc(j.date)} <span class="job-duration">(${esc(tr(j.duration))})</span></small><h3>${esc(tr(j.title))}</h3><div class="label">${esc(tr(j.org))}</div><div class="label job-employment">${esc(tr(j.employment))}</div><p>${esc(tr(j.desc))}</p>${j.overview || j.project ? `<div class="links">
      ${j.overview ? `<button type="button" class="textbtn" data-experience="${esc(j.id)}">${tx('Tätigkeitsübersicht','Experience Overview')} →</button>` : ''}
      ${j.project ? `<button type="button" class="textbtn" data-project="${esc(j.project)}">${tx('Zugehöriges Projekt','Related project')} →</button>` : ''}
    </div>` : ''}</article>`).join('')}</div></div>`,
    education: (_id, number) => `${head(number + ' / EDUCATION',tx('Ausbildung & Sprachen','Education & languages'),tx('Akademischer Werdegang und Sprachkenntnisse.','Academic background and language proficiency.'))}<div class="grid">${degreeCards()}<article class="card edu"><div class="eyebrow">${tx('Sprachen','Languages')}</div>${profile.languages.map(l=>`<div class="langrow"><span>${esc(tr(l.name))}</span><b>${esc(tr(l.level))}</b></div>${l.enrolment ? `<p class="language-enrolment">${esc(tr(l.enrolment))}</p>` : ''}`).join('')}</article></div>`,
    projects: (_id, number) => `${head(number + ' / PROJECT LAB',tx('Projektlabor','Projects Lab'),tx('Von KI-gestützter Cybersicherheit bis zu interaktiven Simulationen. Wählen Sie ein Fachgebiet oder öffnen Sie ein Projekt.','From AI-enabled cybersecurity to interactive simulations. Filter by domain or open a project to learn more.'))}
      ${filtered('projects', 'grid', tx('Projekte filtern', 'Filter projects'))}`,
    research: (_id, number) => `${head(number + ' / RESEARCH LIBRARY',tx('Forschungsbibliothek','Research Library'))}
      ${filtered('research', '', tx('Forschungsarbeiten filtern', 'Filter research documents'))}`,
    training: (_id, number) => `${head(number + ' / CERTIFICATIONS',tx('Zertifikate & Weiterbildung','Certifications & training'),tx('Erworbene Zertifikate, abgeschlossene Kurse und laufende Vorbereitung.','Earned certifications, completed courses and ongoing preparation.'))}
      ${filtered('training', 'grid', tx('Zertifikate und Weiterbildung filtern', 'Filter certifications and training'))}`,
    events: (_id, number) => `${head(number + ' / FIELD NOTES',tx('Konferenzen & Events','Conferences & events'),tx('Teilnahme an Fachveranstaltungen zu Cybersicherheit, Verteidigung, Raumfahrt und Geoinformatik.','Participation in cybersecurity, defence, aerospace and geospatial events.'))}
      ${filtered('events', 'eventgrid', tx('Veranstaltungen filtern', 'Filter events'))}`,
    achievements: (_id, number) => `${head(number + ' / ACHIEVEMENTS', tx('Akademische und berufliche Erfolge', 'Academic & Professional Achievements'), tx('Akademische Auszeichnungen, Stipendien und besondere Leistungen.', 'Academic distinctions, scholarships and notable achievements.'))}
      ${filtered('achievements', 'grid', tx('Erfolge filtern', 'Filter achievements'))}`,
    blog: (_id, number) => `${head(number + ' / NOTES',tx('Technischer Blog','Technical blog'),tx('Ein Bereich für technische Artikel, Forschungsnotizen und Projekteinblicke.','A space for technical articles, research notes and project insights.'))}
      ${filtered('blog', 'grid', tx('Artikel filtern', 'Filter articles'))}`,
    contact: (_id, number) => `<div class="contact"><div><div class="eyebrow">${number} / CONNECT</div><h2>${tx('Lassen Sie uns vernetzen.','Let’s connect.')}</h2><p>${tx('Für berufliche Möglichkeiten, Forschungskooperationen und fachlichen Austausch.','For career opportunities, research collaboration and technical conversations.')}</p><p>◎ ${tx('Münster, Deutschland','Münster, Germany')}</p></div>${link(linkedInUrl,tx('Auf LinkedIn vernetzen','Connect on LinkedIn'),'btn linkedin')}</div>`,
  };

  for (const id of Object.keys(renderers)) sectionHref(id);
  return sections.map(({ id, order }) => {
    if (!Object.hasOwn(renderers, id)) throw new Error('Registered section has no renderer: ' + id);
    const content = renderers[id](id, sectionNumber(order));
    return id === 'home' ? content : `<section id="${esc(id)}" tabindex="-1">${content}</section>`;
  }).join('\n');
}
