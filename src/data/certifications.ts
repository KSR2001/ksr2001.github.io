import { awsCloudDetails, googleAiDetails, googleCybersecurityDetails, googleProjectDetails, microsoftCybersecurityDetails } from './coursera-overviews.ts';
import { claudeDetails, dataScienceDetails, germanDetails, mathematicsDetails, mlopsDetails } from './udemy-overviews.ts';
import { isCourseraCourseUrl, isUdemyCourseUrl } from './portfolio-documents.ts';
import type { BilingualText, TrainingRecord } from './portfolio-documents.ts';

const t = (en: string, de: string): BilingualText => ({ en, de });
const cisco = 'Cisco Networking Academy';
const ciscoCompletedOn = '2021-01-29';
const udemyInstructor = 'Krish Naik / KRISHAI Technologies Private Limited';
const completion = t('Certificate of Completion', 'Abschlussbescheinigung');
const professionalCertificate = t('Professional Certificate', 'Berufszertifikat');

const featuredTraining: TrainingRecord[] = [
  {
    id: 'htb-cpts',
    categories: ['cyber'],
    title: 'Hack The Box — CPTS',
    issuer: 'Hack The Box',
    status: 'in-progress',
    description: t('Penetration tester learning path', 'Penetration-Tester-Lernpfad'),
    overview: t('During my ongoing CPTS preparation, I have strengthened my foundations in Linux, Windows, network protocols and the penetration testing process. I have worked through network enumeration with Nmap, web reconnaissance and HTTP requests, footprinting, vulnerability assessments, file transfer techniques and introductory shells and payloads in authorised training environments. I am developing a systematic approach to documenting findings and understanding their impact, while continuing to study the remaining penetration testing modules in preparation for the certification.',
      'Während meiner laufenden CPTS-Vorbereitung habe ich meine Grundlagen in Linux, Windows, Netzwerkprotokollen und dem Penetrationstest-Prozess vertieft. Ich habe Netzwerkerkundung mit Nmap, Web-Reconnaissance und HTTP-Anfragen, Footprinting, Schwachstellenbewertung, Dateiübertragungstechniken sowie grundlegende Shells und Payloads in autorisierten Lernumgebungen bearbeitet. Ich entwickle einen systematischen Ansatz zur Dokumentation von Ergebnissen und zur Bewertung ihrer Auswirkungen, während ich die verbleibenden Penetrationstest-Module zur Vorbereitung auf die Zertifizierung weiter erarbeite.'),
    skills: ['Linux', 'Windows', 'Nmap', 'HTTP', t('Network enumeration', 'Netzwerkerkundung'), t('Web reconnaissance', 'Web-Reconnaissance'), t('Vulnerability assessment', 'Schwachstellenbewertung'), t('Shells and payloads', 'Shells und Payloads'), t('Penetration testing methodology', 'Penetrationstest-Methodik')],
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
    status: 'certified', issuer: 'Google · Coursera',
    evidenceType: professionalCertificate,
    estimatedHours: 133,
    description: t('Nine-course programme in cybersecurity fundamentals, network defence, and incident detection and response.',
      'Neunteiliges Kursprogramm zu Cybersicherheitsgrundlagen, Netzwerkverteidigung sowie Vorfallerkennung und -reaktion.'),
    course: googleCybersecurityDetails,
    imageId: 'google-cybersecurity',
  },
  {
    id: 'microsoft-cybersecurity-analyst', categories: ['cyber', 'cloud'],
    title: 'Microsoft Cybersecurity Analyst Professional Certificate',
    status: 'certified', issuer: 'Microsoft · Coursera', evidenceType: professionalCertificate,
    estimatedHours: 190,
    description: t('Nine-course professional programme in enterprise cybersecurity, cloud security, identity and access management, and threat mitigation.',
      'Neunteiliges Berufszertifikatsprogramm zu Unternehmens- und Cloud-Sicherheit, Identitäts- und Zugriffsmanagement sowie Bedrohungsabwehr.'),
    course: microsoftCybersecurityDetails,
    imageId: 'microsoft-cybersecurity-analyst',
  },
  {
    id: 'aws-cloud-technology-consultant', categories: ['cloud', 'dev'],
    title: 'AWS Cloud Technology Consultant Professional Certificate',
    status: 'certified', issuer: 'Amazon Web Services · Coursera', evidenceType: professionalCertificate,
    estimatedHours: 91,
    description: t('Nine-course professional programme in AWS cloud architecture, application development, workload support, automation and DevOps.',
      'Neunteiliges Berufszertifikatsprogramm zu AWS-Cloud-Architektur, Anwendungsentwicklung, Workload-Support, Automatisierung und DevOps.'),
    course: awsCloudDetails,
    imageId: 'aws-cloud-technology-consultant',
  },
  {
    id: 'google-project-management', categories: ['dev', 'business'],
    title: 'Google Project Management Professional Certificate',
    status: 'certified', issuer: 'Google · Coursera', evidenceType: professionalCertificate,
    estimatedHours: 143,
    description: t('Seven-course programme in project initiation, planning, execution and agile project management.',
      'Siebenteiliges Programm zu Projektinitiierung, Planung, Durchführung und agilem Projektmanagement.'),
    course: googleProjectDetails,
    imageId: 'google-project-management',
  },
  {
    id: 'google-ai-essentials', categories: ['ai'],
    title: 'Google AI Essentials Certificate',
    status: 'completed', issuer: 'Google · Coursera', evidenceType: t('Specialization Certificate', 'Spezialisierungszertifikat'),
    description: t('Five-course specialization in AI fundamentals, prompt engineering, productivity and responsible use of AI tools.',
      'Fünfteilige Spezialisierung zu KI-Grundlagen, Prompt Engineering, Produktivität und verantwortungsvoller KI-Nutzung.'),
    course: googleAiDetails,
    imageId: 'google-ai-essentials',
  },
];

