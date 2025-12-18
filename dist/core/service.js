import path from "node:path";
import { processAllArticles } from "./processor.js";
import { MemoryCache } from "./cache.js";
/**
 * Blog posts service with caching
 */
export class PostsService {
    options;
    cache;
    constructor(options) {
        this.options = {
            ...options,
            contentDir: path.resolve(options.contentDir),
        };
        this.cache = new MemoryCache(options.cache);
    }
    /**
     * Gets all articles
     */
    async getAll() {
        const cached = this.cache.get("all");
        if (cached)
            return cached;
        const articles = await processAllArticles({
            contentDir: this.options.contentDir,
            schema: this.options.schema,
            plugins: this.options.plugins,
            publicAssetsDir: this.options.publicAssetsDir,
        });
        this.cache.set("all", articles);
        return articles;
    }
    /**
     * Gets published articles
     */
    async getPublished() {
        const articles = await this.getAll();
        return articles.filter((a) => a.frontmatter.published === true);
    }
    /**
     * Gets article by slug
     */
    async getBySlug(slug) {
        const articles = await this.getAll();
        return articles.find((a) => a.slug === slug) ?? null;
    }
    /**
     * Gets featured articles
     */
    async getFeatured(limit = 3) {
        const articles = await this.getPublished();
        return articles
            .filter((a) => a.frontmatter.isFeatured === true)
            .slice(0, limit);
    }
    /**
     * Gets related articles by tags
     */
    async getRelated(currentSlug, limit = 4) {
        const articles = await this.getPublished();
        const current = articles.find((a) => a.slug === currentSlug);
        if (!current)
            return articles.slice(0, limit);
        const currentTags = new Set(current.frontmatter.tags ?? []);
        const scored = articles
            .filter((a) => a.slug !== currentSlug)
            .map((article) => {
            const tags = article.frontmatter.tags ?? [];
            const overlap = tags.filter((tag) => currentTags.has(tag)).length;
            return { article, score: overlap };
        })
            .sort((a, b) => b.score - a.score);
        return scored.slice(0, limit).map((s) => s.article);
    }
    /**
     * Gets articles by tag
     */
    async getByTag(tag) {
        const articles = await this.getPublished();
        return articles.filter((a) => {
            const tags = a.frontmatter.tags ?? [];
            return tags.some((t) => t.toLowerCase() === tag.toLowerCase());
        });
    }
    /**
     * Gets all unique tags
     */
    async getAllTags() {
        const articles = await this.getPublished();
        const tags = new Set();
        for (const article of articles) {
            const articleTags = article.frontmatter.tags ?? [];
            for (const tag of articleTags) {
                tags.add(tag);
            }
        }
        return Array.from(tags).sort();
    }
    /**
     * Filters articles
     */
    async filter(filters) {
        let articles = await this.getAll();
        if (filters.published !== undefined) {
            articles = articles.filter((a) => a.frontmatter.published === filters.published);
        }
        if (filters.featured !== undefined) {
            articles = articles.filter((a) => a.frontmatter.isFeatured === filters.featured);
        }
        if (filters.category) {
            articles = articles.filter((a) => a.frontmatter.category === filters.category);
        }
        if (filters.tags && filters.tags.length > 0) {
            const filterTags = new Set(filters.tags.map((t) => t.toLowerCase()));
            articles = articles.filter((a) => {
                const tags = a.frontmatter.tags ?? [];
                return tags.some((t) => filterTags.has(t.toLowerCase()));
            });
        }
        return articles;
    }
    /**
     * Clears cache
     */
    clearCache() {
        this.cache.clear();
    }
}
//# sourceMappingURL=service.js.map