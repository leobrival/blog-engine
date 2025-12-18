import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
/**
 * Reads and parses an MDX/MD file
 */
export async function readMdxFile(filePath, options = {}) {
    const { encoding = "utf-8" } = options;
    const raw = await fs.readFile(filePath, encoding);
    const { data, content } = matter(raw);
    return {
        frontmatter: data,
        content: content.trim(),
        raw,
    };
}
/**
 * Validates frontmatter against a Zod schema
 */
export function validateFrontmatter(frontmatter, schema) {
    const result = schema.safeParse(frontmatter);
    if (result.success) {
        return { success: true, data: result.data };
    }
    return { success: false, errors: result.error };
}
/**
 * Reads MDX file and validates frontmatter
 */
export async function readAndValidateMdx(filePath, schema, options = {}) {
    const result = await readMdxFile(filePath, options);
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
export function extractSlug(dirName) {
    return dirName.replace(/^\d+-/, "");
}
/**
 * Finds content file in directory (index.mdx or index.md)
 */
export async function findContentFile(dirPath) {
    const extensions = [".mdx", ".md"];
    for (const ext of extensions) {
        const filePath = path.join(dirPath, `index${ext}`);
        try {
            await fs.access(filePath);
            return filePath;
        }
        catch {
            continue;
        }
    }
    return null;
}
//# sourceMappingURL=reader.js.map