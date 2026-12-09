export function renderImageViewer({ tr, tx, esc, link }, title, image, backLabel) {
  const toolbarButton = (action, label, content = label) =>
    `<button type="button" class="btn" data-image-action="${action}" aria-label="${esc(label)}">${esc(content)}</button>`;
  return `<div class="image-viewer">
    <h2 id="detail-title">${esc(tr(title))}</h2>
    <div class="image-toolbar">
      <fieldset class="image-controls" disabled aria-label="${tx('Bildsteuerung', 'Image controls')}">
        ${toolbarButton('minus', tx('Verkleinern', 'Zoom out'), '−')}
        <output data-image-scale aria-label="${tx('Zoomstufe', 'Zoom level')}">100%</output>
        ${toolbarButton('plus', tx('Vergrößern', 'Zoom in'), '+')}
        ${toolbarButton('reset', tx('Zoom zurücksetzen', 'Reset zoom'))}
      </fieldset>
      <button type="button" class="btn" data-image-action="expand" aria-pressed="false"
        data-expand="${tx('Vollbild', 'Fullscreen')}" data-collapse="${tx('Vollbild beenden', 'Exit fullscreen')}">${tx('Vollbild', 'Fullscreen')}</button>
      ${backLabel ? `<button type="button" class="textbtn" data-evidence-return>${esc(backLabel)}</button>` : ''}
      ${image.source ? link(image.source, tx('Auf GitHub öffnen', 'Open on GitHub')) : ''}
    </div>
    <p class="image-status" role="status" data-error="${tx('Bild konnte nicht geladen werden.', 'Unable to load image.')}">${tx('Bild wird geladen …', 'Loading image …')}</p>
    <div class="image-scroll" tabindex="0" role="region" aria-label="${tx('Bildnachweis', 'Evidence image')}"></div>
  </div>`;
}
