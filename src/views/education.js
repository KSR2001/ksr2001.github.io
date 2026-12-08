import { education, bachelorCgpa, bachelorDistinction } from '../data/education-overviews';
import { jobs, profile, projects } from '../data/portfolio.js';

export function createEducationView({ tr, tx, esc, link, language }) {
  const overviewLabel = tx('Studienübersicht', 'Degree Overview');
  const programmeLink = (degree) => link(degree.programmeUrl, tx('Studiengangswebsite', 'Programme Website'));

  function degreeCards() {
    return education.map((degree, index) => {
      const isMaster = degree.id === 'master';
      const metrics = isMaster
        ? `${degree.credits} ECTS · ${tx('Gesamtnote', 'Overall grade')} ${profile.grades.master}`
        : `${tr(bachelorDistinction)} · ${tx('2. Rang', 'Second in academics')} · CGPA ${tr(bachelorCgpa)}`;
      return `<article class="card edu">
        <div class="eyebrow">${tx('Ausbildung', 'Education')} / 0${index + 1}</div>
        <h3>${esc(degree.cardTitle)}</h3>
        <p>${esc(tr(degree.institution))} · ${esc(degree.date)}</p>
        <p>${esc(metrics)}</p>
        ${isMaster ? '' : `<p>${tx('Deutsche Notenäquivalenz', 'German grade equivalent')}: ${esc(profile.grades.bachelor)}</p>`}
        <div class="links">
          <button type="button" class="textbtn" data-degree="${esc(degree.id)}">${overviewLabel} →</button>
          ${programmeLink(degree)}
        </div>
      </article>`;
    }).join('');
  }

  function projectAction(id) {
    const project = projects.find((entry) => entry.id === id);
    return project ? `<button type="button" class="textbtn" data-project="${esc(project.id)}">${esc(tr(project.title))} →</button>` : '';
  }

  function placementContent(placement) {
    const job = jobs.find((entry) => entry.id === placement.experienceId);
    const organisation = tr(job.overview?.organisation ?? job.org).replace(' · ', ', ');
    const location = placement.location;
    const thesis = job.overview?.thesisTitle;
    const grade = job.grade ? profile.grades[job.grade] : undefined;
    const label = job.overview ? tx('Tätigkeitsübersicht', 'Experience Overview') : tr(job.title);
    const experience = job.overview
      ? `<button type="button" class="textbtn" data-experience="${esc(job.id)}">${esc(label)} →</button>`
      : `<a href="#experience-${esc(job.id)}" data-dialog-link>${esc(label)} →</a>`;
    return `<h5>${esc(tr(placement.title))}</h5>
      <p>${esc(organisation)}${location ? ' · ' + esc(tr(location)) : ''}</p>
      ${thesis ? `<p lang="en"><strong>${esc(thesis.en)}</strong></p>` : ''}
      <p>${esc(tr(placement.description))}</p>
      ${grade ? `<p>${tx('Abschlussnote', 'Final grade')}: <strong>${esc(language === 'en' ? grade.replace(',', '.') : grade)}</strong></p>` : ''}
      <div class="links">${experience}${projectAction(placement.projectId)}</div>`;
  }

  function degreeDetail(id) {
    const degree = education.find((entry) => entry.id === id);
    if (!degree) return '';
    const facts = [
      [tx('Hochschule', 'University'), tr(degree.institution)],
      [tx('Institut', 'Institute'), tr(degree.institute)],
      [tx('Standort', 'Location'), tr(degree.location)],
      [tx('Studienzeit', 'Study Period'), degree.date],
      [tx('Studienstatus', 'Degree Status'), tx('Abgeschlossen', 'Completed')],
    ];
    if (degree.mode) facts.push([tx('Studienform', 'Study Mode'), tr(degree.mode)]);
    if (degree.intake) facts.push([tx('Studienbeginn', 'Intake'), tr(degree.intake)]);
    const achievements = degree.id === 'master'
      ? [...degree.achievements, { label: tx('Studiensemester', 'Academic Semesters'), value: String(degree.semesters.length) }]
      : degree.achievements;
    return `<div class="long-detail academic-detail">
      <div class="eyebrow">${esc(degree.degree)}</div>
      <h2 id="detail-title">${esc(degree.cardTitle)}</h2>
      <dl class="experience-facts">${facts.map(([label, value]) => `<div><dt class="label">${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>
      <div class="statbar academic-grades">${achievements.map(({ label, value }) =>
    `<div class="stat"><strong>${esc(tr(value))}</strong><span>${esc(tr(label))}</span></div>`).join('')}</div>
      <h3>${overviewLabel}</h3>
      ${degree.summary.map((paragraph) => `<p>${esc(tr(paragraph))}</p>`).join('')}
      <h3>${tx('Studieninhalte nach Semestern', 'Academic Curriculum by Semester')}</h3>
      <div class="stack">${degree.semesters.map((semester) => `<article class="card pad academic-semester">
        <h4>${tx('Semester', 'Semester')} ${esc(semester.number)}${semester.credits ? ` · ${esc(semester.credits)} ECTS` : ''}</h4>
        ${semester.modules ? `<ul>${semester.modules.map((name) => `<li>${esc(tr(name))}</li>`).join('')}</ul>` : ''}
        ${semester.projectId ? `<div class="links">${projectAction(semester.projectId)}</div>` : ''}
        ${semester.placement ? placementContent(semester.placement) : ''}
      </article>`).join('')}</div>
      <div class="links">${programmeLink(degree)}</div>
    </div>`;
  }

  return { degreeCards, degreeDetail };
}
