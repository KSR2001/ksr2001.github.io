import defaults from './appearance.json' with { type: 'json' };

export type Language = 'en' | 'de';
export type Mode = 'dark' | 'light';

export const palettes = [
  { id: 'blue', name: 'Aerospace Blue', swatch: '#67dcf8' },
  { id: 'emerald', name: 'Emerald Intelligence', swatch: '#70e3b2' },
  { id: 'violet', name: 'Quantum Violet', swatch: '#c8abff' },
  { id: 'amber', name: 'Executive Gold', swatch: '#f3c878' },
] as const;

export type Palette = typeof palettes[number]['id'];

export const isPalette = (value: unknown): value is Palette => palettes.some(({ id }) => id === value);
export const isMode = (value: unknown): value is Mode => value === 'dark' || value === 'light';
export const isLanguage = (value: unknown): value is Language => value === 'en' || value === 'de';

function validateAppearance(config: Record<string, unknown>) {
  const { defaultPalette, defaultMode, defaultLanguage, galaxyEnabledByDefault, rememberAppearance, rememberLanguage } = config;
  if (!isPalette(defaultPalette)) throw new Error('appearance.json: defaultPalette must be blue, emerald, violet or amber.');
  if (!isMode(defaultMode)) throw new Error('appearance.json: defaultMode must be dark or light.');
  if (!isLanguage(defaultLanguage)) throw new Error('appearance.json: defaultLanguage must be en or de.');
  if (typeof galaxyEnabledByDefault !== 'boolean') throw new Error('appearance.json: galaxyEnabledByDefault must be a boolean.');
  if (typeof rememberAppearance !== 'boolean') throw new Error('appearance.json: rememberAppearance must be a boolean.');
  if (typeof rememberLanguage !== 'boolean') throw new Error('appearance.json: rememberLanguage must be a boolean.');
  return { defaultPalette, defaultMode, defaultLanguage, galaxyEnabledByDefault, rememberAppearance, rememberLanguage };
}

export const appearanceConfig = validateAppearance(defaults);
