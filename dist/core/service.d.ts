import type { z } from "zod";
import { type ProcessedArticle } from "./processor.js";
import { type CacheOptions } from "./cache.js";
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
export declare class PostsService<T extends Record<string, unknown>> {
    private options;
    private cache;
    constructor(options: ServiceOptions<T>);
    /**
     * Gets all articles
     */
    getAll(): Promise<ProcessedArticle<T>[]>;
    /**
     * Gets published articles
     */
    getPublished(): Promise<ProcessedArticle<T>[]>;
    /**
     * Gets article by slug
     */
    getBySlug(slug: string): Promise<ProcessedArticle<T> | null>;
    /**
     * Gets featured articles
     */
    getFeatured(limit?: number): Promise<ProcessedArticle<T>[]>;
    /**
     * Gets related articles by tags
     */
    getRelated(currentSlug: string, limit?: number): Promise<ProcessedArticle<T>[]>;
    /**
     * Gets articles by tag
     */
    getByTag(tag: string): Promise<ProcessedArticle<T>[]>;
    /**
     * Gets all unique tags
     */
    getAllTags(): Promise<string[]>;
    /**
     * Filters articles
     */
    filter(filters: ArticleFilters): Promise<ProcessedArticle<T>[]>;
    /**
     * Clears cache
     */
    clearCache(): void;
}
//# sourceMappingURL=service.d.ts.map