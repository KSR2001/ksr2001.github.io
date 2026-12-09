export function renderPdfViewer({ tr, tx, esc, link }, title, pdf, backLabel, note = '') {
  const toolbarButton = (action, label, content = label, extra = '') =>
    `<button class="btn" type="button" data-pdf-action="${action}" aria-label="${esc(label)}"${extra}>${esc(content)}</button>`;
  const page = tx('Seite', 'Page');
  const fullscreen = tx('Vollbild', 'Fullscreen');
  const collapse = tx('Vollbild beenden', 'Exit fullscreen');
  const loading = tx('Dokument wird geladen …', 'Loading document …');
  const loadError = tx('Dokument konnte nicht geladen werden.', 'Unable to load document.');
  const failed = pdf.source
    ? loadError + ' ' + tx('Öffnen Sie das Original auf GitHub.', 'Open the original on GitHub.')
    : loadError;
  const sourceLink = pdf.source ? link(pdf.source, tx('Auf GitHub öffnen', 'Open on GitHub')) : '';
  const backButton = backLabel
    ? `<button type="button" class="textbtn" data-pdf-return>${esc(backLabel)}</button>`
    : '';
  return `<div class="pdf-viewer">
    <h2 id="detail-title">${esc(tr(title))}</h2>
    ${note ? `<p class="pdf-note">${esc(note)}</p>` : ''}
    <div class="pdf-toolbar">
      <fieldset class="pdf-controls" disabled aria-label="${tx('PDF-Steuerung', 'PDF controls')}">
        ${toolbarButton('prev', tx('Vorherige Seite', 'Previous page'), '←')}
        <label>${page} <input data-pdf-page data-label="${page}" aria-label="${page}" aria-describedby="pdf-page-total" type="number" min="1" step="1" inputmode="numeric" value="1"></label>
        <span id="pdf-page-total">/ <span data-pdf-total>—</span></span>
        <span class="sr-only" data-pdf-page-status aria-live="polite"></span>
        ${toolbarButton('next', tx('Nächste Seite', 'Next page'), '→')}
        ${toolbarButton('minus', tx('Verkleinern', 'Zoom out'), '−')}
        <output data-pdf-scale aria-label="${tx('Zoomstufe', 'Zoom level')}">—</output>
        ${toolbarButton('plus', tx('Vergrößern', 'Zoom in'), '+')}
        ${toolbarButton('fit-width', tx('An Seitenbreite anpassen', 'Fit to width'), tx('Seitenbreite', 'Fit width'), ' aria-pressed="false"')}
        ${toolbarButton('fit-page', tx('An Seite anpassen', 'Fit to page'), tx('Ganze Seite', 'Fit page'), ' aria-pressed="false"')}
        <button class="btn" type="button" data-pdf-action="expand" data-expand="${fullscreen}" data-collapse="${collapse}" aria-pressed="false">${fullscreen}</button>
      </fieldset>
      ${backButton || sourceLink ? `<div class="links">${backButton}${sourceLink}</div>` : ''}
    </div>
    <p class="pdf-status" role="status" data-error="${esc(failed)}">${loading}</p>
    <div class="pdf-scroll" tabindex="0" role="region" aria-label="${tx('PDF-Dokument', 'PDF document')}"></div>
  </div>`;
}
