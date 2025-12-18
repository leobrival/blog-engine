/**
 * Sorts articles by date (most recent first)
 */
export function sortByDate(articles) {
    return [...articles].sort((a, b) => {
        const dateA = new Date(a.frontmatter.date).getTime();
        const dateB = new Date(b.frontmatter.date).getTime();
        return dateB - dateA;
    });
}
/**
 * Sorts articles by title alphabetically
 */
export function sortByTitle(articles) {
    return [...articles].sort((a, b) => {
        const titleA = a.frontmatter.title || "";
        const titleB = b.frontmatter.title || "";
        return titleA.localeCompare(titleB);
    });
}
/**
 * Groups articles by a field
 */
export function groupBy(articles, field) {
    const groups = {};
    for (const article of articles) {
        const value = String(article.frontmatter[field] ?? "unknown");
        if (!groups[value])
            groups[value] = [];
        groups[value].push(article);
    }
    return groups;
}
/**
 * Paginates articles
 */
export function paginate(items, page, perPage) {
    const total = items.length;
    const totalPages = Math.ceil(total / perPage);
    const start = (page - 1) * perPage;
    const paginatedItems = items.slice(start, start + perPage);
    return {
        items: paginatedItems,
        total,
        totalPages,
        page,
    };
}
//# sourceMappingURL=sorting.js.map