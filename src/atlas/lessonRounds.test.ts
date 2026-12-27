import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync, readdirSync } from "node:fs";
import { TEN_ROUND_LESSONS } from "./lessonRounds";
import { ROOT_LESSONS } from "./rootLessons";
import { WORD_ORIGINS } from "./wordOrigins";

test("66 rounds cover every vocabulary headword, with 22 entries in the final round", () => {
  const dir = new URL("./lessonRounds/", import.meta.url);
  const files = readdirSync(dir).filter((name) => /^round\d\d\.ts$/.test(name));
  assert.equal(files.length, 66);
  const baseline = JSON.parse(
    readFileSync(
      new URL("../../docs/origin-ten-rounds-baseline.json", import.meta.url),
      "utf8",
    ),
  );
  const vocabulary = new Set<string>(
    JSON.parse(
      readFileSync(
        new URL("../../docs/original-fixture.json", import.meta.url),
        "utf8",
      ),
    ).words.map((row: string[]) => row[1].toLowerCase()),
  );
  const before = new Set<string>(baseline.ready);
  const seen = new Set<string>();
  for (const file of files) {
    const rows = readFileSync(new URL(file, dir), "utf8")
      .split("String.raw`")[1]
      .split("`")[0]
      .trim()
      .split("\n");
    assert.equal(rows.length, file === "round66.ts" ? 22 : 100, file);
    for (const line of rows) {
      const word = line.split("|")[0];
      assert.ok(vocabulary.has(word), word);
      assert.ok(!before.has(word) && !seen.has(word), word);
      assert.ok(TEN_ROUND_LESSONS[word] && ROOT_LESSONS[word], word);
      seen.add(word);
    }
  }
  assert.equal(seen.size, 6522);
  const published = { ...ROOT_LESSONS, ...WORD_ORIGINS };
  assert.equal(
    [...vocabulary].filter((word) => published[word]).length,
    before.size + 6522,
  );
  assert.equal([...vocabulary].filter((word) => !published[word]).length, 0);
});

