import { z } from "zod";
import { BaseArticleSchema, BaseAuthorSchema } from "./base.js";
/**
 * Extends the base article schema with additional fields
 */
export function extendArticleSchema(additionalFields) {
    return BaseArticleSchema.extend(additionalFields);
}
/**
 * Extends the base author schema with additional fields
 */
export function extendAuthorSchema(additionalFields) {
    return BaseAuthorSchema.extend(additionalFields);
}
/**
 * Creates a minimal article schema with only specified fields
 */
export function pickArticleFields(keys) {
    const shape = BaseArticleSchema.shape;
    const picked = {};
    for (const key of keys) {
        if (key in shape) {
            picked[key] = shape[key];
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
export function createArticleSchema(shape) {
    return z.object(shape);
}
//# sourceMappingURL=helpers.js.map