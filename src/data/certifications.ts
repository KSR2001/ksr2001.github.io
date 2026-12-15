import { claudeDetails, dataScienceDetails, germanDetails, mathematicsDetails, mlopsDetails } from './udemy-overviews.ts';
import { isUdemyCourseUrl } from './portfolio-documents.ts';
import type { BilingualText, TrainingRecord } from './portfolio-documents.ts';

const t = (en: string, de: string): BilingualText => ({ en, de });
const cisco = 'Cisco Networking Academy';
const ciscoCompletedOn = '2021-01-29';
const udemyInstructor = 'Krish Naik / KRISHAI Technologies Private Limited';
const completion = t('Certificate of Completion', 'Abschlussbescheinigung');

const trainingRecords: TrainingRecord[] = [
  {
    id: 'htb-cpts',
    categories: ['cyber'],
    title: 'Hack The Box — CPTS',
    issuer: 'Hack The Box',
    status: 'in-progress',
    description: t('Penetration tester learning path', 'Penetration-Tester-Lernpfad'),
    progress: {
      label: 'CPTS',
      percentage: 40,
      updated: t('5 Dec 2026', '05.12.2026'),
      note: t('Preparation, not an earned CPTS certification', 'Vorbereitung, keine erworbene CPTS-Zertifizierung'),
    },
    document: { type: 'progress-report', id: 'htb-cpts', date: t('23 Jun 2026', '23.06.2026') },
  },
  {
    id: 'google-cybersecurity', categories: ['cyber'],
    title: 'Google Cybersecurity Professional Certificate',
    status: 'certified', issuer: 'Google · Coursera', completedOn: '2026-12-15',
    evidenceType: t('Professional Certificate', 'Berufszertifikat'),
    description: t('Nine-course programme in cybersecurity fundamentals, network defence, and incident detection and response.',
      'Neunteiliges Kursprogramm zu Cybersicherheitsgrundlagen, Netzwerkverteidigung sowie Vorfallerkennung und -reaktion.'),
    overview: t('The programme covered security risk management, network security, incident detection and response, and introductory automation using Python. Its technical exercises included Linux, SQL and security monitoring tools.',
      'Das Programm behandelte Sicherheitsrisikomanagement, Netzwerksicherheit, Vorfallerkennung und -reaktion sowie grundlegende Automatisierung mit Python. Die technischen Übungen umfassten Linux, SQL und Werkzeuge zur Sicherheitsüberwachung.'),
    skills: ['Python', 'Linux', 'SQL', 'SIEM', 'IDS', t('Network security', 'Netzwerksicherheit'), t('Incident response', 'Vorfallsreaktion')],
    imageId: 'google-cybersecurity',
  },
  {
    id: 'cisco-cyber', categories: ['cyber'],
    title: 'Cisco Networking Academy — Introduction to Cybersecurity',
    status: 'completed', issuer: cisco, completedOn: ciscoCompletedOn,
    evidenceType: t('Certificate of Course Completion', 'Kursabschlussbescheinigung'),
    description: t('Foundations of cyber threats, network vulnerabilities and defensive measures.',
      'Grundlagen zu Cyberbedrohungen, Netzwerkschwachstellen und Schutzmaßnahmen.'),
    overview: t('The course introduced the impact of cyber incidents across industries, common network weaknesses, and Cisco’s approach to threat detection and defence. It provided a foundation for my later work in cybersecurity.',
      'Der Kurs behandelte die Folgen von Cybervorfällen in verschiedenen Branchen, typische Netzwerkschwachstellen und den Ansatz von Cisco zur Bedrohungserkennung und Abwehr. Er legte eine Grundlage für meine spätere Arbeit in der Cybersicherheit.'),
    skills: [t('Cybersecurity fundamentals', 'Grundlagen der Cybersicherheit'), t('Network security awareness', 'Bewusstsein für Netzwerksicherheit'), t('Threat detection concepts', 'Konzepte der Bedrohungserkennung')],
    document: { id: 'cisco-cyber', type: 'certificate' },
  },
  {
    id: 'cisco-iot', categories: ['twin'],
    title: 'Cisco Networking Academy — Introduction to IoT',
    status: 'completed', issuer: cisco, completedOn: ciscoCompletedOn,
    evidenceType: t('Certificate of Course Completion', 'Kursabschlussbescheinigung'),
    description: t('The role of connected devices, data and automation in digital transformation.',
      'Die Rolle vernetzter Geräte, Daten und Automatisierung bei der digitalen Transformation.'),
    overview: t('The course explained how software, data, automation and security support connected systems and digital transformation. These foundations informed my later work integrating sensors and data into digital-twin projects.',
      'Der Kurs erläuterte, wie Software, Daten, Automatisierung und Sicherheit vernetzte Systeme und die digitale Transformation unterstützen. Diese Grundlagen flossen später in meine Arbeit zur Integration von Sensoren und Daten in digitale Zwillinge ein.'),
    skills: [t('IoT fundamentals', 'IoT-Grundlagen'), t('Digital transformation', 'Digitale Transformation'), t('Data and automation', 'Daten und Automatisierung')],
    document: { id: 'cisco-iot', type: 'certificate' },
  },
  {
    id: 'udemy-data-science', categories: ['ai'],
    title: 'Complete Data Science, Machine Learning, DL, NLP Bootcamp',
    status: 'completed', issuer: 'Udemy', instructor: udemyInstructor,
    evidenceType: completion, completedOn: '2025-01-02',
    duration: t('91.5 total hours', '91,5 Stunden insgesamt'),
    description: t('Coursework in data science, machine learning, deep learning and natural language processing.',
      'Kurs zu Data Science, maschinellem Lernen, Deep Learning und Verarbeitung natürlicher Sprache.'),
    course: dataScienceDetails,
    imageId: 'udemy-data-science',
  },
  {
    id: 'udemy-mathematics', categories: ['ai'],
    title: 'Mathematics-Basics to Advanced for Data Science And GenAI',
    status: 'completed', issuer: 'Udemy', instructor: udemyInstructor,
    evidenceType: completion, completedOn: '2025-06-01',
    duration: t('23 total hours', '23 Stunden insgesamt'),
    description: t('Mathematical foundations for data science, machine learning and generative AI.',
      'Mathematische Grundlagen für Data Science, maschinelles Lernen und generative KI.'),
    course: mathematicsDetails,
    imageId: 'udemy-mathematics',
  },
  {
    id: 'udemy-claude-code-cowork', categories: ['ai', 'dev'],
    title: 'The Complete Claude Code & Claude Cowork Masterclass [2026]',
    status: 'completed', issuer: 'Udemy', instructor: 'Prof. Ryan Ahmed, PhD, MBA / Stemplicity Inc.',
    evidenceType: completion, completedOn: '2026-12-14',
    duration: t('33.5 total hours', '33,5 Stunden insgesamt'),
    description: t('AI-assisted development and workflow automation with Claude Code, Claude Cowork and agent teams.',
      'KI-gestützte Entwicklung und Automatisierung von Arbeitsabläufen mit Claude Code, Claude Cowork und Agententeams.'),
    course: claudeDetails,
    imageId: 'udemy-claude-code-cowork',
  },
  {
    id: 'udemy-mlops', categories: ['ai', 'dev'],
    title: 'Complete MLOps Bootcamp With 10+ End To End ML Projects',
    status: 'completed', issuer: 'Udemy', instructor: udemyInstructor,
    evidenceType: completion, completedOn: '2026-12-14',
    duration: t('51 total hours', '51 Stunden insgesamt'),
    description: t('Reproducible machine learning workflows, from experiment tracking and versioning to automated deployment and monitoring.',
      'Reproduzierbare ML-Workflows von der Versuchsprotokollierung und Versionierung bis zur automatisierten Bereitstellung und Überwachung.'),
    course: mlopsDetails,
    imageId: 'udemy-mlops',
  },
  {
    id: 'product-development', categories: ['business'],
    title: 'Bootcamp on Ideation for Product Development and Entrepreneurship',
    status: 'completed',
    issuer: 'Amity Innovation & Design Center and Institution’s Innovation Council, Amity University',
    evidenceType: t('Certificate of Participation', 'Teilnahmebescheinigung'),
    completedOn: '2020-10-21', dateLabel: t('17–21 October 2020', '17.–21. Oktober 2020'),
    duration: t('Five days', 'Fünf Tage'),
    description: t('A bootcamp on product ideation and entrepreneurship at Amity University, Noida.',
      'Bootcamp zu Produktideen und Unternehmertum an der Amity University in Noida.'),
    overview: t('The bootcamp introduced product ideation in an entrepreneurship setting. This perspective complements my technical work by connecting ideas for products with the decisions involved in developing technology.',
      'Das Bootcamp führte in die Entwicklung von Produktideen im unternehmerischen Kontext ein. Diese Perspektive ergänzt meine technische Arbeit, indem sie Produktideen mit Entscheidungen bei der Technologieentwicklung verbindet.'),
    skills: [t('Product ideation', 'Produktideenentwicklung'), t('Product development', 'Produktentwicklung'), t('Entrepreneurship', 'Unternehmertum')],
    document: { id: 'product-development', type: 'certificate', signaturesRedacted: true },
  },
  {
    id: 'goethe-a1', categories: ['languages'],
    title: 'Goethe-Zertifikat A1: Start Deutsch 1',
    status: 'certified', issuer: 'Goethe-Institut',
    description: t('German language certification at CEFR level A1, issued by the Goethe-Institut.',
      'Deutsch-Sprachzertifikat auf dem GER-Niveau A1, ausgestellt vom Goethe-Institut.'),
    overview: t('The Goethe-Institut awarded this certificate at A1 level. See Education & Languages for my current German proficiency and course enrolment.',
      'Das Goethe-Institut stellte dieses Zertifikat auf dem Niveau A1 aus. Aktuelle Deutschkenntnisse und Kursteilnahme sind unter Ausbildung & Sprachen aufgeführt.'),
  },
  {
    id: 'udemy-german-a1-b1', categories: ['languages'],
    title: 'Learn German with John Berlin A1-B1',
    status: 'completed', issuer: 'Udemy', instructor: 'John Berlin',
    evidenceType: completion, completedOn: '2024-05-24',
    duration: t('33 total hours', '33 Stunden insgesamt'),
    description: t('German coursework covering A1–B1 grammar, writing, speaking and listening.',
      'Deutschkurs auf den Stufen A1–B1 mit Grammatik, Schreiben, Sprechen und Hörverstehen.'),
    course: germanDetails,
    imageId: 'udemy-german-a1-b1',
  },
];

for (const { id, course } of trainingRecords) {
  if (course && !isUdemyCourseUrl(course.url)) {
    throw new Error('Invalid official Udemy course URL: ' + id);
  }
}

export const training: readonly TrainingRecord[] = trainingRecords.sort((left, right) => {
  const progressFirst = Number(right.status === 'in-progress') - Number(left.status === 'in-progress');
  return progressFirst || (right.completedOn ?? '').localeCompare(left.completedOn ?? '');
});
