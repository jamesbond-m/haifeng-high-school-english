import type { WordOrigin } from "./wordOrigins";
const pairs: [string, string, string, string, string, string][] = [
  [
    "excite",
    "使兴奋",
    "exciting",
    "excited",
    "使人感到兴奋 → 令人兴奋的。比赛本身可以 exciting，参加比赛的人则可能 excited。",
    "受到刺激而感到兴奋 → 兴奋的。说 I am excited 描述感受，I am exciting 则在说自己使别人兴奋。",
  ],
  [
    "bore",
    "使厌烦",
    "boring",
    "bored",
    "使人觉得缺乏趣味 → 无聊的、令人厌烦的。描述事物造成的效果，不是它自己觉得无聊。",
    "感到厌烦、无聊 → bored。情绪是体验者的状态，不能与 boring 的作用方向混同。",
  ],
  [
    "interest",
    "使感兴趣",
    "interesting",
    "interested",
    "能够引起兴趣 → 有趣的。人也可以 interesting，表示这个人引起别人的兴趣。",
    "对某事感到有兴趣 → interested，常用 interested in。是兴趣指向某物，不是正在表演给别人看。",
  ],
  [
    "amaze",
    "使惊讶、惊叹",
    "amazing",
    "amazed",
    "使人感到惊奇或赞叹 → 惊人的、了不起的。它描述造成的效果，不是说明事物自己有情绪。",
    "因某件事而惊讶、惊叹 → amazed。语境决定是赞叹还是单纯意外。",
  ],
  [
    "surprise",
    "使意外、惊讶",
    "surprising",
    "surprised",
    "打破原来的预期 → 令人意外的。意外可以是好事，也可以是坏事。",
    "对超出预期的事情感到意外 → surprised；不是自动表示害怕或不喜欢。",
  ],
  [
    "relax",
    "使放松",
    "relaxing",
    "relaxed",
    "能让人放松下来 → 令人放松的。活动有这种作用，不表示活动本身有心理感受。",
    "处于放松、没有那么紧张的状态 → relaxed。既可用于人的感受，也可能描述较宽松的风格。",
  ],
  [
    "tire",
    "使疲倦",
    "tiring",
    "tired",
    "让人消耗精力、产生疲劳 → 累人的。a tiring trip 讲旅行给人的作用。",
    "已经感到疲劳 → tired。人也可说 tired of something，表示厌倦某事，而不只是身体累。",
  ],
  [
    "confuse",
    "使困惑、混淆",
    "confusing",
    "confused",
    "使人难以理清关系 → 令人困惑的。说明本身不清楚，可以 confusing。",
    "自己弄不清楚、思路混乱 → confused。它描述体验者或混乱状态，不等于内容一定复杂。",
  ],
  [
    "frighten",
    "使害怕",
    "frightening",
    "frightened",
    "引起恐惧 → 吓人的。frightening noise 是让听者害怕的声音。",
    "受到惊吓或感到害怕 → frightened。与 frightening 的区别在于感受者和造成效果者。",
  ],
  [
    "disappoint",
    "使失望",
    "disappointing",
    "disappointed",
    "结果没有达到期待 → 令人失望的。它评价事情带来的效果，不表示事情自己有期待。",
    "自己的期待没有得到满足 → 失望的。失望并不等于完全没有任何收获。",
  ],
  [
    "disgust",
    "使厌恶",
    "disgusting",
    "disgusted",
    "引发明显反感或厌恶 → 令人厌恶的。描述事物或行为给人的效果。",
    "因看到、听到或经历某事而感到厌恶 → disgusted。不是一概指生理疾病。",
  ],
  [
    "worry",
    "使担忧、担心",
    "worrying",
    "worried",
    "使人产生担忧 → 令人担忧的。a worrying sign 表示它让观察者感到担心。",
    "自己感到担忧 → worried。worry 在变成 worried 时 y 变 i，注意拼写。",
  ],
  [
    "impress",
    "使印象深刻",
    "impressive",
    "impressed",
    "能给人留下较强印象 → impressive。它不是普通的 -ing 形式，但仍可以与感受方向对照理解。",
    "因他人、事物而留下深刻印象 → impressed。常见 impressed by / with；与评价对象 impressive 的方向不同。",
  ],
  [
    "depress",
    "使情绪低落、压低",
    "depressing",
    "depressed",
    "使人感到低落 → 令人沮丧的；不是所有不愉快的事情都必须使用这一较强表述。",
    "处于低落或被压低的状态 → depressed。日常情绪用法不等同于对某种疾病作出诊断。",
  ],
];
export const FEELING_LESSONS: Record<string, WordOrigin> = {};
const source = {
  title: "Cambridge · -ing and -ed adjectives",
  url: "https://dictionary.cambridge.org/grammar/british-grammar/-ing-and-ed-adjectives",
};
for (const [base, meaning, cause, feeling, causeLogic, feelingLogic] of pairs) {
  for (const [word, logic, other, otherLogic, isFeeling] of [
    [cause, causeLogic, feeling, feelingLogic, false],
    [feeling, feelingLogic, cause, causeLogic, true],
  ] as const) {
    const ending = word === "impressive" ? "-ive" : isFeeling ? "-ed" : "-ing";
    FEELING_LESSONS[word] = {
      kind: "作用方向与感受状态",
      parts: [
        { text: base, role: "基础动词", meaning },
        {
          text: ending,
          role: "派生 / 分词形式",
          meaning: isFeeling
            ? "在这里描述受到影响后形成的感受或状态。"
            : "在这里描述引起相应效果的性质。",
        },
      ],
      logic,
      note: "不能简单记成 -ing 修饰物、-ed 修饰人；人也可以使别人产生某种感受。先判断描述的是造成效果，还是受到影响。拼写可能有去 e、双写或 y 变 i。",
      family: [
        { word: other, meaning: otherLogic },
        { word: base, meaning: `${meaning}：基础动作或影响关系。` },
      ],
      source,
    };
  }
}
