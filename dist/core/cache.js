/**
 * Simple in-memory cache
 */
export class MemoryCache {
    cache = new Map();
    ttl;
    enabled;
    constructor(options = {}) {
        this.ttl = options.ttl ?? 60 * 1000; // 1 minute default
        this.enabled = options.enabled ?? true;
    }
    get(key) {
        if (!this.enabled)
            return null;
        const entry = this.cache.get(key);
        if (!entry)
            return null;
        const now = Date.now();
        if (now - entry.timestamp > this.ttl) {
            this.cache.delete(key);
            return null;
        }
        return entry.data;
    }
    set(key, data) {
        if (!this.enabled)
            return;
        this.cache.set(key, {
            data,
            timestamp: Date.now(),
        });
    }
    clear() {
        this.cache.clear();
    }
    delete(key) {
        return this.cache.delete(key);
    }
    has(key) {
        const entry = this.cache.get(key);
        if (!entry)
            return false;
        const now = Date.now();
        if (now - entry.timestamp > this.ttl) {
            this.cache.delete(key);
            return false;
        }
        return true;
    }
}
//# sourceMappingURL=cache.js.map