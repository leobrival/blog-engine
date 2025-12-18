import { z } from "zod";
/**
 * Minimal preset - only essential fields
 */
export declare const MinimalArticleSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodString;
    date: z.ZodString;
    published: z.ZodDefault<z.ZodBoolean>;
    content: z.ZodOptional<z.ZodString>;
    slug: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    published: boolean;
    title: string;
    description: string;
    date: string;
    content?: string | undefined;
    slug?: string | undefined;
}, {
    title: string;
    description: string;
    date: string;
    content?: string | undefined;
    published?: boolean | undefined;
    slug?: string | undefined;
}>;
export type MinimalArticle = z.infer<typeof MinimalArticleSchema>;
/**
 * Standard preset - common blog fields
 */
export declare const StandardArticleSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodString;
    date: z.ZodString;
    published: z.ZodDefault<z.ZodBoolean>;
    tags: z.ZodArray<z.ZodString, "many">;
    author: z.ZodUnion<[z.ZodString, z.ZodObject<{
        name: z.ZodString;
        role: z.ZodOptional<z.ZodString>;
        bio: z.ZodOptional<z.ZodString>;
        imageUrl: z.ZodOptional<z.ZodString>;
        isPublic: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        isPublic: boolean;
        role?: string | undefined;
        bio?: string | undefined;
        imageUrl?: string | undefined;
    }, {
        name: string;
        role?: string | undefined;
        bio?: string | undefined;
        imageUrl?: string | undefined;
        isPublic?: boolean | undefined;
    }>]>;
    updateDate: z.ZodOptional<z.ZodString>;
    image: z.ZodOptional<z.ZodString>;
    imageAlt: z.ZodOptional<z.ZodString>;
    canonicalUrl: z.ZodOptional<z.ZodString>;
    isFeatured: z.ZodDefault<z.ZodBoolean>;
    category: z.ZodOptional<z.ZodString>;
    product: z.ZodOptional<z.ZodString>;
    slug: z.ZodOptional<z.ZodString>;
    content: z.ZodOptional<z.ZodString>;
    dirName: z.ZodOptional<z.ZodString>;
    timeToRead: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    published: boolean;
    isFeatured: boolean;
    tags: string[];
    title: string;
    description: string;
    date: string;
    author: string | {
        name: string;
        isPublic: boolean;
        role?: string | undefined;
        bio?: string | undefined;
        imageUrl?: string | undefined;
    };
    content?: string | undefined;
    category?: string | undefined;
    updateDate?: string | undefined;
    image?: string | undefined;
    imageAlt?: string | undefined;
    canonicalUrl?: string | undefined;
    product?: string | undefined;
    slug?: string | undefined;
    dirName?: string | undefined;
    timeToRead?: number | undefined;
}, {
    tags: string[];
    title: string;
    description: string;
    date: string;
    author: string | {
        name: string;
        role?: string | undefined;
        bio?: string | undefined;
        imageUrl?: string | undefined;
        isPublic?: boolean | undefined;
    };
    content?: string | undefined;
    published?: boolean | undefined;
    isFeatured?: boolean | undefined;
    category?: string | undefined;
    updateDate?: string | undefined;
    image?: string | undefined;
    imageAlt?: string | undefined;
    canonicalUrl?: string | undefined;
    product?: string | undefined;
    slug?: string | undefined;
    dirName?: string | undefined;
    timeToRead?: number | undefined;
}>;
export type StandardArticle = z.infer<typeof StandardArticleSchema>;
/**
 * Full preset - all fields including SEO
 */
