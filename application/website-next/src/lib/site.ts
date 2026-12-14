/**
 * Public origin of the site, for canonical and hreflang links, the sitemap and robots.txt.
 * Pages are prerendered at build time, where the Cloud Run SITE_URL variable is not set,
 * so the production domain is the fallback.
 */
export const SITE_URL = (process.env.SITE_URL || 'https://ramiqcom.xyz').replace(/\/$/, '');
