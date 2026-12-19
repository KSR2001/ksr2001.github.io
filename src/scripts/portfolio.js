import { appearanceConfig, isLanguage } from '../config/appearance';
import { initializeAppearance } from './appearance';
import { readPreference, savePreference } from './preferences';
import { filterGroups } from '../data/categories';
import { evidenceImage } from '../data/evidence-images';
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
  const selected = {};
  let lastTrigger;
  let stopMedia;
  let evidenceBack;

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
    const destinationLanguage = language === 'de' ? 'en' : 'de';
    const languageLabel = tx('Switch to English', 'Auf Deutsch wechseln');
    languageButton.lang = destinationLanguage;
    languageButton.textContent = destinationLanguage.toUpperCase();
    languageButton.title = languageLabel;
    languageButton.setAttribute('aria-label', languageLabel);
    closeButton.setAttribute('aria-label', tx('Schließen', 'Close'));
    main.innerHTML = view.sections(selected);
    footer.innerHTML = view.footer();
    appearance.translate(tx);

    navigation.translate(language);
    navigation.bindTargets();
    navigation.restorePosition(position);
  }

  function updateFilter(group, nextFilter) {
    if (!Object.hasOwn(filterGroups, group) ||
        (nextFilter !== 'all' && !filterGroups[group].some(({ id }) => id === nextFilter))) return;
    selected[group] = nextFilter;
    for (const button of main.querySelectorAll(`[data-filter-group="${group}"] [data-filter-value]`)) {
      button.setAttribute('aria-pressed', String(button.dataset.filterValue === nextFilter));
    }
    main.querySelector(`[data-filter-grid="${group}"]`).innerHTML = view.cards(group, nextFilter);
  }

  function cleanupMedia() {
    stopMedia?.();
    stopMedia = undefined;
    evidenceBack = undefined;
    dialog.classList.remove('pdf-open', 'pdf-expanded', 'image-open', 'image-expanded');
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

  function returnTarget(trigger) {
    const { tx } = view;
    const researchId = trigger.dataset.pdfBack;
    const overview = trigger.closest('[data-overview-kind]');
    const labels = {
      researchDetail: tx('Zurück zum Forschungsüberblick', 'Back to Research Overview'),
      courseDetail: tx('Zurück zur Kursübersicht', 'Back to Course Overview'),
      achievementDetail: tx('Zurück zur Leistungsübersicht', 'Back to Achievement Overview'),
      categoryDetail: tx('Zurück zum Fachgebiet', 'Back to Expertise'),
    };
    const kind = researchId ? 'researchDetail' : overview?.dataset.overviewKind;
    const id = researchId ?? overview?.dataset.overviewId;
    if (!id || !Object.hasOwn(labels, kind)) return undefined;
    return {
      id, kind, label: labels[kind], position: dialog.scrollTop,
      selector: trigger.dataset.image ? `[data-image="${CSS.escape(trigger.dataset.image)}"]`
        : `[data-pdf="${CSS.escape(trigger.dataset.pdf)}"]`,
    };
  }

  function showEvidence(id, trigger, type) {
    const isPdf = type === 'pdf';
    const evidence = isPdf ? visiblePdf(id) : evidenceImage(id);
    const back = returnTarget(trigger);
    const content = evidence && (isPdf ? view.pdfDetail(id, back?.label) : view.imageDetail(id, back?.label));
    if (!content) return;
    showDetail(content, trigger);
    dialog.classList.add(type + '-open');
    evidenceBack = back;
    const viewer = dialogContent.querySelector('.' + type + '-viewer');
    const controller = new AbortController();
    const { signal } = controller;
    const viewerLanguage = language;
    stopMedia = () => controller.abort();
    const mount = isPdf
      ? import('./pdf-viewer').then(({ mountPdfViewer }) => {
        if (!signal.aborted) return mountPdfViewer(viewer, evidence.path, signal);
      })
      : import('./image-viewer').then(({ mountImageViewer }) => {
        if (!signal.aborted) mountImageViewer(viewer, evidence, viewerLanguage, signal);
      });
    void mount.catch(() => {
      if (signal.aborted) return;
      const status = viewer.querySelector('.' + type + '-status');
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
    } else if (action.filterValue) {
      updateFilter(button.closest('[data-filter-group]')?.dataset.filterGroup, action.filterValue);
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
    } else if (action.course) {
      showDetail(view.courseDetail(action.course), button);
    } else if (action.achievement) {
      showDetail(view.achievementDetail(action.achievement), button);
    } else if (action.article) {
      showDetail(view.articleDetail(action.article), button);
    } else if ((action.pdf || action.image) && event.isTrusted) {
      showEvidence(action.pdf ?? action.image, button, action.pdf ? 'pdf' : 'image');
    } else if (('pdfReturn' in action || 'evidenceReturn' in action) && evidenceBack) {
      const { id, kind, position, selector } = evidenceBack;
      showDetail(view[kind](id), button);
      dialog.scrollTop = position;
      dialogContent.querySelector(selector)?.focus({ preventScroll: true });
    } else if (action.cat) {
      showDetail(view.categoryDetail(action.cat), button);
    } else if (action.viewCategory) {
      updateFilter('projects', action.viewCategory);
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
    } else if ('imageCredits' in action) {
      showDetail(view.imageCredits(), button);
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
    if (dialog.matches('.pdf-expanded, .image-expanded') || document.fullscreenElement === dialog) {
      event.preventDefault();
      dialogContent.querySelector('[data-pdf-action="expand"], [data-image-action="expand"]')?.click();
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
