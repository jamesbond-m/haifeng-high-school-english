import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { buildSession, nextNew, todayPlan } from "./session";
import { defaultSettings, emptyProgress, sanitizeProgress } from "./store";
import { inScope } from "./scope";
import { acceptSpelling } from "../lib/spelling";
import { review, Rating } from "./srs";
import type { WordRef, IndexRow, Atlas } from "../atlas/types";
const d = JSON.parse(fs.readFileSync("public/atlas/index.json", "utf8"));
const words: WordRef[] = d.words.map((r: IndexRow, order: number) => ({
  id: r[0],
  word: r[1],
  zh: r[2],
  ipa: r[3],
  cefr: r[4],
  topic: r[5],
  media: r[6],
  order,
  supplement: r[9],
}));
const atlas = { words, byId: new Map(words.map((x) => [x.id, x])) } as Atlas;
const fresh = () => emptyProgress(d.id);
test("每个课标范围只选本层级，学完不回退到全库", () => {
  [3099, 1499, 1600, 502, 997].forEach((count, startLevel) => {
    const picked = nextNew(
      atlas,
      fresh(),
      { ...defaultSettings, startLevel },
      4000,
    );
    assert.equal(picked.length, count);
    assert.equal(new Set(picked).size, count);
    assert.ok(picked.every((id) => inScope(atlas.byId.get(id)!, startLevel)));
  });
});
test("切换范围保留原词复习，同时限制新词", () => {
  const p = fresh();
  const w = words.find((w) => w.cefr === 0)!;
  p.cards[w.id] = {
    ...review(undefined, Rating.Good, Date.now() - 86400000, 0.9),
    due: 1,
  };
  const plan = todayPlan(atlas, p, { ...defaultSettings, startLevel: 4 });
  assert.deepEqual(plan.due, [w.id]);
  assert.equal(plan.fresh.length, 10);
  assert.ok(plan.fresh.every((id) => atlas.byId.get(id)?.cefr === 2));
  const s = buildSession(atlas, p, defaultSettings, { reviewOnly: true });
  assert.equal(s.steps.length, 1);
  assert.equal(s.steps[0].id, w.id);
});
test("分组先认识后回忆，补充词不用图符猜词", () => {
  const p = fresh(),
    ids = words
      .filter((w) => w.supplement)
      .slice(0, 5)
      .map((w) => w.id);
  const s = buildSession(atlas, p, defaultSettings, { ids });
  assert.deepEqual(
    s.steps.map((t) => t.kind),
    [...ids.map(() => "intro"), ...ids.map(() => "meaning")],
  );
  for (const step of s.steps.slice(5))
    if ("options" in step) {
      assert.equal(new Set(step.options).size, 4);
      assert(step.options?.includes(step.id));
    }
});
test("拼写接受等价写法，并区分大小写改变含义的词", () => {
  const ee = fs
    .readdirSync("public/atlas/entries")
    .flatMap((name) =>
      JSON.parse(fs.readFileSync("public/atlas/entries/" + name, "utf8")),
    );
  for (const [w, ans] of [
    ["analyse", "analyze"],
    ["colour", "color"],
    ["yoghurt", "yogurt"],
    ["o'clock", "o’clock"],
    ["café", "cafe"],
  ])
    assert(
      acceptSpelling(
        ee.find((e) => e.w === w),
        ans,
      ),
      w,
    );
  for (const [w, ans] of [
    ["China", "china"],
    ["miss", "Miss"],
    ["humorous", "humourous"],
    ["bride", "bridegroom"],
    ["a", "an"],
  ])
    assert(
      !acceptSpelling(
        ee.find((e) => e.w === w),
        ans,
      ),
      w,
    );
});
test("错题统计从新版备份恢复，数值异常时忽略", () => {
  const p = {
    ...fresh(),
    examCount: 12,
    examRight: 8,
    examWrong: ["a", "a", 9, "b"],
  };
  const imported = sanitizeProgress(p, d.id);
  assert.deepEqual(imported.examWrong, ["a", "b"]);
  assert.equal(imported.examRight, 8);
  assert.equal(sanitizeProgress({ ...p, examRight: 13 }, d.id).examCount, 0);
});
test("词形语境题与词卡一致，释义与依据齐全", () => {
  const items = JSON.parse(
    fs.readFileSync("public/atlas/exam.json", "utf8"),
  ) as {
    id: string;
    kind: string;
    prompt: string;
    options: string[];
    why: string;
    zh: string;
  }[];
  const entries = fs
    .readdirSync("public/atlas/entries")
    .flatMap((f) =>
      JSON.parse(fs.readFileSync("public/atlas/entries/" + f, "utf8")),
    );
  const context = items.filter(
    (q) => q.kind === "form" && q.prompt.includes("___"),
  );
  assert.equal(context.length, 40);
  for (const q of context) {
    assert(q.zh && q.why && q.options.length === 3);
    assert(
      entries.find((e) => e.id === q.id).forms.includes("→ " + q.options[0]),
      q.prompt,
    );
  }
});
