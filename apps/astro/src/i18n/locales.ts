export const languages = {
  en: 'English',
  ja: '日本語',
  es: 'Español',
  'zh-hans': '简体中文',
} as const;

export type Locale = keyof typeof languages;

export const locales = Object.keys(languages) as [Locale, ...Locale[]];
export const defaultLocale: Locale = 'en';
export const defaultContentLocales: Locale[] = ['en', 'ja'];

export function languageTag(locale: Locale): string {
  return Intl.getCanonicalLocales(locale)[0];
}
