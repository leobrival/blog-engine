import path from "node:path";
import type { z } from "zod";
import { PostsService, type ServiceOptions } from "./core/service.js";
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
export function createBlogEngine<T extends Record<string, unknown> = z.infer<typeof BaseArticleSchema>>(
	config: BlogEngineConfig<T>
): BlogEngine<T> {
	const resolvedConfig = {
		...config,
		contentDir: path.resolve(config.contentDir),
		publicAssetsDir: config.publicAssetsDir
			? path.resolve(config.publicAssetsDir)
			: undefined,
	};

	const serviceOptions: ServiceOptions<T> = {
		contentDir: resolvedConfig.contentDir,
		schema: resolvedConfig.schema,
		plugins: resolvedConfig.plugins,
		cache: resolvedConfig.cache,
		publicAssetsDir: resolvedConfig.publicAssetsDir,
	};

	const posts = new PostsService<T>(serviceOptions);

	let i18n: I18nResolver | undefined;
	if (resolvedConfig.i18n) {
		i18n = new I18nResolver({
			config: resolvedConfig.i18n,
			contentDir: resolvedConfig.contentDir,
		});
	}

	return {
		posts,
		i18n,
		config: resolvedConfig,
	};
}

// Re-export everything
export * from "./schemas/index.js";
export * from "./core/index.js";
export * from "./i18n/index.js";
export * from "./plugins/index.js";
export * from "./utils/index.js";
