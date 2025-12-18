export interface CacheOptions {
    ttl?: number;
    enabled?: boolean;
}
export interface CacheEntry<T> {
    data: T;
    timestamp: number;
}
/**
 * Simple in-memory cache
 */
export declare class MemoryCache<T> {
    private cache;
    private ttl;
    private enabled;
    constructor(options?: CacheOptions);
    get(key: string): T | null;
    set(key: string, data: T): void;
    clear(): void;
    delete(key: string): boolean;
    has(key: string): boolean;
}
//# sourceMappingURL=cache.d.ts.map