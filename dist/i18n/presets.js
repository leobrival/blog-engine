/**
 * Common i18n presets
 */
export const i18nPresets = {
    /** French and English */
    frEn: {
        locales: ["fr", "en"],
        defaultLocale: "fr",
        strategy: "folder",
    },
    /** English only */
    enOnly: {
        locales: ["en"],
        defaultLocale: "en",
        strategy: "folder",
    },
    /** European languages */
    european: {
        locales: ["en", "fr", "de", "es", "it"],
        defaultLocale: "en",
        strategy: "folder",
    },
    /** Global */
    global: {
        locales: ["en", "fr", "es", "de", "zh", "ja", "ko", "pt", "ar"],
        defaultLocale: "en",
        strategy: "folder",
    },
};
/**
 * Creates a custom i18n config
 */
export function createI18nConfig(locales, defaultLocale, strategy = "folder") {
    if (!locales.includes(defaultLocale)) {
        throw new Error(`Default locale "${defaultLocale}" must be in locales array`);
    }
    return {
        locales,
        defaultLocale,
        strategy,
    };
}
//# sourceMappingURL=presets.js.map