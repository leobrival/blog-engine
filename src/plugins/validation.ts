import type { BlogEnginePlugin, PluginContext, PluginFactory } from "./types.js";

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
export const validationPlugin: PluginFactory<ValidationOptions> = (options = {}) => {
	const {
		minWordCount = 300,
		maxWordCount = 10000,
		requireImage = false,
		requireDescription = true,
		maxTitleLength = 60,
		maxDescriptionLength = 160,
	} = options;

	return {
		name: "validation",
		processArticle: (context: PluginContext) => {
			const warnings: string[] = [];
			const errors: string[] = [];
			const { frontmatter, content, dirName } = context;

			// Word count validation
			const wordCount = content.split(/\s+/).filter(Boolean).length;
			if (wordCount < minWordCount) {
				warnings.push(
					`Article "${dirName}" has ${wordCount} words (minimum: ${minWordCount})`
				);
			}
			if (wordCount > maxWordCount) {
				warnings.push(
					`Article "${dirName}" has ${wordCount} words (maximum: ${maxWordCount})`
				);
			}

			// Title length
			const title = frontmatter.title as string;
			if (title && title.length > maxTitleLength) {
				warnings.push(
					`Title is ${title.length} chars (recommended max: ${maxTitleLength})`
				);
			}

			// Description
			const description = frontmatter.description as string;
			if (requireDescription && !description) {
				errors.push("Description is required");
			}
			if (description && description.length > maxDescriptionLength) {
				warnings.push(
					`Description is ${description.length} chars (recommended max: ${maxDescriptionLength})`
				);
			}

			// Image requirement
			if (requireImage && !frontmatter.image) {
				warnings.push("Image is recommended but missing");
			}

			const valid = errors.length === 0;

			if (warnings.length > 0) {
				console.warn(`Validation warnings for ${dirName}:`, warnings);
			}
			if (errors.length > 0) {
				console.error(`Validation errors for ${dirName}:`, errors);
			}

			return {
				validation: {
					valid,
					warnings,
					errors,
					wordCount,
				},
			};
		},
	};
};
