import type { BlogEnginePlugin, PluginContext, PluginFactory } from "./types.js";

export interface ReadingTimeOptions {
	wordsPerMinute?: number;
	imageReadTime?: number;
	language?: string;
}

const WPM_BY_LANGUAGE: Record<string, number> = {
	en: 200,
	fr: 195,
	es: 218,
	de: 179,
	it: 188,
	pt: 181,
	zh: 158,
	ja: 193,
	ko: 162,
	ar: 138,
};

/**
 * Counts images in content
 */
function countImages(content: string): number {
	const markdown = (content.match(/!\[.*?\]\(.*?\)/g) || []).length;
	const html = (content.match(/<img\s/gi) || []).length;
	const mdx = (content.match(/<Image\s/gi) || []).length;
	return markdown + html + mdx;
}

/**
 * Calculates reading time
 */
function calculateReadingTime(
	content: string,
	imageCount: number,
	options: ReadingTimeOptions
): number {
	const { wordsPerMinute = 200, imageReadTime = 12 } = options;

	// Count words
	const words = content.split(/\s+/).filter(Boolean).length;

	// Calculate base reading time
	const textTime = words / wordsPerMinute;

	// Add image viewing time (decreasing for each subsequent image)
	let imageTime = 0;
	for (let i = 0; i < imageCount; i++) {
		imageTime += Math.max(3, imageReadTime - i);
	}

	// Total time in minutes
	const totalMinutes = textTime + imageTime / 60;

	return Math.ceil(totalMinutes);
}

/**
 * Reading time plugin factory
 */
export const readingTimePlugin: PluginFactory<ReadingTimeOptions> = (
	options = {}
) => {
	const {
		wordsPerMinute = 200,
		imageReadTime = 12,
		language = "en",
	} = options;

	const wpm = WPM_BY_LANGUAGE[language] ?? wordsPerMinute;

	return {
		name: "reading-time",
		processArticle: (context: PluginContext) => {
			const imageCount = countImages(context.content);
			const timeToRead = calculateReadingTime(context.content, imageCount, {
				wordsPerMinute: wpm,
				imageReadTime,
			});

			return {
				timeToRead,
				wordCount: context.content.split(/\s+/).filter(Boolean).length,
				imageCount,
			};
		},
	};
};
