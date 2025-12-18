import type { ProcessedArticle } from "../core/processor.js";
/**
 * Sorts articles by date (most recent first)
 */
export declare function sortByDate<T extends Record<string, unknown>>(articles: ProcessedArticle<T>[]): ProcessedArticle<T>[];
/**
 * Sorts articles by title alphabetically
 */
export declare function sortByTitle<T extends Record<string, unknown>>(articles: ProcessedArticle<T>[]): ProcessedArticle<T>[];
/**
 * Groups articles by a field
 */
export declare function groupBy<T extends Record<string, unknown>>(articles: ProcessedArticle<T>[], field: keyof T): Record<string, ProcessedArticle<T>[]>;
/**
 * Paginates articles
 */
export declare function paginate<T>(items: T[], page: number, perPage: number): {
    items: T[];
    total: number;
    totalPages: number;
    page: number;
};
//# sourceMappingURL=sorting.d.ts.map