import type { ProcessedArticle } from "../core/processor.js";

/**
 * Sorts articles by date (most recent first)
 */
export function sortByDate<T extends Record<string, unknown>>(
	articles: ProcessedArticle<T>[]
): ProcessedArticle<T>[] {
	return [...articles].sort((a, b) => {
		const dateA = new Date(a.frontmatter.date as string).getTime();
		const dateB = new Date(b.frontmatter.date as string).getTime();
		return dateB - dateA;
	});
}

/**
 * Sorts articles by title alphabetically
 */
export function sortByTitle<T extends Record<string, unknown>>(
	articles: ProcessedArticle<T>[]
): ProcessedArticle<T>[] {
	return [...articles].sort((a, b) => {
		const titleA = (a.frontmatter.title as string) || "";
		const titleB = (b.frontmatter.title as string) || "";
		return titleA.localeCompare(titleB);
	});
}

/**
 * Groups articles by a field
 */
export function groupBy<T extends Record<string, unknown>>(
	articles: ProcessedArticle<T>[],
	field: keyof T
): Record<string, ProcessedArticle<T>[]> {
	const groups: Record<string, ProcessedArticle<T>[]> = {};

	for (const article of articles) {
		const value = String(article.frontmatter[field] ?? "unknown");
		if (!groups[value]) groups[value] = [];
		groups[value].push(article);
	}

	return groups;
}

/**
 * Paginates articles
 */
export function paginate<T>(
	items: T[],
	page: number,
	perPage: number
): { items: T[]; total: number; totalPages: number; page: number } {
	const total = items.length;
	const totalPages = Math.ceil(total / perPage);
	const start = (page - 1) * perPage;
	const paginatedItems = items.slice(start, start + perPage);

	return {
		items: paginatedItems,
		total,
		totalPages,
		page,
	};
}
