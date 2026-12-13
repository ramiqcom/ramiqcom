import { getUi, localePath } from '@/i18n/ui';
import { LOCALES, type Locale } from '@/i18n/types';

/** Links to the same page in every language. A plain <a>: each language has its own root layout. */
export default function LanguageSwitcher({ locale, path = '/' }: { locale: Locale; path?: string }) {
  return (
    <ul className='languages' aria-label={getUi(locale).language}>
      {LOCALES.map((other) => (
        <li key={other}>
          <a
            href={localePath(other, path)}
            hrefLang={other}
            lang={other}
            title={getUi(other).languageName}
            aria-current={other === locale ? 'true' : undefined}
          >
            {other.toUpperCase()}
          </a>
        </li>
      ))}
    </ul>
  );
}
