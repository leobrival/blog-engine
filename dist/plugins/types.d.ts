export interface PluginContext {
    content: string;
    frontmatter: Record<string, unknown>;
    slug: string;
    dirName: string;
    filePath: string;
}
export interface BlogEnginePlugin {
    name: string;
    processArticle?: (context: PluginContext) => Promise<Record<string, unknown>> | Record<string, unknown>;
    onInit?: () => Promise<void> | void;
    onComplete?: () => Promise<void> | void;
}
export type PluginFactory<T = unknown> = (options?: T) => BlogEnginePlugin;
//# sourceMappingURL=types.d.ts.map