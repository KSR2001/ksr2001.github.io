export type BilingualText = { en: string; de: string };

export type ResearchPublication = { directory: string; pdfFilename: string };

export type TrainingDocument = {
  type: 'progress-report' | 'certificate';
  id: string;
  date?: BilingualText;
  signaturesRedacted?: boolean;
};

export type CourseDetails = {
  url: string;
  summary: BilingualText;
  modules?: readonly BilingualText[];
  learningOutcomes: readonly { title: BilingualText; items: readonly BilingualText[] }[];
  skills: readonly { title: BilingualText; tags: readonly (string | BilingualText)[] }[];
  curriculumHighlights: readonly { title: BilingualText; text: BilingualText }[];
  professionalRelevance: BilingualText;
};

export type TrainingRecord = {
  id: string;
  categories: readonly string[];
  title: string | BilingualText;
  status: 'in-progress' | 'completed' | 'certified';
  description: string | BilingualText;
  completedOn?: string;
  dateLabel?: BilingualText;
  progress?: { label: string; percentage: number; updated: BilingualText; note: BilingualText };
  document?: TrainingDocument;
  imageId?: string;
  issuer: string;
  evidenceType?: BilingualText;
  instructor?: string;
  duration?: BilingualText;
  estimatedHours?: number;
  overview?: BilingualText;
  course?: CourseDetails;
  skills?: readonly (string | BilingualText)[];
};

const researchRepository = 'https://github.com/KSR2001/Aerospace-Cybersecurity-and-Resilience';

export function researchPublicationUrls(number: string, publication: ResearchPublication) {
  const { directory, pdfFilename } = publication;
  if (!/^\d{2}$/.test(number) ||
      !/^[0-9]{2}-[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/.test(directory) ||
      !/^Paper_[0-9]{2}_[A-Za-z0-9]+(?:_[A-Za-z0-9]+)*\.pdf$/.test(pdfFilename) ||
      !directory.startsWith(number + '-') || !pdfFilename.startsWith('Paper_' + number + '_')) {
    return undefined;
  }
  return {
    repository: `${researchRepository}/tree/main/${directory}`,
    pdf: `${researchRepository}/blob/main/${directory}/${pdfFilename}`,
  };
}

export function isUdemyCourseUrl(value: string) {
  const url = URL.parse(value);
  return !!url && url.origin === 'https://www.udemy.com' && value === url.origin + url.pathname &&
    /^\/course\/[a-z0-9]+(?:-[a-z0-9]+)*\/$/.test(url.pathname);
}

export function isCourseraCourseUrl(value: string) {
  const url = URL.parse(value);
  return !!url && url.origin === 'https://www.coursera.org' && value === url.origin + url.pathname &&
    /^\/(?:professional-certificates|specializations)\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(url.pathname);
}

export function isCertificationPdfPath(path: unknown): path is string {
  return typeof path === 'string' && /^\/assets\/certifications\/[A-Za-z0-9][A-Za-z0-9 _-]*\.pdf$/.test(path);
}

export function isDocumentPdfPath(path: unknown): path is string {
  return isCertificationPdfPath(path) ||
    (typeof path === 'string' && /^\/assets\/(research|achievements)\/[a-z0-9][a-z0-9_-]*\.pdf$/.test(path));
}

export function isGitHubDocumentSource(value: string, format: RegExp) {
  const url = URL.parse(value);
  if (!url || url.origin !== 'https://github.com' || url.username || url.password || url.search || url.hash) return false;
  const parts = url.pathname.split('/').slice(1);
  return parts.length >= 5 && parts[2] === 'blob' &&
    parts.every((segment) => {
      try {
        const decoded = decodeURIComponent(segment);
        return /^[A-Za-z0-9_.' -]+$/.test(decoded) && !/^\.{1,2}$/.test(decoded);
      } catch {
        return false;
      }
    }) && format.test(parts.at(-1) ?? '');
}

export type PdfDocument = {
  path: string;
  source?: string;
};

export function isGitHubPdfSource(value: string) {
  return isGitHubDocumentSource(value, /\.pdf$/);
}

const academicRepository = 'https://github.com/KSR2001/M.Sc_and_Bachelor-s_Research_Reports';

export function academicSource(directory: string, filename: string) {
  const segment = (part: string) => encodeURIComponent(part).replaceAll("'", '%27');
  return `${academicRepository}/blob/main/${segment(directory)}/${segment(filename)}`;
}

export const certificationSource = (filename: string) => academicSource('Other_Certifications', filename);
