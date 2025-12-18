import type { PluginFactory } from "./types.js";
export interface ValidationOptions {
    minWordCount?: number;
    maxWordCount?: number;
    requireImage?: boolean;
    requireDescription?: boolean;
    maxTitleLength?: number;
    maxDescriptionLength?: number;
}
export interface ValidationResult {
    valid: boolean;
    warnings: string[];
    errors: string[];
}
/**
 * Content validation plugin factory
 */
export declare const validationPlugin: PluginFactory<ValidationOptions>;
//# sourceMappingURL=validation.d.ts.map