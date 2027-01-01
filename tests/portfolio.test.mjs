import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { existsSync } from 'node:fs';
import { appendFile, cp, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { after, before, test } from 'node:test';
import { sectionHref, sections, validateSections } from '../src/config/navigation.ts';
import { cats, projects as portfolioProjects } from '../src/data/portfolio.js';
import { isCertificationPdfPath, isCourseraCourseUrl, isDocumentPdfPath, isGitHubPdfSource, isUdemyCourseUrl, researchPublicationUrls } from '../src/data/portfolio-documents.ts';
import { pdfPublicationEntries } from '../src/data/pdf-publication.ts';
import { isGitHubRepositoryUrl } from '../src/data/project-repositories.ts';
import { isProjectThumbnail } from '../src/data/project-thumbnails.ts';
import { activeSectionIndex, scrollProgress } from '../src/scripts/scroll-progress.ts';
import { approvedVideo } from '../src/scripts/video.ts';

const preview = new URL(process.env.PORTFOLIO_PREVIEW_URL ?? 'http://127.0.0.1:4322/');
assert.equal(preview.protocol, 'http:', 'Use the local Astro preview.');
assert.equal(preview.hostname, '127.0.0.1', 'Use a loopback-only preview.');
const ownerPreview = process.env.PORTFOLIO_OWNER_REVIEW_URL && new URL(process.env.PORTFOLIO_OWNER_REVIEW_URL);
const publicPdfs = new Map(pdfPublicationEntries());
const approvedPdf = (id) => publicPdfs.get(id);
const referenceUrl = 'http://127.0.0.1/version-10-reference.html';
const referenceFile = new URL('../../portfolio_reference/portfolio-v10.html', import.meta.url);
const artifacts = resolve(process.env.PORTFOLIO_VISUAL_ARTIFACTS ?? 'test-results/phase-05');
const viewports = [[1920, 1080], [1440, 900], [1280, 800], [1024, 768], [768, 1024], [390, 844]];
const anchors = ['home', 'expertise', 'experience', 'education', 'training', 'projects', 'research', 'events', 'achievements', 'blog', 'contact'];
const projectIds = ['bhs', 'geofintrust', 'accessproof', 'threat2risk', 'satellite', 'iot', 'sensebox-interpolation', 'tinysat', 'street', 'zebra', 'dashboard', 'school', 'breeze', 'spockly', 'racing'];
const bsiRepositories = [
  'https://github.com/KSR2001/BSI_BHS_Thesis_Aviation',
  'https://github.com/KSR2001/BHS_THESIS_UNITY',
];
const accents = {
  blue: ['#67dcf8', '#006d99'],
  emerald: ['#70e3b2', '#076b50'],
  violet: ['#c5a5ff', '#6940a8'],
  amber: ['#f2c579', '#8c5412'],
};

function luminance(hex) {
  const raw = hex.slice(1);
  const color = raw.length === 3 ? [...raw].map((digit) => digit + digit).join('') : raw;
  const channels = color.match(/../g).map((pair) => Number.parseInt(pair, 16) / 255);
  const [red, green, blue] = channels.map((value) =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return red * 0.2126 + green * 0.7152 + blue * 0.0722;
}

function contrast(foreground, background) {
  const [low, high] = [luminance(foreground), luminance(background)].sort((a, b) => a - b);
  return (high + 0.05) / (low + 0.05);
}

let browser;
before(async () => {
  const tmp = resolve('.local/tmp');
  await mkdir(tmp, { recursive: true });
  process.env.TMPDIR = tmp;
  if (!process.env.PLAYWRIGHT_BROWSERS_PATH && existsSync('.local/playwright')) {
    process.env.PLAYWRIGHT_BROWSERS_PATH = resolve('.local/playwright');
  }
  const { chromium } = await import('playwright');
  browser = await chromium.launch();
  console.log('Chromium', browser.version());
});
after(async () => browser?.close());

async function openPage(t, options = {}, origin = preview.origin) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...options });
  t.after(() => context.close());
  const outsideRequests = [];
  const errors = [];
  await context.route('**/*', async (route) => {
    if (new URL(route.request().url()).origin === origin) await route.continue();
    else {
      outsideRequests.push(new URL(route.request().url()).hostname);
      await route.abort();
    }
  });
  const page = await context.newPage();
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  return { page, outsideRequests, errors };
}

async function selectLanguage(page, language) {
  if (await page.locator('html').getAttribute('lang') !== language) {
    await page.locator('#language').click();
  }
  assert.equal(await page.locator('html').getAttribute('lang'), language);
}

const activeLink = (page) => page.locator('#journey-list a[aria-current="location"]');

async function expectSection(page, id) {
  await page.waitForFunction((href) => document.querySelector('#journey-list a[aria-current="location"]')?.getAttribute('href') === href, '#' + id, { timeout: 5000 });
  assert.equal(await activeLink(page).count(), 1);
}

async function expectProgress(page) {
  const result = await page.evaluate(() => {
    const scroller = document.scrollingElement;
    const maximum = scroller.scrollHeight - scroller.clientHeight;
    const position = scroller.scrollTop;
    const expected = maximum <= 0 || (position > 0 && maximum - position <= 1) ? 100 : Math.floor(100 * position / maximum);
    return {
      expected,
      percent: Number(document.querySelector('#journey-track').getAttribute('aria-valuenow')),
      display: document.querySelector('#journey-pct').textContent,
      remaining: document.querySelector('#journey-remaining').textContent,
    };
  });
  assert.ok(result.percent >= 0 && result.percent <= 100);
  assert.equal(result.percent, result.expected);
  assert.equal(result.display, result.percent + '%');
  assert.ok(result.remaining.endsWith((100 - result.percent) + '%'));
}

test('registry and scroll geometry reject invalid input and handle edge positions', () => {
  assert.deepEqual(sections.map(({ id }) => id), anchors);
  assert.throws(() => validateSections([...sections, { ...sections[1], order: sections.length }]), /unique lowercase URL slugs/);
  assert.throws(() => validateSections(sections.map((section) => section.id === 'events' ? { ...section, order: 20 } : section)), /consecutive integers/);
  assert.throws(() => validateSections(sections.map((section) => section.id === 'events' ? { ...section, label: { en: 'Events', de: '' } } : section)), /English and German labels/);
  assert.throws(() => sectionHref('not-a-section'), /unregistered section/);
  for (const [offset, maximum, percent] of [[-20, 200, 0], [1, 200, 0], [100, 200, 50], [199.5, 200, 100], [225, 200, 100], [3, 0, 100], [NaN, 200, 0]]) {
    assert.equal(scrollProgress(offset, maximum).percent, percent);
  }
  assert.equal(activeSectionIndex([0, 300, 301], scrollProgress(0, 0), 120), 0);
  assert.equal(activeSectionIndex([0, 300, 301], scrollProgress(180, 400), 120), 1);
  assert.equal(activeSectionIndex([0, 300, 301], scrollProgress(181, 400), 120), 2);
});

test('project thumbnails require a safe local image, a supported kind and bilingual alt text', () => {
  const thumbnail = { src: '/assets/projects/map.webp', alt: { en: 'Map', de: 'Karte' }, kind: 'screenshot' };
  assert.equal(isProjectThumbnail(thumbnail), true);
  for (const src of [
    'https://example.com/map.webp', '//example.com/map.webp',
    '/assets/projects/../map.webp', '/assets/projects/%2e%2e/map.webp',
    '/assets/projects/map.webp?external', '/assets/projects/map.webp\n', '/assets/projects/map.svg',
  ]) assert.equal(isProjectThumbnail({ ...thumbnail, src }), false, src);
  assert.equal(isProjectThumbnail({ ...thumbnail, alt: { en: 'Map' } }), false);
  assert.equal(isProjectThumbnail({ ...thumbnail, kind: 'unknown' }), false);
});

test('repository links accept only HTTPS GitHub repository URLs', () => {
  for (const url of bsiRepositories) assert.equal(isGitHubRepositoryUrl(url), true);
  for (const url of [
    'https://github.com', 'https://github.com.evil.example/KSR2001/repository',
    'https://github.com@evil.example/KSR2001/repository', 'https://user@github.com/KSR2001/repository',
    'https://github.com:443/KSR2001/repository', 'https://github.com/KSR2001/%2e%2e',
    'https://github.com/KSR2001/..', 'https://github.com/KSR2001/repository/extra',
    'https://github.com/KSR2001/repository?query=x', 'https://github.com/KSR2001/repository#readme',
    'https://github.com/KSR2001/repository\n', 'http://github.com/KSR2001/repository', 'javascript:example',
  ]) assert.equal(isGitHubRepositoryUrl(url), false, url);
});

test('video validation limits Drive media to file IDs and preserves YouTube and local media', () => {
  const drive = { type: 'google-drive', fileId: 'Drive_example-id_123' };
  assert.deepEqual(approvedVideo(drive), drive);
  for (const fileId of ['short', 'https://drive.google.com/file/d/example/view', 'javascript:example',
    'Drive_example-id/preview', 'Drive_example-id?query', 'Drive_example-id%2fother', 'Drive_example-id" onload=alert(1)']) {
    assert.equal(approvedVideo({ ...drive, fileId }), undefined);
  }
  assert.equal(approvedVideo({ type: 'google-drive', src: 'https://drive.google.com/' }), undefined);
  assert.equal(approvedVideo(null), undefined);
  for (const media of [
    { type: 'youtube', id: 'aB2cd-E3f_4' },
    { type: 'local', src: '/assets/videos/demo.mp4' },
    { type: 'local', src: '/assets/videos/demo.webm' },
  ]) assert.deepEqual(approvedVideo(media), media);
  assert.equal(approvedVideo({ type: 'local', src: '/assets/videos/../demo.mp4' }), undefined);
});

test('desktop native anchors, every Up Next link, progress, and Back and Forward', async (t) => {
  const { page, outsideRequests, errors } = await openPage(t, { reducedMotion: 'reduce' });
  await page.goto(preview.href);
  await expectSection(page, 'home');
  await expectProgress(page);
  const side = page.locator('#journey-list');
  const header = page.locator('#navlinks');
  const next = page.locator('#journey-next');
  assert.deepEqual(await page.locator('main > [id]').evaluateAll((items) => items.map((item) => item.id)), anchors);
  assert.deepEqual(await header.locator('a').evaluateAll((items) => items.map((item) => item.hash.slice(1))), anchors.slice(1));
  assert.deepEqual(await side.locator('a').evaluateAll((items) => items.map((item) => item.hash.slice(1))), anchors);

  for (const id of anchors.slice(1)) {
    await header.locator(`[href="#${id}"]`).click();
    assert.equal(new URL(page.url()).hash, '#' + id);
    await expectSection(page, id);
    assert.equal(await header.locator('[aria-current="location"]').getAttribute('href'), '#' + id);
    await expectProgress(page);
  }
  assert.equal(await next.getAttribute('href'), '#home');
  assert.match(await next.textContent(), /Zurück nach oben/);
  await next.click();
  await expectSection(page, 'home');

  for (const [index, id] of anchors.entries()) {
    await side.locator(`[href="#${id}"]`).click();
    await expectSection(page, id);
    assert.equal(await side.locator('.passed').count(), index);
    assert.equal(await side.locator('[aria-describedby="journey-upcoming"]').count(), anchors.length - index - 1);
    const nextId = anchors[index + 1] ?? 'home';
    assert.equal(await next.getAttribute('href'), '#' + nextId);
    await next.click();
    await expectSection(page, nextId);
  }

  await header.locator('[href="#experience"]').click();
  await expectSection(page, 'experience');
  await header.locator('[href="#projects"]').click();
  await expectSection(page, 'projects');
  await page.goBack();
  await expectSection(page, 'experience');
  assert.equal(new URL(page.url()).hash, '#experience');
  await page.goForward();
  await expectSection(page, 'projects');
  assert.equal(new URL(page.url()).hash, '#projects');

  const historyLength = await page.evaluate(() => history.length);
  await page.keyboard.press('End');
  await expectSection(page, 'contact');
  await expectProgress(page);
  await page.locator('#education').evaluate((section) => section.scrollIntoView());
  await expectSection(page, 'education');
  await expectProgress(page);
  assert.equal(await page.evaluate(() => history.length), historyLength);
  assert.equal(new URL(page.url()).hash, '#projects');
  assert.equal(await side.locator('.passed').count(), 3);
  assert.equal(await page.locator('#journey-track').getAttribute('aria-live'), null);
  await page.locator('.brand').click();
  await expectSection(page, 'home');
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);
});

test('direct fragments, refresh, unsafe input as inert text, and native links without scripting', async (t) => {
  const { page, outsideRequests, errors } = await openPage(t, {
    viewport: { width: 390, height: 844 }, reducedMotion: 'reduce',
  });
  for (const id of ['experience', 'education', 'projects', 'research', 'blog']) {
    await page.goto(new URL('#' + id, preview).href);
    await expectSection(page, id);
    const visible = await page.locator('#' + id).evaluate((target) => {
      const chromeBottom = document.querySelector('#journey').getBoundingClientRect().bottom;
      const heading = target.querySelector('h2').getBoundingClientRect();
      return heading.top >= chromeBottom && heading.bottom < innerHeight;
    });
    assert.equal(visible, true);
    await page.reload();
    await expectSection(page, id);
    assert.equal(new URL(page.url()).hash, '#' + id);
  }
  await page.goto(preview.href);
  await page.goto(new URL('#%3Csvg%20onload%3D%22%22%3E%ZZ', preview).href);
  await expectSection(page, 'home');
  assert.equal(await page.locator('svg[onload]').count(), 0);
  assert.equal(await page.locator('main > [id]').count(), anchors.length);
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);

  const { page: staticPage } = await openPage(t, { javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  await staticPage.goto(preview.href);
  assert.equal(await staticPage.locator('html').getAttribute('lang'), 'de');
  assert.equal(await staticPage.locator('#navlinks [href="#training"]').textContent(), 'Zertifikate');
  for (const link of await staticPage.locator('a[href^="#"]').all()) {
    const id = (await link.getAttribute('href')).slice(1);
    assert.equal(await staticPage.locator('#' + id).count(), 1);
  }
  assert.equal(await staticPage.locator('#journey-toggle').isVisible(), false);
  await staticPage.locator('#journey-list [href="#education"]').click();
  assert.equal(new URL(staticPage.url()).hash, '#education');
});

test('keyboard disclosures, viewport transitions, and pinned navigation through locale and appearance changes', async (t) => {
  const { page, outsideRequests, errors } = await openPage(t, {
    viewport: { width: 390, height: 844 }, reducedMotion: 'reduce',
  });
  await page.addInitScript(() => {
    const add = window.addEventListener;
    const counts = { scroll: 0, resize: 0 };
    const observed = new Set();
    window.navigationTestState = { counts, observed };
    window.addEventListener = function (type, ...args) {
      if (type === 'scroll' || type === 'resize') counts[type]++;
      return add.call(this, type, ...args);
    };
    const Observer = window.ResizeObserver;
    window.ResizeObserver = class extends Observer {
      observe(target, ...options) {
        if (target.id && target.parentElement?.id === 'main') observed.add(target);
        return super.observe(target, ...options);
      }
      unobserve(target) {
        observed.delete(target);
        return super.unobserve(target);
      }
    };
  });
  await page.goto(preview.href);
  await page.keyboard.press('Tab');
  assert.equal(await page.locator('#skip').evaluate((link) => document.activeElement === link), true);
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('#main').evaluate((main) => document.activeElement === main), true);
  const compactToggle = page.locator('#journey-toggle');
  const headerToggle = page.locator('#mobile-menu');
  await compactToggle.focus();
  await page.keyboard.press('Enter');
  assert.equal(await compactToggle.getAttribute('aria-expanded'), 'true');
  assert.equal(await page.locator('#journey-list a').first().evaluate((link) => document.activeElement === link), true);
  await page.keyboard.press('Escape');
  assert.equal(await compactToggle.getAttribute('aria-expanded'), 'false');
  assert.equal(await compactToggle.evaluate((button) => document.activeElement === button), true);
  await headerToggle.focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('#navlinks a').first().evaluate((link) => document.activeElement === link), true);
  await page.keyboard.press('Escape');
  assert.equal(await headerToggle.getAttribute('aria-expanded'), 'false');
  assert.equal(await headerToggle.evaluate((button) => document.activeElement === button), true);

  async function crossJourneyBreakpoint(viewport) {
    await page.evaluate(() => {
      window.journeyBreakpointChanged = new Promise((resolve) => {
        matchMedia('(max-width:1279px)').addEventListener('change', () => resolve(), { once: true });
      });
    });
    await page.setViewportSize(viewport);
    await page.evaluate(() => window.journeyBreakpointChanged);
  }

  await compactToggle.click();
  await crossJourneyBreakpoint({ width: 1440, height: 900 });
  assert.equal(await compactToggle.getAttribute('aria-expanded'), 'false');
  assert.equal(await page.locator('#journey-panel').isVisible(), true);
  await page.locator('#journey-list [href="#projects"]').focus();
  await crossJourneyBreakpoint({ width: 390, height: 360 });
  assert.equal(await page.locator('#journey-panel').isVisible(), false);
  await page.waitForFunction(() => document.activeElement?.id === 'journey-toggle');
  await compactToggle.click();
  assert.ok(await page.locator('#journey-panel').evaluate((element) => element.scrollHeight > element.clientHeight));
  await page.locator('#journey-list [href="#projects"]').click();
  await expectSection(page, 'projects');
  assert.equal(await page.locator('#journey-panel').isVisible(), false);
  await headerToggle.click();
  assert.ok(await page.locator('#navlinks').evaluate((element) => element.scrollHeight > element.clientHeight));
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 390, height: 844 });

  await compactToggle.click();
  await page.locator('#journey-list [href="#projects"]').click();
  await expectSection(page, 'projects');
  await page.locator('[data-filter="space"]').click();
  await expectSection(page, 'projects');
  const initialListeners = await page.evaluate(() => window.navigationTestState.counts);
  assert.equal(initialListeners.scroll, 1);
  const hash = new URL(page.url()).hash;
  const clickVisible = async (selector) => {
    const box = await page.locator(selector).boundingBox();
    assert.ok(box);
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  };
  for (const language of ['en', 'de', 'en', 'de']) {
    await clickVisible('#language');
    assert.equal(await page.locator('html').getAttribute('lang'), language);
    await expectSection(page, 'projects');
    assert.equal(await activeLink(page).locator('.journey-label').textContent(), language === 'de' ? 'Projektlabor' : 'Projects Lab');
    const nextLabel = language === 'de' ? /^Forschung →$/ : /^Research →$/;
    await page.locator('#journey-next').filter({ hasText: nextLabel }).waitFor({ state: 'attached', timeout: 5000 });
    assert.equal(await page.locator('[data-filter="space"]').getAttribute('aria-pressed'), 'true');
  }
  // Pointer clicks exercise the visible sticky controls without Playwright
  // scrolling them into view before dispatching the click.
  const beforeAppearance = await page.evaluate(() => scrollY);
  await clickVisible('#theme');
  await clickVisible('[data-palette-choice="amber"]');
  await clickVisible('[data-mode-choice="light"]');
  await clickVisible('#galaxy-toggle');
  await page.keyboard.press('Escape');
  await expectSection(page, 'projects');
  assert.ok(Math.abs((await page.evaluate(() => scrollY)) - beforeAppearance) <= 1);
  assert.equal(await page.locator('html').getAttribute('data-palette'), 'amber');
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
  assert.equal(await page.locator('#galaxy-sky').isVisible(), false);
  assert.equal(new URL(page.url()).hash, hash);
  assert.equal(await page.locator('.project').count(), 8);
  await expectProgress(page);
  assert.deepEqual(await page.evaluate(() => window.navigationTestState.counts), initialListeners);
  assert.equal(await page.evaluate(() => window.navigationTestState.observed.size), anchors.length);
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);
});

