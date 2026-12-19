import type { Language } from '../config/appearance';
import { navigationCopy, sectionHref, sections, type SectionId } from '../config/navigation';
import { activeSectionIndex, scrollProgress } from './scroll-progress';

type Disclosure = {
  trigger: HTMLButtonElement;
  panel: HTMLElement;
  owner: HTMLElement;
  openClass: string;
};

function isOpen(menu: Disclosure) {
  return menu.trigger.getAttribute('aria-expanded') === 'true';
}

function setOpen(menu: Disclosure, open: boolean) {
  menu.owner.classList.toggle(menu.openClass, open);
  menu.trigger.setAttribute('aria-expanded', String(open));
}

export function initializeNavigation() {
  const root = document.documentElement;
  const scroller = document.scrollingElement ?? root;
  const header = document.querySelector<HTMLElement>('header')!;
  const brand = document.querySelector<HTMLAnchorElement>('.brand')!;
  const main = document.querySelector<HTMLElement>('#main')!;
  const aside = document.querySelector<HTMLElement>('#journey')!;
  const panel = document.querySelector<HTMLElement>('#journey-panel')!;
  const nav = document.querySelector<HTMLElement>('#navlinks')!;
  const progress = document.querySelector<HTMLElement>('#journey-track')!;
  const percentage = document.querySelector<HTMLElement>('#journey-pct')!;
  const remaining = document.querySelector<HTMLElement>('#journey-remaining')!;
  const fill = document.querySelector<HTMLElement>('#journey-fill')!;
  const currentLabel = document.querySelector<HTMLElement>('#journey-current')!;
  const nextLabel = document.querySelector<HTMLElement>('#journey-next-label')!;
  const nextLink = document.querySelector<HTMLAnchorElement>('#journey-next')!;
  const compact = matchMedia('(max-width:1279px)');
  const compactHeader = matchMedia('(max-width:1190px)');
  const headerMenu = {
    trigger: document.querySelector<HTMLButtonElement>('#mobile-menu')!, panel: nav, owner: nav, openClass: 'open',
  };
  const journeyMenu = {
    trigger: document.querySelector<HTMLButtonElement>('#journey-toggle')!, panel, owner: aside, openClass: 'is-open',
  };
  const menus = [headerMenu, journeyMenu];
  const anchors = (container: HTMLElement) => new Map(
    [...container.querySelectorAll<HTMLAnchorElement>('[data-section-link]')].map((link) => [link.dataset.sectionLink, link]),
  );
  const headerLinks = anchors(nav);
  const sidebarLinks = anchors(panel);
  const statusNotes = {
    passed: document.querySelector('#journey-passed')!,
    upcoming: document.querySelector('#journey-upcoming')!,
  };

  let language: Language = root.lang === 'de' ? 'de' : 'en';
  let copy = navigationCopy(language);
  let targets: HTMLElement[] = [];
  let starts: number[] = [];
  let maxScroll = 0;
  let activationInset = 0;
  let needsMeasure = true;
  let frame: number | undefined;
  let displayedPercent: number | undefined;
  let displayedActive: number | undefined;
  let activeSection = 0;
  const indexForHash = (hash: string) => sections.findIndex(({ id }) => sectionHref(id) === hash);
  let requestedSection = indexForHash(location.hash);
  let showingClampedTarget = false;

  function updateToggle() {
    journeyMenu.trigger.textContent = copy.sections + (isOpen(journeyMenu) ? ' ▴' : ' ▾');
  }

  function close(menu: Disclosure, restoreFocus = false) {
    if (!isOpen(menu)) return;
    const shouldFocus = restoreFocus && menu.panel.contains(document.activeElement);
    setOpen(menu, false);
    if (menu === journeyMenu) updateToggle();
    if (shouldFocus) menu.trigger.focus({ preventScroll: true });
  }

  function measure() {
    const headerHeight = header.getBoundingClientRect().height;
    const navigatorHeight = compact.matches ? aside.getBoundingClientRect().height : 0;
    const anchorInset = headerHeight + navigatorHeight + 16;
    const position = scroller.scrollTop;
    starts = targets.map((target) => target.getBoundingClientRect().top + position);
    maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
    // Keep the original reading line 36px below the stacked sticky bars.
    activationInset = anchorInset + 20;
    root.style.setProperty('--journey-header', headerHeight + 'px');
    root.style.setProperty('--journey-offset', anchorInset + 'px');
    needsMeasure = false;
  }

  function currentPosition() {
    if (needsMeasure) measure();
    const scroll = scrollProgress(scroller.scrollTop, maxScroll);
    if (!scroll.atBottom && showingClampedTarget) requestedSection = -1;
    const requestedTop = starts[requestedSection];
    // A native link near the end can be clamped to the final scroll position.
    // Keep that visible link destination current until the visitor scrolls again.
    showingClampedTarget = scroll.atBottom && requestedTop !== undefined &&
      requestedTop > maxScroll + activationInset - 20 && requestedTop < scroll.position + scroller.clientHeight;
    return { scroll, active: showingClampedTarget ? requestedSection : activeSectionIndex(starts, scroll, activationInset) };
  }

  function render() {
    frame = undefined;
    const { scroll: { percent }, active } = currentPosition();
    activeSection = active;
    if (displayedPercent !== percent) {
      percentage.textContent = percent + '%';
      remaining.textContent = copy.remaining + (100 - percent) + '%';
      fill.style.width = percent + '%';
      progress.setAttribute('aria-valuenow', String(percent));
      progress.setAttribute('aria-valuetext', copy.position(percent));
      displayedPercent = percent;
    }

    if (displayedActive === active) return;
    displayedActive = active;
    for (const [index, section] of sections.entries()) {
      const link = sidebarLinks.get(section.id)!;
      const headerLink = headerLinks.get(section.id);
      link.classList.toggle('passed', index < active);
      if (index === active) {
        link.setAttribute('aria-current', 'location');
        link.removeAttribute('aria-describedby');
        headerLink?.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
        link.setAttribute('aria-describedby', index < active ? 'journey-passed' : 'journey-upcoming');
        headerLink?.removeAttribute('aria-current');
      }
    }

    const current = sections[active]!;
    const next = sections[active + 1];
    currentLabel.textContent = current.label[language] + ' · ' + (active + 1) + '/' + sections.length;
    nextLabel.textContent = next ? copy.next : copy.final;
    nextLink.textContent = next ? next.label[language] + ' →' : copy.back + ' ↑';
    nextLink.href = sectionHref(next?.id ?? 'home');
  }

  function queue() {
    if (frame === undefined) frame = requestAnimationFrame(render);
  }

  function invalidateGeometry() {
    needsMeasure = true;
    queue();
  }

  const sizes = new ResizeObserver(invalidateGeometry);
  sizes.observe(header);
  sizes.observe(aside);
  sizes.observe(main);

  function bindTargets() {
    for (const target of targets) sizes.unobserve(target);
    const children = [...main.children];
    targets = sections.map(({ id }) => {
      const matches = children.filter((element) => element.id === id);
      const target = matches[0];
      if (matches.length !== 1 || !(target instanceof HTMLElement)) {
        throw new Error('Registered section target is missing or duplicated: ' + id);
      }
      sizes.observe(target);
      return target;
    });
    invalidateGeometry();
  }

  function readingItems(section: HTMLElement) {
    return [...section.querySelectorAll<HTMLElement>('article, button[data-cat]')];
  }

  function capturePosition() {
    const { scroll, active } = currentPosition();
    // Translated cards keep their order but can change height, especially on mobile.
    const items = readingItems(targets[active]!);
    const itemIndex = items.findIndex((item) => {
      const bounds = item.getBoundingClientRect();
      return bounds.top <= activationInset && bounds.bottom > activationInset;
    });
    const itemOffset = itemIndex < 0 ? 0 : activationInset - items[itemIndex]!.getBoundingClientRect().top;
    return { edge: scroll.position === 0 ? 'top' : scroll.atBottom ? 'bottom' : undefined,
      section: active, offset: scroll.position - starts[active]!, itemIndex, itemOffset };
  }

  function restorePosition(bookmark: ReturnType<typeof capturePosition>) {
    measure();
    let position = 0;
    if (bookmark.edge === 'bottom') position = maxScroll;
    else if (!bookmark.edge) {
      const start = starts[bookmark.section]!;
      const next = starts[bookmark.section + 1];
      const item = readingItems(targets[bookmark.section]!)[bookmark.itemIndex];
      position = start + bookmark.offset;
      if (item) {
        const bounds = item.getBoundingClientRect();
        position = scroller.scrollTop + bounds.top + Math.min(bookmark.itemOffset, bounds.height - 1) - activationInset;
      }
      // Keep the reading line in the same section if the translated copy is shorter.
      const limit = next === undefined ? maxScroll : next - activationInset - 1;
      position = Math.min(limit, Math.max(start - activationInset, position));
    }
    window.scrollTo({ top: Math.min(maxScroll, Math.max(0, position)), behavior: 'instant' });
    queue();
  }

  function translate(nextLanguage: Language) {
    language = nextLanguage;
    copy = navigationCopy(language);
    brand.setAttribute('aria-label', copy.home);
    nav.setAttribute('aria-label', copy.header);
    headerMenu.trigger.setAttribute('aria-label', copy.menu);
    aside.setAttribute('aria-label', copy.sidebar);
    panel.setAttribute('aria-label', copy.sections);
    progress.setAttribute('aria-label', copy.progress);
    document.querySelector('#journey-title')!.textContent = copy.explore;
    statusNotes.passed.textContent = copy.passed;
    statusNotes.upcoming.textContent = copy.upcoming;
    for (const { id, label } of sections) {
      const headerLink = headerLinks.get(id);
      if (headerLink) headerLink.textContent = label[language];
      sidebarLinks.get(id)!.querySelector('.journey-label')!.textContent = label[language];
    }
    updateToggle();
    displayedActive = undefined;
    displayedPercent = undefined;
  }

  for (const menu of menus) {
    menu.trigger.addEventListener('click', () => {
      if (isOpen(menu)) close(menu);
      else {
        for (const other of menus) { if (other !== menu) close(other); }
        setOpen(menu, true);
        if (menu === journeyMenu) updateToggle();
        menu.panel.querySelector('a')?.focus({ preventScroll: true });
      }
    });
  }

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    const followsLink = link && event.button === 0 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
    if (followsLink) {
      requestedSection = indexForHash(link.hash);
      showingClampedTarget = false;
      queue();
    }
    for (const menu of menus) {
      if (followsLink || (!menu.trigger.contains(event.target) && !menu.panel.contains(event.target))) close(menu, !followsLink);
    }
  });
  document.addEventListener('focusin', (event) => {
    if (!(event.target instanceof Node)) return;
    for (const menu of menus) {
      if (!menu.trigger.contains(event.target) && !menu.panel.contains(event.target)) close(menu);
    }
  });

  function bindBreakpoint(menu: Disclosure, query: MediaQueryList, desktopLink: () => HTMLAnchorElement | undefined) {
    let wasCompact = query.matches;
    let hiddenFocus: Node | null = null;
    function rememberFocus(event: FocusEvent) {
      // CSS can hide the focused control before the media-query change event.
      if (!event.relatedTarget && query.matches !== wasCompact && event.target instanceof Node) {
        hiddenFocus = event.target;
      }
    }
    menu.panel.addEventListener('focusout', rememberFocus);
    menu.trigger.addEventListener('focusout', rememberFocus);
    query.addEventListener('change', ({ matches }) => {
      const active = document.activeElement;
      const focus = active === document.body && hiddenFocus ? hiddenFocus : active;
      wasCompact = matches;
      hiddenFocus = null;
      close(menu);
      if (matches && menu.panel.contains(focus)) menu.trigger.focus({ preventScroll: true });
      else if (!matches && focus === menu.trigger) desktopLink()?.focus({ preventScroll: true });
      invalidateGeometry();
    });
  }

  bindBreakpoint(journeyMenu, compact, () => sidebarLinks.get(sections[activeSection]!.id));
  bindBreakpoint(headerMenu, compactHeader, () => headerLinks.values().next().value);
  function releaseClampedTarget() {
    if (requestedSection < 0) return;
    requestedSection = -1;
    showingClampedTarget = false;
    queue();
  }
  addEventListener('wheel', releaseClampedTarget, { passive: true });
  addEventListener('touchmove', releaseClampedTarget, { passive: true });
  document.addEventListener('keydown', (event) => {
    if (!['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) return;
    if (event.target instanceof Element && event.target.closest('button, input, textarea, select, [contenteditable="true"]')) return;
    releaseClampedTarget();
  });
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', invalidateGeometry, { passive: true });
  visualViewport?.addEventListener('resize', invalidateGeometry, { passive: true });
  addEventListener('hashchange', () => {
    requestedSection = indexForHash(location.hash);
    showingClampedTarget = false;
    queue();
  });
  addEventListener('pageshow', invalidateGeometry);
  bindTargets();

  return {
    capturePosition,
    restorePosition,
    bindTargets,
    translate,
    closeOnEscape() {
      const open = menus.find(isOpen);
      if (!open) return false;
      close(open);
      open.trigger.focus({ preventScroll: true });
      return true;
    },
    goTo(id: SectionId) {
      const href = sectionHref(id);
      requestedSection = indexForHash(href);
      showingClampedTarget = false;
      const target = targets[requestedSection]!;
      if (location.hash === href) target.scrollIntoView();
      else location.hash = href;
      target.focus({ preventScroll: true });
      queue();
    },
  };
}
