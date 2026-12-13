import { academicSource, certificationSource, isDocumentPdfPath, isGitHubPdfSource, researchPublicationUrls } from './portfolio-documents.ts';
import type { PdfDocument, ResearchPublication } from './portfolio-documents.ts';

type Publication = 'public' | 'local-only' | 'awaiting-owner-confirmation';

type OriginalPdf = PdfDocument & {
  publication: Publication;
  cacheFile?: string;
  pages: number;
  revision?: string;
  sha256: string;
};

const aerospaceRevision = 'e7f25a48a2af13d92201ab31151ea0b80479c586';
const academicRevision = 'e9606994be850b333674e8693de0356543112493';
const certificationRevision = 'f415e5423c63000a0a18715451d06cb12e7bbba4';
const masters = 'M.Sc_Muenster_Reports';
const bachelors = "Bachelor's_Reports";

function manuscript(id: string, publication: ResearchPublication, pages: number, sha256: string): OriginalPdf {
  const urls = researchPublicationUrls(id, publication);
  if (!urls) throw new Error('Invalid aerospace PDF source: ' + id);
  return {
    publication: 'public', path: '/assets/research/aerospace-' + id + '.pdf',
    revision: aerospaceRevision, source: urls.pdf, pages, sha256,
  };
}

// Keep the cached originals under .local/research-document-review/. Only
// publication: 'public' records and public/ assets are included in a build.
const documents: Record<string, OriginalPdf> = {
  '01': manuscript('01', { directory: '01-Space-Cybersecurity', pdfFilename: 'Paper_01_Space_Cybersecurity.pdf' }, 24,
    '4f1f9c11be469e24b5ad7ff47de78fd5b566cb2865d620d67724c676ac12ae39'),
  '02': manuscript('02', { directory: '02-Space-Situational-Awareness', pdfFilename: 'Paper_02_Space_Situational_Awareness.pdf' }, 23,
    '01d6eff39e06eeccee7b3b6520d938233a26af09d036836c2b4aeec029b9c1d1'),
  '03': manuscript('03', { directory: '03-Space-Network-Resilience', pdfFilename: 'Paper_03_Space_Network_Resilience.pdf' }, 21,
    '1beb73b264b2096fe4008e0c67dc4c488a8656775292176d21d47fdedfa9fdba'),
  fish: {
    publication: 'public', cacheFile: 'fish.pdf',
    path: '/assets/research/zebrafish-tracking-study.pdf', pages: 22, revision: academicRevision,
    sha256: '3f874a78dc2c6614685b99bb4ab1735d04ff11269195d72f1826ac564dd33179',
    source: academicSource(masters, 'Group1_Masters_CVML_Fish_Tracking_Study_Project_WiSe_24_25.pdf'),
  },
  'racing-report': {
    publication: 'public', cacheFile: 'racing.pdf',
    path: '/assets/research/car-racing-pygame-report.pdf', pages: 5, revision: academicRevision,
    sha256: 'd227051f9a6b79f8315604cff1bed146aa07ee797eb1c56b30efc3acf163ed72',
    source: academicSource(masters, 'ITSP_Final_report_car_racing_pygame.pdf'),
  },
  'breeze-gis': {
    publication: 'public', cacheFile: 'gis.pdf',
    path: '/assets/research/breezeplan-gis-report.pdf', pages: 12, revision: academicRevision,
    sha256: '09850d42d77dc0286f3c0ab315efdfcc8e6adac9963da038c56fadd32f4d6400',
    source: academicSource(masters, 'KULDEEP_GIS_REPORT.pdf'),
  },
  'remote-detection': {
    publication: 'public', cacheFile: 'ml.pdf',
    path: '/assets/research/object-detection-remote-sensing.pdf', pages: 19, revision: academicRevision,
    sha256: '0dd62aeae0d232ecaaf6389d725e723e85402312294e062db1f687cb0f1c6b53',
    source: academicSource(masters, 'Kuldeep_Final_ML_Seminal_Paper.pdf'),
  },
  lbs: {
    publication: 'public', path: '/assets/research/persuasive-technologies-urban-mobility.pdf',
    pages: 5, revision: academicRevision, sha256: '28462baecdf84c8bfb31637924b93bdfd34499e849faf653c918ca164ba036ad',
    source: academicSource(masters, 'Kuldeep_LBS_Literature_Review_Final_Assignment.pdf'),
  },
  'internship-report': {
    publication: 'public', cacheFile: 'internship.pdf',
    path: '/assets/research/spatial-intelligence-lab-internship.pdf', pages: 25, revision: academicRevision,
    sha256: '4ec10b88c2a5573bd3fc9e60b065adeaf6ecac1e001847aa82586d7f67825e05',
    source: academicSource(masters, 'Kuldeep_M.Sc_internship_report.pdf'),
  },
  armas: {
    publication: 'public', cacheFile: 'armas.pdf',
    path: '/assets/research/armas-research-proposal.pdf', pages: 8, revision: academicRevision,
    sha256: '986d370b86f602515f7b543866c4d4c1a459f75e80d91382eaecfb5c12c56a70',
    source: academicSource(masters, 'Kuldeep_Proposal_ ARMAS.pdf'),
  },
  routes: {
    publication: 'public', cacheFile: 'routes.pdf',
    path: '/assets/research/bounded-route-choice-presentation.pdf', pages: 24, revision: academicRevision,
    sha256: 'c22506c9e27c2afbdfefda16e6905c0dad69841ac70c8cf9c4ca527486cdaa5f',
    source: academicSource(masters, 'Presentation_bounded route choice in urban areas.pdf'),
  },
  sii: {
    publication: 'public', cacheFile: 'sii.pdf',
    path: '/assets/research/spatial-information-infrastructure-report.pdf', pages: 5, revision: academicRevision,
    sha256: '8c1c671ba26f9fdd5602218d0ff4e98717635ac6b4971104c4a3e7d91c6fb521',
    source: academicSource(masters, 'SII_Report_Final_Project.pdf'),
  },
  vts: {
    publication: 'public', cacheFile: 'vts.pdf',
    path: '/assets/research/vehicle-tracking-system-using-iot.pdf', pages: 50, revision: academicRevision,
    sha256: '58153525fdaa966b897e2db048b19aae62a9731a6be3a77bd7ddf54161d9f7e8',
    source: academicSource(bachelors, 'Kuldeep_ Project_Chapter- VTS USING IOT.pdf'),
  },
  seo: {
    publication: 'public', cacheFile: 'seo.pdf',
    path: '/assets/research/seo-content-writing-internship.pdf', pages: 30, revision: academicRevision,
    sha256: '54cba26a6790744eabe3e4adef721559bd2945b7cfccc5ef1ba45b813f8d8ddf',
    source: academicSource(bachelors, 'kuldeep_Internship_SEO CONTENT WRITING.pdf'),
  },
  'cisco-cyber': {
    publication: 'public', path: '/assets/certifications/cisco-introduction-to-cybersecurity.pdf',
    pages: 1, revision: certificationRevision,
    sha256: '5525a73e3d19bda2a677be79abbc1d108f24beeb85d23fd98e840f5656277c4c',
    source: certificationSource('INTRO TO CYBER SECURITY - certi.pdf'),
  },
  'cisco-iot': {
    publication: 'public', path: '/assets/certifications/cisco-introduction-to-iot.pdf',
    pages: 1, revision: certificationRevision,
    sha256: '36e9c0b7db6966abdda02b419e600a0099c90ed22b4d4d2690ac47a4262ff34a',
    source: certificationSource('Intro to iot - certi.pdf'),
  },
  'product-development': {
    // This public copy was authorised with the two signatures removed.
    publication: 'public',
    path: '/assets/certifications/amity-product-development.pdf', pages: 1, revision: certificationRevision,
    sha256: '42fdd1c8e5bf498b7441adbaa6a4d09cdb7a80b97971759f6c9d2cc09ab68677',
  },
  'htb-cpts': {
    publication: 'public', path: '/assets/certifications/HTB Academy Student Transcript - Kuldeep.pdf',
    pages: 3, revision: academicRevision, sha256: 'beb6c3ad5c3a06c464863fdebafe9882fe7e556271ce2e9d4d64e7a49b8b19e9',
    source: certificationSource('HTB Academy Student Transcript - Kuldeep.pdf'),
  },
};

const paths = new Set<string>();
for (const [id, pdf] of Object.entries(documents)) {
  if (!isDocumentPdfPath(pdf.path) || paths.has(pdf.path) || (pdf.source && !isGitHubPdfSource(pdf.source)) ||
      !/^[a-f0-9]{64}$/.test(pdf.sha256) ||
      ((pdf.source || pdf.revision !== undefined) && !/^[a-f0-9]{40}$/.test(pdf.revision ?? '')) ||
      !Number.isSafeInteger(pdf.pages) || pdf.pages < 1 ||
      !['public', 'local-only', 'awaiting-owner-confirmation'].includes(pdf.publication) ||
      (pdf.publication !== 'public' && !/^[a-z0-9][a-z0-9_-]*\.pdf$/.test(pdf.cacheFile ?? ''))) {
    throw new Error('Invalid registered PDF: ' + id);
  }
  paths.add(pdf.path);
}

export function pdfPublicationEntries(ownerReview = false) {
  return Object.entries(documents).filter(([, pdf]) => ownerReview || pdf.publication === 'public');
}
