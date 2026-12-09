import { academicGrades, bachelorCgpa, bachelorDistinction, education } from './education-overviews';
import type { BilingualText } from './portfolio-documents';

const t = (en: string, de: string): BilingualText => ({ en, de });

type Achievement = {
  id: string;
  title: BilingualText;
  context: BilingualText;
  categories: readonly string[];
  description: BilingualText;
  overview: BilingualText;
  facts?: readonly [BilingualText, string | BilingualText][];
  imageId?: string;
  pdfId?: string;
};

const bachelors = education.find(({ id }) => id === 'bachelor')!;
const masters = education.find(({ id }) => id === 'master')!;

export const achievements: readonly Achievement[] = [
  {
    id: 'silver-medal', categories: ['academic', 'awards'],
    title: t('Silver Medal — Second in Academics', 'Silbermedaille — Zweiter Platz für akademische Leistungen'),
    context: t(bachelors.institution.en + ', India', bachelors.institution.de + ', Indien'),
    description: t('Academic distinction in the Bachelor of Computer Applications, 2020–2023 cohort.',
      'Akademische Auszeichnung im Bachelor of Computer Applications, Jahrgang 2020–2023.'),
    overview: t('Amity University Noida awarded me a silver medal for placing second in academics in my Bachelor of Computer Applications programme.',
      'Die Amity University Noida verlieh mir eine Silbermedaille für den zweiten Platz für akademische Leistungen in meinem Bachelorstudiengang Computer Applications.'),
    facts: [
      [t('Distinction', 'Auszeichnung'), bachelorDistinction],
      [t('Degree', 'Abschluss'), bachelors.degree],
      [t('Academic batch', 'Jahrgang'), '2020–2023'],
      [t('CGPA', 'CGPA'), bachelorCgpa],
      [t('German grade equivalent', 'Deutsche Notenäquivalenz'), t(academicGrades.bachelor.replace(',', '.'), academicGrades.bachelor)],
    ],
    imageId: 'silver-medal',
  },
  {
    id: 'graduation-scholarship', categories: ['scholarships'],
    title: t('Graduation Scholarship', 'Studienabschlussstipendium'),
    context: t(masters.institution.en + ', Germany', masters.institution.de + ', Deutschland'),
    description: t('Scholarship support during my studies at the University of Münster.',
      'Stipendienförderung während meines Studiums an der Universität Münster.'),
    overview: t('I received scholarship support at the University of Münster while pursuing my master’s degree.',
      'Während meines Masterstudiums erhielt ich eine Stipendienförderung an der Universität Münster.'),
  },
  {
    id: 'class-x', categories: ['academic'],
    title: t('Class X — Perfect CGPA of 10/10', '10. Klasse — Höchstnote von 10/10 CGPA'),
    context: t('Secondary Education, India', 'Sekundarstufe, Indien'),
    description: t('Achieved a cumulative grade point average of 10/10 in Class X.',
      'Erreichte einen kumulativen Notendurchschnitt von 10/10 CGPA in der 10. Klasse.'),
    overview: t('I achieved a cumulative grade point average of 10/10 in Class X through consistent work during my secondary education.',
      'Durch kontinuierliche schulische Arbeit erreichte ich in der 10. Klasse einen kumulativen Notendurchschnitt von 10/10 CGPA.'),
  },
];
