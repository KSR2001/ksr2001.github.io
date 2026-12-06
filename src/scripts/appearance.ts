import { appearanceConfig, isMode, isPalette, palettes, type Mode, type Palette } from '../config/appearance';
import { readPreference, savePreference } from './preferences';

type Translate = (de: string, en: string) => string;

export function initializeAppearance(initialTranslate: Translate) {
  const root = document.documentElement;
  const trigger = document.querySelector<HTMLButtonElement>('#theme')!;
  const panel = document.querySelector<HTMLElement>('#appearance-panel')!;
  const title = document.querySelector('#appearance-title')!;
  const paletteLabel = document.querySelector('#palette-label')!;
  const modeLabel = document.querySelector('#mode-label')!;
  const reset = document.querySelector<HTMLButtonElement>('#reset-appearance')!;
  const paletteButtons = panel.querySelectorAll<HTMLButtonElement>('[data-palette-choice]');
  const modeButtons = panel.querySelectorAll<HTMLButtonElement>('[data-mode-choice]');
  const { defaultPalette, defaultMode, rememberAppearance } = appearanceConfig;

  let tx = initialTranslate;
  const storedPalette = rememberAppearance ? readPreference('ks-palette') : null;
  const storedMode = rememberAppearance ? readPreference('ks-theme') : null;
  let palette = isPalette(storedPalette) ? storedPalette : defaultPalette;
  let mode = isMode(storedMode) ? storedMode : defaultMode;

  function sync() {
    if (root.dataset.palette !== palette) root.dataset.palette = palette;
    if (root.dataset.theme !== mode) root.dataset.theme = mode;
    trigger.textContent = mode === 'dark' ? '☾ ▾' : '☀ ▾';
    const paletteName = palettes.find(({ id }) => id === palette)!.name;
    trigger.setAttribute('aria-label', tx('Darstellung: ', 'Appearance: ') + paletteName);
    trigger.title = tx('Farbschema und Modus ändern', 'Change colour theme and mode');
    title.textContent = tx('Darstellung', 'Appearance');
    paletteLabel.textContent = tx('Farbschema', 'Colour theme');
    modeLabel.textContent = tx('Modus', 'Mode');
    reset.textContent = tx('Standard wiederherstellen', 'Reset to default');

    for (const button of paletteButtons) {
      const selected = button.dataset.paletteChoice === palette;
      button.setAttribute('aria-pressed', String(selected));
      button.querySelector('.palette-tick')!.textContent = selected ? '✓' : '';
    }

    for (const button of modeButtons) {
      const selected = button.dataset.modeChoice === mode;
      button.setAttribute('aria-pressed', String(selected));
      button.querySelector('[data-mode-label]')!.textContent = button.dataset.modeChoice === 'light'
        ? tx('☀ Hell', '☀ Light')
        : tx('☾ Dunkel', '☾ Dark');
      button.querySelector('[data-mode-tick]')!.textContent = selected ? ' ✓' : '';
    }
  }

  function update(nextPalette: Palette, nextMode: Mode) {
    palette = nextPalette;
    mode = nextMode;
    if (rememberAppearance) {
      savePreference('ks-palette', palette);
      savePreference('ks-theme', mode);
    }
    sync();
  }

  function setOpen(open: boolean) {
    panel.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
    if (open) panel.querySelector<HTMLElement>('.palette-choice[aria-pressed="true"]')?.focus({ preventScroll: true });
  }

  trigger.addEventListener('click', () => setOpen(panel.hasAttribute('hidden')));
  panel.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest('button');
    if (!button) return;
    const { paletteChoice, modeChoice } = button.dataset;

    if (paletteChoice !== undefined) update(isPalette(paletteChoice) ? paletteChoice : defaultPalette, mode);
    else if (modeChoice !== undefined) update(palette, isMode(modeChoice) ? modeChoice : defaultMode);
    else if (button === reset) {
      update(defaultPalette, defaultMode);
      document.dispatchEvent(new Event('portfolio:reset-galaxy'));
      panel.querySelector<HTMLElement>('.palette-choice[aria-pressed="true"]')?.focus({ preventScroll: true });
    }
  });
  document.addEventListener('click', (event) => {
    const path = event.composedPath();
    if (!panel.hidden && !path.includes(panel) && !path.includes(trigger)) {
      setOpen(false);
    }
  });

  sync();

  return {
    translate(nextTranslate: Translate) {
      tx = nextTranslate;
      sync();
    },
    closeOnEscape() {
      if (panel.hidden) return false;
      setOpen(false);
      trigger.focus({ preventScroll: true });
      return true;
    },
  };
}
