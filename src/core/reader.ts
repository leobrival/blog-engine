import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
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
export async function readMdxFile<T = Record<string, unknown>>(
	filePath: string,
	options: ReaderOptions = {}
): Promise<ReadMdxResult<T>> {
	const { encoding = "utf-8" } = options;
	const raw = await fs.readFile(filePath, encoding);
	const { data, content } = matter(raw);

	return {
		frontmatter: data as T,
		content: content.trim(),
		raw,
	};
}

/**
 * Validates frontmatter against a Zod schema
 */
export function validateFrontmatter<T>(
	frontmatter: unknown,
	schema: z.ZodSchema<T>
): { success: true; data: T } | { success: false; errors: z.ZodError } {
	const result = schema.safeParse(frontmatter);
	if (result.success) {
		return { success: true, data: result.data };
	}
	return { success: false, errors: result.error };
}

/**
 * Reads MDX file and validates frontmatter
 */
export async function readAndValidateMdx<T>(
	filePath: string,
	schema: z.ZodSchema<T>,
	options: ReaderOptions = {}
): Promise<ReadMdxResult<T> & { valid: boolean; errors?: z.ZodError }> {
	const result = await readMdxFile<T>(filePath, options);
	const validation = validateFrontmatter(result.frontmatter, schema);

	if (validation.success) {
		return {
			...result,
			frontmatter: validation.data,
			valid: true,
		};
	}

	return {
		...result,
		valid: false,
		errors: validation.errors,
	};
}

/**
 * Extracts slug from directory name
 */
export function extractSlug(dirName: string): string {
	return dirName.replace(/^\d+-/, "");
}

/**
 * Finds content file in directory (index.mdx or index.md)
 */
export async function findContentFile(dirPath: string): Promise<string | null> {
	const extensions = [".mdx", ".md"];
	
	for (const ext of extensions) {
		const filePath = path.join(dirPath, `index${ext}`);
		try {
			await fs.access(filePath);
			return filePath;
		} catch {
			continue;
		}
	}
	
	return null;
}
