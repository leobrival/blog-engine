import type { I18nConfig, Locale, LocalizedContent } from "./types.js";
export interface I18nResolverOptions {
    config: I18nConfig;
    contentDir: string;
}
/**
 * Resolves localized content paths
 */
export declare class I18nResolver {
    private config;
    private contentDir;
    constructor(options: I18nResolverOptions);
    /**
     * Gets the file path for a locale using the configured strategy
     */
    getLocalePath(slug: string, locale: Locale): string;
    /**
     * Gets the fallback path (default locale)
     */
    getDefaultPath(slug: string): string;
    /**
     * Checks if a localized version exists
     */
    hasLocale(slug: string, locale: Locale): Promise<boolean>;
    /**
     * Gets available locales for an article
     */
    getAvailableLocales(slug: string): Promise<Locale[]>;
    /**
     * Resolves content for a specific locale with fallback
     */
    resolveContent<T>(slug: string, locale: Locale): Promise<LocalizedContent<T> | null>;
    /**
     * Gets all content directories based on strategy
     */
    getAllContentDirs(): Promise<string[]>;
}
/**
 * Creates an i18n resolver
 */
export declare function createI18nResolver(options: I18nResolverOptions): I18nResolver;
//# sourceMappingURL=resolver.d.ts.map