export declare const FullArticleSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodString;
    date: z.ZodString;
    published: z.ZodDefault<z.ZodBoolean>;
    tags: z.ZodArray<z.ZodString, "many">;
    author: z.ZodUnion<[z.ZodString, z.ZodObject<{
        name: z.ZodString;
        role: z.ZodOptional<z.ZodString>;
        bio: z.ZodOptional<z.ZodString>;
        imageUrl: z.ZodOptional<z.ZodString>;
        isPublic: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        isPublic: boolean;
        role?: string | undefined;
        bio?: string | undefined;
        imageUrl?: string | undefined;
    }, {
        name: string;
        role?: string | undefined;
        bio?: string | undefined;
        imageUrl?: string | undefined;
        isPublic?: boolean | undefined;
    }>]>;
    updateDate: z.ZodOptional<z.ZodString>;
    image: z.ZodOptional<z.ZodString>;
    imageAlt: z.ZodOptional<z.ZodString>;
    canonicalUrl: z.ZodOptional<z.ZodString>;
    isFeatured: z.ZodDefault<z.ZodBoolean>;
    category: z.ZodOptional<z.ZodString>;
    product: z.ZodOptional<z.ZodString>;
    slug: z.ZodOptional<z.ZodString>;
    content: z.ZodOptional<z.ZodString>;
    dirName: z.ZodOptional<z.ZodString>;
    timeToRead: z.ZodOptional<z.ZodNumber>;
} & {
    seoTitle: z.ZodOptional<z.ZodString>;
    seoDescription: z.ZodOptional<z.ZodString>;
    seoKeywords: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    ogImage: z.ZodOptional<z.ZodString>;
    twitterCard: z.ZodOptional<z.ZodEnum<["summary", "summary_large_image"]>>;
    noIndex: z.ZodDefault<z.ZodBoolean>;
    structuredData: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strip", z.ZodTypeAny, {
    published: boolean;
    isFeatured: boolean;
    tags: string[];
    title: string;
    description: string;
    date: string;
    author: string | {
        name: string;
        isPublic: boolean;
        role?: string | undefined;
        bio?: string | undefined;
        imageUrl?: string | undefined;
    };
    noIndex: boolean;
    content?: string | undefined;
    category?: string | undefined;
    updateDate?: string | undefined;
    image?: string | undefined;
    imageAlt?: string | undefined;
    canonicalUrl?: string | undefined;
    product?: string | undefined;
    slug?: string | undefined;
    dirName?: string | undefined;
    timeToRead?: number | undefined;
    seoTitle?: string | undefined;
    seoDescription?: string | undefined;
    seoKeywords?: string[] | undefined;
    ogImage?: string | undefined;
    twitterCard?: "summary" | "summary_large_image" | undefined;
    structuredData?: Record<string, unknown> | undefined;
}, {
    tags: string[];
    title: string;
    description: string;
    date: string;
    author: string | {
        name: string;
        role?: string | undefined;
        bio?: string | undefined;
        imageUrl?: string | undefined;
        isPublic?: boolean | undefined;
    };
    content?: string | undefined;
    published?: boolean | undefined;
    isFeatured?: boolean | undefined;
    category?: string | undefined;
    updateDate?: string | undefined;
    image?: string | undefined;
    imageAlt?: string | undefined;
    canonicalUrl?: string | undefined;
    product?: string | undefined;
    slug?: string | undefined;
    dirName?: string | undefined;
    timeToRead?: number | undefined;
    seoTitle?: string | undefined;
    seoDescription?: string | undefined;
    seoKeywords?: string[] | undefined;
    ogImage?: string | undefined;
    twitterCard?: "summary" | "summary_large_image" | undefined;
    noIndex?: boolean | undefined;
    structuredData?: Record<string, unknown> | undefined;
}>;
export type FullArticle = z.infer<typeof FullArticleSchema>;
/**
 * Presets map
 */
