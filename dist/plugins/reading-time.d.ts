import type { PluginFactory } from "./types.js";
export interface ReadingTimeOptions {
    wordsPerMinute?: number;
    imageReadTime?: number;
    language?: string;
}
/**
 * Reading time plugin factory
 */
export declare const readingTimePlugin: PluginFactory<ReadingTimeOptions>;
//# sourceMappingURL=reading-time.d.ts.map