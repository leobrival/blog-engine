import type { PluginFactory } from "./types.js";
export interface TocOptions {
    maxDepth?: number;
    minDepth?: number;
}
export interface TocItem {
    id: string;
    text: string;
    level: number;
    children: TocItem[];
}
/**
 * Table of contents plugin factory
 */
export declare const tocPlugin: PluginFactory<TocOptions>;
//# sourceMappingURL=toc.d.ts.map