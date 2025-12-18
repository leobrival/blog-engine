/**
 * Formats a date string for display
 */
export function formatDate(dateString, locale = "en-US") {
    const date = new Date(dateString);
    return date.toLocaleDateString(locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}
/**
 * Formats a date as relative time
 */
export function formatRelativeDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0)
        return "Today";
    if (days === 1)
        return "Yesterday";
    if (days < 7)
        return days + " days ago";
    if (days < 30)
        return Math.floor(days / 7) + " weeks ago";
    if (days < 365)
        return Math.floor(days / 30) + " months ago";
    return Math.floor(days / 365) + " years ago";
}
/**
 * Generates a slug from text
 */
export function slugify(text) {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
}
/**
 * Builds image path for article
 */
export function buildImagePath(image, dirName, assetsPath = "/content-assets") {
    if (!image)
        return "/placeholder.webp";
    if (image.startsWith("/") || image.startsWith("http"))
        return image;
    const cleanImage = image.startsWith("./") ? image.slice(2) : image;
    return assetsPath + "/" + dirName + "/" + cleanImage;
}
/**
 * Extracts excerpt from content
 */
export function extractExcerpt(content, maxLength = 160) {
    const plainText = content
        .replace(/^#+\s+.+$/gm, "")
        .replace(/!\[.*?\]\(.*?\)/g, "")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/[*_~`]/g, "")
        .replace(/\n+/g, " ")
        .trim();
    if (plainText.length <= maxLength)
        return plainText;
    return plainText.slice(0, maxLength).trim() + "...";
}
//# sourceMappingURL=metadata.js.map