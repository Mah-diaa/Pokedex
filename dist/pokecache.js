export class Cache {
    #cache = new Map();
    #reapIntervalId = undefined;
    #interval;
    constructor(interval) {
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
    add(key, val) {
        const toAdd = {
            createdAt: Date.now(),
            val: val,
        };
        this.#cache.set(key, toAdd);
    }
    get(key) {
        if (this.#cache.has(key)) {
            return this.#cache.get(key);
        }
        return undefined;
    }
}
