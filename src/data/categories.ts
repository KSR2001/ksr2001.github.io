import { cats } from './portfolio.js';
import type { BilingualText } from './portfolio-documents';

type Category = { id: string; title: BilingualText };
const category = (id: string, en: string, de: string): Category => ({ id, title: { en, de } });
const technical = (id: string) => {
  const match = cats.find((entry) => entry.id === id);
  if (!match) throw new Error('Unknown technical category: ' + id);
  return match;
};

export const allCategory = category('all', 'All', 'Alle');

export const filterGroups = {
  projects: cats,
  research: [...cats, category('published', 'Published Papers', 'Veröffentlichte Fachartikel')],
  training: [...cats,
    category('business', 'Business Development & Management', 'Geschäftsentwicklung & Management'),
    category('languages', 'Languages', 'Sprachen'),
  ],
  events: [technical('cyber'), technical('space'),
    category('defence', 'Defence & Security', 'Verteidigung & Sicherheit'),
    category('emerging', 'AI & Emerging Technologies', 'KI & neue Technologien'),
    technical('gis'), technical('twin'),
    category('open-source', 'Software Engineering & Open Source', 'Softwareentwicklung & Open Source'),
  ],
  achievements: [
    category('academic', 'Academic Excellence', 'Akademische Exzellenz'),
    category('scholarships', 'Scholarships & Fellowships', 'Stipendien & Förderprogramme'),
    category('awards', 'Awards & Honours', 'Auszeichnungen & Ehrungen'),
    category('leadership', 'Leadership', 'Führung & Engagement'),
    category('innovation', 'Research & Innovation', 'Forschung & Innovation'),
  ],
  blog: [...cats,
    category('insights', 'Research & Academic Insights', 'Forschung & akademische Einblicke'),
    category('career', 'Career & Professional Development', 'Karriere & berufliche Entwicklung'),
  ],
} satisfies Record<string, readonly Category[]>;

export function matchesCategory(categories: readonly string[], active: string) {
  return active === allCategory.id || categories.includes(active);
}
