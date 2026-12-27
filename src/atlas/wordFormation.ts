import { ROOT_LESSONS } from "./rootLessons";
import type { Entry } from "./types";
import { WORD_ORIGINS, type WordOrigin } from "./wordOrigins";
import { withMemoryLesson } from "./memoryLessons";

export type Lexicon = Map<string, Entry>;
const grammar = {
  title: "Cambridge · Word formation",
  url: "https://dictionary.cambridge.org/us/grammar/british-grammar/word-formation_2",
};
const COMPOUNDS: Record<string, [string, string]> = {
  classroom: ["class", "room"],
  bedroom: ["bed", "room"],
  bathroom: ["bath", "room"],
  sunlight: ["sun", "light"],
  sunrise: ["sun", "rise"],
  sunset: ["sun", "set"],
  raincoat: ["rain", "coat"],
  rainbow: ["rain", "bow"],
  snowman: ["snow", "man"],
  notebook: ["note", "book"],
  textbook: ["text", "book"],
  bookshop: ["book", "shop"],
  bookshelf: ["book", "shelf"],
  football: ["foot", "ball"],
  basketball: ["basket", "ball"],
  airport: ["air", "port"],
  seaport: ["sea", "port"],
  toothpaste: ["tooth", "paste"],
  toothbrush: ["tooth", "brush"],
  handbag: ["hand", "bag"],
  homework: ["home", "work"],
  housework: ["house", "work"],
  workplace: ["work", "place"],
  worldwide: ["world", "wide"],
  waterfall: ["water", "fall"],
  lunchtime: ["lunch", "time"],
  headache: ["head", "ache"],
  backache: ["back", "ache"],
  postcard: ["post", "card"],
  website: ["web", "site"],
};
const SUFFIXES = [
  {
    affix: "ness",
    meaning: "……的状态或性质",
    base: "adj.",
    target: "n.",
    action: "把形容词变成表示状态或性质的名词",
  },
  {
    affix: "less",
    meaning: "缺少……的",
    base: "n.",
    target: "adj.",
    action: "构成形容词，表达缺少某物或某种性质",
  },
  {
    affix: "ful",
    meaning: "具有……性质的",
    base: "n.",
    target: "adj.",
    action: "构成描述性质或作用的形容词",
  },
  {
    affix: "ment",
    meaning: "行为、过程或结果",
    base: "v.",
    target: "n.",
    action: "把动词变成名词，表示行为、过程或结果",
  },
  {
    affix: "ly",
    meaning: "以……的方式",
    base: "adj.",
    target: "adv.",
    action: "把形容词变成副词，用来说明动作的方式或程度",
  },
  {
    affix: "able",
    meaning: "可以……的",
    base: "v.",
    target: "adj.",
    action: "构成形容词，常表示某事可以被做",
  },
  {
    affix: "er",
    meaning: "做某事的人或物",
    base: "v.",
    target: "n.",
    action: "构成名词，常表示做某事的人或工具",
  },
];
const EXCLUDE = new Set([
  "corner",
  "flower",
  "supper",
  "dinner",
  "inner",
  "outer",
  "other",
  "brother",
  "sister",
  "mother",
  "father",
  "early",
  "hardly",
  "lately",
  "lively",
  "friendly",
  "lovely",
  "lonely",
  "likely",
  "unlikely",
  "invaluable",
  "uncanny",
  "discover",
  "recover",
  "represent",
  "understand",
]);
const definition = (entry: Entry) => entry.senses[0]?.zh ?? entry.w;
const family = (entry: Entry) =>
  entry.fam.slice(0, 4).map((f) => ({
    word: f.replace(/\s*\(.*$/, "").trim(),
    meaning: f.match(/\(([^)]+)\)/)?.[1] ?? "相关词形",
  }));
const hasPos = (entry: Entry, pos: string) =>
  entry.senses.some((s) => s.pos.includes(pos));
