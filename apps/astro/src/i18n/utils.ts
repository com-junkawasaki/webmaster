import { MessageFormat } from 'messageformat';
import { defaultContentLocales, defaultLocale, languageTag, languages, type Locale } from './locales';
import { ui, type MessageKey } from './ui';

type LocalizedText = string | (Partial<Record<Locale, string>> & { en: string });
type ContentAvailability = { locales?: Locale[] };

export function getLocaleFromUrl(url: URL): Locale {
  const [, locale] = url.pathname.split('/');
  return Object.hasOwn(languages, locale) ? locale as Locale : defaultLocale;
}

export function useTranslations(locale: Locale) {
  return function t(key: MessageKey, values?: Record<string, unknown>): string {
    return new MessageFormat(languageTag(locale), ui[locale][key]).format(values, (error) => {
      throw new Error(`Could not format ${locale} message "${key}"`, { cause: error });
    });
  };
}

export function getLocalizedPath(path: string, locale: Locale): string {
  return `/${locale}${path}`;
}

export function getLocalizedLinks(url: URL, available: readonly Locale[]) {
  const path = (url.pathname.split('/').slice(2).join('/') || '').replace(/\/$/, '');
  const suffix = path ? `/${path}/` : '/';
  return available.map((locale) => ({
    locale,
    lang: languageTag(locale),
    label: languages[locale],
    href: getLocalizedPath(suffix, locale),
  }));
}

export function getContentLocales(data: ContentAvailability): readonly Locale[] {
  return data.locales ?? defaultContentLocales;
}

export function getContentLocale(data: ContentAvailability, requested: Locale): Locale {
  const available = getContentLocales(data);
  return available.includes(requested) ? requested : available[0];
}

export function getLocalizedText(text: LocalizedText, locale: Locale): string {
  return typeof text === 'string' ? text : text[locale] ?? text.en;
}

export function getPostTitle(data: { title: LocalizedText }, locale: Locale): string {
  return getLocalizedText(data.title, locale);
}

export function getPostExcerpt(data: { excerpt: LocalizedText }, locale: Locale): string {
  return getLocalizedText(data.excerpt, locale);
}

export function formatPostDate(date: string, locale: Locale, month: 'short' | 'long') {
  return new Intl.DateTimeFormat(languageTag(locale), {
    year: 'numeric',
    month,
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date));
}
