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
export class MemoryCache<T> {
	private cache: Map<string, CacheEntry<T>> = new Map();
	private ttl: number;
	private enabled: boolean;

	constructor(options: CacheOptions = {}) {
		this.ttl = options.ttl ?? 60 * 1000; // 1 minute default
		this.enabled = options.enabled ?? true;
	}

	get(key: string): T | null {
		if (!this.enabled) return null;

		const entry = this.cache.get(key);
		if (!entry) return null;

		const now = Date.now();
		if (now - entry.timestamp > this.ttl) {
			this.cache.delete(key);
			return null;
		}

		return entry.data;
	}

	set(key: string, data: T): void {
		if (!this.enabled) return;

		this.cache.set(key, {
			data,
			timestamp: Date.now(),
		});
	}

	clear(): void {
		this.cache.clear();
	}

	delete(key: string): boolean {
		return this.cache.delete(key);
	}

	has(key: string): boolean {
		const entry = this.cache.get(key);
		if (!entry) return false;

		const now = Date.now();
		if (now - entry.timestamp > this.ttl) {
			this.cache.delete(key);
			return false;
		}

		return true;
	}
}