test('language button translates visible content and keeps the current certificate in view', async (t) => {
  const { page, outsideRequests, errors } = await openPage(t, {
    viewport: { width: 390, height: 844 }, reducedMotion: 'reduce',
  });
  await page.goto(preview.href);
  const languageButton = page.locator('#language');

  async function expectLanguage(language) {
    const german = language === 'de';
    const targetLabel = german ? 'Switch to English' : 'Auf Deutsch wechseln';
    assert.equal(await page.locator('html').getAttribute('lang'), language);
    assert.equal((await languageButton.textContent()).trim(), german ? 'EN' : 'DE');
    assert.equal(await languageButton.getAttribute('lang'), german ? 'en' : 'de');
    assert.equal(await languageButton.getAttribute('title'), targetLabel);
    assert.equal(await languageButton.getAttribute('aria-label'), targetLabel);
    assert.equal(await page.locator('#expertise h2').textContent(), german ? 'Fachgebiete entdecken' : 'Explore my expertise');
    assert.equal(await page.locator('#experience h2').textContent(), german ? 'Berufserfahrung' : 'Experience');
    assert.equal(await page.locator('#training h2').textContent(), german ? 'Zertifikate & Weiterbildung' : 'Certifications & training');
    assert.equal(await page.locator('#navlinks [href="#training"]').textContent(), german ? 'Zertifikate' : 'Certifications');
    assert.match(await page.title(), german ? /Forschung & Engineering/ : /Research & Engineering/);
  }

  await expectLanguage('de');
  for (const id of ['udemy-mathematics', 'cisco-iot', 'goethe-a1']) {
    const card = page.locator(`[data-training-card="${id}"]`);
    await card.evaluate((element) => {
      const stickyBottom = Math.max(document.querySelector('header').getBoundingClientRect().bottom,
        document.querySelector('#journey').getBoundingClientRect().bottom);
      window.scrollTo({ top: scrollY + element.getBoundingClientRect().top - stickyBottom - 24, behavior: 'instant' });
    });
    await expectSection(page, 'training');
    const initialTop = await card.evaluate((element) => element.getBoundingClientRect().top);
    for (const language of ['en', 'de']) {
      const box = await languageButton.boundingBox();
      assert.ok(box);
      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
      await expectLanguage(language);
      await expectSection(page, 'training');
      assert.ok(Math.abs((await card.evaluate((element) => element.getBoundingClientRect().top)) - initialTop) <= 2);
      assert.match(await card.locator('[data-course]').textContent(), language === 'de' ? /Kursübersicht/ : /Course Overview/);
    }
  }
  await languageButton.focus();
  await page.keyboard.press('Enter');
  await expectLanguage('en');
  await page.reload();
  await expectLanguage('de');
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);
});

test('four palettes, 16 appearances in both languages, keyboard and reset', async (t) => {
  const { page, outsideRequests, errors } = await openPage(t);
  assert.equal((await page.goto(preview.href)).status(), 200);
  const root = page.locator('html');
  const panel = page.locator('#appearance-panel');
  const canvas = page.locator('#galaxy-sky');
  assert.equal(await root.getAttribute('lang'), 'de');
  assert.equal((await page.locator('#language').textContent()).trim(), 'EN');
  assert.equal(await page.locator('#language').getAttribute('aria-label'), 'Switch to English');
  assert.equal(await page.locator('#navlinks [href="#training"]').textContent(), 'Zertifikate');
  assert.equal(await root.getAttribute('data-palette'), 'blue');
  assert.equal(await root.getAttribute('data-theme'), 'dark');
  assert.equal(await canvas.isVisible(), true);
  const appearance = page.locator('#theme');
  await page.keyboard.press('Tab');
  await appearance.focus();
  await page.keyboard.press('Enter');
  assert.equal(await panel.isVisible(), true);
  assert.equal(await appearance.getAttribute('aria-expanded'), 'true');
  assert.equal(await page.locator('[data-palette-choice="blue"]').evaluate((button) => {
    const style = getComputedStyle(button);
    return document.activeElement === button && style.outlineStyle !== 'none';
  }), true);
  await page.keyboard.press('Tab');
  assert.equal(await page.locator('[data-palette-choice="emerald"]').evaluate((el) => document.activeElement === el), true);
  assert.deepEqual(await page.locator('[data-palette-choice]').evaluateAll((buttons) => buttons.map((button) => button.dataset.paletteChoice)), Object.keys(accents));
  assert.deepEqual(await page.locator('[data-palette-choice]').allTextContents().then((items) => items.map((item) => item.replace('✓', '').trim())),
    ['Aerospace Blue', 'Emerald Intelligence', 'Quantum Violet', 'Executive Gold']);

  const openMenu = async () => { if (!await panel.isVisible()) await appearance.click(); };
  const galaxy = page.locator('#galaxy-toggle');
  const combinations = new Set();
  for (const [palette, [dark, light]] of Object.entries(accents)) {
    await openMenu();
    await page.locator(`[data-palette-choice="${palette}"]`).click();
    for (const [mode, accent] of [['dark', dark], ['light', light]]) {
      await openMenu();
      await page.locator(`[data-mode-choice="${mode}"]`).click();
      assert.equal(await page.locator(`[data-mode-choice="${mode}"] [data-mode-tick]`).textContent(), ' ✓');
      assert.equal(await page.locator('.linkedin').first().evaluate((el) => getComputedStyle(el).backgroundColor), 'rgb(10, 102, 194)');
      assert.equal(await page.locator('.project img[src$="sensebox-3d-interpolation.webp"]').evaluate((image) =>
        getComputedStyle(image).objectFit === 'contain' && getComputedStyle(image.parentElement).borderBottomStyle === 'solid'), true);
      for (const enabled of [true, false]) {
        await openMenu();
        if ((await galaxy.getAttribute('aria-pressed') === 'true') !== enabled) await galaxy.click();
        for (const language of ['en', 'de']) {
          if (await root.getAttribute('lang') !== language) await page.locator('#language').click();
          assert.equal(await root.getAttribute('lang'), language);
          assert.equal(await root.getAttribute('data-palette'), palette);
          assert.equal(await root.getAttribute('data-theme'), mode);
          assert.equal(await root.evaluate((el) => getComputedStyle(el).getPropertyValue('--cyan').trim()), accent);
          assert.equal(await canvas.isVisible(), enabled);
          assert.equal(await galaxy.getAttribute('aria-pressed'), String(enabled));
          const scene = page.locator('#home orbit-scene');
          await scene.waitFor();
          assert.match(await scene.getAttribute('aria-label'), language === 'de' ? /Erde mit einem Satelliten/ : /Earth with a satellite/);
          assert.match(await page.locator('#language').getAttribute('aria-label'), language === 'de' ? /Switch to English/ : /Auf Deutsch wechseln/);
          combinations.add(`${palette}-${mode}-${enabled}-${language}`);
        }
      }
    }
  }
  assert.equal(combinations.size, 32);
  assert.equal(new Set([...combinations].map((entry) => entry.slice(0, -3))).size, 16);
  await page.locator('#language').click();
  await openMenu();
  await page.keyboard.press('Escape');
  assert.equal(await panel.isVisible(), false);
  assert.equal(await page.locator('#theme').evaluate((el) => el === document.activeElement), true);

  await page.locator('[data-filter="space"]').click();
  await page.locator('#projects').evaluate((section) => section.scrollIntoView({ behavior: 'instant' }));
  const projectTop = await page.locator('#projects').evaluate((section) => section.getBoundingClientRect().top);
  // Use the visible sticky control without Playwright scrolling it into view first.
  const languageButton = await page.locator('#language').boundingBox();
  assert.ok(languageButton);
  await page.mouse.click(languageButton.x + languageButton.width / 2, languageButton.y + languageButton.height / 2);
  assert.equal(await root.getAttribute('lang'), 'de');
  assert.equal(await page.locator('#language').getAttribute('aria-label'), 'Switch to English');
  assert.equal(await root.getAttribute('data-palette'), 'amber');
  assert.equal(await root.getAttribute('data-theme'), 'light');
  assert.equal(await canvas.isVisible(), false);
  assert.equal(await page.locator('[data-filter="space"]').getAttribute('aria-pressed'), 'true');
  assert.ok(Math.abs(await page.locator('#projects').evaluate((section) => section.getBoundingClientRect().top) - projectTop) <= 2);
  assert.deepEqual(await page.locator('.langrow').allTextContents(), ['DeutschB1', 'EnglischC1', 'HindiMuttersprache']);
  assert.match(await page.locator('.event .cityline').first().textContent(), /Paris, Frankreich \| Vor Ort/);
  await page.locator('#language').click();
  assert.equal(await root.getAttribute('lang'), 'en');
  assert.equal(await page.locator('[data-filter="space"]').getAttribute('aria-pressed'), 'true');
  await page.locator('#language').click();

  await page.locator('#theme').click();
  await page.locator('#reset-appearance').click();
  assert.equal(await root.getAttribute('data-palette'), 'blue');
  assert.equal(await root.getAttribute('data-theme'), 'dark');
  assert.equal(await root.getAttribute('lang'), 'de');
  assert.equal(await canvas.isVisible(), true);
  await selectLanguage(page, 'en');
  await page.reload();
  assert.equal(await root.getAttribute('lang'), 'de');
  assert.equal((await page.locator('#language').textContent()).trim(), 'EN');
  assert.equal(await root.getAttribute('data-palette'), 'blue');
  assert.equal(await root.getAttribute('data-theme'), 'dark');
  assert.equal(await canvas.isVisible(), true);
  assert.equal(await page.evaluate(() => localStorage.length), 0);
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);
});

