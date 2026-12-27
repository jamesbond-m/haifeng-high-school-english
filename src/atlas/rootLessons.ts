import { PERCEPTION_LESSONS } from "./perceptionRootLessons";
import { ACTIVITY_LESSONS } from "./activityWordLessons";
import { FEELING_LESSONS } from "./feelingWordLessons";
import { PRONOUN_LESSONS } from "./pronounWordLessons";
import { NAME_NUMBER_LESSONS } from "./nameNumberLessons";
import { EVERYDAY_ORIGINS } from "./everydayOriginLessons";
import { QUALITY_LESSONS } from "./qualityWordLessons";
import { ACTION_LESSONS } from "./actionCreationLessons";
import { SCIENCE_LESSONS } from "./scienceRootLessons";
import { PRODUCTIVE_LESSONS } from "./productiveWordLessons";
import { PREFIX_LESSONS } from "./prefixWordLessons";
import { BATCH6_LESSONS } from "./rootLessonsBatch6";
import { COMPOUND_LESSONS } from "./commonCompoundLessons";
import { MODERN_LESSONS } from "./modernWordLessons";
import { BATCH5_LESSONS } from "./rootLessonsBatch5";
import { BATCH4_LESSONS } from "./rootLessonsBatch4";
import { BATCH3_LESSONS } from "./rootLessonsBatch3";
import { BATCH2_LESSONS } from "./rootLessonsBatch2";
import type { WordOrigin } from "./wordOrigins";
type Part = WordOrigin["parts"][number];
const root = (text: string, meaning: string): Part => ({
  text,
  role: "词根",
  meaning,
});
const prefix = (text: string, meaning: string): Part => ({
  text,
  role: "前缀",
  meaning,
});
const suffix = (text: string, meaning: string): Part => ({
  text,
  role: "后缀",
  meaning,
});
interface Lesson {
  word: string;
  parts: Part[];
  logic: string;
  origin: string;
  note: string;
  group: string;
}
const lessons: Lesson[] = [
  {
    word: "construct",
    group: "struct",
    parts: [
      prefix("con-", "一起；共同，是 com- 在这里的形式。"),
      root("struct", "堆放、建造；来自拉丁语 struere 的词干变体。"),
    ],
    logic:
      "一起 + 堆放、建造 → 按一定次序把部件放在一起 → 建造。把部件换成想法或语言，也可以表示构建理论、故事或句子。",
    origin: "源于拉丁语 construere 的过去分词形式 constructus。",
    note: "struct 本身不是普通英语动词；不要把 construct 理解成“共同结构”这样的逐字翻译。",
  },
  {
    word: "instruct",
    group: "struct",
    parts: [
      prefix("in-", "在上、于内；这里不是否定前缀。"),
      root("struct", "堆放、建造、安排。"),
    ],
    logic:
      "建造、安排 → 准备好、排列有序 → 将知识或做事的方法有条理地告诉别人 → 教授、指导、指示。",
    origin: "拉丁语 instruere 已有安排、准备和教导等意义。",
    note: "可以想象把零散的知识整理成清晰的步骤，帮助理解“指导、教学”。",
  },
  {
    word: "obstruct",
    group: "struct",
    parts: [
      prefix("ob-", "在前面；挡在路上。"),
      root("struct", "堆放；建造。"),
    ],
    logic:
      "在前面 + 堆起东西 → 把通路堵住 → 阻塞。用于行动或程序时，表示妨碍、阻挠其进行。",
    origin: "与拉丁语 obstruere（在前面筑起、堵住）有关。",
    note: "构词里没有否定前缀；阻碍的意思来自“挡在前面”，不是“没有建造”。",
  },
  {
    word: "structure",
    group: "struct",
    parts: [
      root("struct", "堆放、建造、组合。"),
      suffix("-ure", "用于构成名词，表示建造的方式、安排或结果。"),
    ],
    logic:
      "把部分组合起来 → 部分之间形成的安排 → 结构。从建筑的构造，可以理解到文章结构、社会结构等抽象用法。",
    origin: "来自拉丁语 structura，已有建造、安排和秩序等义。",
    note: "文章结构不是实体建筑；共同点是“各部分如何组织成整体”。",
  },
  {
    word: "inspect",
    group: "spect",
    parts: [
      prefix("in-", "向内；进入。"),
      root("spect", "看、观察；与拉丁语 specere / spicere 相关。"),
    ],
    logic:
      "向内 + 看 → 看进内部、仔细察看 → 检查、检验。检查设备时，不是只看见它，而是观察它是否符合要求。",
    origin: "来自拉丁语 inspicere 的过去分词形式 inspectus。",
    note: "in- 在这里不是“不”；inspect 与“没有看”无关。",
  },
  {
    word: "respect",
    group: "spect",
    parts: [prefix("re-", "回；回头。"), root("spect", "看、关注。")],
    logic:
      "回头看、留意 → 认真看待、加以考虑 → 重视、尊重。现代词义是重视他人的价值或意愿，不是实际转头看。",
    origin: "与拉丁语 respicere（回看、留意、考虑）及 respectus 有关。",
    note: "re- 不是所有时候都表示“再做一次”；不要只把 respect 记成“再看”。",
  },
  {
    word: "spectator",
    group: "spect",
    parts: [
      root("spect", "看、观察，与拉丁语 spectare（观看）相关。"),
      suffix("-ator", "表示从事某种行为的人，表示行为的执行者。"),
    ],
    logic:
      "看 + 做这件事的人 → 观看活动的人 → 观众。体育比赛中的 spectator 是观看者，和实际参加比赛的人不同。",
    origin: "来自拉丁语 spectator（观看者）。",
    note: "不是任何“看见东西的人”都自然叫 spectator；它常用于比赛、表演等活动的观众。",
  },
  {
    word: "predict",
    group: "dict",
    parts: [
      prefix("pre-", "在……之前；提前。"),
      root("dict", "说；来自拉丁语 dicere 的词干变体。"),
    ],
    logic:
      "提前 + 说出 → 在事情发生之前说出可能的结果 → 预测、预言。预测可以依据证据，不等同于猜测。",
    origin: "与拉丁语 praedicere（事先说）及英语 prediction 有关。",
    note: "这里的 dict 不是 dictionary 的缩写；它们是相关词族的成员。",
  },
  {
    word: "contradict",
    group: "dict",
    parts: [prefix("contra-", "反对；相反。"), root("dict", "说、陈述。")],
    logic:
      "反着 + 说 → 提出与另一说法相反的陈述 → 反驳。两组证据相互 contradict 时，表示它们不相容、相矛盾。",
    origin: "来自拉丁语 contradicere，字面意思是说出反对的话。",
    note: "反驳不一定说明哪一方正确；这个词表达的是陈述之间的相反或冲突关系。",
  },
  {
    word: "dictate",
    group: "dict",
    parts: [
      root("dict", "说，来自拉丁语 dicere / dictare。"),
      suffix("-ate", "动词词尾。"),
    ],
    logic:
      "说给别人听、让别人写下来 → 口述；以权威说出别人必须照做的事 → 命令、支配。两种意思都与“说出并让其成为依据”有关。",
    origin: "来自拉丁语 dictare（反复说、规定）的相关形式。",
    note: "现代英语的 dictate 既能接被口述的内容，也能表达某种条件决定结果，需看语境。",
  },
  {
    word: "attract",
    group: "tract",
    parts: [
      prefix("at-", "向、朝；是 ad- 受后面的 t 影响形成的形式。"),
      root("tract", "拉、牵引；与拉丁语 trahere 有关。"),
    ],
    logic:
      "向着自己 + 拉 → 把物体拉过来 → 吸引。把被拉过来的东西换成目光、兴趣或人群，就能理解抽象的吸引。",
    origin: "来自拉丁语 attrahere 的过去分词形式 attractus。",
    note: "“把注意力拉过来”是理解比喻义的桥梁，不表示注意力是实体物品。",
  },
  {
    word: "distract",
    group: "tract",
    parts: [
      prefix("dis-", "离开；分向不同方向。"),
      root("tract", "拉、牵引。"),
    ],
    logic:
      "向别处 + 拉 → 把注意力从正在做的事上拉走 → 使分心、转移注意力。与 attract 的“拉过来”对照记。",
    origin: "来自拉丁语 distrahere（向不同方向拉）的相关形式。",
    note: "dis- 在这里不是简单的“不”；distract 不是“不拉”。",
  },
  {
    word: "contract",
    group: "tract",
    parts: [prefix("con-", "一起；聚拢。"), root("tract", "拉、牵引。")],
    logic:
      "一起 + 拉 → 拉拢、缩到一起 → 收缩；在约定这个方向上，联系到把各方带到共同约定中 → 合同、订立合同。两个义项有共同词源，但不能互相替换。",
    origin: "来自拉丁语 contrahere / contractus，已有收缩和达成约定等意义。",
    note: "合同名词和收缩动词的读音重音可能不同；请对照词卡中的完整音标。",
  },
  {
    word: "inject",
    group: "ject",
    parts: [
      prefix("in-", "向内；进入。"),
      root("ject", "投、掷；与拉丁语 iacere 的词干变体有关。"),
    ],
    logic:
      "向内 + 投入 → 把物质送入内部 → 注射。资金或活力被 inject into 某处时，是把同一方向关系用于抽象事物。",
    origin: "来自拉丁语 inicere 的相关形式 iniectus。",
    note: "注射不是字面上的扔东西；词根提供的是“向内送入”的理解线索。",
  },
];
const nounLessons: [string, string, string][] = [
  [
    "construction",
    "construct",
    "把部分组装、建造 → 建造的过程或成果 → 建设、建筑；也可表示句子等的构造。",
  ],
  [
    "instruction",
    "instruct",
    "把知识或做法安排清楚并告诉别人 → 教导的过程 → 教学；具体告诉人怎么做的内容 → 指示、说明。",
  ],
  ["inspection", "inspect", "向内部仔细看 → 检查的行为或过程 → 检查、检验。"],
  [
    "attraction",
    "attract",
    "向自己拉来 → 吸引的作用 → 吸引力；能够把人吸引过来的事物 → 景点或有吸引力的事物。",
  ],
  [
    "distraction",
    "distract",
    "把注意力拉向别处 → 分心的状态或过程；造成这种结果的事物 → 干扰物。",
  ],
  [
    "prediction",
    "predict",
    "提前说出 → 对未来作出的判断或陈述 → 预测；它既可以指行为，也可以指预测的内容。",
  ],
];
export const ROOT_LESSONS: Record<string, WordOrigin> = {};
for (const lesson of lessons)
  ROOT_LESSONS[lesson.word] = {
    kind: "词根与词义推导",
    parts: lesson.parts,
    logic: lesson.logic,
    origin: lesson.origin,
    note: lesson.note,
    structureNote: "",
    family: lessons
      .filter(
        (other) => other.group === lesson.group && other.word !== lesson.word,
      )
      .slice(0, 3)
      .map((other) => ({
        word: other.word,
        meaning:
          other.parts.map((p) => p.text).join(" + ") + "：" + other.logic,
      })),
    source: {
      title: `Etymonline · ${lesson.word}`,
      url: `https://www.etymonline.com/word/${lesson.word}`,
    },
  };
