import fs from "node:fs/promises";
import path from "node:path";
import { readMdxFile } from "../core/reader.js";
/**
 * Resolves localized content paths
 */
export class I18nResolver {
    config;
    contentDir;
    constructor(options) {
        this.config = options.config;
        this.contentDir = options.contentDir;
    }
    /**
     * Gets the file path for a locale using the configured strategy
     */
    getLocalePath(slug, locale) {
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
    getDefaultPath(slug) {
        return this.getLocalePath(slug, this.config.defaultLocale);
    }
    /**
     * Checks if a localized version exists
     */
    async hasLocale(slug, locale) {
        const filePath = this.getLocalePath(slug, locale);
        try {
            await fs.access(filePath);
            return true;
        }
        catch {
            return false;
        }
    }
    /**
     * Gets available locales for an article
     */
    async getAvailableLocales(slug) {
        const available = [];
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
    async resolveContent(slug, locale) {
        // Try requested locale
        if (await this.hasLocale(slug, locale)) {
            const filePath = this.getLocalePath(slug, locale);
            const { frontmatter, content } = await readMdxFile(filePath);
            return {
                locale,
                content: { ...frontmatter, content },
                isDefault: locale === this.config.defaultLocale,
            };
        }
        // Fallback to default locale
        if (locale !== this.config.defaultLocale) {
            if (await this.hasLocale(slug, this.config.defaultLocale)) {
                const filePath = this.getDefaultPath(slug);
                const { frontmatter, content } = await readMdxFile(filePath);
                return {
                    locale: this.config.defaultLocale,
                    content: { ...frontmatter, content },
                    isDefault: true,
                };
            }
        }
        return null;
    }
    /**
     * Gets all content directories based on strategy
     */
    async getAllContentDirs() {
        if (this.config.strategy === "folder") {
            // Return locale folders
            return this.config.locales.map((locale) => path.join(this.contentDir, locale));
        }
        // Single content dir for suffix strategy
        return [this.contentDir];
    }
}
/**
 * Creates an i18n resolver
 */
export function createI18nResolver(options) {
    return new I18nResolver(options);
}
//# sourceMappingURL=resolver.js.map