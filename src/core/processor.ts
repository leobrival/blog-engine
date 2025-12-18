import fs from "node:fs/promises";
import path from "node:path";
import type { z } from "zod";
import { readMdxFile, extractSlug, findContentFile } from "./reader.js";
import type { BlogEnginePlugin, PluginContext } from "../plugins/types.js";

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
export async function processArticle<T>(
	articleDir: string,
	dirName: string,
	options: ProcessorOptions<T>
): Promise<ProcessedArticle<T> | null> {
	const filePath = await findContentFile(articleDir);
	if (!filePath) {
		console.warn(`No content file found in ${dirName}`);
		return null;
	}

	try {
		const { frontmatter, content } = await readMdxFile<T>(filePath);
		const slug = extractSlug(dirName);

		let result: ProcessedArticle<T> = {
			frontmatter,
			content,
			slug,
			dirName,
			filePath,
		};

		// Run plugins
		if (options.plugins) {
			const context: PluginContext = {
				content,
				frontmatter: frontmatter as Record<string, unknown>,
				slug,
				dirName,
				filePath,
			};

			for (const plugin of options.plugins) {
				if (plugin.processArticle) {
					const pluginResult = await plugin.processArticle(context);
					result = {
						...result,
						frontmatter: {
							...result.frontmatter,
							...pluginResult,
						} as T,
					};
				}
			}
		}

		// Copy assets if configured
		if (options.publicAssetsDir) {
			await copyAssetsToPublic(
				articleDir,
				path.join(options.publicAssetsDir, dirName),
				options.imageExtensions
			);
		}

		return result;
	} catch (error) {
		console.error(`Error processing article ${dirName}:`, error);
		return null;
	}
}

/**
 * Processes all articles in a content directory
 */
export async function processAllArticles<T>(
	options: ProcessorOptions<T>
): Promise<ProcessedArticle<T>[]> {
	const articles: ProcessedArticle<T>[] = [];

	try {
		const entries = await fs.readdir(options.contentDir, { withFileTypes: true });

		for (const entry of entries) {
			if (!entry.isDirectory()) continue;
			if (entry.name.startsWith(".")) continue;

			const articleDir = path.join(options.contentDir, entry.name);
			const article = await processArticle<T>(articleDir, entry.name, options);

			if (article) {
				articles.push(article);
			}
		}
	} catch (error) {
		console.error("Error reading content directory:", error);
	}

	return articles;
}

/**
 * Copies assets to public directory
 */
async function copyAssetsToPublic(
	sourceDir: string,
	destDir: string,
	extensions: string[] = [".webp", ".png", ".jpg", ".jpeg", ".gif", ".svg"]
): Promise<void> {
	try {
		await fs.mkdir(destDir, { recursive: true });
		const files = await fs.readdir(sourceDir);

		for (const file of files) {
			const ext = path.extname(file).toLowerCase();
			if (extensions.includes(ext)) {
				await fs.copyFile(
					path.join(sourceDir, file),
					path.join(destDir, file)
				);
			}
		}
	} catch (error) {
		console.warn(`Failed to copy assets:`, error);
	}
}
