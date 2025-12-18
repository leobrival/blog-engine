import type { I18nConfig } from "./types.js";
/**
 * Common i18n presets
 */
export declare const i18nPresets: {
    /** French and English */
    readonly frEn: I18nConfig;
    /** English only */
    readonly enOnly: I18nConfig;
    /** European languages */
    readonly european: I18nConfig;
    /** Global */
    readonly global: I18nConfig;
};
export type I18nPreset = keyof typeof i18nPresets;
/**
 * Creates a custom i18n config
 */
export declare function createI18nConfig(locales: string[], defaultLocale: string, strategy?: "folder" | "suffix"): I18nConfig;
//# sourceMappingURL=presets.d.ts.map