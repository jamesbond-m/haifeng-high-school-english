import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import type { Plugin } from "vite";
import { ROOT_LESSONS } from "../src/atlas/rootLessons";
import { WORD_ORIGINS } from "../src/atlas/wordOrigins";
import { withMemoryLesson } from "../src/atlas/memoryLessons";

// Compile authored lessons on the server, keeping their text out of the app JS.
export function wordOriginsPlugin(): Plugin {
  const included = new Set<string>(
    JSON.parse(readFileSync("public/atlas/index.json", "utf8")).words.map(
      (r: string[]) => r[1].toLowerCase(),
    ),
  );
  const index: Record<string, string> = {};
  const files = new Map<string, string>();
  for (const [word, lesson] of Object.entries({
    ...ROOT_LESSONS,
    ...WORD_ORIGINS,
  })) {
    if (!included.has(word)) continue;
    const json = JSON.stringify(withMemoryLesson(word, lesson));
    const hash = createHash("sha256").update(json).digest("hex").slice(0, 24);
    const file = `word-origins/${hash}.json`;
    index[word] = hash;
    files.set(file, json);
  }
  return {
    name: "word-origins-on-demand",
    resolveId(id) {
      if (id === "virtual:word-origin-index") return "\0word-origin-index";
    },
    load(id) {
      if (id === "\0word-origin-index")
        return `export default Object.fromEntries(Object.entries(${JSON.stringify(index)}).map(([word,hash])=>[word,"word-origins/"+hash+".json"]));`;
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = (req.url ?? "").split("?")[0];
        const base = server.config.base;
        const file = (
          path.startsWith(base) ? path.slice(base.length) : path
        ).replace(/^\//, "");

        const json = files.get(file);
        if (!json) return next();
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(json);
      });
    },
    generateBundle() {
      for (const [fileName, source] of files) {
        this.emitFile({ type: "asset", fileName, source });
      }
    },
  };
}