for (const [word, base, logic] of nounLessons) {
  const parent = ROOT_LESSONS[base];
  ROOT_LESSONS[word] = {
    ...parent,
    parts: [
      ...parent.parts,
      suffix("-ion", "名词后缀，表示行为、过程或结果。"),
    ],
    logic,
    origin: `与 ${base} 同一词根体系，经法语或拉丁语名词形式进入英语；不是单纯把现代动词随意加上 tion。`,
    note: `先理解 ${base} 的词义逻辑，再看 -ion 如何把行为变成名词。构词末尾的 t 属于词干，不要把拼读中的 tion 与构词中的 -ion 混同。`,
    family: [
      {
        word: base,
        meaning:
          parent.parts.map((p) => p.text).join(" + ") + "：" + parent.logic,
      },
      ...parent.family.slice(0, 2),
    ],
    source: {
      title: `Etymonline · ${word}`,
      url: `https://www.etymonline.com/word/${word}`,
    },
  };
}

const derived: [string, string, string, string, string, string][] = [
  [
    "instructor",
    "instruct",
    "or",
    "施事名词后缀：从事某种行为的人。",
    "把知识和做法教给别人 → 从事指导、教学的人 → 教练、指导教师。",
    "英语从法语及拉丁语相应的施事名词传入。",
  ],
  [
    "inspector",
    "inspect",
    "or",
    "施事名词后缀：做这件事的人。",
    "向内部仔细察看 → 执行检查的人 → 检查员；某些职业体系中又成为特定职衔。",
    "来自拉丁语表示观看者、检查者的名词。",
  ],
  [
    "constructive",
    "construct",
    "ive",
    "构成形容词：具有某种作用或性质。",
    "把部分组织起来、建造 → 有助于建立或改进事物 → 建设性的。constructive criticism 的重点是帮助改进，而非单纯挑错。",
    "经法语或中世纪拉丁语相应形容词传入。",
  ],
  [
    "attractive",
    "attract",
    "ive",
    "构成形容词：具有某种性质或能力。",
    "把目光、兴趣拉过来 → 有吸引力的。可以形容人，也可以形容方案、价格或地方。",
    "经法语形容词传入，与拉丁语 attract- 同根。",
  ],
  [
    "respectful",
    "respect",
    "ful",
    "构成形容词：表现出某种性质。",
    "认真看待、尊重别人 → 言行中表现出尊重 → 恭敬的、有礼的。重点是主体对别人表达尊重。",
    "由英语名词 respect 与 -ful 构成。",
  ],
  [
    "respectable",
    "respect",
    "able",
    "构成形容词：值得或可以被……的。",
    "值得别人认真看待、尊重 → 体面的、值得尊敬的。表示数量或成绩时，还可以指相当不错的。",
    "英语由 respect 与 -able 构成。",
  ],
  [
    "predictable",
    "predict",
    "able",
    "构成形容词：可以被……的。",
    "在发生前说出、预料 → 可以被预料的 → 可预测的；描述情节时，也可能暗示缺少意外。",
    "由英语 predict 与 -able 构成。",
  ],
  [
    "contradiction",
    "contradict",
    "ion",
    "构成行为、状态或结果名词。",
    "说出相反的话 → 反驳的行为；两种说法不能同时成立 → 矛盾。两条线分别联系“说话的行动”和“陈述的关系”。",
    "经法语及拉丁语相应名词传入，与 contradict 同根。",
  ],
];
for (const [word, base, ending, meaning, logic, origin] of derived) {
  const parent = ROOT_LESSONS[base];
  ROOT_LESSONS[word] = {
    ...parent,
    parts: [...parent.parts, suffix("-" + ending, meaning)],
    logic,
    origin,
    note:
      word === "respectful" || word === "respectable"
        ? "respectful 是“尊重别人的”，respectable 是“值得别人尊重的”，方向不同，不能互换。"
        : `把 ${base} 的动作或意义先理解清楚，再用后缀判断 ${word} 描述的是人、性质还是行为。`,
    family: [
      { word: base, meaning: parent.logic },
      ...parent.family.slice(0, 2),
    ],
    source: {
      title: `Etymonline · ${word}`,
      url: `https://www.etymonline.com/word/${word}`,
    },
  };
}

