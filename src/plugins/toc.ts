import type { BlogEnginePlugin, PluginContext, PluginFactory } from "./types.js";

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
 * Generates slug from heading text
 */
function slugify(text: string): string {
	return text
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/(^-|-$)/g, "");
}

/**
 * Extracts headings from markdown content
 */
function extractHeadings(
	content: string,
	minDepth: number,
	maxDepth: number
): TocItem[] {
	const headingRegex = /^(#{1,6})\s+(.+)$/gm;
	const headings: TocItem[] = [];
	let match: RegExpExecArray | null;

	while ((match = headingRegex.exec(content)) !== null) {
		const level = match[1].length;
		const text = match[2].trim();

		if (level >= minDepth && level <= maxDepth) {
			headings.push({
				id: slugify(text),
				text,
				level,
				children: [],
			});
		}
	}

	return headings;
}

/**
 * Builds nested TOC structure
 */
function buildNestedToc(flatHeadings: TocItem[]): TocItem[] {
	const root: TocItem[] = [];
	const stack: TocItem[] = [];

	for (const heading of flatHeadings) {
		const item = { ...heading, children: [] };

		// Find parent
		while (stack.length > 0 && stack[stack.length - 1].level >= item.level) {
			stack.pop();
		}

		if (stack.length === 0) {
			root.push(item);
		} else {
			stack[stack.length - 1].children.push(item);
		}

		stack.push(item);
	}

	return root;
}

/**
 * Table of contents plugin factory
 */
export const tocPlugin: PluginFactory<TocOptions> = (options = {}) => {
	const { maxDepth = 3, minDepth = 2 } = options;

	return {
		name: "toc",
		processArticle: (context: PluginContext) => {
			const flatHeadings = extractHeadings(context.content, minDepth, maxDepth);
			const toc = buildNestedToc(flatHeadings);

			return {
				toc,
				headingCount: flatHeadings.length,
			};
		},
	};
};