test('content inventory, desktop navigation, project filters and detail dialogs', async (t) => {
  const { page, outsideRequests, errors } = await openPage(t, { reducedMotion: 'reduce' });
  await page.goto(preview.href);
  await selectLanguage(page, 'en');
  const sectionIds = await page.locator('main > [id]').evaluateAll((sections) => sections.map((section) => section.id));
  assert.deepEqual(sectionIds, anchors);
  assert.deepEqual(await page.locator('#journey-list a').evaluateAll((links) => links.map((link) => link.hash.slice(1))), anchors);
  assert.deepEqual(await page.locator('#navlinks a').evaluateAll((links) => links.map((link) => link.hash.slice(1))), anchors.slice(1));
  assert.equal(await page.locator('#journey-pct').textContent(), '0%');
  assert.equal(await page.locator('#journey-next').getAttribute('href'), '#expertise');
  assert.equal(await page.locator('#journey-list a[aria-current]').getAttribute('href'), '#home');
  assert.equal(await page.locator('#journey-remaining').isVisible(), true);
  await page.locator('#journey-next').click();
  await page.waitForFunction(() => document.querySelector('#journey-list a[aria-current]')?.hash === '#expertise');
  assert.equal(await page.locator('#journey-next').getAttribute('href'), '#experience');
  assert.equal(await page.locator('#journey-list a.passed').count(), 1);
  await page.locator('#journey-list a[href="#projects"]').click();
  await page.waitForFunction(() => document.querySelector('#journey-list a[aria-current]')?.hash === '#projects');
  assert.notEqual(await page.locator('#journey-pct').textContent(), '0%');
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForFunction(() => document.querySelector('#journey-pct')?.textContent === '100%');
  assert.equal(await page.locator('#journey-remaining').textContent(), 'Remaining: 0%');
  assert.equal(await page.locator('#journey-next').getAttribute('href'), '#home');
  await page.locator('.brand').click();
  await page.waitForFunction(() => document.querySelector('#journey-pct')?.textContent === '0%');

  assert.deepEqual(await page.locator('#expertise [data-cat] h3').allTextContents(), [
    'Cybersecurity', 'Agentic AI & Machine Learning', 'Aerospace & Geospatial Data Science',
    'IAM & Cloud', 'Digital Twins & IoT', 'Software Engineering & Project Management',
  ]);
  assert.equal(await page.locator('#experience .time').count(), 6);
  assert.deepEqual(await page.locator('.job-duration').allTextContents(), ['(6 Months)', '(1 Year)', '(6 Months)', '(1 Year)', '(6 Months)', '(1 Year 8 Months)']);
  assert.deepEqual(await page.locator('.job-employment').allTextContents(), ['Thesis | Full-Time', 'Part-Time', 'Internship | Full-Time', 'Part-Time', 'Internship | Full-Time', 'Internship & Freelancing | Part-Time']);
  assert.match(await page.locator('#experience .time').first().textContent(), /Master’s Thesis Researcher – ICS\/OT Cybersecurity & ML/);
  assert.equal(await page.locator('.stat').count(), 4);
  assert.match(await page.locator('.statbar').textContent(), /120 ECTS.*1,8.*1,5.*15Technical projects.*03Research manuscripts/s);
  assert.equal(await page.locator('#education .edu h3').count(), 2);
  assert.match(await page.locator('#education').textContent(), /8\.97\/10.*1,6/s);
  assert.deepEqual(await page.locator('.langrow').allTextContents(), ['GermanB1', 'EnglishC1', 'HindiNative']);
  assert.equal(await page.locator('#research [data-paper]').count(), 14);
  assert.equal(await page.locator('#training article').count(), 15);
  assert.equal(await page.locator('#training [role=progressbar]').getAttribute('aria-valuenow'), '40');
  assert.deepEqual(await page.locator('.attendance').allTextContents(), Array(6).fill('On-Site'));
  assert.match(await page.locator('#blog .empty').textContent(), /No articles published in this category yet/);
  assert.match(await page.locator('#contact').textContent(), /Münster, Germany/);
  assert.match(await page.locator('#contact .linkedin').getAttribute('href'), /^https:\/\/www\.linkedin\.com\/in\//);
  assert.equal(await page.locator('.project a[href^="https://github.com/"]').count(), 16);
  assert.deepEqual(await page.locator('#home orbit-scene svg text').allTextContents(),
    ['AI / ML', 'IT/OT Cybersecurity & GRC', 'GEO/ GIS/ AEROSPACE', 'IAM & Cloud Technology']);
  assert.deepEqual(await page.locator('.project [data-project]').evaluateAll((buttons) => buttons.map((button) => button.dataset.project)), projectIds);

  for (const [id, count] of Object.entries({ cyber: 4, ai: 5, space: 8, cloud: 2, twin: 5, dev: 10, all: 15 })) {
    await page.locator(`[data-filter="${id}"]`).click();
    assert.equal(await page.locator('.project').count(), count);
    assert.equal(await page.locator(`[data-filter="${id}"]`).getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('.project [data-project="sensebox-interpolation"]').count(), ['space', 'twin', 'all'].includes(id) ? 1 : 0);
  }

  const detail = page.locator('#detail');
  const bsiCard = page.locator('.project').filter({ has: page.locator('[data-project="bhs"]') });
  assert.deepEqual(await bsiCard.locator('.links > *').allTextContents(),
    ['Explore project →', 'GitHub (Part 1) ↗', 'GitHub (Part 2) ↗', '▶ Watch Video']);
  const repoAttrs = (node) => node.locator('a[href^="https://github.com/"]').evaluateAll((anchors) =>
    anchors.map(({ href, target, rel }) => [href, target, rel]));
  assert.deepEqual(await repoAttrs(bsiCard), bsiRepositories.map((url) => [url, '_blank', 'noopener noreferrer']));
  const trigger = page.locator('.project [data-project="bhs"]');
  await trigger.click();
  assert.equal(await detail.isVisible(), true);
  // The dialog makes the header inert to real clicks. A synthetic change checks the
  // appearance handler's side effects without trying to bypass the native modal UI.
  await page.locator('[data-palette-choice="violet"]').dispatchEvent('click');
  assert.equal(await page.locator('html').getAttribute('data-palette'), 'violet');
  assert.equal(await detail.isVisible(), true);
  assert.equal(await detail.locator('h2').textContent(), 'Airport Baggage Handling System');
  assert.deepEqual(await repoAttrs(detail), bsiRepositories.map((url) => [url, '_blank', 'noopener noreferrer']));
  assert.equal(await detail.locator('iframe, video, [data-load-video]').count(), 0);
  const bhsMedia = portfolioProjects.find(({ id }) => id === 'bhs').media;
  assert.deepEqual(await detail.locator('[data-watch="bhs"]').allTextContents(), approvedVideo(bhsMedia) ? ['▶ Watch Video'] : []);
  await page.keyboard.press('Escape');
  await detail.waitFor({ state: 'hidden' });
  await page.waitForFunction(() => document.activeElement?.dataset.project === 'bhs');
  await page.locator('.project [data-project="sensebox-interpolation"]').click();
  assert.equal(await detail.locator('h2').textContent(), '3D Spatial Interpolation Digital Twin');
  assert.match(await detail.textContent(), /ESP32 SenseBox.*sensor locations.*IDW.*voxels.*2D heatmaps/s);
  const interpolationImage = detail.locator('img[src$="sensebox-3d-interpolation.webp"]');
  assert.deepEqual(await interpolationImage.evaluate(async (image) => {
    await image.decode();
    return [image.naturalWidth, image.naturalHeight, image.parentElement.offsetHeight, getComputedStyle(image).objectFit];
  }), [1048, 479, 190, 'contain']);
  assert.equal(await detail.getByRole('link', { name: /GitHub/ }).getAttribute('href'),
    'https://github.com/KSR2001/3DInterpolation_DigitalTwin_SenseBox_Project');
  await page.keyboard.press('Escape');
  await detail.waitFor({ state: 'hidden' });
  await page.locator('[data-paper="01"]').click();
  assert.match(await detail.textContent(), /Independent, non-peer-reviewed manuscript/);
  await detail.locator('#close').click();
  await detail.waitFor({ state: 'hidden' });
  await page.locator('[data-cat="cyber"]').click();
  assert.deepEqual(await detail.locator('[data-project]').evaluateAll((buttons) => buttons.map((button) => button.dataset.project)), ['bhs', 'geofintrust', 'accessproof', 'threat2risk']);
  await detail.locator('[data-project="geofintrust"]').click();
  assert.equal(await detail.locator('h2').textContent(), 'GeoFinTrust — Geospatial Identity & Fraud Investigation Framework');
  assert.equal(await detail.locator('h4').textContent(), 'Planned Roadmap (Phases 14–32 & 39)');
  assert.equal(await detail.getByRole('link', { name: /GitHub/ }).getAttribute('href'), 'https://github.com/KSR2001/GeoFinTrust');
  assert.deepEqual(await detail.locator('[data-watch="geofintrust"]').allTextContents(), ['▶ Watch Video']);
  await page.keyboard.press('Escape');
  await detail.waitFor({ state: 'hidden' });
  await page.waitForFunction(() => document.activeElement?.dataset.cat === 'cyber');
  await page.locator('[data-cat="cyber"]').click();
  await detail.locator('[data-project="accessproof"]').click();
  assert.equal(await detail.locator('h2').textContent(), 'AccessProof — IAM Security Validation Framework');
  assert.equal(await detail.getByRole('link', { name: /GitHub/ }).getAttribute('href'), 'https://github.com/KSR2001/AccessProof');
  assert.deepEqual(await detail.locator('[data-watch="accessproof"]').allTextContents(), ['▶ Watch Video']);
  await page.keyboard.press('Escape');
  await detail.waitFor({ state: 'hidden' });
  await page.waitForFunction(() => document.activeElement?.dataset.cat === 'cyber');
  await page.locator('[data-cat="cyber"]').click();
  await detail.locator('[data-project="threat2risk"]').click();
  assert.equal(await detail.locator('h2').textContent(), 'Threat2Risk — Local Evidence-Linked Cybersecurity GRC Workbench');
  assert.equal(await detail.getByRole('link', { name: /GitHub/ }).getAttribute('href'), 'https://github.com/KSR2001/Threat2Risk');
  assert.deepEqual(await detail.locator('[data-watch="threat2risk"]').allTextContents(), ['▶ Watch Video']);
  await page.keyboard.press('Escape');
  await detail.waitFor({ state: 'hidden' });
  await page.waitForFunction(() => document.activeElement?.dataset.cat === 'cyber');
  await page.locator('[data-cat="space"]').click();
  await detail.locator('[data-project="street"]').click();
  assert.equal(await detail.locator('h2').textContent(), 'GeoGami Street Morphology');
  await page.keyboard.press('Escape');
  await detail.waitFor({ state: 'hidden' });
  await page.waitForFunction(() => document.activeElement?.dataset.cat === 'space');
  await page.locator('[data-cat="space"]').click();
  await detail.locator('[data-view-category="space"]').click();
  await detail.waitFor({ state: 'hidden' });
  assert.equal(await page.locator('.project').count(), 8);
  assert.equal(new URL(page.url()).hash, '#projects');
  await expectSection(page, 'projects');
  assert.equal(await page.locator('#projects').evaluate((target) => document.activeElement === target), true);
  assert.equal(await page.locator('video, iframe, form, a[href^="mailto:"], a[href^="tel:"]').count(), 0);
  assert.deepEqual(await page.locator('.project [data-watch]').evaluateAll((buttons) => buttons.map((button) => button.dataset.watch)),
    portfolioProjects.filter(({ cat, media }) => cat.includes('space') && approvedVideo(media)).map(({ id }) => id));
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);
});

test('degree overviews show the bilingual curriculum, grades and approved destinations', async (t) => {
  const { page, outsideRequests, errors } = await openPage(t, { reducedMotion: 'reduce' });
  const masterUrl = 'https://master-geoinformatics.com/';
  const bachelorUrl = 'https://amity.edu/course-details.aspx?fd=FzNymoX3dH0=&cfn=Y1M51iIztTU=&CD=Y1M51iIztTU=';
  const links = (container) => container.locator('a[target="_blank"]').evaluateAll((anchors) =>
    anchors.map(({ href, target, rel }) => [href, target, rel]));
  const dialog = page.locator('#detail');
  await page.goto(preview.href + '#education');
  await selectLanguage(page, 'en');

  for (const language of ['en', 'de']) {
    const german = language === 'de';
    if (german) {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.locator('#language').click();
    }
    const education = page.locator('#education');
    const label = german ? 'Studienübersicht →' : 'Degree Overview →';
    assert.equal(await education.getByRole('button', { name: label, exact: true }).count(), 2);
    assert.deepEqual(await links(education), [masterUrl, bachelorUrl].map((url) => [url, '_blank', 'noopener noreferrer']));
    assert.equal(await education.locator('.langrow').first().textContent(), german ? 'DeutschB1' : 'GermanB1');
    assert.equal(await education.locator('.language-enrolment').textContent(), german
      ? 'Derzeit in einem B2-Kurs eingeschrieben' : 'Currently enrolled in a B2 course');

    const master = education.locator('[data-degree="master"]');
    await master.press('Enter');
    assert.equal(await dialog.getAttribute('aria-labelledby'), 'detail-title');
    const semester = dialog.locator('.academic-semester');
    assert.deepEqual(await semester.locator('h4').allTextContents(), [29, 31, 30, 30].map((value, i) => `Semester ${i + 1} · ${value} ECTS`));
    assert.deepEqual(await dialog.locator('.academic-grades strong').allTextContents(), [german ? '1,8' : '1.8', german ? '1,5' : '1.5', '120 ECTS', '4']);
    assert.deepEqual(await links(dialog), [[masterUrl, '_blank', 'noopener noreferrer']]);
    assert.equal(await semester.nth(0).locator('li').count(), 7);
    assert.equal(await semester.nth(1).locator('li').count(), 7);
    assert.match(await dialog.textContent(), german ? /Fortgeschrittene Forschungsmethoden und Kompetenzen/ : /Advanced Research Methods and Skills/);
    assert.match(await semester.nth(2).textContent(), german ? /Spatial Intelligence Lab.*1,0/s : /Spatial Intelligence Lab.*1\.0/s);
    assert.match(await semester.nth(3).textContent(), /Digital Twin and Machine Learning Based ICS\/OT Cybersecurity/);
    assert.equal(await dialog.evaluate((modal) => modal.scrollHeight > modal.clientHeight && modal.scrollWidth <= modal.clientWidth), true);

    for (const [action, title] of [
      ['[data-project="zebra"]', german ? 'Zebrafisch-Tracking' : 'Zebrafish Tracking'],
      ['[data-experience="geospatial-internship"]', german ? 'Geodatenanalyst — Vollzeitpraktikum' : 'Geospatial Data Analyst'],
      ['[data-experience="bsi-thesis"]', german ? 'Masterand — ICS/OT-Cybersicherheit und maschinelles Lernen' : 'Master’s Thesis Researcher — ICS/OT Cybersecurity & Machine Learning'],
      ['[data-project="bhs"]', german ? 'Flughafen-Gepäckfördersystem' : 'Airport Baggage Handling System'],
    ]) {
      await dialog.locator(action).click();
      assert.equal(await dialog.locator('h2').textContent(), title);
      assert.equal(await page.locator('dialog[open]').count(), 1);
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => document.activeElement?.dataset.degree === 'master');
      await master.click();
    }
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'hidden' });

    await education.locator('[data-degree="bachelor"]').click();
    assert.equal(await semester.count(), 6);
    assert.deepEqual(await semester.evaluateAll((items) => items.map((item) => item.querySelectorAll('li').length)), [7, 8, 8, 8, 8, 0]);
    assert.deepEqual(await dialog.locator('.academic-grades strong').allTextContents(), german
      ? ['8,97/10', '1,6', 'Silbermedaille', '2. Platz', 'Klassensprecher (Class Representative)']
      : ['8.97/10', '1.6', 'Silver Medal', '2nd', 'Class Representative (CR)']);
    assert.match(await semester.nth(2).textContent(), /VTS.*HVCO/s);
    assert.match(await semester.nth(5).textContent(), /Bhawani Bhog Private Limited.*Python.*Flask/s);
    assert.match(await semester.nth(5).textContent(), german ? /1,0/ : /1\.0/);
    assert.deepEqual(await links(dialog), [[bachelorUrl, '_blank', 'noopener noreferrer']]);
    assert.equal(await dialog.evaluate((modal) => modal.scrollHeight > modal.clientHeight && modal.scrollWidth <= modal.clientWidth), true);
    await semester.nth(5).locator('[data-dialog-link]').click();
    await dialog.waitFor({ state: 'hidden' });
    await page.waitForFunction(() => location.hash === '#experience-web-developer');
    await page.waitForFunction(() => document.activeElement?.id === 'experience-web-developer');
    assert.equal(await education.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  }
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);
});

test('all twelve project dialogs render structured bilingual content with original resources', async (t) => {
  const { page, outsideRequests, errors } = await openPage(t, { reducedMotion: 'reduce' });
  const dialog = page.locator('#detail');
  await page.goto(preview.href + '#projects');
  await selectLanguage(page, 'en');
  for (const language of ['en', 'de']) {
    const german = language === 'de';
    if (german) {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.locator('#language').click();
    }
    assert.equal(await page.locator('.project').count(), 15);
    for (const project of portfolioProjects) {
      await page.locator(`.project [data-project="${project.id}"]`).click();
      assert.equal(await dialog.locator('h2').textContent(), project.title[language]);
      if (project.thumbnail) {
        assert.equal(await dialog.locator('img').getAttribute('src'), project.thumbnail.src);
      } else {
        assert.equal(await dialog.locator('.thumb svg').count(), 1);
      }
      const headings = german
        ? ['Projektübersicht', 'Technische Architektur und Implementierung', 'Datenverarbeitung und Arbeitsablauf',
          'Wesentliche implementierte Funktionen', 'Technische Kompetenzen', 'Anwendungs- und Forschungsrelevanz', 'Projektressourcen']
        : ['Project Overview', 'Technical Architecture & Implementation', 'Data Processing & Workflow',
          'Key Implemented Features', 'Technical Skills Demonstrated', 'Application & Research Relevance', 'Project Resources'];
      if (project.id === 'spockly') headings[3] = german ? 'Beschriebener Funktionsumfang' : 'Documented Project Scope';
      if (['satellite', 'iot', 'sensebox-interpolation', 'zebra', 'dashboard', 'breeze', 'spockly', 'racing'].includes(project.id)) {
        headings.splice(6, 0, german ? 'Zugehörige Forschungsarbeiten' : 'Related Research');
      }
      assert.deepEqual(await dialog.locator('h3').allTextContents(), headings);
      assert.ok(await dialog.locator('ol li').count() >= 2);
      assert.ok(await dialog.locator('ul li').count() >= 3);
      assert.ok(await dialog.locator('.tag').count() >= 4);
      assert.equal(await dialog.locator('[data-watch]').count(), approvedVideo(project.media) ? 1 : 0);
      assert.equal(await dialog.locator('iframe, video').count(), 0);
      assert.equal(await dialog.evaluate((modal) => {
        modal.scrollTop = modal.scrollHeight;
        return modal.scrollTop > 0 && modal.scrollWidth <= modal.clientWidth;
      }), true);
      await page.keyboard.press('Escape');
      await page.waitForFunction((id) => document.activeElement?.dataset.project === id, project.id);
    }
  }
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);
});

test('experience overviews show bilingual contributions and open related projects in the shared dialog', async (t) => {
  const { page, outsideRequests, errors } = await openPage(t, { reducedMotion: 'reduce' });
  const roles = [
    {
      id: 'bsi-thesis', contributions: 5, skills: 15, related: ['bhs'], grades: ['1,5', '1,8'],
      title: ['Master’s Thesis Researcher — ICS/OT Cybersecurity & Machine Learning', 'Masterand — ICS/OT-Cybersicherheit und maschinelles Lernen'],
      period: ['January 2026 – July 2026', 'Januar 2026 – Juli 2026'],
      overview: [/Completed my master’s thesis in collaboration/, /Meine Masterarbeit wurde in Zusammenarbeit/],
    },
    {
      id: 'student-research', contributions: 4, skills: 18, related: ['dashboard', 'iot', 'sensebox-interpolation'], grades: [],
      title: ['Student Research Assistant (Geospatial Data Science)', 'Studentische Hilfskraft (Geodatenwissenschaft)'],
      period: ['October 2025 – September 2026', 'Oktober 2025 – September 2026'],
      overview: [/Worked as a Student Research Assistant/, /Tätigkeit als studentische Hilfskraft/],
    },
    {
      id: 'geospatial-internship', contributions: 3, skills: 25, related: ['iot', 'sensebox-interpolation', 'dashboard', 'spockly'], grades: ['1,0'],
      title: ['Geospatial Data Analyst', 'Geodatenanalyst — Vollzeitpraktikum'],
      period: ['April 2025 – September 2025', 'April 2025 – September 2025'],
      overview: [/Completed a six-month full-time geospatial data analysis internship/, /Absolvierung eines sechsmonatigen Vollzeitpraktikums/],
    },
  ];
  await page.goto(preview.href + '#experience');
  await selectLanguage(page, 'en');
  const dialog = page.getByRole('dialog');
  const close = page.locator('#close');
  const experience = page.locator('#experience');
  for (const [locale, language] of ['en', 'de'].entries()) {
    if (language === 'de') {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.locator('#language').click();
    }
    const overviewLabel = language === 'en' ? 'Experience Overview →' : 'Tätigkeitsübersicht →';
    assert.equal(await experience.locator('.time').count(), 6);
    assert.equal(await experience.getByRole('button', { name: overviewLabel, exact: true }).count(), 3);
    assert.equal(await experience.locator('[data-project="bhs"]').count(), 1);
    assert.equal(await page.locator('#main > .statbar .stat strong').nth(1).textContent(), '1,8');
    assert.match(await page.locator('#education .edu').first().textContent(), language === 'en' ? /Overall grade 1,8/ : /Gesamtnote 1,8/);
    for (const role of roles) {
      const trigger = experience.locator(`[data-experience="${role.id}"]`);
      if (role.id === 'student-research') {
        assert.equal(await experience.locator('#experience-student-research h3').textContent(), role.title[locale]);
      }
      await trigger.scrollIntoViewIfNeeded();
      await trigger.focus();
      const pagePosition = await page.evaluate(() => window.scrollY);
      await trigger.press('Enter');
      assert.equal(await dialog.count(), 1);
      assert.equal(await dialog.getByRole('heading', { name: role.title[locale], exact: true }).count(), 1);
      assert.equal(await close.evaluate((button) => button === document.activeElement), true);
      assert.equal(await page.evaluate(() => window.scrollY), pagePosition);
      assert.ok((await dialog.locator('.experience-facts').textContent()).includes(role.period[locale]));
      assert.match(await dialog.textContent(), role.overview[locale]);
      assert.equal(await dialog.locator('.experience-contribution').count(), role.contributions);
      const skills = await dialog.locator('.experience-detail > .tags .tag').allTextContents();
      assert.equal(skills.length, role.skills);
      assert.equal(new Set(skills).size, role.skills);
      assert.deepEqual(await dialog.locator('.experience-grades strong').allTextContents(), role.grades);
      assert.deepEqual(await dialog.locator('.experience-project [data-project]').evaluateAll((buttons) =>
        buttons.map((button) => button.dataset.project)), role.related);
      assert.equal(await dialog.locator('iframe, video').count(), 0);

      const title = 'Digital Twin and Machine Learning Based ICS/OT Cybersecurity and Anomaly Detection in Airport Baggage Handling Systems';
      if (role.id === 'bsi-thesis') {
        assert.equal(await dialog.locator('p[lang="en"] strong').textContent(), title);
        assert.match(await dialog.textContent(), language === 'en'
          ? /Research conducted exclusively using synthetic data\./
          : /Forschung ausschließlich mit synthetischen Daten durchgeführt\./);
        assert.deepEqual(await dialog.locator('.experience-project a').evaluateAll((links) =>
          links.map(({ href, target, rel }) => [href, target, rel])), bsiRepositories.map((url) => [url, '_blank', 'noopener noreferrer']));
        assert.equal(await dialog.locator('.experience-project [data-watch="bhs"]').count(), 1);
      } else if (role.id === 'geospatial-internship') {
        const label = language === 'en' ? 'Team size' : 'Teamgröße';
        assert.deepEqual(await dialog.locator('.experience-team').allTextContents(), [2, 2, 3].map((size) => label + ': ' + size));
      }

      assert.equal(await dialog.evaluate((modal) => {
        modal.scrollTop = modal.scrollHeight;
        return modal.scrollTop > 0 && modal.scrollWidth <= modal.clientWidth;
      }), true);
      if (language === 'de') {
        assert.equal(await close.evaluate((button) => {
          const box = button.getBoundingClientRect();
          return document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2) === button;
        }), true);
      }
      const projectId = role.related.at(-1);
      const project = portfolioProjects.find(({ id }) => id === projectId);
      const next = dialog.locator(`[data-project="${projectId}"]`).first();
      await next.click();
      assert.equal(await dialog.count(), 1);
      assert.equal(await dialog.locator('h2').textContent(), project.title[language]);
      assert.equal(await dialog.evaluate((modal) => modal.scrollTop), 0);
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
      await page.waitForFunction((id) => document.activeElement?.dataset.experience === id, role.id);
      assert.equal(await page.evaluate(() => window.scrollY), pagePosition);
    }
  }
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);
});

