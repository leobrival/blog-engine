import { z } from "zod";
/**
 * Base Author schema - extensible
 */
export declare const BaseAuthorSchema: z.ZodObject<{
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
}>;
export type BaseAuthor = z.infer<typeof BaseAuthorSchema>;
/**
 * Base Article schema - extensible
 */
export declare const BaseArticleSchema: z.ZodObject<{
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
export type BaseArticle = z.infer<typeof BaseArticleSchema>;
export declare const BaseFrontmatterSchema: z.ZodObject<Omit<{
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
}, "content" | "slug" | "dirName" | "timeToRead">, "strip", z.ZodTypeAny, {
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
    category?: string | undefined;
    updateDate?: string | undefined;
    image?: string | undefined;
    imageAlt?: string | undefined;
    canonicalUrl?: string | undefined;
    product?: string | undefined;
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
    published?: boolean | undefined;
    isFeatured?: boolean | undefined;
    category?: string | undefined;
    updateDate?: string | undefined;
    image?: string | undefined;
    imageAlt?: string | undefined;
    canonicalUrl?: string | undefined;
    product?: string | undefined;
}>;
export type BaseFrontmatter = z.infer<typeof BaseFrontmatterSchema>;
//# sourceMappingURL=base.d.ts.map