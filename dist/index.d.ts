import type { z } from "zod";
import { PostsService } from "./core/service.js";
import { I18nResolver, type I18nConfig } from "./i18n/index.js";
import type { BlogEnginePlugin } from "./plugins/types.js";
import { BaseArticleSchema } from "./schemas/base.js";
export interface BlogEngineConfig<T extends Record<string, unknown> = z.infer<typeof BaseArticleSchema>> {
    contentDir: string;
    schema?: z.ZodSchema<T>;
    plugins?: BlogEnginePlugin[];
    i18n?: I18nConfig;
    cache?: {
        enabled?: boolean;
        ttl?: number;
    };
    publicAssetsDir?: string;
}
export interface BlogEngine<T extends Record<string, unknown>> {
    posts: PostsService<T>;
    i18n?: I18nResolver;
    config: BlogEngineConfig<T>;
}
/**
 * Creates a blog engine instance
 */
export declare function createBlogEngine<T extends Record<string, unknown> = z.infer<typeof BaseArticleSchema>>(config: BlogEngineConfig<T>): BlogEngine<T>;
export * from "./schemas/index.js";
export * from "./core/index.js";
export * from "./i18n/index.js";
export * from "./plugins/index.js";
export * from "./utils/index.js";
//# sourceMappingURL=index.d.ts.map