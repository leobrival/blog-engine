import { z } from "zod";
import { BaseArticleSchema, BaseAuthorSchema } from "./base.js";

/**
 * Extends the base article schema with additional fields
 */
export function extendArticleSchema<T extends z.ZodRawShape>(
	additionalFields: T
) {
	return BaseArticleSchema.extend(additionalFields);
}

/**
 * Extends the base author schema with additional fields
 */
export function extendAuthorSchema<T extends z.ZodRawShape>(
	additionalFields: T
) {
	return BaseAuthorSchema.extend(additionalFields);
}

/**
 * Creates a minimal article schema with only specified fields
 */
export function pickArticleFields<K extends keyof z.infer<typeof BaseArticleSchema>>(
	keys: K[]
) {
	const shape = BaseArticleSchema.shape;
	const picked: Record<string, z.ZodTypeAny> = {};
	
	for (const key of keys) {
		if (key in shape) {
			picked[key as string] = shape[key as keyof typeof shape];
		}
	}
	
	return z.object(picked);
}

/**
 * Makes all fields optional in the article schema
 */
export function makeArticlePartial() {
	return BaseArticleSchema.partial();
}

/**
 * Creates a custom article schema from scratch
 */
export function createArticleSchema<T extends z.ZodRawShape>(shape: T) {
	return z.object(shape);
}