ROOT_LESSONS.injection = {
  ...ROOT_LESSONS.inject,
  parts: [
    ...ROOT_LESSONS.inject.parts,
    suffix("-ion", "名词后缀，表示动作或过程。"),
  ],
  logic:
    "向内投入、送入 → 把液体送入身体的行为 → 注射；将资金或资源送入组织，也可称为 an injection of funds / resources。",
  origin: "经法语或拉丁语 iniectio / iniectionem 传入，与 inject 同根。",
  note: "名词 injection 表达行为或一次注射；inject 是动词。构词是 in- + ject + -ion，不能把它与拼读分块混为一谈。",
  family: [{ word: "inject", meaning: ROOT_LESSONS.inject.logic }],
  source: {
    title: "Etymonline · inject（含 injection 词条）",
    url: "https://www.etymonline.com/word/inject",
  },
};
ROOT_LESSONS.inject.family = [
  {
    word: "injection",
    meaning:
      "in- + ject + -ion：向内送入的行为 → 注射；也用于注入资金等比喻用法。",
  },
];

const nextLessons: Lesson[] = [
  {
    word: "import",
    group: "port",
    parts: [
      prefix("im-", "向内，是 in- 在 p 前的形式。"),
      root("port", "搬运、携带；来自拉丁语 portare。"),
    ],
    logic:
      "向内 + 运送 → 从外部运到内部 → 进口。用于计算机时，把外部文件或数据送入当前系统，就叫导入。",
    origin: "来自拉丁语 importare，含带入、传入之义。",
    note: "进口和出口是相对于观察者所在国家或系统而言的。import 另有重要性、含义等用法，不能都直接翻成进口。",
  },
  {
    word: "export",
    group: "port",
    parts: [prefix("ex-", "向外；出去。"), root("port", "搬运、携带。")],
    logic:
      "向外 + 运送 → 从本地运往外部 → 出口。把系统内部的数据输出为外部文件，则是导出。",
    origin: "由拉丁语 ex- 与 portare 构成的相关词传入英语。",
    note: "与 import 成对记：import 向内，export 向外；变化的是方向，port 的搬运含义不变。",
  },
  {
    word: "portable",
    group: "port",
    parts: [
      root("port", "搬运、携带。"),
      suffix("-able", "可以被……的；构成形容词。"),
    ],
    logic:
      "携带 + 可以被……的 → 能够从一处带到另一处 → 便携的。portable computer 的重点是便于携带，不是“港口的电脑”。",
    origin: "经法语 portable，来自拉丁语 portabilis，与 portare 同根。",
    note: "这里 port 的线索是携带；不要直接把独立单词 port 的港口义套进来。",
  },
  {
    word: "project",
    group: "ject",
    parts: [
      prefix("pro-", "向前。"),
      root("ject", "投、掷；来自拉丁语 iacere 的词干变体。"),
    ],
    logic:
      "向前 + 投出 → 把影像投到屏幕上，是投射；把想法向未来展开、提出要做的事 → 计划、项目。名词项目和动词投射有共同来源，但不是同一个用法。",
    origin: "与拉丁语 proicere / proiectus 有关，指向前投出、伸出。",
    note: "名词 project 与动词 project 的重音不同，请对照各自词性听读。词根能串联意思，不能替代读音和搭配学习。",
  },
  {
    word: "reject",
    group: "ject",
    parts: [prefix("re-", "向后；退回。"), root("ject", "投、掷。")],
    logic:
      "向后 + 掷回 → 将送到面前的东西退回、不收下 → 拒绝、驳回。拒收申请或不接受提议，都可以沿着“不收下”的逻辑理解。",
    origin: "来自拉丁语 reicere 的相关形式，由 re- 与 iacere 的词干变体构成。",
    note: "re- 在这里表示退回，不是“再次”。reject an offer 是拒绝提议，不是重新提出提议。",
  },
  {
    word: "describe",
    group: "scrib",
    parts: [
      prefix("de-", "向下；记下。"),
      root("scrib", "写；来自拉丁语 scribere。"),
      suffix("e", "拼写词尾，没有独立的派生词义。"),
    ],
    logic:
      "记下 + 写 → 把事物的样貌或情况写出来 → 描述。后来不局限于书写，用语言说清楚样貌、过程或感受也可以 describe。",
    origin: "来自拉丁语 describere，已有写下、描绘等意思。",
    note: "de- 在这里不是“去掉”。describe 是写出来、说清楚，不是删除文字。",
  },
  {
    word: "prescribe",
    group: "scrib",
    parts: [
      prefix("pre-", "在前；预先。"),
      root("scrib", "写。"),
      suffix("e", "拼写词尾，没有独立的派生词义。"),
    ],
    logic:
      "预先 + 写下 → 把别人应当如何做先写成规定 → 规定。医生预先指定用什么药或治疗方法，就是开处方。",
    origin: "来自拉丁语 praescribere，含预先写下、事先规定等意思。",
    note: "prescribe 强调规定或指定做法，describe 强调描述情况；二者不能因为都含 scrib 就混用。",
  },
  {
    word: "subscribe",
    group: "scrib",
    parts: [
      prefix("sub-", "在下面。"),
      root("scrib", "写。"),
      suffix("e", "拼写词尾，没有独立的派生词义。"),
    ],
    logic:
      "在下面 + 写 → 在文书底部签名 → 表示同意或承诺；承诺定期购买刊物、服务 → 订阅。subscribe to an opinion 则表示赞同某个观点。",
    origin: "来自拉丁语 subscribere，含在下面写、签名、同意等意思。",
    note: "订阅不一定付费；构词中的签名是帮助串联词义的线索，不表示今天每次订阅都真的要签字。",
  },
];
for (const lesson of nextLessons)
  ROOT_LESSONS[lesson.word] = {
    kind: "词根与词义推导",
    parts: lesson.parts,
    logic: lesson.logic,
    origin: lesson.origin,
    note: lesson.note,
    family: nextLessons
      .filter(
        (other) => other.group === lesson.group && other.word !== lesson.word,
      )
      .map((other) => ({
        word: other.word,
        meaning:
          other.parts.map((p) => p.text).join(" + ") + "：" + other.logic,
      }))
      .slice(0, 3),
    source: {
      title: `Etymonline · ${lesson.word}`,
      url: `https://www.etymonline.com/word/${lesson.word}`,
    },
  };