const trainingRecords: TrainingRecord[] = [
  {
    id: 'cisco-cyber', categories: ['cyber'],
    title: 'Cisco Networking Academy — Introduction to Cybersecurity',
    status: 'completed', issuer: cisco, completedOn: ciscoCompletedOn,
    evidenceType: t('Certificate of Course Completion', 'Kursabschlussbescheinigung'),
    description: t('Foundations of cyber threats, network vulnerabilities and defensive measures.',
      'Grundlagen zu Cyberbedrohungen, Netzwerkschwachstellen und Schutzmaßnahmen.'),
    overview: t('I developed an introductory understanding of cybersecurity and how digital threats affect individuals and organisations. I studied common attack methods, malware, network weaknesses and consequences for business operations. I learned why personal data protection, secure online practices, defensive controls, detection and response matter. These concepts gave me a starting point for my later cybersecurity coursework, penetration testing preparation and research on resilient systems.',
      'Ich habe ein grundlegendes Verständnis der Cybersicherheit entwickelt und gelernt, wie digitale Bedrohungen Einzelpersonen und Organisationen betreffen. Ich habe typische Angriffsmethoden, Schadsoftware, Netzwerkschwachstellen und Folgen für Geschäftsabläufe untersucht. Ich habe gelernt, warum der Schutz personenbezogener Daten, sichere Online-Praktiken, Abwehrmaßnahmen, Erkennung und Reaktion wichtig sind. Diese Konzepte bildeten einen Ausgangspunkt für meine späteren Cybersicherheitskurse, meine Penetrationstestvorbereitung und meine Forschung zu resilienten Systemen.'),
    skills: [t('Cybersecurity fundamentals', 'Grundlagen der Cybersicherheit'), t('Network security awareness', 'Bewusstsein für Netzwerksicherheit'), t('Threat detection concepts', 'Konzepte der Bedrohungserkennung'), t('Malware and attack awareness', 'Bewusstsein für Schadsoftware und Angriffe'), t('Online privacy', 'Online-Datenschutz'), t('Defensive security concepts', 'Defensive Sicherheitskonzepte')],
    document: { id: 'cisco-cyber', type: 'certificate' },
  },
  {
    id: 'cisco-iot', categories: ['twin'],
    title: 'Cisco Networking Academy — Introduction to IoT',
    status: 'completed', issuer: cisco, completedOn: ciscoCompletedOn,
    evidenceType: t('Certificate of Course Completion', 'Kursabschlussbescheinigung'),
    description: t('The role of connected devices, data and automation in digital transformation.',
      'Die Rolle vernetzter Geräte, Daten und Automatisierung bei der digitalen Transformation.'),
    overview: t('I learned how connected devices, communications, software and data support the Internet of Things. I explored how device programming, data collection and analysis, and automation contribute to digital transformation. I also studied why security and privacy are important when physical devices are connected to information systems. These foundations informed my later work with ESP32 sensors, environmental measurements and interactive digital twins.',
      'Ich habe gelernt, wie vernetzte Geräte, Kommunikation, Software und Daten das Internet der Dinge unterstützen. Ich habe untersucht, wie Geräteprogrammierung, Datenerfassung und -analyse sowie Automatisierung zur digitalen Transformation beitragen. Außerdem habe ich gelernt, warum Sicherheit und Datenschutz wichtig sind, wenn physische Geräte mit Informationssystemen verbunden werden. Diese Grundlagen flossen später in meine Arbeit mit ESP32-Sensoren, Umweltmessungen und interaktiven digitalen Zwillingen ein.'),
    skills: [t('IoT fundamentals', 'IoT-Grundlagen'), t('Connected devices', 'Vernetzte Geräte'), t('Digital transformation', 'Digitale Transformation'), t('Device programming concepts', 'Konzepte der Geräteprogrammierung'), t('Data collection and analysis', 'Datenerfassung und -analyse'), t('Automation', 'Automatisierung'), t('IoT security awareness', 'Bewusstsein für IoT-Sicherheit')],
    document: { id: 'cisco-iot', type: 'certificate' },
  },
  {
    id: 'udemy-data-science', categories: ['ai', 'space'],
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
    id: 'udemy-mathematics', categories: ['ai', 'space'],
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
    id: 'udemy-mlops', categories: ['ai', 'dev', 'cloud'],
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
    id: 'product-development', categories: ['business', 'dev'],
    title: 'Bootcamp on Ideation for Product Development and Entrepreneurship',
    status: 'completed',
    issuer: 'Amity Innovation & Design Center and Institution’s Innovation Council, Amity University',
    evidenceType: t('Certificate of Participation', 'Teilnahmebescheinigung'),
    completedOn: '2020-10-21', dateLabel: t('17–21 October 2020', '17.–21. Oktober 2020'),
    duration: t('Five days', 'Fünf Tage'),
    description: t('A bootcamp on product ideation and entrepreneurship at Amity University, Noida.',
      'Bootcamp zu Produktideen und Unternehmertum an der Amity University in Noida.'),
    overview: t('I explored product ideation, innovation and entrepreneurship during this five-day bootcamp at Amity University. It encouraged me to think about the relationship between a product idea, the problem it addresses and the technology needed to develop it. I gained an introductory entrepreneurial perspective that complements my software engineering and project management interests, particularly when assessing ideas and considering how technical solutions can create value.',
      'Während dieses fünftägigen Bootcamps an der Amity University habe ich mich mit Produktideenentwicklung, Innovation und Unternehmertum beschäftigt. Es hat mich dazu angeregt, über die Verbindung zwischen einer Produktidee, dem zugrunde liegenden Problem und der für die Entwicklung erforderlichen Technologie nachzudenken. Ich habe eine grundlegende unternehmerische Perspektive gewonnen, die meine Interessen an Softwareentwicklung und Projektmanagement ergänzt, insbesondere bei der Bewertung von Ideen und der Frage, wie technische Lösungen einen Mehrwert schaffen können.'),
    skills: [t('Product ideation', 'Produktideenentwicklung'), t('Product development', 'Produktentwicklung'), t('Entrepreneurship', 'Unternehmertum'), t('Innovation', 'Innovation'), t('Problem definition', 'Problemdefinition')],
    document: { id: 'product-development', type: 'certificate', signaturesRedacted: true },
  },
  {
    id: 'goethe-a1', categories: ['languages'],
    title: 'Goethe-Zertifikat A1: Start Deutsch 1',
    status: 'certified', issuer: 'Goethe-Institut',
    description: t('German language certification at CEFR level A1, issued by the Goethe-Institut.',
      'Deutsch-Sprachzertifikat auf dem GER-Niveau A1, ausgestellt vom Goethe-Institut.'),
    overview: t('I demonstrated A1-level German through the Goethe-Institut language examination, covering listening, reading, writing and speaking. At this stage I developed the ability to understand simple everyday expressions, introduce myself, exchange basic information and communicate familiar needs in short conversations and written messages. I have continued studying German since then and am currently at B1 with enrolment in a B2 course.',
      'Ich habe meine Deutschkenntnisse auf A1-Niveau durch die Sprachprüfung des Goethe-Instituts in den Bereichen Hören, Lesen, Schreiben und Sprechen nachgewiesen. Auf dieser Stufe habe ich die Fähigkeit entwickelt, einfache Alltagsausdrücke zu verstehen, mich vorzustellen, grundlegende Informationen auszutauschen und vertraute Anliegen in kurzen Gesprächen und schriftlichen Nachrichten zu kommunizieren. Seitdem habe ich mein Deutschlernen fortgesetzt und bin derzeit auf B1-Niveau mit Teilnahme an einem B2-Kurs.'),
    skills: [t('Basic German communication', 'Grundlegende Deutschkommunikation'), t('Listening', 'Hören'), t('Reading', 'Lesen'), t('Writing', 'Schreiben'), t('Speaking', 'Sprechen')],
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

for (const { id, course } of [...featuredTraining, ...trainingRecords]) {
  if (course && !isUdemyCourseUrl(course.url) && !isCourseraCourseUrl(course.url)) {
    throw new Error('Invalid official course URL: ' + id);
  }
}

export const training: readonly TrainingRecord[] = [...featuredTraining, ...trainingRecords.sort((left, right) => {
  const progressFirst = Number(right.status === 'in-progress') - Number(left.status === 'in-progress');
  return progressFirst || (right.completedOn ?? '').localeCompare(left.completedOn ?? '');
})];
