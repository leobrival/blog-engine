export type Locale = string;
export type I18nStrategy = "folder" | "suffix";
export interface I18nConfig {
    locales: Locale[];
    defaultLocale: Locale;
    strategy: I18nStrategy;
}
export interface LocalizedContent<T> {
    locale: Locale;
    content: T;
    isDefault: boolean;
}
export interface I18nResolverOptions {
    config: I18nConfig;
    contentDir: string;
}
/**
 * Path patterns for different strategies
 * - folder: content/{locale}/{slug}/index.mdx
 * - suffix: content/{slug}/index.{locale}.mdx
 */
export interface LocalePathPatterns {
    folder: (contentDir: string, locale: Locale, slug: string) => string;
    suffix: (contentDir: string, locale: Locale, slug: string) => string;
}
//# sourceMappingURL=types.d.ts.map