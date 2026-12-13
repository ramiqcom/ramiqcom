export const LOCALES = ['en', 'nl', 'id'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

/** Translated text of one project. Arrays follow the order of the English project in src/data/portfolio.ts. */
export type ProjectText = {
  title: string;
  description: string;
  tags: string[];
  about: string[];
  method: string[];
  /** One entry per data source, same order as the English `data`. */
  data: { name: string; provider: string }[];
  map?: {
    title: string;
    caption: string;
    legendTitle: string;
    /** Categorical legends: one label per item, same order. Projects whose legend is KLHK_CLASSES leave this out. */
    legendLabels?: string[];
    /** Continuous legends: only when the English min or max is a word, such as '100 or more' or 'Latest'. */
    legendMin?: string;
    legendMax?: string;
  };
};

/** Every translated text of the portfolio for one language. */
export type PortfolioText = {
  profile: {
    role: string;
    location: string;
    summary: string;
    about: string[];
    skills: string[];
  };
  /** The 22 KLHK land cover classes, same order as KLHK_CLASSES. */
  klhkClasses: string[];
  projects: Record<string, ProjectText>;
};
