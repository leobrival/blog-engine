import type { z } from "zod";
import type { BlogEnginePlugin } from "../plugins/types.js";
export interface ProcessorOptions<T> {
    contentDir: string;
    schema?: z.ZodSchema<T>;
    plugins?: BlogEnginePlugin[];
    imageExtensions?: string[];
    publicAssetsDir?: string;
}
export interface ProcessedArticle<T> {
    frontmatter: T;
    content: string;
    slug: string;
    dirName: string;
    filePath: string;
}
/**
 * Processes a single article directory
 */
export declare function processArticle<T>(articleDir: string, dirName: string, options: ProcessorOptions<T>): Promise<ProcessedArticle<T> | null>;
/**
 * Processes all articles in a content directory
 */
export declare function processAllArticles<T>(options: ProcessorOptions<T>): Promise<ProcessedArticle<T>[]>;
//# sourceMappingURL=processor.d.ts.map