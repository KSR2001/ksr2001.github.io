export type BilingualText = { en: string; de: string };

export type ResearchPublication = { directory: string; pdfFilename: string };

export type TrainingDocument = {
  type: 'progress-report' | 'certificate';
  path: string;
  date?: BilingualText;
};

export type TrainingRecord = {
  title: string | BilingualText;
  status: 'in-progress' | 'completed' | 'certified';
  description: string | BilingualText;
  date?: BilingualText;
  progress?: { label: string; percentage: number; updated: BilingualText; note: BilingualText };
  document?: TrainingDocument;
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

export function isCertificationPdfPath(path: unknown): path is string {
  return typeof path === 'string' && /^\/assets\/certifications\/[A-Za-z0-9][A-Za-z0-9 _-]*\.pdf$/.test(path);
}