// Link the new members back into the already published family.
ROOT_LESSONS.inject.family = [
  { word: "injection", meaning: "注入的行为 → 注射。" },
  ...nextLessons
    .filter((l) => l.group === "ject")
    .map((l) => ({ word: l.word, meaning: l.logic })),
];

Object.assign(ROOT_LESSONS, BATCH2_LESSONS);

Object.assign(ROOT_LESSONS, BATCH3_LESSONS);

Object.assign(ROOT_LESSONS, BATCH4_LESSONS, BATCH5_LESSONS, MODERN_LESSONS);
const RELATED_COMPARISONS: Record<string, string> = {
  acceptable:
    "accept（接受）+ -able（可以被……的）→ 可接受的；判断对象是否达到接纳标准。",
  exception: "ex-（向外）+ cept（取）+ -ion → 从一般范围中取出的情况 → 例外。",
  captive: "capt（抓住）+ -ive → 被抓住、受控制的 → 被俘的；也可指俘虏。",
};
// Fill comparisons with actual written explanations, never a bare list of word names.
for (const lesson of Object.values(ROOT_LESSONS))
  for (const related of lesson.family) {
    if (!related.meaning)
      related.meaning =
        ROOT_LESSONS[related.word]?.logic ??
        RELATED_COMPARISONS[related.word] ??
        "";
  }

