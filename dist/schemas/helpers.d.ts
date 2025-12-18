import { z } from "zod";
import { BaseArticleSchema } from "./base.js";
/**
 * Extends the base article schema with additional fields
 */
export declare function extendArticleSchema<T extends z.ZodRawShape>(additionalFields: T): z.ZodObject<z.objectUtil.extendShape<{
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
}, T>, "strip", z.ZodTypeAny, z.objectUtil.addQuestionMarks<z.baseObjectOutputType<z.objectUtil.extendShape<{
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
}, T>>, any> extends infer T_1 ? { [k in keyof T_1]: T_1[k]; } : never, z.baseObjectInputType<z.objectUtil.extendShape<{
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
}, T>> extends infer T_2 ? { [k_1 in keyof T_2]: T_2[k_1]; } : never>;
/**
 * Extends the base author schema with additional fields
 */
export declare function extendAuthorSchema<T extends z.ZodRawShape>(additionalFields: T): z.ZodObject<z.objectUtil.extendShape<{
    name: z.ZodString;
    role: z.ZodOptional<z.ZodString>;
    bio: z.ZodOptional<z.ZodString>;
    imageUrl: z.ZodOptional<z.ZodString>;
    isPublic: z.ZodDefault<z.ZodBoolean>;
}, T>, "strip", z.ZodTypeAny, z.objectUtil.addQuestionMarks<z.baseObjectOutputType<z.objectUtil.extendShape<{
    name: z.ZodString;
    role: z.ZodOptional<z.ZodString>;
    bio: z.ZodOptional<z.ZodString>;
    imageUrl: z.ZodOptional<z.ZodString>;
    isPublic: z.ZodDefault<z.ZodBoolean>;
}, T>>, any> extends infer T_1 ? { [k in keyof T_1]: T_1[k]; } : never, z.baseObjectInputType<z.objectUtil.extendShape<{
    name: z.ZodString;
    role: z.ZodOptional<z.ZodString>;
    bio: z.ZodOptional<z.ZodString>;
    imageUrl: z.ZodOptional<z.ZodString>;
    isPublic: z.ZodDefault<z.ZodBoolean>;
}, T>> extends infer T_2 ? { [k_1 in keyof T_2]: T_2[k_1]; } : never>;
/**
 * Creates a minimal article schema with only specified fields
 */
export declare function pickArticleFields<K extends keyof z.infer<typeof BaseArticleSchema>>(keys: K[]): z.ZodObject<Record<string, z.ZodTypeAny>, "strip", z.ZodTypeAny, {
    [x: string]: any;
}, {
    [x: string]: any;
}>;
/**
 * Makes all fields optional in the article schema
 */
export declare function makeArticlePartial(): z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    date: z.ZodOptional<z.ZodString>;
    published: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    author: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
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
    }>]>>;
    updateDate: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    image: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    imageAlt: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    canonicalUrl: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    isFeatured: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    category: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    product: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    slug: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    content: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    dirName: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    timeToRead: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    content?: string | undefined;
    published?: boolean | undefined;
    isFeatured?: boolean | undefined;
    tags?: string[] | undefined;
    category?: string | undefined;
    title?: string | undefined;
    description?: string | undefined;
    date?: string | undefined;
    author?: string | {
        name: string;
        isPublic: boolean;
        role?: string | undefined;
        bio?: string | undefined;
        imageUrl?: string | undefined;
    } | undefined;
    updateDate?: string | undefined;
    image?: string | undefined;
    imageAlt?: string | undefined;
    canonicalUrl?: string | undefined;
    product?: string | undefined;
    slug?: string | undefined;
    dirName?: string | undefined;
    timeToRead?: number | undefined;
}, {
    content?: string | undefined;
    published?: boolean | undefined;
    isFeatured?: boolean | undefined;
    tags?: string[] | undefined;
    category?: string | undefined;
    title?: string | undefined;
    description?: string | undefined;
    date?: string | undefined;
    author?: string | {
        name: string;
        role?: string | undefined;
        bio?: string | undefined;
        imageUrl?: string | undefined;
        isPublic?: boolean | undefined;
    } | undefined;
    updateDate?: string | undefined;
    image?: string | undefined;
    imageAlt?: string | undefined;
    canonicalUrl?: string | undefined;
    product?: string | undefined;
    slug?: string | undefined;
    dirName?: string | undefined;
    timeToRead?: number | undefined;
}>;
/**
 * Creates a custom article schema from scratch
 */
export declare function createArticleSchema<T extends z.ZodRawShape>(shape: T): z.ZodObject<T, "strip", z.ZodTypeAny, z.objectUtil.addQuestionMarks<z.baseObjectOutputType<T>, any> extends infer T_1 ? { [k in keyof T_1]: T_1[k]; } : never, z.baseObjectInputType<T> extends infer T_2 ? { [k_1 in keyof T_2]: T_2[k_1]; } : never>;
//# sourceMappingURL=helpers.d.ts.map