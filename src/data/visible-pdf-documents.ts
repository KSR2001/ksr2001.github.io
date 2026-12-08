import { documents } from 'virtual:portfolio-pdfs';

export function visiblePdf(id: string) {
  return Object.hasOwn(documents, id) ? documents[id] : undefined;
}
