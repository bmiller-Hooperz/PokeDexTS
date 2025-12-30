export type CacheEntry<T> = {
    createdAt: number;
    val: T
}


export class Cache {
  #cache = new Map<string, CacheEntry<any>>();
  #reapIntervalId: NodeJS.Timeout | undefined = undefined;
  #interval: number;

  constructor(interval: number) {
    this.#interval = interval
    this.#startReapLoop()
  }

  add<T>(key: string, val: T) {
    
      const CachedEntry: CacheEntry<T> = {
        createdAt: Date.now(),
        val : val
      }
      this.#cache.set(key, CachedEntry)
  }

  get<T>(key: string): T | undefined {
      return this.#cache.get(key)?.val;
  }

  #reap() {
    const now = Date.now()
    for (const [key, entry] of this.#cache) {
      if (now - entry.createdAt >this.#interval) {
        this.#cache.delete(key);
      }
    }
  }

  #startReapLoop() {
    const id = setInterval(() => {
      this.#reap();
    }, this.#interval);

    this.#reapIntervalId = id;
  }

  stopReapLoop()
  {
    clearInterval(this.#reapIntervalId)

    this.#reapIntervalId = undefined;
  }
}