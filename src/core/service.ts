import path from "node:path";
import type { z } from "zod";
import { processAllArticles, type ProcessedArticle } from "./processor.js";
import { MemoryCache, type CacheOptions } from "./cache.js";
import type { BlogEnginePlugin } from "../plugins/types.js";

export interface ServiceOptions<T> {
	contentDir: string;
	schema?: z.ZodSchema<T>;
	plugins?: BlogEnginePlugin[];
	cache?: CacheOptions;
	publicAssetsDir?: string;
}

export interface ArticleFilters {
	published?: boolean;
	tags?: string[];
	category?: string;
	featured?: boolean;
}

/**
 * Blog posts service with caching
 */
export class PostsService<T extends Record<string, unknown>> {
	private options: ServiceOptions<T>;
	private cache: MemoryCache<ProcessedArticle<T>[]>;

	constructor(options: ServiceOptions<T>) {
		this.options = {
			...options,
			contentDir: path.resolve(options.contentDir),
		};
		this.cache = new MemoryCache(options.cache);
	}

	/**
	 * Gets all articles
	 */
	async getAll(): Promise<ProcessedArticle<T>[]> {
		const cached = this.cache.get("all");
		if (cached) return cached;

		const articles = await processAllArticles<T>({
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
	async getPublished(): Promise<ProcessedArticle<T>[]> {
		const articles = await this.getAll();
		return articles.filter(
			(a) => (a.frontmatter as Record<string, unknown>).published === true
		);
	}

	/**
	 * Gets article by slug
	 */
	async getBySlug(slug: string): Promise<ProcessedArticle<T> | null> {
		const articles = await this.getAll();
		return articles.find((a) => a.slug === slug) ?? null;
	}

	/**
	 * Gets featured articles
	 */
	async getFeatured(limit = 3): Promise<ProcessedArticle<T>[]> {
		const articles = await this.getPublished();
		return articles
			.filter((a) => (a.frontmatter as Record<string, unknown>).isFeatured === true)
			.slice(0, limit);
	}

	/**
	 * Gets related articles by tags
	 */
	async getRelated(currentSlug: string, limit = 4): Promise<ProcessedArticle<T>[]> {
		const articles = await this.getPublished();
		const current = articles.find((a) => a.slug === currentSlug);
		if (!current) return articles.slice(0, limit);

		const currentTags = new Set(
			(current.frontmatter as Record<string, unknown>).tags as string[] ?? []
		);

		const scored = articles
			.filter((a) => a.slug !== currentSlug)
			.map((article) => {
				const tags = (article.frontmatter as Record<string, unknown>).tags as string[] ?? [];
				const overlap = tags.filter((tag) => currentTags.has(tag)).length;
				return { article, score: overlap };
			})
			.sort((a, b) => b.score - a.score);

		return scored.slice(0, limit).map((s) => s.article);
	}

	/**
	 * Gets articles by tag
	 */
	async getByTag(tag: string): Promise<ProcessedArticle<T>[]> {
		const articles = await this.getPublished();
		return articles.filter((a) => {
			const tags = (a.frontmatter as Record<string, unknown>).tags as string[] ?? [];
			return tags.some((t) => t.toLowerCase() === tag.toLowerCase());
		});
	}

	/**
	 * Gets all unique tags
	 */
	async getAllTags(): Promise<string[]> {
		const articles = await this.getPublished();
		const tags = new Set<string>();

		for (const article of articles) {
			const articleTags = (article.frontmatter as Record<string, unknown>).tags as string[] ?? [];
			for (const tag of articleTags) {
				tags.add(tag);
			}
		}

		return Array.from(tags).sort();
	}

	/**
	 * Filters articles
	 */
	async filter(filters: ArticleFilters): Promise<ProcessedArticle<T>[]> {
		let articles = await this.getAll();

		if (filters.published !== undefined) {
			articles = articles.filter(
				(a) => (a.frontmatter as Record<string, unknown>).published === filters.published
			);
		}

		if (filters.featured !== undefined) {
			articles = articles.filter(
				(a) => (a.frontmatter as Record<string, unknown>).isFeatured === filters.featured
			);
		}

		if (filters.category) {
			articles = articles.filter(
				(a) => (a.frontmatter as Record<string, unknown>).category === filters.category
			);
		}

		if (filters.tags && filters.tags.length > 0) {
			const filterTags = new Set(filters.tags.map((t) => t.toLowerCase()));
			articles = articles.filter((a) => {
				const tags = (a.frontmatter as Record<string, unknown>).tags as string[] ?? [];
				return tags.some((t) => filterTags.has(t.toLowerCase()));
			});
		}

		return articles;
	}

	/**
	 * Clears cache
	 */
	clearCache(): void {
		this.cache.clear();
	}
}