test('research publications and certification PDFs use approved destinations', () => {
  const publication = { directory: '01-Space-Cybersecurity', pdfFilename: 'Paper_01_Space_Cybersecurity.pdf' };
  assert.ok(researchPublicationUrls('01', publication));
  assert.equal(researchPublicationUrls('02', publication), undefined);
  for (const directory of ['https://github.com.evil.test/01-Space', '01-../02-Space', '01-%2fOther', '01-Space?ref=dev']) {
    assert.equal(researchPublicationUrls('01', { ...publication, directory }), undefined);
  }
  for (const pdfFilename of ['Paper_02_Other.pdf', 'Paper_01_Fake.pdf.svg', 'Paper_01_Fake.pdf" onclick="alert(1)']) {
    assert.equal(researchPublicationUrls('01', { ...publication, pdfFilename }), undefined);
  }
  assert.equal(isCertificationPdfPath('/assets/certifications/sample_1.pdf'), true);
  assert.equal(isCertificationPdfPath('/assets/certifications/HTB Academy Student Transcript - Kuldeep.pdf'), true);
  for (const path of ['https://example.com/report.pdf', '//example.com/report.pdf', '/assets/certifications/../private.pdf',
    '/assets/certifications/sample.pdf?token=private', '/assets/certifications/sample.pdf" onclick="alert(1)']) {
    assert.equal(isCertificationPdfPath(path), false);
  }
  assert.equal(isDocumentPdfPath('/assets/research/book.pdf'), true);
  for (const path of ['/assets/research/%2e%2e/book.pdf', '/assets/research/../book.pdf', '/assets/research/book.pdf?outside',
    '/assets/research/unsafe\\book.pdf', 'https://github.com/example/book.pdf', 'javascript:example']) {
    assert.equal(isDocumentPdfPath(path), false);
  }
  assert.equal(isGitHubPdfSource(approvedPdf('01').source), true);
  assert.equal(isGitHubPdfSource('https://github.com/KSR2001/example/blob/main/a/b%20name.pdf'), true);
  assert.equal(isGitHubPdfSource('https://github.com/KSR2001/example/blob/main/Bachelor%27s_Reports/b%20name.pdf'), true);
  assert.equal(isGitHubPdfSource('https://github.com/KSR2001/example/blob/main/a/%2fbook.pdf'), false);
  assert.equal(isGitHubPdfSource('https://github.com.evil.example/KSR2001/example/blob/main/a.pdf'), false);
  assert.equal(approvedPdf('constructor'), undefined);
});

test('production preview excludes owner-review originals and their source links', async () => {
  const html = await (await fetch(preview)).text();
  for (const [id, pdf] of pdfPublicationEntries(true)) {
    if (pdf.publication === 'public') continue;
    assert.equal(html.includes(pdf.source), false);
    assert.equal(html.includes(`data-pdf="${id}"`), false);
    assert.equal((await fetch(new URL(pdf.path, preview), { method: 'HEAD' })).status, 404);
  }
});

async function expectPdfToolbar(dialog, source, back = false) {
  const toolbar = dialog.locator('.pdf-toolbar');
  assert.equal(await dialog.locator('[download]').count(), 0);
  assert.doesNotMatch(await toolbar.innerHTML(), /download|herunterlad|save pdf|export pdf/i);
  assert.deepEqual(await toolbar.locator('a').evaluateAll((links) => links.map((link) => link.href)), source ? [source] : []);
  const controls = ['prev', 'next', 'minus', 'plus', 'fit-width', 'fit-page', 'expand'];
  if (back) controls.push('return');
  assert.deepEqual(await toolbar.locator('button').evaluateAll((buttons) =>
    buttons.map((button) => button.dataset.pdfAction ?? (button.hasAttribute('data-pdf-return') ? 'return' : null))), controls);
  assert.equal(await toolbar.evaluate((element) => element.scrollWidth <= element.clientWidth + 1), true);
}

test('owner review opens registered PDFs in the portfolio', async (t) => {
  if (!ownerPreview) {
    t.skip('Start npm run review:pdfs and set PORTFOLIO_OWNER_REVIEW_URL to test the private preview.');
    return;
  }
  assert.equal(ownerPreview.protocol, 'http:');
  assert.equal(ownerPreview.hostname, '127.0.0.1');
  assert.notEqual(ownerPreview.origin, preview.origin);
  const { page, outsideRequests, errors } = await openPage(t, { reducedMotion: 'reduce' }, ownerPreview.origin);
  const requests = [];
  page.on('request', (request) => {
    const path = new URL(request.url()).pathname;
    if (path.endsWith('.pdf')) requests.push(path);
  });
  await page.goto(new URL('#research', ownerPreview).href);
  await selectLanguage(page, 'en');
  const dialog = page.locator('#detail');
  const cards = page.locator('#researchgrid article');
  assert.equal(await cards.count(), 14);
  assert.equal(await cards.locator('[data-pdf]').count(), 14);
  assert.equal(await cards.locator('.research-unavailable').count(), 0);

  for (const language of ['en', 'de']) {
    const label = language === 'en' ? 'Read PDF →' : 'PDF lesen →';
    if (language === 'de') {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.locator('#language').click();
    }
    for (const [id, pdf] of pdfPublicationEntries(true)) {
      if (!pdf.path.startsWith('/assets/research/')) continue;
      const card = cards.filter({ has: page.locator(`[data-paper="${id}"]`) });
      assert.equal(await card.getByRole('button', { name: label }).getAttribute('data-pdf'), id);
      assert.equal(await card.getByRole('link', { name: 'GitHub ↗' }).getAttribute('href'), pdf.source);
      await card.locator('[data-paper]').click();
      assert.equal(await dialog.getByRole('button', { name: label }).getAttribute('data-pdf'), id);
      assert.equal(await dialog.getByRole('link', { name: 'GitHub ↗' }).getAttribute('href'), pdf.source);
      await page.keyboard.press('Escape');
      await dialog.locator('[data-pdf]').waitFor({ state: 'detached' });
    }
  }
  assert.deepEqual(requests, []);

  for (const [id, pdf] of pdfPublicationEntries(true)) {
    const action = page.locator(`#main [data-pdf="${id}"]`);
    const overview = cards.locator(`[data-paper="${id}"]`);
    const fromOverview = id === 'fish' || id === 'lbs';
    const offset = requests.length;
    const pdfResponse = page.waitForResponse(new URL(encodeURI(pdf.path), ownerPreview).href);
    if (fromOverview) {
      await overview.click();
      await dialog.locator(`[data-pdf="${id}"]`).click();
    } else await action.click();
    try {
      await dialog.locator('.pdf-sheet[data-pdf-rendered]').first().waitFor({ timeout: 10000 });
    } catch (error) {
      const status = await dialog.locator('.pdf-status').allTextContents();
      throw new Error(`Owner review could not render ${id}. Viewer status: ${status.join(' ')}. Browser errors: ${errors.join(' | ')}`, { cause: error });
    }
    assert.equal(await dialog.locator('[data-pdf-total]').textContent(), String(pdf.pages));
    assert.deepEqual([...new Set(requests.slice(offset))], [encodeURI(pdf.path)]);
    if (pdf.source) assert.equal(await dialog.getByRole('link', { name: 'Auf GitHub öffnen ↗' }).getAttribute('href'), pdf.source);
    await expectPdfToolbar(dialog, pdf.source, fromOverview);
    assert.equal(createHash('sha256').update(await (await pdfResponse).body()).digest('hex'), pdf.sha256);
    if (id === 'fish') {
      const control = (name) => dialog.locator(`[data-pdf-action="${name}"]`);
      await control('next').click();
      assert.equal(await dialog.locator('[data-pdf-page]').inputValue(), '2');
      const zoom = dialog.locator('[data-pdf-scale]');
      const previous = parseInt(await zoom.textContent(), 10);
      await control('plus').click();
      assert.ok(parseInt(await zoom.textContent(), 10) > previous);
      await control('fit-page').click();
      assert.equal(await control('fit-page').getAttribute('aria-pressed'), 'true');
      await control('fit-width').click();
      await control('expand').click();
      await page.waitForFunction(() => document.fullscreenElement === document.querySelector('#detail') ||
        document.querySelector('#detail').classList.contains('pdf-expanded'));
      await control('expand').click();
      await page.waitForFunction(() => !document.fullscreenElement && !document.querySelector('#detail').classList.contains('pdf-expanded'));
    }
    if (fromOverview) {
      await dialog.getByRole('button', { name: 'Zurück zum Forschungsüberblick' }).click();
      await dialog.locator(`[data-pdf="${id}"]`).waitFor();
    }
    await page.keyboard.press('Escape');
    await dialog.locator('#detail-title').waitFor({ state: 'detached' });
    const trigger = fromOverview ? overview : action;
    assert.equal(await trigger.evaluate((button) => document.activeElement === button), true);
  }

  const restricted = pdfPublicationEntries(true).find(([, pdf]) => pdf.publication !== 'public')?.[1];
  if (restricted) {
    const url = new URL(restricted.path, ownerPreview);
    assert.equal((await fetch(url, { headers: { Origin: 'https://example.test', 'Sec-Fetch-Site': 'cross-site' } })).status, 403);
  }
  assert.equal((await fetch(new URL('/.local/research-document-review/fish.pdf', ownerPreview))).status, 403);
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);
});

test('bilingual events and research filters preserve inventory, labels and privacy gates', async (t) => {
  const { page, outsideRequests, errors } = await openPage(t, { reducedMotion: 'reduce' });
  const details = page.locator('#detail');
  const requested = [];
  page.on('request', (request) => requested.push(new URL(request.url()).pathname));
  await page.goto(preview.href + '#research');
  await selectLanguage(page, 'en');
  const filters = page.locator('#research [data-research-filter]');
  const cards = page.locator('#researchgrid article');
  const groups = page.locator('[data-research-group]');
  const eventCards = page.locator('#events article');
  const originalEvents = [
    ['CYSAT', 'https://cysat.eu/cysat-paris', 'Paris'],
    ['AFCEA', 'https://www.afcea.de/', 'Bonn'],
    ['Security Meetup', 'https://www.securitymeetup.de/', 'Bonn'],
    ['European Defense Tech Hub', 'https://eurodefense.tech/', 'Berlin'],
    ['Berlin Security Conference', 'https://www.euro-defence.eu/', 'Berlin'],
    ['FOSSGIS 2025 — #ifgiHACK25', 'https://www.fossgis-konferenz.de/2025/', 'Münster'],
  ];
  for (const language of ['en', 'de']) {
    const de = language === 'de';
    if (de) {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.locator('#language').click();
    }
    assert.equal(await filters.count(), 8);
    assert.deepEqual(await groups.evaluateAll((items) => items.map((item) => item.querySelectorAll('article').length)), [3, 9, 2]);
    assert.equal(await cards.count(), 14);
    const publishedResearch = [...publicPdfs.values()].filter((pdf) => pdf.path.startsWith('/assets/research/'));
    assert.equal(await cards.locator('[data-pdf]').count(), publishedResearch.length);
    assert.equal(await cards.locator('.research-unavailable').count(), 14 - publishedResearch.length);
    assert.equal(await cards.locator('a').count(), publishedResearch.filter((pdf) => pdf.source).length);
    await page.locator('#projects [data-filter="space"]').click();
    await filters.filter({ hasText: de ? 'Veröffentlichte Fachartikel' : 'Published Papers' }).click();
    assert.equal(await cards.count(), 0);
    assert.equal(await page.locator('#researchgrid .empty').textContent(), de
      ? 'Derzeit sind keine formal veröffentlichten wissenschaftlichen Fachartikel aufgeführt.'
      : 'No formally published academic papers listed yet.');
    assert.equal(await page.locator('#projects [data-filter="space"]').getAttribute('aria-pressed'), 'true');
    for (const category of ['ai', 'dev']) {
      await page.locator(`[data-research-filter="${category}"]`).click();
      assert.equal(await cards.locator('[data-paper="fish"]').count(), 1);
      assert.equal(await cards.locator('[data-paper="seo"]').count(), 0);
    }
    await page.locator('#projects [data-filter="all"]').click();
    assert.equal(await page.locator('[data-research-filter="dev"]').getAttribute('aria-pressed'), 'true');
    await page.locator('[data-research-filter="all"]').click();

    for (const card of await cards.all()) {
      const title = await card.locator('h4').textContent();
      const id = await card.locator('[data-paper]').getAttribute('data-paper');
      const pdf = approvedPdf(id);
      const overview = card.getByRole('button', { name: de ? 'Forschungsüberblick →' : 'Research Overview →' });
      await overview.click();
      assert.equal(await details.locator('h2').textContent(), title);
      assert.equal(await details.locator('.experience-facts').count(), 1);
      if (pdf) {
        const label = de ? 'PDF lesen →' : 'Read PDF →';
        assert.equal(await card.getByRole('button', { name: label }).getAttribute('data-pdf'), id);
        assert.equal(await details.getByRole('button', { name: label }).getAttribute('data-pdf'), id);
        assert.equal(await card.locator('a').getAttribute('href'), pdf.source);
        assert.equal(await details.locator('a[href^="https://github.com"]').getAttribute('href'), pdf.source);
      } else {
        assert.equal(await details.locator('[data-pdf], a[href^="https://github.com"]').count(), 0);
      }
      await page.keyboard.press('Escape');
      await details.waitFor({ state: 'hidden' });
    }
    await cards.locator('[data-paper="01"]').click();
    assert.match(await details.textContent(), de ? /Unabhängiges, nicht begutachtetes Manuskript/ : /Independent, non-peer-reviewed manuscript/);
    await page.keyboard.press('Escape');
    await details.waitFor({ state: 'hidden' });

    assert.equal(await eventCards.count(), 6);
    for (const [index, [name, url, city]] of originalEvents.entries()) {
      const card = eventCards.nth(index);
      const eventLabel = de ? 'Veranstaltungsübersicht →' : 'Event Overview →';
      await card.getByRole('button', { name: eventLabel }).click();
      assert.equal(await details.locator('h2').textContent(), name);
      assert.match(await details.locator('.experience-facts dd').first().textContent(), new RegExp(city));
      assert.equal(await details.getByText(de ? 'Vor Ort' : 'On-Site', { exact: true }).count(), 1);
      assert.deepEqual(await details.locator('a').first().evaluate(({ href, target, rel }) => [href, target, rel]), [url, '_blank', 'noopener noreferrer']);
      assert.equal(await details.locator('li').count() >= 3, true);
      assert.equal(await details.evaluate((modal) => modal.scrollWidth <= modal.clientWidth), true);
      await page.keyboard.press('Escape');
      await details.waitFor({ state: 'hidden' });
    }

    assert.equal(await page.locator('#training article').count(), 15);
    assert.equal(await page.locator('#training [role=progressbar]').getAttribute('aria-valuenow'), '40');
    assert.equal(await page.locator('#training [data-pdf="htb-cpts"]').textContent(), de ? 'Lernfortschritt ansehen →' : 'View Progress Report →');
    assert.match(await page.locator('#training article').first().textContent(), de ? /23\.06\.2026/ : /23 Jun 2026/);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true);
  }
  assert.equal(requested.some((path) => /\.pdf$|pdf-viewer|pdf\.worker|\/assets\/pdfjs\//.test(path)), false);
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);
});

