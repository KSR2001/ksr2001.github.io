import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { existsSync } from 'node:fs';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { after, before, test } from 'node:test';
import { sectionHref, sections, validateSections } from '../src/config/navigation.ts';
import { activeSectionIndex, scrollProgress } from '../src/scripts/scroll-progress.ts';

const preview = new URL(process.env.PORTFOLIO_PREVIEW_URL ?? 'http://127.0.0.1:4322/');
assert.equal(preview.protocol, 'http:', 'Use the local Astro preview.');
assert.equal(preview.hostname, '127.0.0.1', 'Use a loopback-only preview.');
const referenceUrl = 'http://127.0.0.1/version-10-reference.html';
const referenceFile = new URL('../../portfolio_reference/portfolio-v10.html', import.meta.url);
const artifacts = resolve('test-results/phase-05');
const viewports = [[1920, 1080], [1440, 900], [1280, 800], [1024, 768], [768, 1024], [390, 844]];
const anchors = ['home', 'expertise', 'experience', 'education', 'projects', 'research', 'training', 'events', 'blog', 'contact'];
const projectIds = ['bhs', 'satellite', 'iot', 'tinysat', 'street', 'zebra', 'dashboard', 'school', 'breeze', 'spockly', 'racing'];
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

async function openPage(t, options = {}) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...options });
  t.after(() => context.close());
  const outsideRequests = [];
  const errors = [];
  await context.route('**/*', async (route) => {
    if (new URL(route.request().url()).origin === preview.origin) await route.continue();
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

test('desktop native anchors, every Up Next link, progress, and Back and Forward', async (t) => {
  const { page, outsideRequests, errors } = await openPage(t, { reducedMotion: 'reduce' });
  await page.goto(preview.href);
  await expectSection(page, 'home');
  await expectProgress(page);
  const side = page.locator('#journey-list');
  const header = page.locator('#navlinks');
  const next = page.locator('#journey-next');

  for (const id of anchors.slice(1)) {
    await header.locator(`[href="#${id}"]`).click();
    assert.equal(new URL(page.url()).hash, '#' + id);
    await expectSection(page, id);
    assert.equal(await header.locator('[aria-current="location"]').getAttribute('href'), '#' + id);
    await expectProgress(page);
  }
  assert.equal(await next.getAttribute('href'), '#home');
  assert.match(await next.textContent(), /Back to top/);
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
  assert.equal(await page.locator('main > [id]').count(), 10);
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);

  const { page: staticPage } = await openPage(t, { javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  await staticPage.goto(preview.href);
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

  await compactToggle.click();
  await page.setViewportSize({ width: 1440, height: 900 });
  assert.equal(await compactToggle.getAttribute('aria-expanded'), 'false');
  assert.equal(await page.locator('#journey-panel').isVisible(), true);
  await page.locator('#journey-list [href="#projects"]').focus();
  await page.setViewportSize({ width: 390, height: 360 });
  assert.equal(await page.locator('#journey-panel').isVisible(), false);
  assert.equal(await compactToggle.evaluate((button) => document.activeElement === button), true);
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
  await page.locator('[data-filter="gis"]').click();
  await expectSection(page, 'projects');
  const initialListeners = await page.evaluate(() => window.navigationTestState.counts);
  assert.equal(initialListeners.scroll, 1);
  const hash = new URL(page.url()).hash;
  const clickVisible = async (selector) => {
    const box = await page.locator(selector).boundingBox();
    assert.ok(box);
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  };
  for (const language of ['de', 'en', 'de', 'en']) {
    await clickVisible('#language');
    assert.equal(await page.locator('html').getAttribute('lang'), language);
    await expectSection(page, 'projects');
    assert.equal(await activeLink(page).locator('.journey-label').textContent(), language === 'de' ? 'Projektlabor' : 'Projects Lab');
    const nextLabel = language === 'de' ? /^Forschung →$/ : /^Research →$/;
    await page.locator('#journey-next').filter({ hasText: nextLabel }).waitFor({ state: 'attached', timeout: 5000 });
    assert.equal(await page.locator('[data-filter="gis"]').getAttribute('aria-pressed'), 'true');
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
  assert.equal(await page.locator('.project').count(), 5);
  await expectProgress(page);
  assert.deepEqual(await page.evaluate(() => window.navigationTestState.counts), initialListeners);
  assert.equal(await page.evaluate(() => window.navigationTestState.observed.size), 10);
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);
});

test('four palettes, 16 appearances in both languages, keyboard and reset', async (t) => {
  const { page, outsideRequests, errors } = await openPage(t);
  assert.equal((await page.goto(preview.href)).status(), 200);
  const root = page.locator('html');
  const panel = page.locator('#appearance-panel');
  const canvas = page.locator('#galaxy-sky');
  assert.equal(await root.getAttribute('lang'), 'en');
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
          assert.equal(await page.locator('#home svg .orbital').count(), 1);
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

  await page.locator('[data-filter="gis"]').click();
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
  assert.equal(await page.locator('[data-filter="gis"]').getAttribute('aria-pressed'), 'true');
  assert.ok(Math.abs(await page.locator('#projects').evaluate((section) => section.getBoundingClientRect().top) - projectTop) <= 2);
  assert.deepEqual(await page.locator('.langrow').allTextContents(), ['DeutschB1', 'EnglischC1', 'HindiMuttersprache']);
  assert.match(await page.locator('.event .cityline').first().textContent(), /Paris, Frankreich \| Vor Ort/);
  await page.locator('#language').click();
  assert.equal(await root.getAttribute('lang'), 'en');
  assert.equal(await page.locator('[data-filter="gis"]').getAttribute('aria-pressed'), 'true');
  await page.locator('#language').click();

  await page.locator('#theme').click();
  await page.locator('#reset-appearance').click();
  assert.equal(await root.getAttribute('data-palette'), 'blue');
  assert.equal(await root.getAttribute('data-theme'), 'dark');
  assert.equal(await root.getAttribute('lang'), 'de');
  assert.equal(await canvas.isVisible(), true);
  await page.reload();
  assert.equal(await root.getAttribute('lang'), 'en');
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

  assert.equal(await page.locator('#expertise [data-cat]').count(), 6);
  assert.equal(await page.locator('#experience .time').count(), 6);
  assert.deepEqual(await page.locator('.job-duration').allTextContents(), ['(6 Months)', '(1 Year)', '(6 Months)', '(1 Year)', '(6 Months)', '(1 Year 8 Months)']);
  assert.deepEqual(await page.locator('.job-employment').allTextContents(), ['Thesis | Full-Time', 'Part-Time', 'Internship | Full-Time', 'Part-Time', 'Internship | Full-Time', 'Internship & Freelancing | Part-Time']);
  assert.match(await page.locator('#experience .time').first().textContent(), /Master’s Thesis Researcher – ICS\/OT Cybersecurity & ML/);
  assert.equal(await page.locator('.stat').count(), 4);
  assert.match(await page.locator('.statbar').textContent(), /120 ECTS.*≈\s*1,7.*1,5/s);
  assert.equal(await page.locator('#education .edu h3').count(), 2);
  assert.match(await page.locator('#education').textContent(), /8\.97\/10.*1,6/s);
  assert.deepEqual(await page.locator('.langrow').allTextContents(), ['GermanB1', 'EnglishC1', 'HindiNative']);
  assert.equal(await page.locator('.research [data-paper]').count(), 3);
  assert.equal(await page.locator('#training article').count(), 2);
  assert.equal(await page.locator('#training [role=progressbar]').getAttribute('aria-valuenow'), '40');
  assert.deepEqual(await page.locator('.attendance').allTextContents(), Array(5).fill('On-Site'));
  assert.match(await page.locator('#blog .empty').textContent(), /No articles published yet/);
  assert.match(await page.locator('#contact').textContent(), /Münster, Germany/);
  assert.match(await page.locator('#contact .linkedin').getAttribute('href'), /^https:\/\/www\.linkedin\.com\/in\//);
  assert.equal(await page.locator('.project a[href^="https://github.com/"]').count(), 10);
  assert.match(await page.locator('#home svg').textContent(), /IT\/OT Cybersecurity.*GEO\/ GIS\/ AEROSPACE/s);
  assert.deepEqual(await page.locator('.project [data-project]').evaluateAll((buttons) => buttons.map((button) => button.dataset.project)), projectIds);

  for (const [id, count] of Object.entries({ cyber: 1, space: 3, ai: 4, gis: 5, twin: 4, dev: 7, all: 11 })) {
    await page.locator(`[data-filter="${id}"]`).click();
    assert.equal(await page.locator('.project').count(), count);
    assert.equal(await page.locator(`[data-filter="${id}"]`).getAttribute('aria-pressed'), 'true');
  }

  const detail = page.locator('#detail');
  const trigger = page.locator('.project [data-project="bhs"]');
  await trigger.click();
  assert.equal(await detail.isVisible(), true);
  // The dialog makes the header inert to real clicks. A synthetic change checks the
  // appearance handler's side effects without trying to bypass the native modal UI.
  await page.locator('[data-palette-choice="violet"]').dispatchEvent('click');
  assert.equal(await page.locator('html').getAttribute('data-palette'), 'violet');
  assert.equal(await detail.isVisible(), true);
  assert.equal(await detail.locator('h2').textContent(), 'Airport Baggage Handling System');
  assert.equal(await detail.locator('a[href^="https://github.com/"]').count(), 0);
  assert.equal(await detail.locator('iframe, video, [data-load-video]').count(), 0);
  await page.keyboard.press('Escape');
  await detail.waitFor({ state: 'hidden' });
  await page.waitForFunction(() => document.activeElement?.dataset.project === 'bhs');
  await page.locator('[data-paper="01"]').click();
  assert.match(await detail.textContent(), /Independent, non-peer-reviewed manuscript/);
  await detail.locator('#close').click();
  await detail.waitFor({ state: 'hidden' });
  await page.locator('[data-cat="gis"]').click();
  await detail.locator('[data-project="street"]').click();
  assert.equal(await detail.locator('h2').textContent(), 'GeoGami Street Morphology');
  await page.keyboard.press('Escape');
  await detail.waitFor({ state: 'hidden' });
  await page.waitForFunction(() => document.activeElement?.dataset.cat === 'gis');
  await page.locator('[data-cat="gis"]').click();
  await detail.locator('[data-view-category="gis"]').click();
  await detail.waitFor({ state: 'hidden' });
  assert.equal(await page.locator('.project').count(), 5);
  assert.equal(new URL(page.url()).hash, '#projects');
  await expectSection(page, 'projects');
  assert.equal(await page.locator('#projects').evaluate((target) => document.activeElement === target), true);
  assert.equal(await page.locator('[data-watch], video, iframe, form, a[href^="mailto:"], a[href^="tel:"]').count(), 0);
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
  const build = () => run(process.execPath, [resolve('node_modules/astro/bin/astro.mjs'), 'build', '--root', fixture], {
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
  });
  await build();
  const html = await readFile(resolve(fixture, 'dist/index.html'), 'utf8');
  assert.match(html, /<html lang="de" data-theme="light" data-palette="emerald"/);
  assert.match(html, /<canvas id="galaxy-sky" aria-hidden="true" hidden/);

  const { page, outsideRequests, errors } = await openPage(t, { reducedMotion: 'reduce' });
  const fixtureUrl = 'http://127.0.0.1:49149/';
  await page.route(fixtureUrl + '**', async (route) => {
    const path = new URL(route.request().url()).pathname;
    const name = path === '/' ? '/index.html' : path;
    const type = name.endsWith('.html') ? 'text/html' : name.endsWith('.js') ? 'text/javascript'
      : name.endsWith('.css') ? 'text/css' : 'image/webp';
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
  assert.equal(await root.getAttribute('data-palette'), 'emerald');
  assert.equal(await root.getAttribute('data-theme'), 'light');
  assert.equal(await root.getAttribute('lang'), 'en');
  assert.equal(await canvas.isVisible(), false);
  assert.deepEqual(outsideRequests, []);
  assert.deepEqual(errors, []);

  const rejectsBuild = (pattern) => assert.rejects(build, (error) =>
    error.code !== 0 && pattern.test(error.stdout + error.stderr));
  await writeJson(appearanceFile, { ...appearance, defaultPalette: 'graphite' });
  await rejectsBuild(/appearance\.json: defaultPalette/);
  await writeJson(appearanceFile, appearance);
  await writeJson(galaxyFile, { ...galaxy, shootingStarDelayMax: 1 });
  await rejectsBuild(/galaxy\.json: shootingStarDelayMax/);
  await writeJson(galaxyFile, galaxy);
  const navigationFile = resolve(fixture, 'src/config/navigation.ts');
  const configuration = (await readFile(navigationFile, 'utf8')).replace('] as const satisfies', "  { id: 'test-section', order: 10, label: { en: 'Test', de: 'Test' }, showInHeader: true },\n] as const satisfies");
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
  assert.equal(await page.locator('.orbital').evaluate((el) => getComputedStyle(el).animationName), 'none');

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
  const targets = ['expertise', 'experience', 'education', 'projects', 'research', 'training', 'events', 'blog', 'contact'];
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
    assert.deepEqual(metrics[index + 1].geometry, metrics[index].geometry, `Layout at ${metrics[index].width} px`);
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
