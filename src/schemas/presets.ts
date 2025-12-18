import { z } from "zod";
import { BaseArticleSchema, BaseAuthorSchema } from "./base.js";

/**
 * Minimal preset - only essential fields
 */
export const MinimalArticleSchema = z.object({
	title: z.string().min(1),
	description: z.string().min(1),
	date: z.string(),
	published: z.boolean().default(false),
	content: z.string().optional(),
	slug: z.string().optional(),
});

export type MinimalArticle = z.infer<typeof MinimalArticleSchema>;

/**
 * Standard preset - common blog fields
 */
export const StandardArticleSchema = BaseArticleSchema;

export type StandardArticle = z.infer<typeof StandardArticleSchema>;

/**
 * Full preset - all fields including SEO
 */
export const FullArticleSchema = BaseArticleSchema.extend({
	seoTitle: z.string().max(60).optional(),
	seoDescription: z.string().max(160).optional(),
	seoKeywords: z.array(z.string()).optional(),
	ogImage: z.string().optional(),
	twitterCard: z.enum(["summary", "summary_large_image"]).optional(),
	noIndex: z.boolean().default(false),
	structuredData: z.record(z.unknown()).optional(),
});

export type FullArticle = z.infer<typeof FullArticleSchema>;

/**
 * Presets map
 */
export const schemaPresets = {
	minimal: MinimalArticleSchema,
	standard: StandardArticleSchema,
	full: FullArticleSchema,
} as const;

export type SchemaPreset = keyof typeof schemaPresets;
