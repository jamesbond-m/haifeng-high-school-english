import { test } from "node:test";
import assert from "node:assert/strict";
import { ROOT_LESSONS } from "./rootLessons";
import { WORD_ORIGINS } from "./wordOrigins";
test("published root lessons explain each part, semantic development, and related words", () => {
  for (const [word, lesson] of Object.entries({
    ...ROOT_LESSONS,
    ...WORD_ORIGINS,
  })) {
    assert.ok(lesson.parts.length >= 1, word);
    assert.ok(
      lesson.parts.every((p) => p.text && p.role && p.meaning),
      word,
    );
    assert.ok(lesson.logic.trim().length > 0, word);
    assert.ok(
      lesson.family.length > 0 &&
        lesson.family.every((f) => f.word && f.meaning),
      word,
    );
    assert.ok(
      lesson.source?.url.startsWith("https://www.etymonline.com/word/") ||
        lesson.source?.url.startsWith("https://dictionary.cambridge.org/"),
      word,
    );
  }
});
test("similar prefixes and suffixes retain word-specific meanings", () => {
  assert.ok(ROOT_LESSONS.instruct.parts[0].meaning.includes("不是否定"));
  assert.ok(ROOT_LESSONS.inspect.parts[0].meaning.includes("向内"));
  assert.ok(ROOT_LESSONS.respectful.logic.includes("对别人"));
  assert.ok(ROOT_LESSONS.respectable.logic.includes("值得别人"));
  assert.equal(
    ROOT_LESSONS.inspection.parts.map((p) => p.text).join(" + "),
    "in- + spect + -ion",
  );
});

test("base words are not forced into prefixes and spelling changes are explained", () => {
  assert.equal(ROOT_LESSONS.form.parts.length, 1);
  assert.ok(ROOT_LESSONS.happiness.note.includes("y"));
  assert.ok(ROOT_LESSONS.scientist.logic.includes("拼写调整"));
  assert.ok(ROOT_LESSONS.uncomfortable.parts[0].meaning.includes("不"));
  assert.ok(ROOT_LESSONS.subtract.note.includes("B 减 A"));
  assert.ok(ROOT_LESSONS.permission.parts.some((p) => p.text === "miss"));
});

test("negative prefixes retain the correct scope and reverse actions are distinct", () => {
  assert.equal(ROOT_LESSONS.informal.parts[1].text, "formal");
  assert.equal(ROOT_LESSONS.uninterested.parts[1].text, "interested");
  assert.ok(ROOT_LESSONS.unpack.parts[0].meaning.includes("解除"));
  assert.ok(ROOT_LESSONS.unhealthy.parts[0].meaning.includes("不"));
  assert.deepEqual(
    ROOT_LESSONS.uncle.parts.map((p) => p.text),
    ["uncle"],
  );
  assert.deepEqual(
    ROOT_LESSONS.understand.parts.map((p) => p.text),
    ["understand"],
  );
  assert.ok(ROOT_LESSONS.uncle.parts.every((p) => !/前缀/.test(p.role)));
  assert.ok(ROOT_LESSONS.understand.parts.every((p) => !/前缀/.test(p.role)));
  assert.ok(ROOT_LESSONS.connection.logic.includes("连接"));
  assert.ok(ROOT_LESSONS.detective.note.includes("不能据此"));
});

test("scientific names and modern derivatives preserve important distinctions", () => {
  assert.deepEqual(
    ROOT_LESSONS.telephone.parts.map((p) => p.text),
    ["tele-", "phone"],
  );
  assert.deepEqual(
    ROOT_LESSONS.autobiography.parts.map((p) => p.text),
    ["auto-", "bio-", "-graphy"],
  );
  assert.ok(ROOT_LESSONS.microphone.note.includes("不是把声音变小"));
  assert.ok(ROOT_LESSONS.photocopy.logic.includes("复印"));
  assert.ok(ROOT_LESSONS.scary.note.includes("scared"));
  assert.ok(ROOT_LESSONS.noisy.note.includes("noisey"));
  assert.ok(ROOT_LESSONS.activity.note.includes("activeity"));
});

test("shortened words, sequence numbers, and participial directions stay explicit", () => {
  assert.equal(ROOT_LESSONS.fridge.parts.length, 1);
  assert.ok(ROOT_LESSONS.fridge.logic.includes("缩略"));
  assert.ok(ROOT_LESSONS.sunday.note.includes("下雨"));
  assert.ok(ROOT_LESSONS.eighth.note.includes("eightth"));
  assert.ok(ROOT_LESSONS.ninth.note.includes("nineth"));
  assert.ok(ROOT_LESSONS.excited.logic.includes("感到兴奋"));
  assert.ok(ROOT_LESSONS.exciting.logic.includes("令人兴奋"));
  assert.ok(ROOT_LESSONS.everything.parts.some((p) => p.text === "thing"));
  assert.ok(ROOT_LESSONS.building.note.includes("进行时"));
  assert.ok(ROOT_LESSONS.understanding.note.includes("不要把"));
});