test('independent section filters and original evidence image viewers work in production', async (t) => {
  const { page, outsideRequests, errors } = await openPage(t, { reducedMotion: 'reduce' });
  const imagePaths = {
    'google-cybersecurity': ['/assets/certifications/google-cybersecurity.png', 'afb08d5590332dc39c3f73412cffb99b6066d97afee6220d8b283d375b685b67'],
    'microsoft-cybersecurity-analyst': ['/assets/certifications/microsoft-cybersecurity-analyst.png', '38a6c0de8fbe3d38f8144e1e4277022bcd6c0b6e56a877786b4c8b6b15a73d35'],
    'aws-cloud-technology-consultant': ['/assets/certifications/aws-cloud-technology-consultant.png', 'bd93bff0f0a1bab292010e32a07774f155a7e8c8e12ccd1c5c434af7c85a1b81'],
    'google-project-management': ['/assets/certifications/google-project-management.png', '6f087771dbd5f092e14587fb33aef7774ff17e907ff07d82670e898bf157a002'],
    'google-ai-essentials': ['/assets/certifications/google-ai-essentials.png', 'eddb8368d6c56499fa3ea2a82234af9c81040d88c6c5e162ac78b4ed71c03b19'],
    'udemy-data-science': ['/assets/certifications/udemy-data-science.jpg', '4cfbd7bd285d5cf4f2d1923ee1146fb19afc312916e4ae51568ffcd64a747c56'],
    'udemy-mathematics': ['/assets/certifications/udemy-mathematics.jpg', '060f35da22ffdfef96fe1fbaeeb695be82da944ef04d1eb88e527b9bfe0e72bf'],
    'silver-medal': ['/assets/achievements/silver_medal.jpeg', 'a1cb94a5e473ff19ed54297a21e88f2d710f9d31cfe89872945c18f3f4dae222'],
  };
  const requests = [];
  page.on('request', (request) => requests.push(new URL(request.url()).pathname));
  await page.goto(preview.href);
  await selectLanguage(page, 'en');
  const filters = (group) => page.locator(`[data-filter-group="${group}"] [data-filter-value]`);
  const select = (group, value) => filters(group).and(page.locator(`[data-filter-value="${value}"]`)).click();
  const dialog = page.locator('#detail');
  const close = async () => {
    await page.keyboard.press('Escape');
    await dialog.locator('#detail-title').waitFor({ state: 'detached' });
  };

  assert.deepEqual(cats.map(category => category.icon), [
    'shield-check', 'neural-network', 'satellite', 'cloud-identity', 'iot-sensor', 'git-branch',
  ]);
  assert.equal(await page.locator('#expertise .icon[aria-hidden="true"] > svg[stroke="currentColor"] path').count(), 6);
  assert.equal(await page.locator('#home .visualbottom').getByText('NASA Earth Observatory').count(), 0);
  await page.getByRole('button', { name: 'Image Credits' }).click();
  assert.match(await dialog.textContent(), /NASA Earth Observatory.*Reto Stöckli/s);
  await close();

  for (const [group, count] of [['training', 9], ['events', 7], ['achievements', 6], ['blog', 9]]) {
    assert.equal(await filters(group).count(), count);
  }
  for (const [group, expectedAll] of [['training', 15], ['projects', 15], ['research', 14], ['events', 6], ['achievements', 3], ['blog', 0]]) {
    assert.equal(await filters(group).first().textContent(), `All (${expectedAll})`);
    for (const button of await filters(group).all()) {
      const value = await button.getAttribute('data-filter-value');
      await button.click();
      const visibleCards = await page.locator(`[data-filter-grid="${group}"] article`).count();
      assert.equal(await button.locator('.filter-count').textContent(), `(${visibleCards})`, `${group}:${value}`);
      assert.match(await button.textContent(), new RegExp(`\\(${visibleCards}\\)$`), `${group}:${value}`);
    }
    await select(group, 'all');
  }
  assert.equal(await page.locator('#achievements article').count(), 3);
  assert.equal(await page.locator('#blog article').count(), 0);
  assert.equal(await page.locator('img[src*="/assets/logos/"]').count(), 0);

  const active = { projects: 'space', research: 'ai', training: 'twin', events: 'open-source', achievements: 'awards', blog: 'career' };
  for (const [group, value] of Object.entries(active)) await select(group, value);
  await page.locator('#language').click();
  for (const [group, value] of Object.entries(active)) {
    assert.equal(await filters(group).and(page.locator('[aria-pressed="true"]')).getAttribute('data-filter-value'), value);
  }
  for (const [group, expectedAll] of [['training', 15], ['projects', 15], ['research', 14], ['events', 6], ['achievements', 3], ['blog', 0]]) {
    assert.equal(await filters(group).first().textContent(), `Alle (${expectedAll})`);
  }
  assert.equal(await page.locator('#training article').count(), 1);
  assert.equal(await page.locator('#events article').count(), 1);
  await page.locator('[data-event="fossgis"]').click();
  assert.match(await dialog.textContent(), /24\.–25\. März 2025.*26\.–29\. März 2025/s);
  assert.equal(await dialog.locator('a').last().getAttribute('href'), 'https://fossgis-konferenz.de/2025/socialevents/ifgiHACK.php');
  await close();
  assert.equal(await page.locator('#achievements [data-achievement-card]').getAttribute('data-achievement-card'), 'silver-medal');
  await select('achievements', 'academic');
  assert.deepEqual(await page.locator('#achievements [data-achievement-card]').evaluateAll((cards) =>
    cards.map((card) => card.dataset.achievementCard)), ['silver-medal', 'class-x']);
  await select('achievements', 'scholarships');
  assert.equal(await page.locator('#achievements article').count(), 1);
  assert.equal(await page.locator('#achievements [data-image], #achievements [data-pdf]').count(), 0);
  assert.match(await page.locator('#blog .empty').textContent(), /In dieser Kategorie wurden bisher keine Artikel veröffentlicht/);

  await select('training', 'all');
  await select('achievements', 'all');
  assert.equal(await page.locator('[data-training-card="goethe-a1"]').locator('[data-image], [data-pdf], a').count(), 0);
  const amity = page.locator('[data-training-card="product-development"]');
  assert.equal(await amity.locator('a').count(), 0);
  assert.equal(await amity.locator('[data-pdf="product-development"]').count(), 1);
  assert.match(await amity.textContent(), /17\.–21\. Oktober 2020/);
  assert.equal(requests.some((path) => Object.values(imagePaths).some(([imagePath]) => path === imagePath)), false);
  assert.equal(requests.some((path) => /image-viewer.*\.js$/.test(path)), false);

  await page.setViewportSize({ width: 390, height: 844 });
  for (const id of ['cyber', 'ai', 'space', 'cloud', 'twin', 'dev']) {
    await page.locator(`[data-cat="${id}"]`).click();
    assert.ok(await dialog.locator('.skills span').count() >= 8);
    assert.equal(await dialog.evaluate((modal) => modal.scrollWidth <= modal.clientWidth), true);
    await close();
  }
  for (const [id, [path, sha256]] of Object.entries(imagePaths)) {
    const trigger = page.locator(id === 'silver-medal' ? '[data-achievement="silver-medal"]' : `[data-course="${id}"]`);
    await trigger.click();
    const viewImage = dialog.locator(`[data-image="${id}"]`);
    if (path.endsWith('.png')) {
      assert.doesNotMatch(await dialog.textContent(), /2026/);
      assert.ok(await dialog.locator('.tags .tag').count() >= 8);
    }
    const response = page.waitForResponse(new URL(path, preview).href);
    await viewImage.click();
    const image = dialog.locator('.image-scroll img');
    await image.waitFor();
    assert.equal(createHash('sha256').update(await (await response).body()).digest('hex'), sha256);
    assert.ok(await image.getAttribute('alt'));
    if (path.endsWith('.png')) {
      assert.deepEqual(await image.evaluate(async (element) => {
        await element.decode();
        return [element.naturalWidth, element.naturalHeight];
      }), [2310, 1785]);
    }
    assert.equal(await dialog.locator('[download]').count(), 0);
    assert.equal(await dialog.evaluate((modal) => modal.scrollWidth <= modal.clientWidth), true);
    const zoom = (action) => dialog.locator(`[data-image-action="${action}"]`);
    const scale = dialog.locator('[data-image-scale]');
    await zoom('plus').click();
    assert.equal(await scale.textContent(), '125%');
    await zoom('minus').click();
    assert.equal(await scale.textContent(), '100%');
    await zoom('plus').click();
    await zoom('reset').click();
    assert.equal(await scale.textContent(), '100%');
    await dialog.evaluate((modal) => { modal.requestFullscreen = () => Promise.reject(new Error('Unavailable in test')); });
    await zoom('expand').click();
    await page.waitForFunction(() => document.querySelector('#detail').classList.contains('image-expanded'));
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.querySelector('#detail').classList.contains('image-expanded'));
    await dialog.locator('[data-evidence-return]').click();
    assert.equal(await viewImage.evaluate((button) => button === document.activeElement), true);
    await close();
    assert.equal(await trigger.evaluate((button) => button === document.activeElement), true);
  }
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);
});

test('Udemy course links accept only the canonical HTTPS course URL', () => {
  const valid = 'https://www.udemy.com/course/germanwithjohnberlin/';
  assert.ok(isUdemyCourseUrl(valid));
  for (const invalid of [
    valid.replace('https:', 'http:'), valid.replace('www.udemy.com', 'www.udemy.com.example'),
    valid.replace('www.udemy.com', 'username@www.udemy.com'), valid + '?couponCode=test', valid + '#reviews', valid + '?', valid + '#',
    valid.replace('/course/', '/user/'), valid.replace('germanwithjohnberlin/', 'foo%2Fbar/'),
    valid + '\n', 'javascript:void(0)',
  ]) {
    assert.equal(isUdemyCourseUrl(invalid), false, invalid);
  }
});

test('Coursera course links accept only official certificate or specialization URLs', () => {
  const valid = 'https://www.coursera.org/professional-certificates/google-cybersecurity';
  assert.ok(isCourseraCourseUrl(valid));
  assert.ok(isCourseraCourseUrl('https://www.coursera.org/specializations/ai-essentials-google'));
  for (const invalid of [valid + '?track=1', valid + '#courses', valid.replace('https:', 'http:'),
    valid.replace('www.coursera.org', 'www.coursera.org.example'), valid.replace('www.coursera.org', 'user@www.coursera.org'),
    valid.replace('/professional-certificates/', '/user/'), valid.replace('google-cybersecurity', 'x%2Fy')]) {
    assert.equal(isCourseraCourseUrl(invalid), false);
  }
});

