import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import './globals.css';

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

export const metadata: Metadata = {
  title: `Ramadhan | Earth Observation and GeoAI`,
  description: `Portfolio of Ramadhan (ramiqcom): Earth observation and GeoAI for forests and floods. Projects, research papers and tutorials.`,
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F6F7F2' },
    { media: '(prefers-color-scheme: dark)', color: '#0E1714' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
