import type { I18nConfig } from "./types.js";

/**
 * Common i18n presets
 */
export const i18nPresets = {
	/** French and English */
	frEn: {
		locales: ["fr", "en"],
		defaultLocale: "fr",
		strategy: "folder",
	} as I18nConfig,

	/** English only */
	enOnly: {
		locales: ["en"],
		defaultLocale: "en",
		strategy: "folder",
	} as I18nConfig,

	/** European languages */
	european: {
		locales: ["en", "fr", "de", "es", "it"],
		defaultLocale: "en",
		strategy: "folder",
	} as I18nConfig,

	/** Global */
	global: {
		locales: ["en", "fr", "es", "de", "zh", "ja", "ko", "pt", "ar"],
		defaultLocale: "en",
		strategy: "folder",
	} as I18nConfig,
} as const;

export type I18nPreset = keyof typeof i18nPresets;

/**
 * Creates a custom i18n config
 */
export function createI18nConfig(
	locales: string[],
	defaultLocale: string,
	strategy: "folder" | "suffix" = "folder"
): I18nConfig {
	if (!locales.includes(defaultLocale)) {
		throw new Error(`Default locale "${defaultLocale}" must be in locales array`);
	}

	return {
		locales,
		defaultLocale,
		strategy,
	};
}
