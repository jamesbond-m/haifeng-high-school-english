import type { WordOrigin } from "./wordOrigins";
export const PRONOUN_LESSONS: Record<string, WordOrigin> = {};
const source = {
  title: "Cambridge · Indefinite pronouns",
  url: "https://dictionary.cambridge.org/uk/grammar/british-grammar/pronouns-indefinite",
};
const groups: [string, string, string][] = [
  ["every", "每个、全部范围", "覆盖所说范围中的全部成员"],
  ["some", "某个、某些", "存在但不明确指出具体对象"],
  [
    "any",
    "任何、某个（依语境）",
    "不限定特定成员；在疑问、否定与肯定环境中用法不同",
  ],
  ["no", "没有", "在所说范围内不存在相应对象"],
];
const ends: [string, string, string][] = [
  ["body", "人", "人员"],
  ["one", "人", "人员"],
  ["thing", "事物", "事物"],
  ["where", "地方、位置", "地点"],
];
for (const [pre, meaning, scope] of groups)
  for (const [end, em, kind] of ends) {
    const word = pre === "no" && end === "one" ? "no one" : pre + end;
    PRONOUN_LESSONS[word] = {
      kind: "范围与指代对象",
      parts: [
        { text: pre, role: "范围成分", meaning },
        { text: end, role: "指代成分", meaning: em },
      ],
      logic:
        `${scope}，把这个范围用于${kind} → ${word}。` +
        (end === "where"
          ? "这里指地点，不是在指某一个人。"
          : end === "body" || end === "one"
            ? "这里的 body / one 指人，不是身体部位或数字一。"
            : "这里 thing 指事物，不是人员。"),
      note:
        pre === "any"
          ? "any- 不总能简单译成任何：疑问句常在询问是否存在，否定句常表示没有，肯定句还可表达任选。"
          : pre === "no"
            ? "标准用法中，这个词本身已含否定，通常不再随意加 not 构成同一个意思。"
            : end === "where"
              ? "作为地点指代表达学习，不要把所有 -where 词都当作人的代词。"
              : "这类人员或事物指代通常与单数谓语搭配；回指人的性别未知时，现代英语可用 they。",
      family: [
        {
          word: pre + (end === "thing" ? "body" : "thing"),
          meaning:
            end === "thing"
              ? "相同范围用于人，比较人员与事物的区别。"
              : "相同范围用于事物，比较指代对象的区别。",
        },
      ],
      source,
    };
  }
// These spellings are fixed: there is no standard indefinite-pronoun form 'noone'.
for (const [word, base, meaning] of [
  ["myself", "my", "说话者自己"],
  ["yourself", "your", "单个听话者自己"],
  ["ourselves", "our", "说话者所属的我们自己"],
])
  PRONOUN_LESSONS[word] = {
    kind: "反身关系与强调",
    parts: [
      { text: base, role: "人称相关形式", meaning },
      {
        text: word.endsWith("selves") ? "selves" : "self",
        role: "反身成分",
        meaning: "自己；self 与 selves 对应单数、复数形式。",
      },
    ],
    logic: `动作回到${meaning}身上 → ${word}；也可以强调是本人亲自做的。by ${word} 在合适语境中表示独自或没有别人帮助。`,
    note: "反身代词不是更正式的人称代词，不能在应使用 me / you / us 的所有位置随意替换。",
    family: [
      {
        word: word === "myself" ? "yourself" : "myself",
        meaning: "比较动作所回指的人称；变化的是谁自己，不是反身功能本身。",
      },
    ],
    source: {
      title: "Cambridge · Reflexive pronouns",
      url: "https://dictionary.cambridge.org/grammar/british-grammar/pronouns-reflexive-myself",
    },
  };