/** Evidence-constrained teaching analysis. Unknown histories are never invented. */
export function buildWordOrigin(entry: Entry, lexicon: Lexicon): WordOrigin {
  const word = entry.w.toLowerCase();
  if (WORD_ORIGINS[word]) return withMemoryLesson(word, WORD_ORIGINS[word]);
  if (ROOT_LESSONS[word]) return withMemoryLesson(word, ROOT_LESSONS[word]);
  const baseInfo: WordOrigin = {
    kind: "整体与语境记忆",
    parts: [{ text: entry.w, role: "整体词形", meaning: definition(entry) }],
    logic: `先把 ${entry.w} 与“${definition(entry)}”建立直接联系，再放回下面的例句中理解它的意思和用法。`,
    note:
      entry.tip ||
      "把词义、发音和插图中的情境一起记，再遮住释义，用自己的话复述例句。",
    family: family(entry),
    example: entry.ex[0],
  };
  const compound = COMPOUNDS[word];
  if (compound && compound.every((w) => lexicon.has(w))) {
    return {
      ...baseInfo,
      kind: "复合词",
      parts: compound.map((w) => ({
        text: w,
        role: "基础词",
        meaning: definition(lexicon.get(w)!),
      })),
      logic: `${compound[0]} 和 ${compound[1]} 两个词组合成 ${entry.w}，表达“${definition(entry)}”。结合例句理解合成后的整体意思。`,
      note: "两个部分帮助建立记忆线索，合成词的实际含义仍要以整体词义和语境为准。",
      source: grammar,
    };
  }
  const linked = new Set(
    entry.fam.map((f) =>
      f
        .replace(/\s*\(.*$/, "")
        .trim()
        .toLowerCase(),
    ),
  );
  if (!EXCLUDE.has(word)) {
    for (const rule of SUFFIXES) {
      if (!word.endsWith(rule.affix)) continue;
      const stem = word.slice(0, -rule.affix.length);
      const candidates = [
        stem,
        stem + "e",
        stem.endsWith("i") ? stem.slice(0, -1) + "y" : "",
        /(.)\1$/.test(stem) ? stem.slice(0, -1) : "",
      ];
      const base = candidates.find(
        (w) =>
          w.length >= 3 &&
          linked.has(w) &&
          lexicon.has(w) &&
          hasPos(lexicon.get(w)!, rule.base),
      );
      if (!base || !hasPos(entry, rule.target)) continue;
      return {
        ...baseInfo,
        kind: "后缀与词性",
        parts: [
          {
            text: base,
            role: "基础词",
            meaning: definition(lexicon.get(base)!),
          },
          { text: "-" + rule.affix, role: "后缀", meaning: rule.meaning },
        ],
        logic: `从 ${base}（${definition(lexicon.get(base)!)}）出发，加上 -${rule.affix}，${rule.action}。${entry.w} 在这里表示“${definition(entry)}”。`,
        note: `${base !== stem ? `构词时词尾有拼写调整：${base} → ${stem}。` : ""}这里分析的是词义和词性，不能直接当作发音分块。`,
        source: grammar,
      };
    }
    if (word.startsWith("un")) {
      const base = word.slice(2),
        match = lexicon.get(base);
      if (
        match &&
        linked.has(base) &&
        hasPos(match, "adj.") &&
        hasPos(entry, "adj.")
      )
        return {
          ...baseInfo,
          kind: "否定前缀",
          parts: [
            { text: "un-", role: "前缀", meaning: "不；相反" },
            { text: base, role: "基础词", meaning: definition(match) },
          ],
          logic: `以 ${base}（${definition(match)}）为基础，加上表示否定或相反意思的 un-，${entry.w} 表示“${definition(entry)}”。`,
          note: "前缀提供理解方向，具体词义和使用范围还要结合例句。",
          source: grammar,
        };
    }
  }
  if (entry.w.includes(" "))
    return {
      ...baseInfo,
      kind: "短语与语境",
      logic: `把 ${entry.w} 作为一个表达整体记忆，意思是“${definition(entry)}”。留意例句中的搭配和词序，不逐个词生硬翻译。`,
    };
  return baseInfo;
}