test('Coursera and Udemy course dialogs expose sourced bilingual coverage and registered evidence', async (t) => {
  const { page, outsideRequests, errors } = await openPage(t, { reducedMotion: 'reduce' });
  const expected = [
    ['udemy-data-science', 'complete-machine-learning-nlp-bootcamp-mlops-deployment', 5, 22, 'udemy-data-science.jpg', true, '2 January 2025', '2. Januar 2025', '91.5 total hours', '91,5 Stunden insgesamt'],
    ['udemy-mathematics', 'mathematics-basics-to-advanced-for-data-science-and-ml', 4, 12, 'udemy-mathematics.jpg', true, '1 June 2025', '1. Juni 2025', '23 total hours', '23 Stunden insgesamt'],
    ['udemy-claude-code-cowork', 'claude-aiagents-cowork-masterclass', 11, 20, 'udemy-claude-code-cowork-masterclass.jpg', false, '14 December 2026', '14. Dezember 2026', '33.5 total hours', '33,5 Stunden insgesamt'],
    ['udemy-mlops', 'complete-mlops-bootcamp-with-10-end-to-end-ml-projects', 5, 17, 'udemy-mlops-bootcamp.jpg', false, '14 December 2026', '14. Dezember 2026', '51 total hours', '51 Stunden insgesamt'],
    ['udemy-german-a1-b1', 'germanwithjohnberlin', 4, 11, 'udemy-german-a1-b1.jpg', false, '24 May 2024', '24. Mai 2024', '33 total hours', '33 Stunden insgesamt'],
  ];
  const requests = [];
  page.on('request', (request) => requests.push(new URL(request.url()).pathname));
  await page.goto(new URL('#training', preview).href);
  await selectLanguage(page, 'en');
  const dialog = page.locator('#detail');
  const filter = (value) => page.locator(`#training [data-filter-value="${value}"]`);
  const cards = page.locator('#training [data-training-card]');
  const checkLink = async (container, slug, german) => {
    const link = container.getByRole('link', { name: german ? 'Udemy-Kurs ↗' : 'Udemy Course ↗' });
    assert.equal(await link.getAttribute('href'), 'https://www.udemy.com/course/' + slug + '/');
    assert.equal(await link.getAttribute('target'), '_blank');
    assert.equal(await link.getAttribute('rel'), 'noopener noreferrer');
  };

  assert.equal(await cards.count(), 15);
  assert.deepEqual(await cards.evaluateAll((items) => items.map((item) => item.dataset.trainingCard)), [
    'htb-cpts', 'google-cybersecurity', 'microsoft-cybersecurity-analyst', 'aws-cloud-technology-consultant',
    'google-project-management', 'google-ai-essentials', 'udemy-claude-code-cowork', 'udemy-mlops', 'udemy-mathematics',
    'udemy-data-science', 'udemy-german-a1-b1', 'cisco-cyber', 'cisco-iot', 'product-development', 'goethe-a1',
  ]);
  const [htb, google] = await Promise.all([cards.nth(0).boundingBox(), cards.nth(1).boundingBox()]);
  assert.ok(google.x >= htb.x + htb.width && Math.abs(google.y - htb.y) < 1);
  for (const card of (await cards.all()).slice(1, 6)) {
    assert.doesNotMatch(await card.textContent(), /December 2026/);
    assert.equal(await card.locator('[data-image]').count(), 1);
  }
  assert.equal(await cards.locator('a[href^="https://www.udemy.com/course/"]').count(), 5);
  assert.equal(await page.locator('#training [data-filter-value]').count(), 9);
  for (const [category, ids] of [
    ['cyber', ['htb-cpts', 'google-cybersecurity', 'microsoft-cybersecurity-analyst', 'cisco-cyber']],
    ['ai', ['google-ai-essentials', 'udemy-claude-code-cowork', 'udemy-mlops', 'udemy-mathematics', 'udemy-data-science']],
    ['space', ['udemy-mathematics', 'udemy-data-science']],
    ['dev', ['aws-cloud-technology-consultant', 'google-project-management', 'udemy-claude-code-cowork', 'udemy-mlops', 'product-development']],
    ['cloud', ['microsoft-cybersecurity-analyst', 'aws-cloud-technology-consultant', 'udemy-mlops']],
    ['languages', ['udemy-german-a1-b1', 'goethe-a1']],
  ]) {
    await filter(category).click();
    assert.deepEqual(await cards.evaluateAll((items) => items.map((item) => item.dataset.trainingCard)), ids);
  }
  assert.match(await cards.last().textContent(), /Certified/);
  await filter('all').click();
  assert.equal(await cards.first().locator('[role=progressbar]').getAttribute('aria-valuenow'), '40');

  for (const german of [false, true]) {
    if (german) {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.locator('#language').click();
      assert.match(await page.locator('#education .langrow').first().textContent(), /DeutschB1/);
      assert.match(await page.locator('#education .language-enrolment').textContent(), /B2-Kurs/);
    }
    const headings = german
      ? ['Kursinformationen', 'Kursübersicht', 'Was ich gelernt habe', 'Meine Kompetenzen und Technologien',
        'Inhaltliche Schwerpunkte', 'Berufliche Relevanz', 'Kursressourcen']
      : ['Course Information', 'Course Overview', 'What I Learned', 'My Skills & Technologies',
        'Curriculum Highlights', 'Professional Relevance', 'Course Resources'];
    for (const [id, coursePath, title, hours, modules] of [
      ['google-cybersecurity', 'professional-certificates/google-cybersecurity', 'Google Cybersecurity Professional Certificate', 133, [
        'Foundations of Cybersecurity', 'Play It Safe: Manage Security Risks', 'Connect and Protect: Networks and Network Security',
        'Tools of the Trade: Linux and SQL', 'Assets, Threats, and Vulnerabilities', 'Sound the Alarm: Detection and Response',
        'Automate Cybersecurity Tasks with Python', 'Put It to Work: Prepare for Cybersecurity Jobs', 'Accelerate Your Job Search with AI',
      ]],
      ['microsoft-cybersecurity-analyst', 'professional-certificates/microsoft-cybersecurity-analyst', 'Microsoft Cybersecurity Analyst Professional Certificate', 190, [
        'Introduction to Computers and Operating Systems and Security', 'Introduction to Networking and Cloud Computing',
        'Cybersecurity Threat Vectors and Mitigation', 'Cybersecurity Identity and Access Solutions using Azure AD',
        'Cybersecurity Solutions and Microsoft Defender', 'Cybersecurity Tools and Technologies', 'Cybersecurity Management and Compliance',
        'Advanced Cybersecurity Concepts and Capstone Project', 'Microsoft SC-900 Exam Preparation and Practice',
      ]],
      ['aws-cloud-technology-consultant', 'professional-certificates/aws-cloud-technology-consultant', 'AWS Cloud Technology Consultant Professional Certificate', 91, [
        'Introduction to Information Technology and AWS Cloud', 'AWS Cloud Technical Essentials', 'Providing Technical Support for AWS Workloads',
        'Developing Applications in Python on AWS', 'Skills for Working as an AWS Cloud Consultant', 'DevOps on AWS and Project Management',
        'Automation in the AWS Cloud', 'Data Analytics and Databases on AWS', 'Capstone: Following the AWS Well Architected Framework',
      ]],
      ['google-project-management', 'professional-certificates/google-project-management', 'Google Project Management Professional Certificate', 143, [
        'Foundations of Project Management', 'Project Initiation: Starting a Successful Project', 'Project Planning: Putting It All Together',
        'Project Execution: Running the Project', 'Agile Project Management', 'Capstone: Applying Project Management in the Real World',
        'Accelerate Your Job Search with AI',
      ]],
      ['google-ai-essentials', 'specializations/ai-essentials-google', 'Google AI Essentials Certificate', undefined, [
        'Introduction to AI', 'Maximize Productivity With AI Tools', 'Discover the Art of Prompting', 'Use AI Responsibly', 'Stay Ahead of the AI Curve',
      ]],
    ]) {
      const card = page.locator(`[data-training-card="${id}"]`);
      assert.equal(await card.locator('h3').textContent(), title);
      if (hours !== undefined) {
        assert.ok((await card.textContent()).includes(german ? `ca. ${hours} Stunden` : `Estimated ${hours} hours`));
      }
      await card.locator('[data-course]').click();
      assert.equal(await dialog.locator('h2').textContent(), title);
      const duration = dialog.locator('.experience-facts > div').filter({ has: page.getByText(
        german ? 'Geschätzte Kursdauer' : 'Estimated course duration', { exact: true }) });
      assert.equal(await duration.count(), hours === undefined ? 0 : 1);
      if (hours !== undefined) assert.equal(await duration.locator('dd').textContent(), german ? `${hours} Stunden` : `${hours} hours`);
      assert.deepEqual(await dialog.locator('h3').allTextContents(), [
        ...headings.slice(0, 2), german ? 'Kursmodule (laut Zertifikat)' : 'Course Modules (as listed on certificate)', ...headings.slice(2),
      ]);
      assert.deepEqual(await dialog.locator('[data-course-section="modules"] li span[lang="en"]').allTextContents(), modules);
      if (german) assert.equal(await dialog.locator('[data-course-section="modules"] li small').count(), modules.length);
      assert.match(await dialog.locator('[data-course-section="outcomes"] li').first().textContent(), german ? /Ich / : /I /);
      assert.ok(await dialog.locator('[data-course-section="skills"] .tag').count() >= 12);
      assert.doesNotMatch(await dialog.textContent(), /2026|Signatures were removed|Unterschriften wurden/);
      const source = dialog.getByRole('link', { name: german ? 'Coursera-Kurs ↗' : 'Coursera Course ↗' });
      assert.equal(await source.getAttribute('href'), 'https://www.coursera.org/' + coursePath);
      assert.equal(await source.getAttribute('rel'), 'noopener noreferrer');
      assert.equal(await dialog.evaluate((modal) => modal.scrollWidth <= modal.clientWidth), true);
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
      await card.locator('[data-image]').click();
      const image = dialog.locator('.image-scroll img');
      assert.deepEqual(await image.evaluate(async (element) => {
        await element.decode();
        return [element.naturalWidth, element.naturalHeight];
      }), [2310, 1785]);
      assert.equal(await image.evaluate((element) => new URL(element.currentSrc).pathname), '/assets/certifications/' + id + '.png');
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
    }
    for (const [id, slug, outcomes, skills, filename, hasGitHubSource, englishDate, germanDate, englishHours, germanHours] of expected) {
      const card = cards.and(page.locator(`[data-training-card="${id}"]`));
      const cardTitle = await card.locator('h3').textContent();
      const cardEvidence = card.locator(`[data-image="${id}"]`);
      const trigger = card.locator('[data-course]');
      await checkLink(card, slug, german);
      assert.equal(await cardEvidence.count(), 1);
      const offset = requests.length;
      await trigger.click();
      assert.equal(await dialog.locator('h2').textContent(), cardTitle);
      assert.deepEqual(await dialog.locator('h3').allTextContents(), headings);
      assert.equal(await dialog.locator('[data-course-section="outcomes"] li').count(), outcomes);
      assert.equal(await dialog.locator('[data-course-section="skills"] .tag').count(), skills);
      assert.equal(await dialog.locator('[data-course-section="curriculum"] h4').count(), 3);
      assert.ok(await dialog.getByText(german ? 'Meine Lernerfahrungen' : 'My Learning Experience', { exact: true }).isVisible());
      assert.ok(await dialog.getByText(german ? germanDate : englishDate, { exact: true }).isVisible());
      assert.ok(await dialog.getByText(german ? germanHours : englishHours, { exact: true }).isVisible());
      assert.equal(await dialog.locator('a[href^="https://github.com/"]').count(), hasGitHubSource ? 1 : 0);
      assert.equal(await dialog.evaluate((modal) => modal.scrollWidth <= modal.clientWidth), true);
      await checkLink(dialog, slug, german);
      assert.deepEqual(requests.slice(offset).filter((path) => /\/assets\/certifications\//.test(path)), []);
      const detailEvidence = dialog.locator(`[data-image="${id}"]`);
      const assetUrl = new URL('/assets/certifications/' + filename, preview).href;
      // The repeat view may reuse the image already decoded by the browser.
      const response = german ? undefined : page.waitForResponse(assetUrl);
      await detailEvidence.click();
      const rendered = dialog.locator('.image-scroll img');
      await rendered.waitFor();
      if (response) {
        const imageResponse = await response;
        assert.equal(imageResponse.ok(), true, id);
        assert.equal(imageResponse.headers()['content-type'], 'image/jpeg');
      }
      assert.equal(await rendered.evaluate((image) => image.currentSrc), assetUrl);
      assert.equal(await dialog.locator('.pdf-viewer').count(), 0);
      assert.equal(await dialog.locator('[download]').count(), 0);
      assert.doesNotMatch(await dialog.textContent(), /Download (PDF|Image)|(?:PDF|Bild) herunterladen/i);
      await dialog.locator('[data-evidence-return]').click();
      assert.ok(await detailEvidence.evaluate((button) => button === document.activeElement));
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
      assert.ok(await trigger.evaluate((button) => button === document.activeElement));
      if (!german && !hasGitHubSource) {
        assert.equal(await card.locator('[data-pdf]').count(), 0);
        const pdfUrl = assetUrl.replace(/\.jpg$/, '.pdf');
        assert.equal((await fetch(pdfUrl, { method: 'HEAD' })).status, 404);
        await cardEvidence.click();
        await rendered.waitFor();
        assert.equal(await rendered.evaluate((image) => image.currentSrc), assetUrl);
        await page.keyboard.press('Escape');
        await dialog.waitFor({ state: 'hidden' });
      }
    }
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true);
  }
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);
});

test('expertise dialogs link relevant training overviews and return to the exact certificate action', async (t) => {
  const { page, outsideRequests, errors } = await openPage(t, { reducedMotion: 'reduce' });
  await page.goto(new URL('#expertise', preview).href);
  await selectLanguage(page, 'en');
  const dialog = page.locator('#detail');
  const expected = {
    cyber: ['htb-cpts', 'google-cybersecurity', 'microsoft-cybersecurity-analyst', 'cisco-cyber'],
    ai: ['google-ai-essentials', 'udemy-claude-code-cowork', 'udemy-mlops', 'udemy-mathematics', 'udemy-data-science'],
    space: ['udemy-mathematics', 'udemy-data-science'],
    cloud: ['microsoft-cybersecurity-analyst', 'aws-cloud-technology-consultant', 'udemy-mlops'],
    twin: ['cisco-iot'],
    dev: ['aws-cloud-technology-consultant', 'google-project-management', 'udemy-claude-code-cowork', 'udemy-mlops', 'product-development'],
  };
  for (const german of [false, true]) {
    if (german) {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.locator('#language').click();
    }
    for (const [category, ids] of Object.entries(expected)) {
      const card = page.locator(`#expertise [data-cat="${category}"]`);
      await card.click();
      assert.equal(await dialog.evaluate((modal) => modal.scrollWidth <= modal.clientWidth), true);
      assert.deepEqual(await dialog.locator('[data-related-training] [data-course]').evaluateAll((buttons) =>
        buttons.map((button) => button.dataset.course)), ids);
      const firstCourse = ids[0];
      const title = await page.locator(`[data-training-card="${firstCourse}"] h3`).textContent();
      await dialog.locator(`[data-course="${firstCourse}"]`).click();
      assert.equal(await dialog.locator('h2').textContent(), title);
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
      assert.ok(await card.evaluate((button) => button === document.activeElement));
    }
    const cloud = page.locator('#expertise [data-cat="cloud"]');
    await cloud.click();
    const evidence = dialog.locator('[data-image="aws-cloud-technology-consultant"]');
    await evidence.click();
    const image = dialog.locator('.image-scroll img');
    assert.equal(await image.evaluate(async (element) => {
      await element.decode();
      return new URL(element.currentSrc).pathname;
    }), '/assets/certifications/aws-cloud-technology-consultant.png');
    const back = dialog.locator('[data-evidence-return]');
    assert.equal(await back.textContent(), german ? 'Zurück zum Fachgebiet' : 'Back to Expertise');
    await back.click();
    assert.ok(await evidence.evaluate((button) => button === document.activeElement));
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'hidden' });
    assert.ok(await cloud.evaluate((button) => button === document.activeElement));

    const twin = page.locator('#expertise [data-cat="twin"]');
    await twin.click();
    const pdf = dialog.locator('[data-pdf="cisco-iot"]');
    await pdf.click();
    const pdfBack = dialog.locator('[data-pdf-return]');
    assert.equal(await pdfBack.textContent(), german ? 'Zurück zum Fachgebiet' : 'Back to Expertise');
    await pdfBack.click();
    assert.ok(await pdf.evaluate((button) => button === document.activeElement));
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'hidden' });
  }
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);
});

test('same-origin PDF viewer renders every approved copy with navigation, back and bounded drawing', async (t) => {
  const { page, outsideRequests, errors } = await openPage(t, { reducedMotion: 'reduce' });
  const requests = [];
  const workers = [];
  page.on('request', (request) => requests.push(new URL(request.url()).pathname));
  page.on('worker', (worker) => workers.push(new URL(worker.url()).pathname));
  await page.goto(preview.href + '#research');
  await selectLanguage(page, 'en');
  const dialog = page.locator('#detail');
  const action = (name) => dialog.locator(`[data-pdf-action="${name}"]`);
  const pageNumber = dialog.locator('[data-pdf-page]');
  const scale = dialog.locator('[data-pdf-scale]');
  for (const [id, pdf] of publicPdfs) {
    const { pages, path } = pdf;
    const publicUrl = encodeURI(path);
    const offset = requests.length;
    const trigger = page.locator(`#main [data-pdf="${id}"]`);
    const pdfResponse = page.waitForResponse(new URL(publicUrl, preview).href);
    await trigger.click();
    await dialog.locator('.pdf-sheet[data-pdf-rendered]').first().waitFor();
    assert.equal(await dialog.locator('[data-pdf-total]').textContent(), String(pages));
    assert.equal(await dialog.locator('.pdf-sheet').count(), pages);
    assert.deepEqual([...new Set(requests.slice(offset).filter((entry) => entry.endsWith('.pdf')))], [publicUrl]);
    await expectPdfToolbar(dialog, pdf.source);
    assert.equal(createHash('sha256').update(await (await pdfResponse).body()).digest('hex'), pdf.sha256);
    if (pdf.source) {
      assert.equal(await dialog.locator('a[target="_blank"]').getAttribute('href'), pdf.source);
      assert.equal(await dialog.locator('a[target="_blank"]').getAttribute('rel'), 'noopener noreferrer');
    }
    if (id === 'product-development') {
      assert.match(await dialog.locator('.pdf-note').textContent(), /signatures removed/);
      assert.equal(await dialog.locator('a').count(), 0);
      assert.equal((await fetch(new URL('/assets/certifications/product%20dev%20-%20certi.pdf', preview))).status, 404);
    }
    await dialog.locator('.textLayer span').first().waitFor();
    if (id === '01') {
      assert.equal(await pageNumber.inputValue(), '1');
      assert.equal(await action('prev').isDisabled(), true);
      await action('next').click();
      assert.equal(await pageNumber.inputValue(), '2');
      await action('prev').click();
      assert.equal(await pageNumber.inputValue(), '1');
      await dialog.locator('.pdf-scroll').evaluate((scroller) => {
        scroller.scrollTop = scroller.querySelectorAll('.pdf-sheet')[2].offsetTop;
      });
      await page.waitForFunction(() => document.querySelector('[data-pdf-page-status]').textContent === 'Page 3 / 24');
      await pageNumber.fill('24');
      await pageNumber.press('Enter');
      await dialog.locator('.pdf-sheet').last().locator('canvas').waitFor();
      assert.equal(await pageNumber.inputValue(), '24');
      assert.equal(await action('next').isDisabled(), true);
      assert.ok(await dialog.locator('.pdf-sheet canvas').count() < 5);
      const before = parseInt(await scale.textContent(), 10);
      await action('plus').click();
      assert.ok(parseInt(await scale.textContent(), 10) > before);
      await action('minus').click();
      await action('fit-page').click();
      assert.equal(await action('fit-page').getAttribute('aria-pressed'), 'true');
      await action('fit-width').click();
      assert.equal(await action('fit-width').getAttribute('aria-pressed'), 'true');
      await action('expand').click();
      await page.waitForFunction(() => document.fullscreenElement === document.querySelector('#detail') ||
        document.querySelector('#detail').classList.contains('pdf-expanded'));
      await action('expand').click();
      await page.waitForFunction(() => !document.fullscreenElement && !document.querySelector('#detail').classList.contains('pdf-expanded'));
    }
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'hidden' });
    await dialog.locator('.pdf-viewer').waitFor({ state: 'detached' });
    assert.equal(await dialog.locator('canvas, .textLayer').count(), 0);
    await page.waitForFunction((docId) => document.activeElement?.dataset.pdf === docId, id);
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('#language').click();
  await page.locator('#research [data-paper="lbs"]').click();
  await dialog.getByRole('button', { name: 'PDF lesen →' }).click();
  await dialog.locator('.pdf-sheet[data-pdf-rendered]').first().waitFor();
  await expectPdfToolbar(dialog, approvedPdf('lbs').source, true);
  assert.equal(await dialog.getByRole('region', { name: 'PDF-Dokument' }).count(), 1);
  assert.equal(await dialog.evaluate((modal) => modal.scrollWidth <= modal.clientWidth), true);
  await dialog.evaluate((modal) => { modal.requestFullscreen = () => Promise.reject(new Error('Unavailable in test')); });
  await action('expand').click();
  assert.match(await dialog.getAttribute('class'), /pdf-expanded/);
  await page.keyboard.press('Escape');
  assert.doesNotMatch(await dialog.getAttribute('class'), /pdf-expanded/);
  await dialog.getByRole('button', { name: 'Zurück zum Forschungsüberblick' }).click();
  assert.equal(await dialog.locator('.pdf-viewer').count(), 0);
  assert.equal(await dialog.locator('h2').textContent(), 'Persuasive Technologien für nachhaltige urbane Mobilität');
  await page.waitForFunction(() => document.activeElement?.dataset.pdfBack === 'lbs');
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  for (const palette of Object.keys(accents)) {
    await page.locator('#theme').click();
    await page.locator(`[data-palette-choice="${palette}"]`).click();
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('html').getAttribute('data-palette'), palette);
    await page.locator('#research [data-pdf="lbs"]').click();
    await dialog.locator('.pdf-sheet[data-pdf-rendered]').first().waitFor();
    await expectPdfToolbar(dialog, approvedPdf('lbs').source);
    await page.keyboard.press('Escape');
    await dialog.locator('.pdf-viewer').waitFor({ state: 'detached' });
  }
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);
  assert.ok(requests.some((path) => /pdf-viewer/.test(path)));
  assert.ok(workers.some((path) => /pdf\.worker/.test(path)));
});

test('PDF viewer surfaces errors and cancels an abandoned load', async (t) => {
  const { page, errors, outsideRequests } = await openPage(t);
  await page.goto(preview.href + '#research');
  await selectLanguage(page, 'en');
  const dialog = page.locator('#detail');
  await page.route('**/assets/research/aerospace-02.pdf', (route) =>
    route.fulfill({ contentType: 'application/pdf', body: 'invalid PDF' }));
  await page.locator('#research [data-pdf="02"]').click();
  await dialog.getByText('Unable to load document. Open the original on GitHub.', { exact: true }).waitFor();
  await expectPdfToolbar(dialog, approvedPdf('02').source);
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });

  await page.locator('#language').click();
  await page.route('**/assets/research/aerospace-03.pdf', (route) => route.fulfill({ status: 404 }));
  await page.locator('#research [data-pdf="03"]').click();
  await dialog.getByText('Dokument konnte nicht geladen werden. Öffnen Sie das Original auf GitHub.', { exact: true }).waitFor();
  await expectPdfToolbar(dialog, approvedPdf('03').source);
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  await page.locator('#language').click();

  let release;
  const delayed = new Promise((resolve) => { release = resolve; });
  await page.route('**/assets/research/aerospace-01.pdf', async (route) => {
    await delayed;
    await route.abort().catch(() => undefined);
  });
  const request = page.waitForRequest('**/assets/research/aerospace-01.pdf');
  await page.locator('#research [data-pdf="01"]').click();
  await request;
  assert.match(await dialog.locator('.pdf-status').textContent(), /Loading document/);
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  release();
  await page.locator('#training [data-pdf="htb-cpts"]').click();
  await dialog.locator('.pdf-sheet[data-pdf-rendered]').first().waitFor();
  assert.equal(await dialog.locator('[data-pdf-total]').textContent(), '3');
  assert.equal(await dialog.locator('.pdf-status').isVisible(), false);
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors.filter((error) => !/404|ERR_FAILED|ERR_ABORTED/.test(error)), []);
});

