import { AnnotationMode, GlobalWorkerOptions, TextLayer, getDocument, type PDFPageProxy, type RenderTask } from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { isDocumentPdfPath } from '../data/portfolio-documents';
import '../styles/pdf-text-layer.css';

GlobalWorkerOptions.workerSrc = workerUrl;

type PageSlot = { page: PDFPageProxy; element: HTMLElement; width: number; height: number };
type PaintedPage = { canvas: HTMLCanvasElement; text: TextLayer; render: RenderTask };
type FitMode = 'width' | 'page' | 'manual';

export async function mountPdfViewer(viewer: HTMLElement, path: string, signal: AbortSignal) {
  if (!isDocumentPdfPath(path) || signal.aborted) throw new Error('Invalid PDF destination');

  const dialog = viewer.closest('dialog')!;
  const scroller = viewer.querySelector<HTMLElement>('.pdf-scroll')!;
  const status = viewer.querySelector<HTMLElement>('.pdf-status')!;
  const total = viewer.querySelector<HTMLElement>('[data-pdf-total]')!;
  const pageStatus = viewer.querySelector<HTMLElement>('[data-pdf-page-status]')!;
  const zoom = viewer.querySelector<HTMLElement>('[data-pdf-scale]')!;
  const input = viewer.querySelector<HTMLInputElement>('[data-pdf-page]')!;
  const button = (action: string) => viewer.querySelector<HTMLButtonElement>(`[data-pdf-action="${action}"]`)!;
  const expand = button('expand');
  const controls = viewer.querySelector<HTMLFieldSetElement>('.pdf-controls')!;
  const asset = new URL('/assets/pdfjs/', location.origin);
  const task = getDocument({
    url: new URL(encodeURI(path), location.origin).href,
    cMapUrl: new URL('cmaps/', asset).href,
    cMapPacked: true,
    standardFontDataUrl: new URL('standard_fonts/', asset).href,
    wasmUrl: new URL('wasm/', asset).href,
    iccUrl: new URL('iccs/', asset).href,
    useWorkerFetch: true,
    enableXfa: false,
    stopAtErrors: true,
    maxImageSize: 24_000_000,
    canvasMaxAreaInBytes: 32_000_000,
  });

  const painted = new Map<number, PaintedPage>();
  let slots: PageSlot[] = [];
  let frame = 0;
  let scale = 1;
  let current = 0;
  let mode: FitMode = 'width';
  let observer: ResizeObserver | undefined;
  const minScale = .2;
  const maxScale = 2.5;
  let disposed = false;

  function release(index: number) {
    const entry = painted.get(index);
    if (!entry) return;
    painted.delete(index);
    entry.render.cancel();
    entry.text.cancel();
    entry.canvas.width = 0;
    entry.canvas.height = 0;
    const element = slots[index]?.element;
    element?.replaceChildren();
    element?.removeAttribute('data-pdf-rendered');
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(frame);
    observer?.disconnect();
    for (const index of painted.keys()) release(index);
    scroller.replaceChildren();
    if (document.fullscreenElement === dialog) void document.exitFullscreen().catch(() => undefined);
    dialog.classList.remove('pdf-expanded');
    void task.destroy().catch(() => undefined);
  }

  signal.addEventListener('abort', dispose, { once: true });

  function showError() {
    status.hidden = false;
    status.textContent = status.dataset.error!;
  }

  function paint(index: number) {
    if (painted.has(index)) return;
    const { page, element } = slots[index]!;
    const viewport = page.getViewport({ scale });
    const pixels = viewport.width * viewport.height;
    const output = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(8_000_000 / pixels));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.floor(viewport.width * output));
    canvas.height = Math.max(1, Math.floor(viewport.height * output));
    canvas.setAttribute('aria-hidden', 'true');
    const layer = document.createElement('div');
    layer.className = 'textLayer';
    element.replaceChildren(canvas, layer);
    const render = page.render({
      canvas, viewport, transform: [output, 0, 0, output, 0, 0], annotationMode: AnnotationMode.DISABLE,
    });
    const text = new TextLayer({ textContentSource: page.streamTextContent(), container: layer, viewport });
    const entry = { canvas, render, text };
    painted.set(index, entry);
    void render.promise.then(() => {
      if (!disposed && painted.get(index) === entry) element.dataset.pdfRendered = '';
    }).catch(() => {
      if (!disposed && painted.get(index) === entry) showError();
    });
    void text.render().catch(() => {
      if (!disposed && painted.get(index) === entry) layer.remove();
    });
  }

  function updateControls() {
    if (document.activeElement !== input) input.value = String(current + 1);
    button('prev').disabled = current === 0;
    button('next').disabled = current === slots.length - 1;
    button('minus').disabled = scale <= minScale;
    button('plus').disabled = scale >= maxScale;
    zoom.textContent = Math.round(scale * 100) + '%';
    const position = input.dataset.label + ' ' + (current + 1) + ' / ' + slots.length;
    if (pageStatus.textContent !== position) pageStatus.textContent = position;
    button('fit-width').setAttribute('aria-pressed', String(mode === 'width'));
    button('fit-page').setAttribute('aria-pressed', String(mode === 'page'));
  }

  function visiblePages() {
    frame = 0;
    if (disposed || !slots.length) return;
    const top = scroller.scrollTop;
    const bottom = top + scroller.clientHeight;
    const visible = slots.findIndex(({ element }) => element.offsetTop + element.offsetHeight > top + 16);
    if (scroller.scrollHeight - bottom <= 2) current = slots.length - 1;
    else if (visible >= 0) current = visible;
    updateControls();
    slots.forEach(({ element }, index) => {
      if (element.offsetTop < bottom + 180 && element.offsetTop + element.offsetHeight > top - 180) paint(index);
      else release(index);
    });
  }

  function queue() {
    if (!disposed && !frame) frame = requestAnimationFrame(visiblePages);
  }

  function goTo(index: number) {
    current = Math.max(0, Math.min(slots.length - 1, index));
    if (mode === 'page') fit();
    else scrollToCurrent();
  }

  function scrollToCurrent() {
    input.value = String(current + 1);
    scroller.scrollTop = Math.max(0, slots[current]!.element.offsetTop - 8);
    updateControls();
    queue();
  }

  function layout(target: number) {
    const next = Math.max(minScale, Math.min(maxScale, target));
    if (next !== scale || !slots[0]?.element.style.width) {
      for (const index of painted.keys()) release(index);
      scale = next;
      for (const { element, width, height, page } of slots) {
        element.style.width = width * scale + 'px';
        element.style.height = height * scale + 'px';
        element.style.setProperty('--total-scale-factor', String(scale * page.userUnit));
      }
    }
    scrollToCurrent();
  }

  function fit() {
    if (!slots.length || mode === 'manual') return;
    const target = slots[current]!;
    const width = (scroller.clientWidth - 24) / Math.max(...slots.map((page) => page.width));
    layout(mode === 'page' ? Math.min(width, (scroller.clientHeight - 24) / target.height) : width);
  }

  function expansionChanged() {
    const expanded = document.fullscreenElement === dialog || dialog.classList.contains('pdf-expanded');
    expand.setAttribute('aria-pressed', String(expanded));
    expand.textContent = expanded ? expand.dataset.collapse! : expand.dataset.expand!;
  }

  async function toggleExpansion() {
    if (document.fullscreenElement === dialog) {
      await document.exitFullscreen().catch(() => undefined);
    } else if (dialog.classList.contains('pdf-expanded')) {
      dialog.classList.remove('pdf-expanded');
    } else {
      try {
        await dialog.requestFullscreen();
        if (disposed && document.fullscreenElement === dialog) await document.exitFullscreen();
      } catch {
        if (!disposed) dialog.classList.add('pdf-expanded');
      }
    }
    if (!disposed) expansionChanged();
  }

  try {
    const pdf = await task.promise;
    // Page dimensions allocate scroll space. Canvas and text layers are created on demand.
    const pages = await Promise.all(Array.from({ length: pdf.numPages }, (_, index) => pdf.getPage(index + 1)));
    if (disposed) return;
    const fragment = document.createDocumentFragment();
    slots = pages.map((page) => {
      const { width, height } = page.getViewport({ scale: 1 });
      const element = document.createElement('div');
      element.className = 'pdf-sheet';
      element.setAttribute('role', 'group');
      element.setAttribute('aria-label', input.dataset.label! + ' ' + page.pageNumber);
      fragment.append(element);
      return { page, element, width, height };
    });
    scroller.replaceChildren(fragment);
    input.max = String(pdf.numPages);
    total.textContent = String(pdf.numPages);
    controls.disabled = false;
    status.hidden = true;

    button('prev').addEventListener('click', () => goTo(current - 1), { signal });
    button('next').addEventListener('click', () => goTo(current + 1), { signal });
    input.addEventListener('change', () => goTo(Number.isFinite(input.valueAsNumber) ? Math.round(input.valueAsNumber) - 1 : current), { signal });
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') input.dispatchEvent(new Event('change'));
    }, { signal });
    button('minus').addEventListener('click', () => { mode = 'manual'; layout(scale / 1.25); }, { signal });
    button('plus').addEventListener('click', () => { mode = 'manual'; layout(scale * 1.25); }, { signal });
    button('fit-width').addEventListener('click', () => { mode = 'width'; fit(); }, { signal });
    button('fit-page').addEventListener('click', () => { mode = 'page'; fit(); }, { signal });
    expand.addEventListener('click', () => { void toggleExpansion(); }, { signal });
    document.addEventListener('fullscreenchange', expansionChanged, { signal });
    scroller.addEventListener('scroll', queue, { passive: true, signal });
    observer = new ResizeObserver(fit);
    observer.observe(scroller);
    fit();
  } catch {
    if (!disposed) {
      showError();
      dispose();
    }
  }
}
