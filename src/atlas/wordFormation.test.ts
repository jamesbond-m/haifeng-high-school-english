import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { buildWordOrigin } from "./wordFormation";
import type { Entry } from "./types";
const entries: Entry[] = fs
  .readdirSync("public/atlas/entries")
  .filter((f) => f.endsWith(".json"))
  .flatMap((f) =>
    JSON.parse(fs.readFileSync(`public/atlas/entries/${f}`, "utf8")),
  );
const lexicon = new Map(entries.map((e) => [e.w.toLowerCase(), e]));
test("internal candidate analyses have required fields; this does not count as published coverage", () => {
  for (const entry of entries) {
    const info = buildWordOrigin(entry, lexicon);
    assert.ok(info.logic && info.note && info.parts.length, entry.w);
    assert.ok(
      info.parts.every((p) => p.text && p.meaning),
      entry.w,
    );
    if (info.example) assert.ok(info.example.en && info.example.zh, entry.w);
  }
});
test("curated roots stay separate from a memory association and deceptive suffixes", () => {
  assert.equal(
    buildWordOrigin(lexicon.get("transport")!, lexicon).parts[1].meaning,
    "搬运；携带",
  );
  assert.ok(
    buildWordOrigin(lexicon.get("butterfly")!, lexicon).note.includes(
      "不是已经证实",
    ),
  );
  assert.equal(
    buildWordOrigin(lexicon.get("corner")!, lexicon).parts.length,
    1,
  );
  assert.deepEqual(
    buildWordOrigin(lexicon.get("teacher")!, lexicon).parts.map((p) => p.text),
    ["teach", "-er"],
  );
});
