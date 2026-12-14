import type { MetadataRoute } from 'next';
import { projects } from '@/data/portfolio';
import { LOCALES } from '@/i18n/types';
import { localePath } from '@/i18n/ui';
import { SITE_URL } from '@/lib/site';

/** Every page in every language, each linked to its translations, so search engines show the right one. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', ...projects.map((project) => `/projects/${project.slug}`)];
  const now = new Date();
  return paths.flatMap((path) => {
    const languages = Object.fromEntries(LOCALES.map((locale) => [locale, `${SITE_URL}${localePath(locale, path)}`]));
    return LOCALES.map((locale) => ({
      url: `${SITE_URL}${localePath(locale, path)}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : 0.7,
      alternates: { languages: { ...languages, 'x-default': languages.en } },
    }));
  });
}
