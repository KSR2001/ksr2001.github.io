import type { evidenceImage } from '../data/evidence-images';
import type { Language } from '../config/appearance';

export function mountImageViewer(
  viewer: HTMLElement, evidence: NonNullable<ReturnType<typeof evidenceImage>>, language: Language, signal: AbortSignal,
) {
  const dialog = viewer.closest('dialog')!;
  const viewport = viewer.querySelector<HTMLElement>('.image-scroll')!;
  const controls = viewer.querySelector<HTMLFieldSetElement>('.image-controls')!;
  const status = viewer.querySelector<HTMLElement>('.image-status')!;
  const scale = viewer.querySelector<HTMLOutputElement>('[data-image-scale]')!;
  const button = (action: string) => viewer.querySelector<HTMLButtonElement>(`[data-image-action="${action}"]`)!;
  const expand = button('expand');
  const picture = new Image(evidence.width, evidence.height);
  picture.alt = evidence.alt[language];
  picture.decoding = 'async';
  picture.hidden = true;
  viewport.append(picture);

  const zoomLevels = [0.5, 0.75, 1, 1.25, 1.5, 2, 3, 4];
  const initialZoom = zoomLevels.indexOf(1);
  let zoomIndex = initialZoom;

  function layout() {
    const fit = Math.min(viewport.clientWidth / evidence.width, viewport.clientHeight / evidence.height, 1);
    const zoom = zoomLevels[zoomIndex];
    picture.style.width = `${Math.max(1, Math.floor(evidence.width * fit * zoom))}px`;
    scale.value = `${Math.round(zoom * 100)}%`;
    button('minus').disabled = zoomIndex === 0;
    button('plus').disabled = zoomIndex === zoomLevels.length - 1;
    button('reset').disabled = zoomIndex === initialZoom;
  }

  function zoomTo(index: number) {
    const x = (viewport.scrollLeft + viewport.clientWidth / 2) / Math.max(viewport.scrollWidth, 1);
    const y = (viewport.scrollTop + viewport.clientHeight / 2) / Math.max(viewport.scrollHeight, 1);
    zoomIndex = index;
    layout();
    viewport.scrollLeft = viewport.scrollWidth * x - viewport.clientWidth / 2;
    viewport.scrollTop = viewport.scrollHeight * y - viewport.clientHeight / 2;
    const active = document.activeElement;
    if (active instanceof HTMLButtonElement && active.disabled) {
      const next = index === 0 ? button('plus') : button('minus');
      next.focus({ preventScroll: true });
    }
  }

  function expansionChanged() {
    const expanded = document.fullscreenElement === dialog || dialog.classList.contains('image-expanded');
    expand.setAttribute('aria-pressed', String(expanded));
    expand.textContent = expanded ? expand.dataset.collapse! : expand.dataset.expand!;
  }

  async function toggleExpansion() {
    if (document.fullscreenElement === dialog) {
      await document.exitFullscreen().catch(() => undefined);
    } else if (dialog.classList.contains('image-expanded')) {
      dialog.classList.remove('image-expanded');
    } else {
      try {
        await dialog.requestFullscreen();
        if (signal.aborted && document.fullscreenElement === dialog) await document.exitFullscreen();
      } catch {
        if (!signal.aborted) dialog.classList.add('image-expanded');
      }
    }
    if (!signal.aborted) expansionChanged();
  }

  const observer = new ResizeObserver(layout);
  picture.addEventListener('load', () => {
    controls.disabled = false;
    status.hidden = true;
    picture.hidden = false;
    layout();
    observer.observe(viewport);
  }, { once: true, signal });
  picture.addEventListener('error', () => {
    status.textContent = status.dataset.error!;
  }, { once: true, signal });

  button('minus').addEventListener('click', () => zoomTo(zoomIndex - 1), { signal });
  button('plus').addEventListener('click', () => zoomTo(zoomIndex + 1), { signal });
  button('reset').addEventListener('click', () => zoomTo(initialZoom), { signal });
  expand.addEventListener('click', () => { void toggleExpansion(); }, { signal });
  document.addEventListener('fullscreenchange', expansionChanged, { signal });
  signal.addEventListener('abort', () => {
    observer.disconnect();
    if (document.fullscreenElement === dialog) void document.exitFullscreen().catch(() => undefined);
    dialog.classList.remove('image-expanded');
    picture.removeAttribute('src');
  }, { once: true });
  picture.src = evidence.path;
}