Object.assign(ROOT_LESSONS, COMPOUND_LESSONS);

Object.assign(ROOT_LESSONS, BATCH6_LESSONS);

Object.assign(ROOT_LESSONS, PREFIX_LESSONS);

Object.assign(ROOT_LESSONS, PRODUCTIVE_LESSONS);

Object.assign(ROOT_LESSONS, SCIENCE_LESSONS);

Object.assign(ROOT_LESSONS, ACTION_LESSONS);

Object.assign(ROOT_LESSONS, QUALITY_LESSONS);

Object.assign(ROOT_LESSONS, EVERYDAY_ORIGINS);

Object.assign(ROOT_LESSONS, NAME_NUMBER_LESSONS);

Object.assign(ROOT_LESSONS, FEELING_LESSONS, PRONOUN_LESSONS);

Object.assign(ROOT_LESSONS, ACTIVITY_LESSONS);

Object.assign(ROOT_LESSONS, PERCEPTION_LESSONS);

import { COMMUNICATION_LESSONS } from "./communicationRootLessons";
Object.assign(ROOT_LESSONS, COMMUNICATION_LESSONS);

import { SOCIETY_SCIENCE_LESSONS } from "./societyScienceLessons";
Object.assign(ROOT_LESSONS, SOCIETY_SCIENCE_LESSONS);

import { NATURE_LIFE_LESSONS } from "./natureLifeLessons";
Object.assign(ROOT_LESSONS, NATURE_LIFE_LESSONS);

import { DAILY_COMPOUND_LESSONS } from "./dailyCompoundLessons";
Object.assign(ROOT_LESSONS, DAILY_COMPOUND_LESSONS);

import { STATE_ACTION_LESSONS } from "./stateActionLessons";
Object.assign(ROOT_LESSONS, STATE_ACTION_LESSONS);

import { ADVERB_MEANING_LESSONS } from "./adverbMeaningLessons";
Object.assign(ROOT_LESSONS, ADVERB_MEANING_LESSONS);

import { TEN_ROUND_LESSONS } from "./lessonRounds";
import {
  finishRoundLessons,
  finishNextRoundLessons,
  finishRemainingNineRounds,
} from "./lessonRoundCorrections";
finishRoundLessons(TEN_ROUND_LESSONS);
finishNextRoundLessons(TEN_ROUND_LESSONS);
finishRemainingNineRounds(TEN_ROUND_LESSONS);
Object.assign(ROOT_LESSONS, TEN_ROUND_LESSONS);
