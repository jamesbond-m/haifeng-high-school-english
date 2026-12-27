import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { MEMORY_LESSONS, withMemoryLesson } from "./memoryLessons";
import { ROOT_LESSONS } from "./rootLessons";
import { WORD_ORIGINS } from "./wordOrigins";

test("authored memory scenes belong to real cards and their chunks rebuild the spelling", () => {
  const vocabulary = new Set(
    JSON.parse(readFileSync("docs/original-fixture.json", "utf8")).words.map(
      (row: string[]) => row[1].toLowerCase(),
    ),
  );
  const all = { ...ROOT_LESSONS, ...WORD_ORIGINS };
  const scenes = new Set<string>();
  for (const [word, { memory }] of Object.entries(MEMORY_LESSONS)) {
    assert.ok(vocabulary.has(word), word);
    assert.ok(all[word], word);
    assert.ok(memory, word);
    assert.equal(memory.chunks.replaceAll(" · ", ""), word);
    assert.ok(memory.hooks && memory.scene && memory.chain, word);
    assert.ok(memory.chain.toLowerCase().includes(word), word);
    assert.ok(!scenes.has(memory.scene), word);
    scenes.add(memory.scene);
    const lesson = withMemoryLesson(word, all[word]);
    assert.equal(lesson.memory, memory);
    assert.equal(lesson.parts, all[word].parts);
  }
  assert.ok(scenes.size > 100);
});
