declare module 'virtual:portfolio-pdfs' {
  export const documents: Record<string, import('./data/portfolio-documents').PdfDocument>;
}
