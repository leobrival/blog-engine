import fs from "node:fs/promises";
import path from "node:path";
import type { I18nConfig, I18nStrategy, Locale, LocalizedContent } from "./types.js";
import { readMdxFile } from "../core/reader.js";

export interface I18nResolverOptions {
	config: I18nConfig;
	contentDir: string;
}

/**
 * Resolves localized content paths
 */
export class I18nResolver {
	private config: I18nConfig;
	private contentDir: string;

	constructor(options: I18nResolverOptions) {
		this.config = options.config;
		this.contentDir = options.contentDir;
	}

	/**
	 * Gets the file path for a locale using the configured strategy
	 */
	getLocalePath(slug: string, locale: Locale): string {
		if (this.config.strategy === "folder") {
			return path.join(this.contentDir, locale, slug, "index.mdx");
		}
		// suffix strategy
		const suffix = locale === this.config.defaultLocale ? "" : `.${locale}`;
		return path.join(this.contentDir, slug, `index${suffix}.mdx`);
	}

	/**
	 * Gets the fallback path (default locale)
	 */
	getDefaultPath(slug: string): string {
		return this.getLocalePath(slug, this.config.defaultLocale);
	}

	/**
	 * Checks if a localized version exists
	 */
	async hasLocale(slug: string, locale: Locale): Promise<boolean> {
		const filePath = this.getLocalePath(slug, locale);
		try {
			await fs.access(filePath);
			return true;
		} catch {
			return false;
		}
	}

	/**
	 * Gets available locales for an article
	 */
	async getAvailableLocales(slug: string): Promise<Locale[]> {
		const available: Locale[] = [];

		for (const locale of this.config.locales) {
			if (await this.hasLocale(slug, locale)) {
				available.push(locale);
			}
		}

		return available;
	}

	/**
	 * Resolves content for a specific locale with fallback
	 */
	async resolveContent<T>(
		slug: string,
		locale: Locale
	): Promise<LocalizedContent<T> | null> {
		// Try requested locale
		if (await this.hasLocale(slug, locale)) {
			const filePath = this.getLocalePath(slug, locale);
			const { frontmatter, content } = await readMdxFile<T>(filePath);
			return {
				locale,
				content: { ...frontmatter, content } as T,
				isDefault: locale === this.config.defaultLocale,
			};
		}

		// Fallback to default locale
		if (locale !== this.config.defaultLocale) {
			if (await this.hasLocale(slug, this.config.defaultLocale)) {
				const filePath = this.getDefaultPath(slug);
				const { frontmatter, content } = await readMdxFile<T>(filePath);
				return {
					locale: this.config.defaultLocale,
					content: { ...frontmatter, content } as T,
					isDefault: true,
				};
			}
		}

		return null;
	}

	/**
	 * Gets all content directories based on strategy
	 */
	async getAllContentDirs(): Promise<string[]> {
		if (this.config.strategy === "folder") {
			// Return locale folders
			return this.config.locales.map((locale) =>
				path.join(this.contentDir, locale)
			);
		}
		// Single content dir for suffix strategy
		return [this.contentDir];
	}
}

/**
 * Creates an i18n resolver
 */
export function createI18nResolver(options: I18nResolverOptions): I18nResolver {
	return new I18nResolver(options);
}
