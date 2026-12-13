import RootDocument, { siteMetadata } from '@/components/RootDocument';
import type { Locale } from '@/i18n/types';

type Params = { params: { lang: Locale } };

// English lives at /, so only the other languages get a prefix. Any other
// first segment is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: 'nl' }, { lang: 'id' }];
}

export { viewport } from '@/components/RootDocument';

export function generateMetadata({ params }: Params) {
  return siteMetadata(params.lang);
}

export default function LocaleLayout({ params, children }: Params & { children: React.ReactNode }) {
  return <RootDocument locale={params.lang}>{children}</RootDocument>;
}
