import HomePage from '@/components/HomePage';
import type { Locale } from '@/i18n/types';

export default function Home({ params }: { params: { lang: Locale } }) {
  return <HomePage locale={params.lang} />;
}