test('Watch Video immediately loads the indicated Drive player and tears it down on close', async (t) => {
  const mediaProjects = portfolioProjects.filter(({ media }) => approvedVideo(media));
  const videos = mediaProjects.filter(({ media }) => media.type === 'google-drive');
  if (!videos.length) {
    t.skip('No Drive videos are configured.');
    return;
  }
  const { page, outsideRequests, errors } = await openPage(t, { reducedMotion: 'reduce' });
  const driveRequests = [];
  await page.route('https://drive.google.com/**', async (route) => {
    driveRequests.push(route.request().url());
    await route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Mock video player</title>' });
  });
  await page.goto(preview.href + '#projects');
  await selectLanguage(page, 'en');
  const images = await page.locator('.project .thumb img').all();
  assert.equal(images.length, 15);
  for (const image of images) {
    await image.scrollIntoViewIfNeeded();
    assert.equal(await image.evaluate(async (element) => {
      await element.decode();
      return element.naturalWidth > 0;
    }), true);
  }
  assert.deepEqual(await page.locator('.project [data-watch]').evaluateAll((buttons) => buttons.map((button) => button.dataset.watch)),
    mediaProjects.map(({ id }) => id));
  assert.equal(mediaProjects.length, 9);
  assert.deepEqual(approvedVideo(portfolioProjects.find(({ id }) => id === 'zebra').media),
    { type: 'google-drive', fileId: '1_abGGxXzNIGCLDlmrVaq-lDz9RnFBKnk' });
  await page.locator('[data-filter="space"]').click();
  await page.locator('[data-filter="all"]').click();
  await page.locator('#theme').click();
  await page.locator('[data-palette-choice="emerald"]').click();
  await page.keyboard.press('Escape');
  await page.locator('#language').click();
  await page.locator('#language').click();
  assert.equal(await page.locator('iframe, video, [data-load-video], a[href*="drive.google.com"]').count(), 0);
  const dialog = page.locator('#detail');
  const frame = dialog.locator('iframe');
  await page.locator('[data-video-privacy]').click();
  assert.match(await dialog.textContent(), /connects to Google.*IP address/);
  assert.equal(await dialog.getByRole('link', { name: /Google Privacy Policy/ }).getAttribute('href'), 'https://policies.google.com/privacy');
  await dialog.locator('#close').click();
  await dialog.waitFor({ state: 'hidden' });
  assert.deepEqual(driveRequests, []);
  const previewUrls = [];

  for (const { id, media: { fileId } } of videos) {
    const watch = page.locator(`.project [data-watch="${id}"]`);
    const url = `https://drive.google.com/file/d/${fileId}/preview`;
    assert.equal(await watch.textContent(), '▶ Watch Video');
    await watch.dispatchEvent('click');
    assert.equal(await frame.count(), 0);
    assert.deepEqual(driveRequests, previewUrls);
    await Promise.all([page.waitForResponse(url), watch.click()]);
    previewUrls.push(url);
    assert.equal(await dialog.locator('.eyebrow').textContent(), 'Project Demonstration');
    assert.equal(await dialog.locator('.label').textContent(), 'Google Drive');
    assert.equal(await dialog.locator('[data-load-video], a[href*="drive.google.com"], #video-disclosure').count(), 0);
    assert.equal(await frame.getAttribute('src'), url);
    assert.equal(await frame.getAttribute('title'), await dialog.locator('h2').textContent());
    assert.equal(await frame.getAttribute('referrerpolicy'), 'no-referrer');
    assert.match(await frame.getAttribute('allow'), /autoplay 'none'; fullscreen/);
    assert.equal(await frame.getAttribute('allowfullscreen'), '');
    await page.keyboard.press('Escape');
    await frame.waitFor({ state: 'detached' });
    await page.waitForFunction((projectId) => document.activeElement?.dataset.watch === projectId, id);
    assert.equal(await dialog.isVisible(), false);
  }

  await page.locator('#language').click();
  await page.setViewportSize({ width: 390, height: 844 });
  const bsiCard = page.locator('.project').filter({ has: page.locator('[data-project="bhs"]') });
  assert.deepEqual(await bsiCard.locator('.links > *').allTextContents(),
    ['Projekt erkunden →', 'GitHub (Teil 1) ↗', 'GitHub (Teil 2) ↗', '▶ Video ansehen']);
  assert.equal(await bsiCard.locator('.links').evaluate((links) => links.scrollWidth <= links.clientWidth), true);
  const thumbnail = page.locator('.project img[src$="sensebox-3d-interpolation.webp"]');
  assert.equal(await thumbnail.evaluate((image) => {
    const frameBox = image.parentElement.getBoundingClientRect();
    return frameBox.height === 150 && frameBox.width <= innerWidth && getComputedStyle(image).objectFit === 'contain';
  }), true);
  const mobileProject = videos[0];
  const explore = page.locator(`.project [data-project="${mobileProject.id}"]`);
  await explore.click();
  assert.equal(await dialog.locator('a[href*="drive.google.com"], iframe, [data-load-video]').count(), 0);
  const mobilePreview = previewUrls[0];
  assert.deepEqual(driveRequests, previewUrls);
  await Promise.all([page.waitForResponse(mobilePreview), dialog.getByRole('button', { name: '▶ Video ansehen', exact: true }).click()]);
  assert.equal(await dialog.locator('h2').textContent(), mobileProject.title.de);
  assert.equal(await dialog.locator('.eyebrow').textContent(), 'Projektdemonstration');
  assert.equal(await dialog.locator('.label').textContent(), 'Google Drive');
  assert.equal(await frame.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.right <= innerWidth && Math.abs(rect.width / rect.height - 16 / 9) < 0.02;
  }), true);
  await dialog.getByRole('button', { name: 'Schließen', exact: true }).click();
  await frame.waitFor({ state: 'detached' });
  await page.waitForFunction((id) => document.activeElement?.dataset.project === id, mobileProject.id);
  await page.context().setOffline(true);
  await page.waitForFunction(() => !navigator.onLine);
  await page.locator(`.project [data-watch="${mobileProject.id}"]`).click();
  assert.equal(await dialog.getByRole('status').textContent(), 'Das Video konnte nicht geladen werden.');
  assert.equal(await frame.count(), 0);
  await dialog.getByRole('button', { name: 'Schließen', exact: true }).click();
  await page.context().setOffline(false);
  assert.deepEqual(driveRequests, [...previewUrls, mobilePreview]);
  await page.locator('#experience [data-experience="bsi-thesis"]').click();
  assert.equal(await frame.count(), 0);
  assert.deepEqual(driveRequests, [...previewUrls, mobilePreview]);
  const bsiPreview = previewUrls[videos.findIndex(({ id }) => id === 'bhs')];
  await Promise.all([page.waitForResponse(bsiPreview), dialog.locator('[data-watch="bhs"]').click()]);
  assert.equal(await page.locator('dialog[open]').count(), 1);
  assert.equal(await frame.getAttribute('referrerpolicy'), 'no-referrer');
  await page.keyboard.press('Escape');
  await frame.waitFor({ state: 'detached' });
  await page.waitForFunction(() => document.activeElement?.dataset.experience === 'bsi-thesis');
  assert.deepEqual(driveRequests, [...previewUrls, mobilePreview, bsiPreview]);
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);
});

test('isolated builds validate configuration and use alternate defaults at render, runtime and reset', async (t) => {
  const run = promisify(execFile);
  const fixture = await mkdtemp(resolve('.local/phase-04-config-'));
  t.after(() => rm(fixture, { recursive: true, force: true }));
  for (const name of ['src', 'public', 'astro.config.mjs', 'tsconfig.json', 'package.json']) {
    await cp(resolve(name), resolve(fixture, name), { recursive: true });
  }
  const appearanceFile = resolve(fixture, 'src/config/appearance.json');
  const galaxyFile = resolve(fixture, 'src/config/galaxy.json');
  const readJson = async (file) => JSON.parse(await readFile(file, 'utf8'));
  const writeJson = (file, value) => writeFile(file, JSON.stringify(value) + '\n');
  const appearance = {
    ...await readJson(appearanceFile),
    defaultPalette: 'emerald',
    defaultMode: 'light',
    defaultLanguage: 'de',
    galaxyEnabledByDefault: false,
    rememberAppearance: true,
  };
  const galaxy = { ...await readJson(galaxyFile), starsPerMegapixel: 60, lightOpacity: 0.1 };
  await writeJson(appearanceFile, appearance);
  await writeJson(galaxyFile, galaxy);
  const { default: sharp } = await import('sharp');
  // Use solid pixels only in this temporary build fixture.
  const sample = () => sharp({ create: { width: 8, height: 8, channels: 3, background: '#446688' } });
  const projectAssets = resolve(fixture, 'public/assets/projects');
  const thumbnails = {
    dashboard: { src: '/assets/projects/fixture.webp', alt: { en: 'Test <map>', de: 'Testkarte' }, kind: 'screenshot' },
    street: { src: '/assets/projects/fixture.png', alt: { en: 'Test streets', de: 'Teststraßen' }, kind: 'illustration' },
    zebra: { src: '/assets/projects/fixture.jpg', alt: { en: 'Test tracks', de: 'Testspuren' }, kind: 'generated' },
  };
  const plainText = '<em data-untrusted>Plain & escaped</em>';
  await Promise.all([
    sample().webp().toFile(resolve(projectAssets, 'fixture.webp')),
    sample().png().toFile(resolve(projectAssets, 'fixture.png')),
    sample().jpeg({ progressive: true }).toFile(resolve(projectAssets, 'fixture.jpg')),
    appendFile(resolve(fixture, 'src/data/portfolio.js'),
      `\nfor (const project of projects) project.thumbnail = ${JSON.stringify(thumbnails)}[project.id];\n` +
      `experienceOverviews.bsiThesis.summary.push(${JSON.stringify({ en: plainText, de: plainText })});\n` +
      `education[0].summary.push(${JSON.stringify({ en: plainText, de: plainText })});\n` +
      `import { projectOverviews } from './project-overviews.ts';\n` +
      `projectOverviews.dashboard.features.push(${JSON.stringify({ en: plainText, de: plainText })});\n`),
  ]);
  const build = () => run(process.execPath, [resolve('node_modules/astro/bin/astro.mjs'), 'build', '--root', fixture], {
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', PORTFOLIO_OWNER_REVIEW: '1' },
  });
  await build();
  const html = await readFile(resolve(fixture, 'dist/index.html'), 'utf8');
  assert.match(html, /<html lang="de" data-theme="light" data-palette="emerald"/);
  assert.match(html, /<canvas id="galaxy-sky" aria-hidden="true" hidden/);
  const privatePdfs = pdfPublicationEntries(true).flatMap(([, pdf]) => pdf.publication === 'public' ? [] : [pdf]);
  const bundleDir = resolve(fixture, 'dist/_astro');
  const scripts = await Promise.all((await readdir(bundleDir)).filter((name) => name.endsWith('.js'))
    .map((name) => readFile(resolve(bundleDir, name), 'utf8')));
  for (const pdf of privatePdfs) {
    assert.equal([html, ...scripts].some((contents) => [pdf.path, pdf.source, pdf.sha256]
      .some((value) => value && contents.includes(value))), false);
    assert.equal(existsSync(resolve(fixture, 'dist', '.' + pdf.path)), false);
  }

  const { page, outsideRequests, errors } = await openPage(t, { reducedMotion: 'reduce' });
  const fixtureUrl = 'http://127.0.0.1:49149/';
  await page.route(fixtureUrl + '**', async (route) => {
    const path = new URL(route.request().url()).pathname;
    const name = path === '/' ? '/index.html' : path;
    const type = {
      html: 'text/html', js: 'text/javascript', css: 'text/css',
      webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg',
    }[name.split('.').at(-1)];
    await route.fulfill({ path: resolve(fixture, 'dist', '.' + name), contentType: type });
  });
  await page.addInitScript(() => {
    localStorage.setItem('ks-palette', 'graphite');
    localStorage.setItem('ks-theme', 'invalid');
    const originalArc = CanvasRenderingContext2D.prototype.arc;
    window.fixtureStars = [];
    CanvasRenderingContext2D.prototype.arc = function (...args) {
      window.fixtureStars.push(this.globalAlpha);
      return originalArc.apply(this, args);
    };
  });
  await page.goto(fixtureUrl + '#experience');
  const root = page.locator('html');
  const canvas = page.locator('#galaxy-sky');
  assert.equal(await root.getAttribute('lang'), 'de');
  await expectSection(page, 'experience');
  assert.equal(await activeLink(page).locator('.journey-label').textContent(), 'Erfahrung');
  await page.reload();
  await expectSection(page, 'experience');
  assert.equal(new URL(page.url()).hash, '#experience');
  assert.equal(await root.getAttribute('data-palette'), 'emerald');
  assert.equal(await root.getAttribute('data-theme'), 'light');
  assert.equal(await canvas.isVisible(), false);
  const project = (id) => page.locator('.project').filter({ has: page.locator(`[data-project="${id}"]`) });
  const dashboard = project('dashboard');
  const thumbnail = dashboard.locator('img');
  assert.equal(await thumbnail.getAttribute('alt'), 'Testkarte');
  assert.equal(await thumbnail.getAttribute('loading'), 'lazy');
  assert.equal(await dashboard.locator('.thumblabel, .thumb svg').count(), 0);
  assert.equal(await project('street').locator('.thumblabel').textContent(), 'PROJEKTILLUSTRATION');
  assert.equal(await project('zebra').locator('.thumblabel').textContent(), 'GENERIERTE ILLUSTRATION');
  assert.equal(await project('bhs').locator('.thumb svg').count(), 1);
  await page.locator('#theme').click();
  assert.equal(await page.locator('[data-palette-choice="graphite"]').count(), 0);
  await page.locator('#galaxy-toggle').click();
  const starAlphas = await page.evaluate(() => window.fixtureStars);
  assert.equal(starAlphas.length, 78);
  assert.ok(Math.max(...starAlphas) <= 0.1 && Math.max(...starAlphas) > 0.05);
  await page.locator('[data-palette-choice="violet"]').click();
  await page.locator('[data-mode-choice="dark"]').click();
  await page.locator('#language').click();
  await page.locator('#theme').click();
  await page.locator('#reset-appearance').click();
  await page.keyboard.press('Escape');
  assert.equal(await root.getAttribute('data-palette'), 'emerald');
  assert.equal(await root.getAttribute('data-theme'), 'light');
  assert.equal(await root.getAttribute('lang'), 'en');
  assert.equal(await canvas.isVisible(), false);
  assert.equal(await thumbnail.getAttribute('alt'), 'Test <map>');
  const frame = dashboard.locator('.thumb');
  const frameHeight = () => frame.evaluate((element) => element.offsetHeight);
  assert.equal(await frameHeight(), 160);
  for (const id of ['dashboard', 'street', 'zebra']) {
    const image = project(id).locator('img');
    await image.scrollIntoViewIfNeeded();
    assert.equal(await image.evaluate(async (element) => {
      await element.decode();
      return element.naturalWidth;
    }), 8);
  }
  await page.locator('#theme').click();
  for (const palette of Object.keys(accents)) {
    await page.locator(`[data-palette-choice="${palette}"]`).click();
    for (const mode of ['light', 'dark']) {
      await page.locator(`[data-mode-choice="${mode}"]`).click();
      assert.equal(await root.getAttribute('data-palette'), palette);
      assert.equal(await root.getAttribute('data-theme'), mode);
      assert.equal(await thumbnail.evaluate((element) => element.naturalWidth), 8);
      assert.equal(await frameHeight(), 160);
    }
  }
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 390, height: 844 });
  assert.equal(await frameHeight(), 150);
  await dashboard.locator('[data-project="dashboard"]').click();
  const dialog = page.locator('#detail');
  assert.equal(await dialog.locator('img').getAttribute('alt'), 'Test <map>');
  assert.equal(await dialog.locator('img').getAttribute('loading'), null);
  assert.equal(await dialog.locator('.thumblabel').count(), 0);
  assert.equal(await dialog.getByText(plainText, { exact: true }).count(), 1);
  assert.equal(await dialog.locator('[data-untrusted]').count(), 0);
  await dialog.locator('#close').click();
  await page.locator('[data-degree="master"]').click();
  assert.equal(await dialog.getByText(plainText, { exact: true }).count(), 1);
  assert.equal(await dialog.locator('[data-untrusted]').count(), 0);
  await dialog.locator('#close').click();
  await page.locator('#experience [data-experience="bsi-thesis"]').click();
  assert.equal(await dialog.getByText(plainText, { exact: true }).count(), 1);
  assert.equal(await dialog.locator('[data-untrusted]').count(), 0);
  await dialog.locator('#close').click();
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);

  const rejectsBuild = (pattern) => assert.rejects(build, (error) =>
    error.code !== 0 && pattern.test(error.stdout + error.stderr));
  const misplacedPdf = resolve(fixture, 'public/assets/research/unregistered.pdf');
  await writeFile(misplacedPdf, '%PDF-1.0');
  await rejectsBuild(/Review and register PDFs before placing them in public\/assets\/research/);
  await rm(misplacedPdf);
  const metadataImage = resolve(projectAssets, 'unreferenced.png');
  await sample().withExif({ IFD0: { Make: 'Test metadata' } }).png().toFile(metadataImage);
  await rejectsBuild(/unreferenced\.png.*exported without embedded metadata/);
  await rm(metadataImage);
  const missingImage = resolve(projectAssets, 'fixture.webp');
  const webp = await readFile(missingImage);
  await rm(missingImage);
  await rejectsBuild(/"dashboard" thumbnail .* is missing/);
  await writeFile(missingImage, webp);
  await writeJson(appearanceFile, { ...appearance, defaultPalette: 'graphite' });
  await rejectsBuild(/appearance\.json: defaultPalette/);
  await writeJson(appearanceFile, appearance);
  await writeJson(galaxyFile, { ...galaxy, shootingStarDelayMax: 1 });
  await rejectsBuild(/galaxy\.json: shootingStarDelayMax/);
  await writeJson(galaxyFile, galaxy);
  const experiencesFile = resolve(fixture, 'src/data/experience-overviews.ts');
  const overviews = await readFile(experiencesFile, 'utf8');
  await writeFile(experiencesFile, overviews.replace("relatedProjectIds: ['dashboard']", "relatedProjectIds: ['missing-project']"));
  await rejectsBuild(/Unknown related project for experience student-research: missing-project/);
  await writeFile(experiencesFile, overviews);
  const navigationFile = resolve(fixture, 'src/config/navigation.ts');
  const configuration = (await readFile(navigationFile, 'utf8')).replace('] as const satisfies', `  { id: 'test-section', order: ${anchors.length}, label: { en: 'Test', de: 'Test' }, showInHeader: true },\n] as const satisfies`);
  await writeFile(navigationFile, configuration);
  await rejectsBuild(/Registered section has no renderer: test-section/);
});

