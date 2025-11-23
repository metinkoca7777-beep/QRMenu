export const i18nConfig = {
  locales: ['tr', 'en', 'ru', 'ar', 'es', 'it'],
  defaultLocale: 'en'
};

export type Locale = (typeof i18nConfig.locales)[number];
