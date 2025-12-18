/**
 * Content validation plugin factory
 */
export const validationPlugin = (options = {}) => {
    const { minWordCount = 300, maxWordCount = 10000, requireImage = false, requireDescription = true, maxTitleLength = 60, maxDescriptionLength = 160, } = options;
    return {
        name: "validation",
        processArticle: (context) => {
            const warnings = [];
            const errors = [];
            const { frontmatter, content, dirName } = context;
            // Word count validation
            const wordCount = content.split(/\s+/).filter(Boolean).length;
            if (wordCount < minWordCount) {
                warnings.push(`Article "${dirName}" has ${wordCount} words (minimum: ${minWordCount})`);
            }
            if (wordCount > maxWordCount) {
                warnings.push(`Article "${dirName}" has ${wordCount} words (maximum: ${maxWordCount})`);
            }
            // Title length
            const title = frontmatter.title;
            if (title && title.length > maxTitleLength) {
                warnings.push(`Title is ${title.length} chars (recommended max: ${maxTitleLength})`);
            }
            // Description
            const description = frontmatter.description;
            if (requireDescription && !description) {
                errors.push("Description is required");
            }
            if (description && description.length > maxDescriptionLength) {
                warnings.push(`Description is ${description.length} chars (recommended max: ${maxDescriptionLength})`);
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
//# sourceMappingURL=validation.js.map