export declare const schemaPresets: {
    readonly minimal: z.ZodObject<{
        title: z.ZodString;
        description: z.ZodString;
        date: z.ZodString;
        published: z.ZodDefault<z.ZodBoolean>;
        content: z.ZodOptional<z.ZodString>;
        slug: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        published: boolean;
        title: string;
        description: string;
        date: string;
        content?: string | undefined;
        slug?: string | undefined;
    }, {
        title: string;
        description: string;
        date: string;
        content?: string | undefined;
        published?: boolean | undefined;
        slug?: string | undefined;
    }>;
    readonly standard: z.ZodObject<{
        title: z.ZodString;
        description: z.ZodString;
        date: z.ZodString;
        published: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString, "many">;
        author: z.ZodUnion<[z.ZodString, z.ZodObject<{
            name: z.ZodString;
            role: z.ZodOptional<z.ZodString>;
            bio: z.ZodOptional<z.ZodString>;
            imageUrl: z.ZodOptional<z.ZodString>;
            isPublic: z.ZodDefault<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            isPublic: boolean;
            role?: string | undefined;
            bio?: string | undefined;
            imageUrl?: string | undefined;
        }, {
            name: string;
            role?: string | undefined;
            bio?: string | undefined;
            imageUrl?: string | undefined;
            isPublic?: boolean | undefined;
        }>]>;
        updateDate: z.ZodOptional<z.ZodString>;
        image: z.ZodOptional<z.ZodString>;
        imageAlt: z.ZodOptional<z.ZodString>;
        canonicalUrl: z.ZodOptional<z.ZodString>;
        isFeatured: z.ZodDefault<z.ZodBoolean>;
        category: z.ZodOptional<z.ZodString>;
        product: z.ZodOptional<z.ZodString>;
        slug: z.ZodOptional<z.ZodString>;
        content: z.ZodOptional<z.ZodString>;
        dirName: z.ZodOptional<z.ZodString>;
        timeToRead: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        published: boolean;
        isFeatured: boolean;
        tags: string[];
        title: string;
        description: string;
        date: string;
        author: string | {
            name: string;
            isPublic: boolean;
            role?: string | undefined;
            bio?: string | undefined;
            imageUrl?: string | undefined;
        };
        content?: string | undefined;
        category?: string | undefined;
        updateDate?: string | undefined;
        image?: string | undefined;
        imageAlt?: string | undefined;
        canonicalUrl?: string | undefined;
        product?: string | undefined;
        slug?: string | undefined;
        dirName?: string | undefined;
        timeToRead?: number | undefined;
    }, {
        tags: string[];
        title: string;
        description: string;
        date: string;
        author: string | {
            name: string;
            role?: string | undefined;
            bio?: string | undefined;
            imageUrl?: string | undefined;
            isPublic?: boolean | undefined;
        };
        content?: string | undefined;
        published?: boolean | undefined;
        isFeatured?: boolean | undefined;
        category?: string | undefined;
        updateDate?: string | undefined;
        image?: string | undefined;
        imageAlt?: string | undefined;
        canonicalUrl?: string | undefined;
        product?: string | undefined;
        slug?: string | undefined;
        dirName?: string | undefined;
        timeToRead?: number | undefined;
    }>;
    readonly full: z.ZodObject<{
        title: z.ZodString;
        description: z.ZodString;
        date: z.ZodString;
        published: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString, "many">;
        author: z.ZodUnion<[z.ZodString, z.ZodObject<{
            name: z.ZodString;
            role: z.ZodOptional<z.ZodString>;
            bio: z.ZodOptional<z.ZodString>;
            imageUrl: z.ZodOptional<z.ZodString>;
            isPublic: z.ZodDefault<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            isPublic: boolean;
            role?: string | undefined;
            bio?: string | undefined;
            imageUrl?: string | undefined;
        }, {
            name: string;
            role?: string | undefined;
            bio?: string | undefined;
            imageUrl?: string | undefined;
            isPublic?: boolean | undefined;
        }>]>;
        updateDate: z.ZodOptional<z.ZodString>;
        image: z.ZodOptional<z.ZodString>;
        imageAlt: z.ZodOptional<z.ZodString>;
        canonicalUrl: z.ZodOptional<z.ZodString>;
        isFeatured: z.ZodDefault<z.ZodBoolean>;
        category: z.ZodOptional<z.ZodString>;
        product: z.ZodOptional<z.ZodString>;
        slug: z.ZodOptional<z.ZodString>;
        content: z.ZodOptional<z.ZodString>;
        dirName: z.ZodOptional<z.ZodString>;
        timeToRead: z.ZodOptional<z.ZodNumber>;
    } & {
        seoTitle: z.ZodOptional<z.ZodString>;
        seoDescription: z.ZodOptional<z.ZodString>;
        seoKeywords: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        ogImage: z.ZodOptional<z.ZodString>;
        twitterCard: z.ZodOptional<z.ZodEnum<["summary", "summary_large_image"]>>;
        noIndex: z.ZodDefault<z.ZodBoolean>;
        structuredData: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, "strip", z.ZodTypeAny, {
        published: boolean;
        isFeatured: boolean;
        tags: string[];
        title: string;
        description: string;
        date: string;
        author: string | {
            name: string;
            isPublic: boolean;
            role?: string | undefined;
            bio?: string | undefined;
            imageUrl?: string | undefined;
        };
        noIndex: boolean;
        content?: string | undefined;
        category?: string | undefined;
        updateDate?: string | undefined;
        image?: string | undefined;
        imageAlt?: string | undefined;
        canonicalUrl?: string | undefined;
        product?: string | undefined;
        slug?: string | undefined;
        dirName?: string | undefined;
        timeToRead?: number | undefined;
        seoTitle?: string | undefined;
        seoDescription?: string | undefined;
        seoKeywords?: string[] | undefined;
        ogImage?: string | undefined;
        twitterCard?: "summary" | "summary_large_image" | undefined;
        structuredData?: Record<string, unknown> | undefined;
    }, {
        tags: string[];
        title: string;
        description: string;
        date: string;
        author: string | {
            name: string;
            role?: string | undefined;
            bio?: string | undefined;
            imageUrl?: string | undefined;
            isPublic?: boolean | undefined;
        };
        content?: string | undefined;
        published?: boolean | undefined;
        isFeatured?: boolean | undefined;
        category?: string | undefined;
        updateDate?: string | undefined;
        image?: string | undefined;
        imageAlt?: string | undefined;
        canonicalUrl?: string | undefined;
        product?: string | undefined;
        slug?: string | undefined;
        dirName?: string | undefined;
        timeToRead?: number | undefined;
        seoTitle?: string | undefined;
        seoDescription?: string | undefined;
        seoKeywords?: string[] | undefined;
        ogImage?: string | undefined;
        twitterCard?: "summary" | "summary_large_image" | undefined;
        noIndex?: boolean | undefined;
        structuredData?: Record<string, unknown> | undefined;
    }>;
};
export type SchemaPreset = keyof typeof schemaPresets;
//# sourceMappingURL=presets.d.ts.map