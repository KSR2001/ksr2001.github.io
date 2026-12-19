import { certificationSource, isGitHubDocumentSource } from './portfolio-documents';
import type { BilingualText } from './portfolio-documents';

type EvidenceImage = {
  path: string;
  width: number;
  height: number;
  alt: BilingualText;
  source?: string;
};

const images: Record<string, EvidenceImage> = {
  'google-cybersecurity': {
    path: '/assets/certifications/google-cybersecurity.png', width: 2310, height: 1785,
    alt: { en: 'Google Cybersecurity Professional Certificate issued through Coursera.',
      de: 'Berufszertifikat Google Cybersecurity, ausgestellt über Coursera.' },
  },
  'microsoft-cybersecurity-analyst': {
    path: '/assets/certifications/microsoft-cybersecurity-analyst.png', width: 2310, height: 1785,
    alt: { en: 'Microsoft Cybersecurity Analyst Professional Certificate issued through Coursera.',
      de: 'Berufszertifikat Microsoft Cybersecurity Analyst, ausgestellt über Coursera.' },
  },
  'aws-cloud-technology-consultant': {
    path: '/assets/certifications/aws-cloud-technology-consultant.png', width: 2310, height: 1785,
    alt: { en: 'AWS Cloud Technology Consultant Professional Certificate issued through Coursera.',
      de: 'Berufszertifikat AWS Cloud Technology Consultant, ausgestellt über Coursera.' },
  },
  'google-project-management': {
    path: '/assets/certifications/google-project-management.png', width: 2310, height: 1785,
    alt: { en: 'Google Project Management Professional Certificate issued through Coursera.',
      de: 'Berufszertifikat Google Project Management, ausgestellt über Coursera.' },
  },
  'google-ai-essentials': {
    path: '/assets/certifications/google-ai-essentials.png', width: 2310, height: 1785,
    alt: { en: 'Google AI Essentials Specialization Certificate issued through Coursera.',
      de: 'Spezialisierungszertifikat Google AI Essentials, ausgestellt über Coursera.' },
  },
  'udemy-data-science': {
    path: '/assets/certifications/udemy-data-science.jpg', width: 1072, height: 818,
    source: certificationSource('Data_Science_Certificate_Udemy.jpg'),
    alt: { en: 'Udemy Certificate of Completion for the Data Science, Machine Learning, DL and NLP Bootcamp.',
      de: 'Udemy-Abschlussbescheinigung für das Bootcamp zu Data Science, Machine Learning, DL und NLP.' },
  },
  'udemy-mathematics': {
    path: '/assets/certifications/udemy-mathematics.jpg', width: 1600, height: 1190,
    source: certificationSource('Kuldeep_Maths_udemy_Certificate.jpg'),
    alt: { en: 'Udemy Certificate of Completion for Mathematics for Data Science and GenAI.',
      de: 'Udemy-Abschlussbescheinigung für Mathematik für Data Science und GenAI.' },
  },
  'udemy-claude-code-cowork': {
    path: '/assets/certifications/udemy-claude-code-cowork-masterclass.jpg', width: 2080, height: 1532,
    alt: { en: 'Udemy Certificate of Completion for The Complete Claude Code & Claude Cowork Masterclass.',
      de: 'Udemy-Abschlussbescheinigung für The Complete Claude Code & Claude Cowork Masterclass.' },
  },
  'udemy-mlops': {
    path: '/assets/certifications/udemy-mlops-bootcamp.jpg', width: 2080, height: 1532,
    alt: { en: 'Udemy Certificate of Completion for Complete MLOps Bootcamp With 10+ End To End ML Projects.',
      de: 'Udemy-Abschlussbescheinigung für Complete MLOps Bootcamp With 10+ End To End ML Projects.' },
  },
  'udemy-german-a1-b1': {
    path: '/assets/certifications/udemy-german-a1-b1.jpg', width: 2079, height: 1532,
    alt: { en: 'Udemy Certificate of Completion for Learn German with John Berlin A1-B1.',
      de: 'Udemy-Abschlussbescheinigung für Learn German with John Berlin A1-B1.' },
  },
  'silver-medal': {
    path: '/assets/achievements/silver_medal.jpeg', width: 600, height: 800,
    source: certificationSource('silver_medal.jpeg'),
    alt: { en: 'Photograph of the Amity University silver medal inscribed “Second in Academics”.',
      de: 'Foto der Silbermedaille der Amity University mit der Aufschrift „Second in Academics“.' },
  },
};

const imageFormat = /\.(jpg|jpeg|png|webp)$/i;
for (const image of Object.values(images)) {
  if (!/^\/assets\/(certifications|achievements)\/[a-z0-9][a-z0-9_-]*\.(jpg|jpeg|png|webp)$/.test(image.path) ||
      !Number.isSafeInteger(image.width) || image.width <= 0 ||
      !Number.isSafeInteger(image.height) || image.height <= 0 ||
      !image.alt.en.trim() || !image.alt.de.trim() ||
      (image.source && !isGitHubDocumentSource(image.source, imageFormat))) {
    throw new Error('Invalid evidence image registration: ' + image.path);
  }
}

export function evidenceImage(id: string) {
  return Object.hasOwn(images, id) ? images[id] : undefined;
}
