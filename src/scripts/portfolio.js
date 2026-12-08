import { appearanceConfig, isLanguage } from '../config/appearance';
import { initializeAppearance } from './appearance';
import { readPreference, savePreference } from './preferences';
import { projects } from '../data/portfolio.js';
import { visiblePdf } from '../data/visible-pdf-documents';
import { createPortfolioView } from '../views/portfolio.js';
import { approvedVideo, mountVideoPlayer } from './video';

/** @param {ReturnType<import('./navigation').initializeNavigation>} navigation */
export function initializePortfolio(navigation) {
  const root = document.documentElement;
  const main = document.querySelector('#main');
  const footer = document.querySelector('#footer');
  const languageButton = document.querySelector('#language');
  const dialog = document.querySelector('#detail');
  const dialogContent = document.querySelector('#detail-content');
  const closeButton = document.querySelector('#close');

  let language = appearanceConfig.defaultLanguage;
  let filter = 'all';
  let researchFilter = 'all';
  let lastTrigger;
  let stopMedia;
  let pdfBack;

  if (appearanceConfig.rememberLanguage) {
    const stored = readPreference('ks-lang');
    if (isLanguage(stored)) language = stored;
  }

  let view = createPortfolioView(language);
  const appearance = initializeAppearance(view.tx);

  function applyLanguage() {
    const position = navigation.capturePosition();
    const { tx } = view;

    root.lang = language;
    document.title = view.title;
    document.querySelector('meta[name="description"]').content = view.description;
    document.querySelector('#skip').textContent = tx('Zum Inhalt', 'Skip to content');
    languageButton.textContent = language === 'de' ? 'EN' : 'DE';
    languageButton.setAttribute('aria-label', tx('Switch to English', 'Auf Deutsch wechseln'));
    closeButton.setAttribute('aria-label', tx('Schließen', 'Close'));
    main.innerHTML = view.sections(filter, researchFilter);
    footer.innerHTML = view.footer();
    appearance.translate(tx);

    navigation.translate(language);
    navigation.bindTargets();
    navigation.restorePosition(position);
  }

  function updateFilter(nextFilter) {
    filter = nextFilter;
    for (const button of main.querySelectorAll('[data-filter]')) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
    }
    main.querySelector('#projectgrid').innerHTML = view.projectCards(filter);
  }

  function updateResearchFilter(nextFilter) {
    researchFilter = nextFilter;
    for (const button of main.querySelectorAll('[data-research-filter]')) {
      button.setAttribute('aria-pressed', String(button.dataset.researchFilter === researchFilter));
    }
    main.querySelector('#researchgrid').innerHTML = view.researchCards(researchFilter);
  }

  function cleanupMedia() {
    stopMedia?.();
    stopMedia = undefined;
    pdfBack = undefined;
    dialog.classList.remove('pdf-open', 'pdf-expanded');
  }

  function showDetail(content, trigger) {
    if (!content) return;
    if (!dialog.open) lastTrigger = trigger;
    cleanupMedia();
    dialogContent.innerHTML = content;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    closeButton.focus({ preventScroll: true });
  }

  function showPdf(id, back, trigger) {
    const pdf = visiblePdf(id);
    const content = pdf && view.pdfDetail(id, back);
    if (!content) return;
    const position = dialog.scrollTop;
    showDetail(content, trigger);
    dialog.classList.add('pdf-open');
    pdfBack = back ? { id: back, position } : undefined;
    const viewer = dialogContent.querySelector('.pdf-viewer');
    const controller = new AbortController();
    stopMedia = () => controller.abort();
    void import('./pdf-viewer').then(({ mountPdfViewer }) => {
      if (!controller.signal.aborted) return mountPdfViewer(viewer, pdf.path, controller.signal);
    }).catch(() => {
      if (controller.signal.aborted) return;
      const status = viewer.querySelector('.pdf-status');
      status.textContent = status.dataset.error;
    });
  }

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest('a[data-dialog-link]') && dialog.open && event.button === 0 &&
        !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
      lastTrigger = null;
      dialog.close();
      return;
    }

    const button = target.closest('button');
    if (!button) return;
    const action = button.dataset;
    if (button === languageButton) {
      language = language === 'de' ? 'en' : 'de';
      if (appearanceConfig.rememberLanguage) savePreference('ks-lang', language);
      view = createPortfolioView(language);
      applyLanguage();
    } else if (action.filter) {
      updateFilter(action.filter);
    } else if (action.researchFilter) {
      updateResearchFilter(action.researchFilter);
    } else if (action.experience) {
      showDetail(view.experienceDetail(action.experience), button);
    } else if (action.degree) {
      showDetail(view.degreeDetail(action.degree), button);
    } else if (action.project) {
      showDetail(view.projectDetail(action.project), button);
    } else if (action.paper) {
      showDetail(view.researchDetail(action.paper), button);
    } else if (action.event) {
      showDetail(view.eventDetail(action.event), button);
    } else if (action.pdf && event.isTrusted) {
      showPdf(action.pdf, action.pdfBack, button);
    } else if ('pdfReturn' in action && pdfBack) {
      const { id, position } = pdfBack;
      showDetail(view.researchDetail(id), button);
      dialog.scrollTop = position;
      dialogContent.querySelector('[data-pdf-back]')?.focus({ preventScroll: true });
    } else if (action.cat) {
      showDetail(view.categoryDetail(action.cat), button);
    } else if (action.viewCategory) {
      updateFilter(action.viewCategory);
      dialog.close();
      lastTrigger = null;
      navigation.goTo('projects');
    } else if (action.watch && event.isTrusted) {
      const project = projects.find(({ id }) => id === action.watch);
      const media = approvedVideo(project?.media);
      if (!media) return;
      showDetail(view.projectVideo(project, media), button);
      stopMedia = mountVideoPlayer(dialogContent.querySelector('.video-player'), media, dialogContent.querySelector('h2').textContent);
    } else if ('videoPrivacy' in action) {
      showDetail(view.videoPrivacy(), button);
    } else if (button === closeButton) {
      dialog.close();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || dialog.open) return;
    if (appearance.closeOnEscape()) return;
    navigation.closeOnEscape();
  });

  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('cancel', (event) => {
    if (dialog.classList.contains('pdf-expanded') || document.fullscreenElement === dialog) {
      event.preventDefault();
      dialogContent.querySelector('[data-pdf-action="expand"]')?.click();
    }
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    cleanupMedia();
    dialogContent.replaceChildren();
    if (lastTrigger?.isConnected) lastTrigger.focus({ preventScroll: true });
    lastTrigger = null;
  });

  if (root.lang !== language) applyLanguage();
}
