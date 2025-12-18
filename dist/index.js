import path from "node:path";
import { PostsService } from "./core/service.js";
import { I18nResolver } from "./i18n/index.js";
/**
 * Creates a blog engine instance
 */
export function createBlogEngine(config) {
    const resolvedConfig = {
        ...config,
        contentDir: path.resolve(config.contentDir),
        publicAssetsDir: config.publicAssetsDir
            ? path.resolve(config.publicAssetsDir)
            : undefined,
    };
    const serviceOptions = {
        contentDir: resolvedConfig.contentDir,
        schema: resolvedConfig.schema,
        plugins: resolvedConfig.plugins,
        cache: resolvedConfig.cache,
        publicAssetsDir: resolvedConfig.publicAssetsDir,
    };
    const posts = new PostsService(serviceOptions);
    let i18n;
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
//# sourceMappingURL=index.js.map