test('compact navigation, reduced motion, galaxy density, resize and tab suspension', async (t) => {
  const { page, outsideRequests, errors } = await openPage(t, { viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  await page.addInitScript(() => {
    const ctx = CanvasRenderingContext2D.prototype;
    const clear = ctx.clearRect;
    const arc = ctx.arc;
    const gradient = ctx.createLinearGradient;
    const startFrame = window.requestAnimationFrame;
    const cancelFrame = window.cancelAnimationFrame;
    const waiting = new Map();
    window.canvasStats = { frames: 0, stars: 0, meteors: 0, maxPendingPerCallback: 0 };
    window.requestAnimationFrame = (callback) => {
      const id = startFrame((time) => { waiting.delete(id); callback(time); });
      waiting.set(id, callback);
      const pending = [...waiting.values()].filter((item) => item === callback).length;
      window.canvasStats.maxPendingPerCallback = Math.max(window.canvasStats.maxPendingPerCallback, pending);
      return id;
    };
    window.cancelAnimationFrame = (id) => { waiting.delete(id); cancelFrame(id); };
    ctx.clearRect = function (...args) {
      window.canvasStats.frames++;
      window.canvasStats.stars = 0;
      return clear.apply(this, args);
    };
    ctx.arc = function (...args) {
      window.canvasStats.stars++;
      return arc.apply(this, args);
    };
    ctx.createLinearGradient = function (...args) {
      window.canvasStats.meteors++;
      return gradient.apply(this, args);
    };
  });
  await page.goto(preview.href);
  await selectLanguage(page, 'en');
  assert.equal(await page.locator('#journey-toggle').isVisible(), true);
  assert.equal(await page.locator('#journey-remaining').isVisible(), false);
  assert.equal(await page.locator('#journey-panel').isVisible(), false);
  await page.locator('#journey-toggle').click();
  assert.equal(await page.locator('#journey-panel').isVisible(), true);
  await page.locator('#journey-list a[href="#education"]').click();
  await page.waitForFunction(() => document.querySelector('#journey-list a[aria-current]')?.hash === '#education');
  assert.equal(await page.locator('#journey-panel').isVisible(), false);
  await page.locator('#mobile-menu').click();
  assert.equal(await page.locator('#navlinks').isVisible(), true);
  await page.locator('#navlinks a[href="#events"]').click();
  assert.equal(await page.locator('#navlinks').isVisible(), false);
  await page.waitForFunction(() => document.querySelector('#journey-list a[aria-current]')?.hash === '#events');
  assert.equal(await page.locator('#galaxy-toggle .galaxy-status').textContent(), 'Static');

  await page.setViewportSize({ width: 699, height: 1000 });
  await page.waitForFunction(() => document.querySelector('#galaxy-sky').width === 699);
  assert.equal(await page.evaluate(() => window.canvasStats.stars), 85);
  await page.setViewportSize({ width: 700, height: 1000 });
  await page.waitForFunction(() => document.querySelector('#galaxy-sky').width === 700);
  assert.equal(await page.evaluate(() => window.canvasStats.stars), 109);

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.waitForFunction(() => document.querySelector('.galaxy-status')?.textContent === 'On');
  await page.waitForFunction(() => window.canvasStats.meteors > 0, undefined, { timeout: 8500 });
  const suspendedFrames = await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    document.dispatchEvent(new Event('visibilitychange'));
    return window.canvasStats.frames;
  });
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  assert.equal(await page.evaluate(() => window.canvasStats.frames), suspendedFrames);
  await page.evaluate(() => {
    delete document.hidden;
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.waitForFunction((previous) => window.canvasStats.frames > previous + 1, suspendedFrames);
  await page.locator('#theme').click();
  await page.locator('#galaxy-toggle').click();
  const stopped = await page.evaluate(() => window.canvasStats.frames);
  await page.locator('[data-palette-choice="amber"] .palette-dot').click();
  await page.locator('[data-mode-choice="light"]').click();
  await page.locator('#language').click();
  await page.setViewportSize({ width: 680, height: 900 });
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  assert.equal(await page.evaluate(() => window.canvasStats.frames), stopped);
  await page.locator('#theme').click();
  await page.locator('#galaxy-toggle').click();
  await page.waitForFunction((previous) => window.canvasStats.frames > previous + 1, stopped);
  assert.equal(await page.evaluate(() => window.canvasStats.maxPendingPerCallback), 1);
  assert.equal(await page.locator('#galaxy-sky').evaluate((el) => getComputedStyle(el).pointerEvents), 'none');
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);
});

test('hero orbit rotates locally, layers the spacecraft and pauses with page visibility', async (t) => {
  const { page, outsideRequests, errors } = await openPage(t, { reducedMotion: 'reduce', deviceScaleFactor: 2 });
  await page.clock.install();
  await page.addInitScript(() => {
    const stats = { frames: 0, spacecraftBehindEarth: false, spacecraftInFront: false };
    window.orbitStats = stats;
    window.orbitFingerprint = () => {
      const canvas = document.querySelector('.orbit-canvas');
      const context = canvas.getContext('2d');
      const { data } = context.getImageData(canvas.width / 2 - 20, canvas.height / 2 - 20, 40, 40);
      return data.reduce((hash, value) => Math.imul(hash ^ value, 16777619), 2166136261);
    };
    let earthPainted = false;
    let spacecraftFaces = 0;
    const context = CanvasRenderingContext2D.prototype;
    const clear = context.clearRect;
    const draw = context.drawImage;
    const fill = context.fill;
    context.clearRect = function (...args) {
      if (this.canvas.classList.contains('orbit-canvas')) {
        stats.frames++;
        earthPainted = false;
        spacecraftFaces = 0;
      }
      return clear.apply(this, args);
    };
    context.fill = function (...args) {
      if (this.canvas.classList.contains('orbit-canvas')) {
        spacecraftFaces++;
        if (earthPainted) stats.spacecraftInFront = true;
      }
      return fill.apply(this, args);
    };
    context.drawImage = function (...args) {
      if (this.canvas.classList.contains('orbit-canvas')) {
        if (spacecraftFaces > 0) stats.spacecraftBehindEarth = true;
        earthPainted = true;
      }
      return draw.apply(this, args);
    };
  });
  await page.goto(preview.href);
  const scene = page.locator('orbit-scene[data-ready]');
  await scene.waitFor();
  const canvas = scene.locator('canvas');
  const centre = () => page.evaluate(() => window.orbitFingerprint());
  const stationary = await page.evaluate(() => window.orbitStats.frames);
  const startingEarth = await centre();
  assert.ok(await canvas.evaluate((element) => element.width <= 800 && element.height <= 720));
  await page.clock.runFor(250);
  assert.equal(await page.evaluate(() => window.orbitStats.frames), stationary);
  assert.equal(await centre(), startingEarth);

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.waitForFunction((initial) => window.orbitStats.frames > initial + 1, stationary, { timeout: 5000 });
  await page.clock.runFor(11_000);
  const moved = await page.evaluate(() => window.orbitStats);
  assert.ok(moved.frames > stationary + 10);
  assert.equal(moved.spacecraftInFront, true);
  assert.equal(moved.spacecraftBehindEarth, true);
  assert.notEqual(await centre(), startingEarth);

  const pausedFrames = await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { value: true, configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
    return window.orbitStats.frames;
  });
  await page.clock.runFor(250);
  assert.equal(await page.evaluate(() => window.orbitStats.frames), pausedFrames);
  await page.evaluate(() => {
    delete document.hidden;
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.clock.runFor(250);
  assert.ok(await page.evaluate(() => window.orbitStats.frames) > pausedFrames);

  await page.locator('#events').evaluate((section) => new Promise((resolve) => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) return;
      observer.disconnect();
      resolve();
    });
    observer.observe(document.querySelector('orbit-scene'));
    section.scrollIntoView({ behavior: 'instant' });
  }));
  await page.clock.runFor(250);
  const offscreen = await page.evaluate(() => window.orbitStats.frames);
  await page.clock.runFor(250);
  assert.equal(await page.evaluate(() => window.orbitStats.frames), offscreen);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForFunction((previous) => window.orbitStats.frames > previous, offscreen, { timeout: 5000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForFunction((original) => window.orbitFingerprint() === original, startingEarth, { timeout: 5000 });
  const reducedFrames = await page.evaluate(() => window.orbitStats.frames);
  await page.clock.runFor(250);
  assert.equal(await page.evaluate(() => window.orbitStats.frames), reducedFrames);

  const { page: fallback } = await openPage(t, { javaScriptEnabled: false });
  await fallback.goto(preview.href);
  const poster = fallback.locator('orbit-scene img');
  await poster.scrollIntoViewIfNeeded();
  await poster.evaluate((picture) => picture.decode());
  assert.equal(await poster.isVisible(), true);
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);
});

test('deterministic visual evidence at six viewports against the verified standalone reference', async (t) => {
  if (process.env.PORTFOLIO_SKIP_VISUAL === '1') {
    t.skip('Visual comparisons are outside this run.');
    return;
  }
  if (!existsSync(referenceFile)) {
    t.skip('The owner’s external Version 10 reference is required for visual comparisons.');
    return;
  }
  const referenceData = await readFile(referenceFile);
  assert.equal(referenceData.length, 102582);
  assert.equal(createHash('sha256').update(referenceData).digest('hex'), '5899eb8dc78517c6a65d496c8606c69e54dae1e4d7fe80354fe41c2957070bff');
  const metrics = [];
  const paletteMetrics = { reference: {}, astro: {} };
  const targets = ['expertise', 'experience', 'education', 'projects', 'research', 'training', 'events', 'achievements', 'blog', 'contact'];
  const screenshotStyle = '#galaxy-sky { visibility: hidden !important; }';
  const roles = ['bg', 'surface', 'surface2', 'text', 'muted', 'line', 'cyan', 'green', 'accentbg', 'shadow'];

  for (const [width, height] of viewports) {
    const { page, outsideRequests, errors } = await openPage(t, { viewport: { width, height }, reducedMotion: 'reduce' });
    await page.addInitScript(() => {
      let seed = 7;
      Math.random = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 0x100000000;
      };
    });
    await page.route(referenceUrl, (route) => route.fulfill({ contentType: 'text/html; charset=utf-8', body: referenceData }));
    for (const [name, url] of [['reference', referenceUrl], ['astro', preview.href]]) {
      assert.equal((await page.goto(url)).status(), 200);
      await selectLanguage(page, 'en');
      await page.locator('#journey-list a').last().waitFor({ state: 'attached' });
      await page.locator('#home .portrait').evaluate((image) => image.decode());
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${name} overflow at ${width} × ${height}`);
      const geometry = await page.evaluate(() => Object.fromEntries(
        ['header', '#journey', '#home', '.statbar', '#expertise', '#experience', '#education', '#projects', '#research', '#events', '#contact'].map((selector) => {
          const box = document.querySelector(selector).getBoundingClientRect();
          return [selector, [box.x, box.y + scrollY, box.width, box.height].map((value) => Number(value.toFixed(2)))];
        }),
      ));
      metrics.push({ name, width, height, geometry });
      const prefix = `${name}-${width}x${height}`;
      await page.screenshot({ path: `${artifacts}/${prefix}-home.png`, animations: 'disabled', style: screenshotStyle });
      if (width !== 1440 && width !== 390) continue;

      await page.locator('#theme').click();
      await page.screenshot({ path: `${artifacts}/${prefix}-appearance.png`, animations: 'disabled', style: screenshotStyle });
      await page.keyboard.press('Escape');
      for (const target of targets) {
        await page.locator('#' + target).evaluate((section) => section.scrollIntoView({ block: 'start', behavior: 'instant' }));
        await page.screenshot({ path: `${artifacts}/${prefix}-${target}.png`, animations: 'disabled', style: screenshotStyle });
      }

      await page.goto(url);
      await selectLanguage(page, 'en');
      if (width === 390) {
        await page.locator('#journey-toggle').click();
        await page.screenshot({ path: `${artifacts}/${prefix}-mobile-navigator.png`, animations: 'disabled', style: screenshotStyle });
        await page.keyboard.press('Escape');
      }
      await page.locator('#language').click();
      await page.waitForFunction(() => document.documentElement.lang === 'de');
      await page.screenshot({ path: `${artifacts}/${prefix}-home-de.png`, animations: 'disabled', style: screenshotStyle });

      if (width !== 1440) continue;
      await page.goto(url);
      await selectLanguage(page, 'en');
      await page.locator('#theme').click();
      for (const palette of Object.keys(accents)) {
        for (const mode of ['dark', 'light']) {
          const button = page.locator(`[data-palette-choice="${palette}"]`);
          await button.click();
          await page.locator(`[data-mode-choice="${mode}"]`).click();
          const colors = await page.evaluate((names) => {
            const style = getComputedStyle(document.documentElement);
            return Object.fromEntries(names.map((name) => {
              const value = style.getPropertyValue('--' + name).trim();
              const canonical = value.replace(/^#([0-9a-f])([0-9a-f])([0-9a-f])$/i, '#$1$1$2$2$3$3');
              return [name, canonical];
            }));
          }, roles);
          const swatch = await button.locator('.palette-dot').evaluate((dot) => getComputedStyle(dot).backgroundColor);
          const key = palette + '-' + mode;
          paletteMetrics[name][key] = { colors, swatch };
          await page.keyboard.press('Escape');
          await page.screenshot({ path: `${artifacts}/${prefix}-${key}-static-galaxy.png`, animations: 'disabled' });
          await page.locator('#theme').click();
        }
      }
    }
    assert.deepEqual(outsideRequests, []);
    assert.deepEqual(errors, []);
  }
  for (let index = 0; index < metrics.length; index += 2) {
    const { geometry: reference, width } = metrics[index];
    const { geometry: current } = metrics[index + 1];
    for (const selector of ['header', '#journey', '#home', '.statbar', '#expertise']) {
      assert.deepEqual(current[selector], reference[selector], `${selector} geometry at ${width} px`);
    }
    // Approved content additions resize sections and move the sections below them.
    for (const selector of ['#experience', '#education', '#projects', '#research', '#events', '#contact']) {
      const [x, , columnWidth] = current[selector];
      assert.equal(x, reference[selector][0], `${selector} horizontal position at ${width} px`);
      assert.equal(columnWidth, reference[selector][2], `${selector} width at ${width} px`);
    }
    assert.ok(current['#research'][3] > reference['#research'][3], `Expanded research inventory at ${width} px`);
  }
  assert.deepEqual(paletteMetrics.astro, paletteMetrics.reference);
  const ratios = {};
  for (const [state, { colors: c }] of Object.entries(paletteMetrics.astro)) {
    ratios[state] = {
      normalText: contrast(c.text, c.bg),
      largeText: contrast(c.cyan, c.bg),
      mutedText: contrast(c.muted, c.surface2),
      primaryControl: contrast(state.endsWith('-light') ? '#fff' : c.bg, c.cyan),
      selectedLabel: contrast(c.cyan, c.accentbg),
      focusRing: Math.min(contrast(c.cyan, c.bg), contrast(c.cyan, c.surface)),
    };
    for (const [pair, ratio] of Object.entries(ratios[state])) {
      const minimum = ['largeText', 'focusRing'].includes(pair) ? 3 : 4.5;
      assert.ok(ratio >= minimum, `${state} ${pair}: ${ratio.toFixed(2)}:1`);
    }
  }
  await writeFile(`${artifacts}/geometry.json`, JSON.stringify(metrics, null, 2) + '\n');
  await writeFile(`${artifacts}/palettes.json`, JSON.stringify({ paletteMetrics, ratios }, null, 2) + '\n');
});
