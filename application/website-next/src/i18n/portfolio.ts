import { KLHK_CLASSES, profile as enProfile, projects as enProjects, type Project } from '@/data/portfolio';
import idText from './content/id';
import nlText from './content/nl';
import type { Locale, PortfolioText } from './types';

const TEXT: Partial<Record<Locale, PortfolioText>> = { nl: nlText, id: idText };

export type Profile = typeof enProfile;

/** The profile in a language. English is the source; the others replace its text. */
export function getProfile(locale: Locale): Profile {
  const text = TEXT[locale];
  if (!text) return enProfile;
  return { ...enProfile, ...text.profile };
}

function translateProject(project: Project, text: PortfolioText): Project {
  const t = text.projects[project.slug];
  if (!t) return project;
  const map = project.map && t.map ? { ...project.map } : project.map;
  if (map && t.map) {
    map.title = t.map.title;
    map.caption = t.map.caption;
    const legend = map.legend;
    if (legend.type === 'categorical') {
      const labels = legend.items === KLHK_CLASSES ? text.klhkClasses : t.map.legendLabels;
      map.legend = {
        ...legend,
        title: t.map.legendTitle,
        items: legend.items.map((item, i) => ({ ...item, label: labels?.[i] ?? item.label })),
      };
    } else {
      map.legend = {
        ...legend,
        title: t.map.legendTitle,
        min: t.map.legendMin ?? legend.min,
        max: t.map.legendMax ?? legend.max,
      };
    }
  }
  return {
    ...project,
    title: t.title,
    description: t.description,
    tags: t.tags,
    about: t.about,
    method: t.method,
    data: project.data.map((source, i) => ({ ...source, ...t.data[i] })),
    map,
  };
}

/** Every project in a language. */
export function getProjects(locale: Locale): Project[] {
  const text = TEXT[locale];
  return text ? enProjects.map((project) => translateProject(project, text)) : enProjects;
}

export function getProject(locale: Locale, slug: string): Project | undefined {
  return getProjects(locale).find((project) => project.slug === slug);
}
