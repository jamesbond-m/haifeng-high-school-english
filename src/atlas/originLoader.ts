import type { WordOrigin } from "./wordOrigins";

// Shared promises deduplicate cards and preserve successful reads for this visit.
export function createOriginLoader(
  index: Record<string, string>,
  base: string,
  fetcher: typeof fetch = fetch,
) {
  const cache = new Map<string, Promise<WordOrigin>>();
  const resolved = new Map<string, WordOrigin>();
  return {
    peek(word: string) {
      return resolved.get(word.toLowerCase());
    },
    has(word: string) {
      return Object.hasOwn(index, word.toLowerCase());
    },
    load(word: string): Promise<WordOrigin | null> {
      const key = word.toLowerCase();
      if (!Object.hasOwn(index, key)) return Promise.resolve(null);
      const cached = cache.get(key);
      if (cached) return cached;
      const pending = Promise.resolve()
        .then(async () => {
          const response = await fetcher(`${base}${index[key]}`);
          if (!response.ok) throw new Error("Word origin request failed");
          const lesson = (await response.json()) as WordOrigin;
          resolved.set(key, lesson);
          return lesson;
        })
        .catch((error) => {
          cache.delete(key);
          throw error;
        });
      cache.set(key, pending);
      return pending;
    },
  };
}
