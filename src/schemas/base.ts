import { z } from "zod";

/**
 * Base Author schema - extensible
 */
export const BaseAuthorSchema = z.object({
	name: z.string().min(1, "Author name is required"),
	role: z.string().optional(),
	bio: z.string().optional(),
	imageUrl: z.string().optional(),
	isPublic: z.boolean().default(true),
});

export type BaseAuthor = z.infer<typeof BaseAuthorSchema>;

/**
 * Base Article schema - extensible
 */
export const BaseArticleSchema = z.object({
	title: z.string().min(1, "Title is required"),
	description: z.string().min(1, "Description is required"),
	date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD format"),
	published: z.boolean().default(false),
	tags: z.array(z.string()).min(1, "At least one tag is required"),
	author: z.union([z.string(), BaseAuthorSchema]),
	updateDate: z.string().optional(),
	image: z.string().optional(),
	imageAlt: z.string().optional(),
	canonicalUrl: z.string().url().optional(),
	isFeatured: z.boolean().default(false),
	category: z.string().optional(),
	product: z.string().optional(),
	slug: z.string().optional(),
	content: z.string().optional(),
	dirName: z.string().optional(),
	timeToRead: z.number().optional(),
});

export type BaseArticle = z.infer<typeof BaseArticleSchema>;

export const BaseFrontmatterSchema = BaseArticleSchema.omit({
	slug: true,
	content: true,
	dirName: true,
	timeToRead: true,
});

export type BaseFrontmatter = z.infer<typeof BaseFrontmatterSchema>;
