/**
 * Formats a date string for display
 */
export declare function formatDate(dateString: string, locale?: string): string;
/**
 * Formats a date as relative time
 */
export declare function formatRelativeDate(dateString: string): string;
/**
 * Generates a slug from text
 */
export declare function slugify(text: string): string;
/**
 * Builds image path for article
 */
export declare function buildImagePath(image: string | undefined, dirName: string, assetsPath?: string): string;
/**
 * Extracts excerpt from content
 */
export declare function extractExcerpt(content: string, maxLength?: number): string;
//# sourceMappingURL=metadata.d.ts.map