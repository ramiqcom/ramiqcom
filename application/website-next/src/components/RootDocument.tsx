import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import type { Locale } from '@/i18n/types';
import { alternates, getUi } from '@/i18n/ui';
import '@/app/globals.css';

// Brand type: IBM Plex Sans for text, IBM Plex Mono for data. Self-hosted by
// next/font at build time.
const sans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});
const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export function siteMetadata(locale: Locale): Metadata {
  const t = getUi(locale);
  return {
    metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternates(locale),
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F6F7F2' },
    { media: '(prefers-color-scheme: dark)', color: '#0E1714' },
  ],
};

/**
 * The <html> of every page. Each language has its own root layout (app/(en)
 * and app/[lang]) so that <html lang> matches the page.
 */
export default function RootDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
