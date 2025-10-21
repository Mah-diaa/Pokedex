export type CacheEntry<T> = {
  createdAt: number;
  val: T;
};

export class Cache {
  #cache = new Map<string, CacheEntry<any>>();
  #reapIntervalId: NodeJS.Timeout | undefined = undefined;
  #interval: number;

  constructor(interval: number) {
    this.#interval = interval;
    this.#startReapLoop();
  }

  stopReapLoop() {
    clearInterval(this.#reapIntervalId);
    this.#reapIntervalId = undefined;
  }

  #reap() {
    for (const [key, value] of this.#cache) {
      if (Date.now() - this.#interval > value.createdAt) {
        this.#cache.delete(key);
      }
    }
  }
  #startReapLoop() {
    this.#reapIntervalId = setInterval(this.#reap.bind(this), this.#interval);
  }

  add<T>(key: string, val: T) {
    const toAdd: CacheEntry<T> = {
      createdAt: Date.now(),
      val: val,
    };

    this.#cache.set(key, toAdd);
  }

  get<T>(key: string): CacheEntry<T> | undefined {
    if (this.#cache.has(key)) {
      return this.#cache.get(key);
    }
    return undefined;
  }
}
