import type { z } from "zod";
export interface ReadMdxResult<T> {
    frontmatter: T;
    content: string;
    raw: string;
}
export interface ReaderOptions {
    encoding?: BufferEncoding;
}
/**
 * Reads and parses an MDX/MD file
 */
export declare function readMdxFile<T = Record<string, unknown>>(filePath: string, options?: ReaderOptions): Promise<ReadMdxResult<T>>;
/**
 * Validates frontmatter against a Zod schema
 */
export declare function validateFrontmatter<T>(frontmatter: unknown, schema: z.ZodSchema<T>): {
    success: true;
    data: T;
} | {
    success: false;
    errors: z.ZodError;
};
/**
 * Reads MDX file and validates frontmatter
 */
export declare function readAndValidateMdx<T>(filePath: string, schema: z.ZodSchema<T>, options?: ReaderOptions): Promise<ReadMdxResult<T> & {
    valid: boolean;
    errors?: z.ZodError;
}>;
/**
 * Extracts slug from directory name
 */
export declare function extractSlug(dirName: string): string;
/**
 * Finds content file in directory (index.mdx or index.md)
 */
export declare function findContentFile(dirPath: string): Promise<string | null>;
//# sourceMappingURL=reader.d.ts.map