test("the second ten rounds add 1000 headwords beyond their own frozen start", () => {
  const baseline = JSON.parse(
    readFileSync(
      new URL(
        "../../docs/origin-next-ten-rounds-baseline.json",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  const before = new Set<string>(baseline.ready);
  const seen = new Set<string>();
  const dir = new URL("./lessonRounds/", import.meta.url);
  for (const file of readdirSync(dir).filter((name) =>
    /^round(1[1-9]|20)\.ts$/.test(name),
  )) {
    const rows = readFileSync(new URL(file, dir), "utf8")
      .split("String.raw`")[1]
      .split("`")[0]
      .trim()
      .split("\n");
    assert.equal(rows.length, 100);
    for (const row of rows) {
      const word = row.split("|")[0];
      assert.ok(!before.has(word) && !seen.has(word), word);
      seen.add(word);
    }
  }
  assert.equal(before.size, 1776);
  assert.equal(seen.size, 1000);
});

test("rounds 22–30 add exactly 900 headwords beyond their own frozen start", () => {
  const baseline = JSON.parse(
    readFileSync(
      new URL("../../docs/origin-rounds22-30-baseline.json", import.meta.url),
      "utf8",
    ),
  );
  const before = new Set<string>(baseline.ready);
  assert.equal(before.size, 2876);
  const seen = new Set<string>();
  const dir = new URL("./lessonRounds/", import.meta.url);
  for (let round = 22; round <= 30; round++) {
    const rows = readFileSync(new URL(`round${round}.ts`, dir), "utf8")
      .split("String.raw`")[1]
      .split("`")[0]
      .trim()
      .split("\n");
    assert.equal(rows.length, 100);
    for (const row of rows) {
      const [word] = row.split("|");
      assert.equal(row.split("|").length, 4, row);
      assert.ok(!before.has(word) && !seen.has(word), word);
      assert.ok(ROOT_LESSONS[word], word);
      seen.add(word);
    }
  }
  assert.equal(seen.size, 900);
});

test("new root lessons preserve word-specific affix functions and real word families", () => {
  assert.equal(ROOT_LESSONS.insure.parts[0].meaning, "使成为的来源前缀");
  assert.match(ROOT_LESSONS.literate.parts[1].meaning, /形容词/);
  assert.match(ROOT_LESSONS.corporate.parts[1].meaning, /形容词/);
  assert.match(ROOT_LESSONS.consulate.parts[1].meaning, /名词/);
  assert.match(ROOT_LESSONS.fortress.note, /不是表示女性/);
  assert.match(ROOT_LESSONS.manipulate.note, /逆构/);
  assert.match(ROOT_LESSONS.attitude.note, /姿态/);
  assert.equal(ROOT_LESSONS.abolish.parts.length, 1);
  assert.match(ROOT_LESSONS.abolish.note, /争议/);
  assert.equal(ROOT_LESSONS.stolen.parts[0].role, "完整变化词形");
  assert.match(ROOT_LESSONS.criteria.note, /复数/);
  assert.equal(ROOT_LESSONS.concrete.parts[0].role, "前缀");
  assert.equal(ROOT_LESSONS.concrete.parts[1].role, "词根 / 词干");
  assert.ok(!ROOT_LESSONS.concrete.family.some((r) => r.word === "con"));
});

test("rounds 31–40 add exactly 1000 distinct headwords beyond 3776", () => {
  const baseline = JSON.parse(
    readFileSync(
      new URL("../../docs/origin-rounds31-40-baseline.json", import.meta.url),
      "utf8",
    ),
  );
  const before = new Set<string>(baseline.ready);
  assert.equal(before.size, 3776);
  const seen = new Set<string>();
  for (let round = 31; round <= 40; round++) {
    const rows = readFileSync(
      new URL(`./lessonRounds/round${round}.ts`, import.meta.url),
      "utf8",
    )
      .split("String.raw`")[1]
      .split("`")[0]
      .trim()
      .split("\n");
    assert.equal(rows.length, 100, `round ${round}`);
    for (const row of rows) {
      assert.equal(row.split("|").length, 4, row);
      const [word] = row.split("|");
      assert.ok(!before.has(word) && !seen.has(word), word);
      assert.ok(ROOT_LESSONS[word], word);
      seen.add(word);
    }
  }
  assert.equal(seen.size, 1000);
});

test("basic word families and borrowed forms avoid invented affixes", () => {
  assert.equal(ROOT_LESSONS.strong.parts.length, 1);
  assert.equal(ROOT_LESSONS.strong.parts[0].role, "基础词 / 完整词形");
  assert.match(ROOT_LESSONS.strong.note, /元音改变/);
  assert.match(ROOT_LESSONS.employee.parts[1].meaning, /接受/);
  assert.match(ROOT_LESSONS.trainee.note, /接受培训/);
  assert.equal(ROOT_LESSONS.immediate.parts[0].meaning, "否定的前缀");
  assert.match(ROOT_LESSONS.fluent.parts[0].meaning, /流/);
  assert.equal(ROOT_LESSONS.window.parts.length, 1);
  assert.match(ROOT_LESSONS.window.note, /古诺斯语/);
  assert.match(ROOT_LESSONS.sincere.note, /不用没有蜡/);
  assert.ok(!ROOT_LESSONS.carnival.parts.some((p) => p.text === "vale"));
  assert.ok(!ROOT_LESSONS.sonnet.parts.some((p) => p.text === "net"));
  assert.ok(!ROOT_LESSONS.doctrine.parts.some((p) => p.text === "rine"));
  assert.match(ROOT_LESSONS.bacterium.note, /bacteria/);
  assert.match(ROOT_LESSONS.swim.note, /swam.*swum/);
  assert.equal(
    ROOT_LESSONS.planet?.parts.some((p) => p.text === "net") ?? false,
    false,
  );
});

test("rounds 41–50 add exactly 1000 new headwords beyond 4776", () => {
  const baseline = JSON.parse(
    readFileSync(
      new URL("../../docs/origin-rounds41-50-baseline.json", import.meta.url),
      "utf8",
    ),
  );
  const before = new Set<string>(baseline.ready);
  assert.equal(before.size, 4776);
  const seen = new Set<string>();
  for (let round = 41; round <= 50; round++) {
    const rows = readFileSync(
      new URL(`./lessonRounds/round${round}.ts`, import.meta.url),
      "utf8",
    )
      .split("String.raw`")[1]
      .split("`")[0]
      .trim()
      .split("\n");
    assert.equal(rows.length, 100);
    for (const row of rows) {
      assert.equal(row.split("|").length, 4, row);
      const [word] = row.split("|");
      assert.ok(!before.has(word) && !seen.has(word), word);
      assert.ok(ROOT_LESSONS[word], word);
      seen.add(word);
    }
  }
  assert.equal(seen.size, 1000);
});

test("new lessons distinguish borrowed structures, comparison endings and compounds", () => {
  assert.equal(ROOT_LESSONS.enemy.parts.length, 1);
  assert.match(ROOT_LESSONS.enemy.note, /amicus/);
  assert.equal(ROOT_LESSONS.system.parts.length, 1);
  assert.match(ROOT_LESSONS.system.note, /syn-/);
  assert.equal(ROOT_LESSONS.pantry.parts.length, 1);
  assert.match(ROOT_LESSONS.latest.parts[1].meaning, /最高级/);
  assert.match(ROOT_LESSONS.lower.parts[1].meaning, /比较级/);
  assert.match(ROOT_LESSONS.wardrobe.parts[0].meaning, /保管/);
  assert.match(ROOT_LESSONS.jellyfish.note, /不是.*鱼|不属于.*鱼/);
  assert.match(ROOT_LESSONS.soldier.note, /薪酬|军饷/);
  assert.match(ROOT_LESSONS.helicopter.parts[1].meaning, /翼/);
  assert.match(ROOT_LESSONS.pc.note, /首字母/);
  assert.match(ROOT_LESSONS.million.note, /百万/);
  assert.match(ROOT_LESSONS.english.note, /England/);
});

test("lexical exceptions retain category, borrowing direction, and specific meanings", () => {
  assert.match(ROOT_LESSONS.friendly.parts[1].meaning, /形容词/);
  assert.match(ROOT_LESSONS.mistaken.parts[1].meaning, /分词/);
  assert.match(ROOT_LESSONS.handful.parts[1].meaning, /量/);
  assert.match(ROOT_LESSONS.editor.note, /早于/);
  assert.match(ROOT_LESSONS.hallmark.logic, /Goldsmiths/);
  assert.equal(ROOT_LESSONS.bedsit.parts.length, 1);
  assert.match(ROOT_LESSONS.prisoner.note, /不表示监狱管理者/);
  assert.match(ROOT_LESSONS.sportswear.parts[1].meaning, /服装/);
  assert.equal(ROOT_LESSONS.bespectacled.parts[0].text, "be-");
  assert.equal(ROOT_LESSONS.bespectacled.parts.length, 3);
  assert.match(ROOT_LESSONS.clothes.logic, /cloths/);
  assert.equal(ROOT_LESSONS.legal.parts[0].meaning, "法律，联系 lex/legis");
  assert.match(ROOT_LESSONS.infinitesimal.logic, /极微小/);
  assert.match(ROOT_LESSONS.rejoice.parts[0].meaning, /加强/);
  assert.match(ROOT_LESSONS.archery.parts[1].meaning, /名词成分/);
  assert.ok(!ROOT_LESSONS.legible.family.some((item) => item.word === "leg"));
  assert.equal(ROOT_LESSONS["face-to-face"].parts.length, 3);
  assert.equal(
    new Set(ROOT_LESSONS["face-to-face"].family.map((f) => f.word)).size,
    ROOT_LESSONS["face-to-face"].family.length,
  );
});

test("rounds 51–53 publish 300 distinct headwords beyond the frozen 5776", () => {
  const before = new Set<string>(
    JSON.parse(
      readFileSync(
        new URL("../../docs/origin-rounds51-60-baseline.json", import.meta.url),
        "utf8",
      ),
    ).ready,
  );
  assert.equal(before.size, 5776);
  const seen = new Set<string>();
  for (let round = 51; round <= 53; round++) {
    const rows = readFileSync(
      new URL(`./lessonRounds/round${round}.ts`, import.meta.url),
      "utf8",
    )
      .split("String.raw`")[1]
      .split("`")[0]
      .trim()
      .split("\n");
    assert.equal(rows.length, 100);
    for (const row of rows) {
      const word = row.split("|")[0];
      assert.ok(!before.has(word) && !seen.has(word), word);
      assert.ok(ROOT_LESSONS[word], word);
      seen.add(word);
    }
  }
  assert.equal(seen.size, 300);
});

test("new everyday lessons preserve sense, irregular spelling and non-person endings", () => {
  assert.equal(ROOT_LESSONS.corner.parts.length, 1);
  assert.equal(ROOT_LESSONS.engine.parts.length, 1);
  assert.equal(ROOT_LESSONS.bracelet.parts.length, 1);
  assert.match(ROOT_LESSONS.breathe.note, /breath.*名词/);
  assert.match(ROOT_LESSONS.lead.note, /led/);
  assert.match(ROOT_LESSONS.own.note, /动词义/);
  assert.match(ROOT_LESSONS.prayer.note, /不能.*人物后缀/);
  assert.match(ROOT_LESSONS.cutlery.parts[1].meaning, /集合.*名词后缀/);
  assert.match(ROOT_LESSONS["cheque/check"].note, /英式.*美式/);
  assert.match(ROOT_LESSONS.canoe.note, /保留 e/);
});

test("remaining seven rounds add exactly 700 real headwords beyond 6076", () => {
  const before = new Set<string>(
    JSON.parse(
      readFileSync(
        new URL("../../docs/origin-rounds54-60-baseline.json", import.meta.url),
        "utf8",
      ),
    ).ready,
  );
  assert.equal(before.size, 6076);
  const seen = new Set<string>();
  for (let round = 54; round <= 60; round++) {
    const rows = readFileSync(
      new URL(`./lessonRounds/round${round}.ts`, import.meta.url),
      "utf8",
    )
      .split("String.raw`")[1]
      .split("`")[0]
      .trim()
      .split("\n");
    assert.equal(rows.length, 100);
    for (const row of rows) {
      const [word] = row.split("|");
      assert.ok(!before.has(word) && !seen.has(word), word);
      assert.ok(ROOT_LESSONS[word], word);
      seen.add(word);
    }
  }
  assert.equal(seen.size, 700);
});

test("later lessons keep shortened forms, senses, suffix roles and irregular verbs distinct", () => {
  assert.equal(ROOT_LESSONS.dorm.parts.length, 1);
  assert.match(ROOT_LESSONS.dorm.note, /dormitory.*截短/);
  assert.match(ROOT_LESSONS.forbid.parts[0].meaning, /禁止/);
  assert.match(ROOT_LESSONS.forgive.note, /forgiven/);
  assert.match(ROOT_LESSONS.charge.note, /充电/);
  assert.match(ROOT_LESSONS.found.note, /find.*found/);
  assert.match(ROOT_LESSONS.bound.note, /bind/);
  assert.equal(ROOT_LESSONS.western.parts[1].role, "后缀");
  assert.match(ROOT_LESSONS.gravel.note, /形容词/);
  assert.match(ROOT_LESSONS.grant.note, /接受.*授予/);
  assert.match(ROOT_LESSONS.shell.note, /不意味.*鱼类/);
  assert.match(ROOT_LESSONS.hop.note, /hoping/);
  assert.match(ROOT_LESSONS.slip.note, /旧形容词 sliper 与 -y/);
});

test("final six rounds add all 522 remaining words, with a 22-word final round", () => {
  const before = new Set<string>(
    JSON.parse(
      readFileSync(
        new URL("../../docs/origin-final-six-baseline.json", import.meta.url),
        "utf8",
      ),
    ).ready,
  );
  assert.equal(before.size, 6776);
  const seen = new Set<string>();
  for (let round = 61; round <= 66; round++) {
    const rows = readFileSync(
      new URL(`./lessonRounds/round${round}.ts`, import.meta.url),
      "utf8",
    )
      .split("String.raw`")[1]
      .split("`")[0]
      .trim()
      .split("\n");
    assert.equal(rows.length, round === 66 ? 22 : 100);
    for (const row of rows) {
      const [word] = row.split("|");
      assert.ok(!before.has(word) && !seen.has(word), word);
      assert.ok(ROOT_LESSONS[word], word);
      seen.add(word);
    }
  }
  assert.equal(seen.size, 522);
});

test("final lessons retain unusual plurals, non-agent nouns and spelling distinctions", () => {
  assert.ok(ROOT_LESSONS.merge.family.some((item) => item.word === "merger"));
  assert.match(ROOT_LESSONS.merge.note, /合并行为、结果.*不是合并者/);
  assert.match(ROOT_LESSONS.widow.note, /不能.*动作的人/);
  assert.match(ROOT_LESSONS.ox.note, /oxen/);
  assert.match(ROOT_LESSONS.summon.note, /单数就带 s.*summonses/);
  assert.match(ROOT_LESSONS.panic.note, /panicking/);
  assert.match(ROOT_LESSONS.hoe.note, /保留 e/);
  assert.match(ROOT_LESSONS.sewer.note, /读音、来源不同/);
  assert.match(ROOT_LESSONS.loth.note, /loathe/);
  assert.match(ROOT_LESSONS.twilight.note, /确切作用并不确定/);
  assert.equal(ROOT_LESSONS.garment.parts.length, 1);
  assert.equal(ROOT_LESSONS.freak.parts.length, 1);
});
