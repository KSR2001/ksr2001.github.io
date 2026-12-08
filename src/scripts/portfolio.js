import { appearanceConfig, isLanguage } from '../config/appearance';
import { initializeAppearance } from './appearance';
import { readPreference, savePreference } from './preferences';
import { projects } from '../data/portfolio.js';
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
  let lastTrigger;
  let stopVideo;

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
    main.innerHTML = view.sections(filter);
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

  function showDetail(content, trigger) {
    if (!content) return;
    if (!dialog.open) lastTrigger = trigger;
    stopVideo?.();
    stopVideo = undefined;
    dialogContent.innerHTML = content;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    closeButton.focus({ preventScroll: true });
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
    } else if (action.experience) {
      showDetail(view.experienceDetail(action.experience), button);
    } else if (action.degree) {
      showDetail(view.degreeDetail(action.degree), button);
    } else if (action.project) {
      showDetail(view.projectDetail(action.project), button);
    } else if (action.paper) {
      showDetail(view.paperDetail(action.paper), button);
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
      stopVideo = mountVideoPlayer(dialogContent.querySelector('.video-player'), media, dialogContent.querySelector('h2').textContent);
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
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    stopVideo?.();
    stopVideo = undefined;
    dialogContent.replaceChildren();
    if (lastTrigger?.isConnected) lastTrigger.focus({ preventScroll: true });
    lastTrigger = null;
  });

  if (root.lang !== language) applyLanguage();
}
