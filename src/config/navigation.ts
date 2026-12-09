import type { Language } from './appearance.ts';

type SectionDefinition = {
  id: string;
  order: number;
  label: Record<Language, string>;
  showInHeader: boolean;
};

const definitions = [
  { id: 'home', order: 0, label: { en: 'Home', de: 'Startseite' }, showInHeader: false },
  { id: 'expertise', order: 1, label: { en: 'Expertise', de: 'Kompetenzen' }, showInHeader: true },
  { id: 'experience', order: 2, label: { en: 'Experience', de: 'Erfahrung' }, showInHeader: true },
  { id: 'education', order: 3, label: { en: 'Education', de: 'Ausbildung' }, showInHeader: true },
  { id: 'projects', order: 4, label: { en: 'Projects Lab', de: 'Projektlabor' }, showInHeader: true },
  { id: 'research', order: 5, label: { en: 'Research', de: 'Forschung' }, showInHeader: true },
  { id: 'training', order: 6, label: { en: 'Certifications', de: 'Zertifikate' }, showInHeader: true },
  { id: 'events', order: 7, label: { en: 'Events', de: 'Events' }, showInHeader: true },
  { id: 'achievements', order: 8, label: { en: 'Achievements', de: 'Erfolge' }, showInHeader: true },
  { id: 'blog', order: 9, label: { en: 'Blog', de: 'Blog' }, showInHeader: true },
  { id: 'contact', order: 10, label: { en: 'Connect', de: 'Kontakt' }, showInHeader: true },
] as const satisfies readonly SectionDefinition[];

export type SectionId = typeof definitions[number]['id'];

export function validateSections<T extends SectionDefinition>(sections: readonly T[]): readonly T[] {
  const ids = new Set<string>();
  const ordered = [...sections].sort((a, b) => a.order - b.order);
  if (ordered[0]?.id !== 'home' || ordered[0].showInHeader) {
    throw new Error('navigation.ts: Home must be first and linked by the brand.');
  }
  for (const [index, section] of ordered.entries()) {
    if (!/^[a-z][a-z0-9-]*$/.test(section.id) || ids.has(section.id)) {
      throw new Error('navigation.ts: section IDs must be unique lowercase URL slugs.');
    }
    if (section.order !== index) throw new Error('navigation.ts: section orders must be consecutive integers from 0.');
    if (!section.label?.en?.trim() || !section.label?.de?.trim()) {
      throw new Error(`navigation.ts: ${section.id} requires English and German labels.`);
    }
    if (typeof section.showInHeader !== 'boolean') throw new Error('navigation.ts: showInHeader must be a boolean.');
    ids.add(section.id);
  }
  return ordered;
}

export const sections = validateSections(definitions);
export const headerSections = sections.filter(({ showInHeader }) => showInHeader);

export function sectionHref(id: SectionId) {
  if (!sections.some((section) => section.id === id)) throw new Error('Navigation link references an unregistered section.');
  return '#' + id;
}

export const sectionNumber = (order: number) => String(order).padStart(2, '0');

export function navigationCopy(language: Language) {
  return language === 'de' ? {
    header: 'Hauptnavigation', menu: 'Menü', home: 'Kuldeep Singh — Startseite',
    explore: 'Entdecken', sidebar: 'Seitennavigation', sections: 'Abschnitte',
    progress: 'Scrollfortschritt', remaining: 'Noch ', next: 'Als Nächstes',
    final: 'Letzter Abschnitt', back: 'Zurück nach oben', passed: 'Vorheriger Abschnitt',
    upcoming: 'Kommender Abschnitt', position: (value: number) => `${value}% gescrollt, noch ${100 - value}%`,
  } : {
    header: 'Navigation', menu: 'Menu', home: 'Kuldeep Singh — Home',
    explore: 'Explore', sidebar: 'Page navigator', sections: 'Sections',
    progress: 'Page scroll progress', remaining: 'Remaining: ', next: 'Up next',
    final: 'Final section', back: 'Back to top', passed: 'Passed section',
    upcoming: 'Upcoming section', position: (value: number) => `${value}% scrolled, ${100 - value}% remaining`,
  };
}
