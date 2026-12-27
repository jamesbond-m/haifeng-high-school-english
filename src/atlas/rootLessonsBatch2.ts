import type { WordOrigin } from "./wordOrigins";
type Row = [string, string, string, string, string, string, string];
// word, family, prefix, prefix meaning, root, root meaning, individual semantic explanation
const rows: Row[] = [
  [
    "transmit",
    "mit",
    "trans-",
    "跨越；从一处到另一处。",
    "mit",
    "发送、放出；来自拉丁语 mittere，与 miss- 是同一词族的词干变体。",
    "跨越 + 发送 → 从一处传到另一处 → 传送、传播。被传递的可以是信号、消息，也可以是疾病；不能只记成发送电子消息。",
  ],
  [
    "submit",
    "mit",
    "sub-",
    "在下面；置于某人权力之下。",
    "mit",
    "送、放。",
    "放在他人权力之下 → 交由他人判断、处理 → 提交；把自己置于这种关系中 → 服从。submit an application 和 submit to authority 是不同用法。",
  ],
  [
    "emit",
    "mit",
    "e-",
    "向外，是 ex- 的一种形式。",
    "mit",
    "发送、放出。",
    "向外 + 放出 → 由物体向外释放 → 发出、排放。光、热、声音和气体都可以被 emit；它不局限于污染。",
  ],
  [
    "admit",
    "mit",
    "ad-",
    "向；到。",
    "mit",
    "放行、送入。",
    "放进去 → 允许进入、接纳；在讨论中允许一个说法作为事实被接受 → 承认。学校接收学生和承认错误，分别走这两条词义线。",
  ],
  [
    "convert",
    "vert",
    "con-",
    "一起；在这个词中联系整体转变，不宜机械译成共同。",
    "vert",
    "转、转向；来自拉丁语 vertere，与 vers- 同源。",
    "转向、转变 → 从一种形式或用途变成另一种 → 转换、改造。convert a file 是改变格式，不是简单复制文件。",
  ],
  [
    "reverse",
    "vert",
    "re-",
    "往回；向后。",
    "vers",
    "转，是 vert- 的词干变体。",
    "往回 + 转 → 改成相反的方向或次序 → 反转、倒转；用于决定或趋势，可以指撤销决定、扭转趋势。",
  ],
  [
    "divert",
    "vert",
    "di-",
    "离开、转向别处，与 dis- 的形式及相关拉丁词有关。",
    "vert",
    "转、转向。",
    "向别处 + 转 → 改变原来的路线或目标 → 使改道、转移。交通可以改道，注意力也可以转向别处。",
  ],
  [
    "compress",
    "press",
    "com-",
    "一起；聚拢。",
    "press",
    "按压、挤压，来自拉丁语 premere 的相关词干。",
    "一起 + 挤压 → 把分散的部分压紧、占用更小空间 → 压缩。文件压缩也沿用缩小所占空间的概念，不表示字节真的被物理挤压。",
  ],
  [
    "express",
    "press",
    "ex-",
    "向外。",
    "press",
    "按压、挤出。",
    "本义联系向外压出；英语中发展出把心里的内容显现出来 → 表达。用语言、表情或艺术把感受表现出来，都可以 express。",
  ],
  [
    "impress",
    "press",
    "im-",
    "向内，是 in- 在 p 前的形式，不是否定。",
    "press",
    "按压。",
    "向内 + 压入 → 压下痕迹；用于心智 → 留下深刻影响 → 使印象深刻。像印章留下印记，是帮助理解的画面。",
  ],
];
export const BATCH2_LESSONS: Record<string, WordOrigin> = {};
for (const [word, group, pre, preMeaning, stem, stemMeaning, logic] of rows) {
  BATCH2_LESSONS[word] = {
    kind: "词根与词义推导",
    parts: [
      { text: pre, role: "前缀", meaning: preMeaning },
      { text: stem, role: "词根", meaning: stemMeaning },
      ...(word === "reverse"
        ? [{ text: "e", role: "拼写词尾", meaning: "没有独立的派生词义。" }]
        : []),
    ],
    logic,
    origin:
      group === "mit"
        ? "与拉丁语 mittere（发送、放出）及其带前缀的形式有关，名词形式中常见 miss-。"
        : group === "vert"
          ? "与拉丁语 vertere（转）及带前缀的相关形式有关，词干可出现 vert / vers 的变化。"
          : "与拉丁语 premere（压）及其带前缀的相关形式有关。",
    note:
      word === "express"
        ? "这里解释表达这一组词义；express 作特快、快递等用法时，不能机械套用同一条简单推导。"
        : word === "submit"
          ? "提交某物用 submit something；表示服从时通常是 submit to somebody / something。"
          : word === "admit"
            ? "承认做过某事可用 admit doing；不要把每个 admit 都翻译成允许进入。"
            : "前缀给出方向线索；本义到现代用法之间的联系帮助记忆，不代表可以仅凭片段猜出所有义项。",
    family: rows
      .filter((r) => r[1] === group && r[0] !== word)
      .slice(0, 3)
      .map((r) => ({ word: r[0], meaning: r[2] + " + " + r[4] + "：" + r[6] })),
    source: {
      title: `Etymonline · ${word}`,
      url: `https://www.etymonline.com/word/${word}`,
    },
  };
}
const nouns: [string, string, string, string, string][] = [
  [
    "transmission",
    "transmit",
    "trans-",
    "miss",
    "跨越发送 → 传送的行为、过程 → 传输、传播；机械领域还可指把发动机动力传出去的传动系统。",
  ],
  [
    "emission",
    "emit",
    "e-",
    "miss",
    "向外放出 → 释放的行为或放出的东西 → 发射、排放。讨论气体排放时常见复数 emissions。",
  ],
  [
    "admission",
    "admit",
    "ad-",
    "miss",
    "允许进入 → 准入、入场；允许某说法被当作事实接受 → 承认。入场费是 admission price 的省略用法，不能只凭词根猜出。",
  ],
  [
    "conversion",
    "convert",
    "con-",
    "vers",
    "从一种状态转成另一种 → 转换的行为或结果 → 转换、改造。词根从 vert 变成 vers，词族仍然相同。",
  ],
  [
    "impression",
    "impress",
    "im-",
    "press",
    "向内压 → 压出的印记；外界事物在心里留下影响 → 印象。first impression 是初次接触形成的印象，不是一个物理印章。",
  ],
  [
    "expression",
    "express",
    "ex-",
    "press",
    "把内在内容显现出来 → 表达的行为或形式；表现在脸上 → 表情，用语言形成固定说法 → 表达方式、词语。",
  ],
];
for (const [word, base, pre, stem, logic] of nouns) {
  const parent = BATCH2_LESSONS[base];
  BATCH2_LESSONS[word] = {
    ...parent,
    parts: [
      { ...parent.parts[0], text: pre },
      { text: stem, role: "词根变体", meaning: parent.parts[1].meaning },
      {
        text: "-ion",
        role: "名词后缀",
        meaning: "表示行为、过程或结果；构词中的词根与拼读音块不是同一种划分。",
      },
    ],
    logic,
    note:
      stem === "miss"
        ? "mit 变成 miss 是同一词族的词干变化，不是另一个新词根。"
        : stem === "vers"
          ? "vert 变成 vers 是同一词族的词干变化，不是另一个新词根。"
          : "press 保留按压的核心意思，-ion 使它成为描述行为、结果或表现形式的名词。",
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
BATCH2_LESSONS.credible = {
  kind: "词根与后缀",
  parts: [
    { text: "cred", role: "词根", meaning: "相信、信任，来自拉丁语 credere。" },
    {
      text: "-ible",
      role: "形容词后缀",
      meaning: "可以被……的，作用类似 -able。",
    },
  ],
  structureNote: "这里没有否定前缀。",
  logic:
    "相信 + 可以被……的 → 可以相信的、值得相信的 → 可信的。credible evidence 是有可信度的证据，不是证据自己会相信别人。",
  origin: "来自拉丁语 credibilis，含值得相信之义。",
  note: "credible 描述是否可信，不表示已经证明为真；credulous 则形容轻信的人，意义不同。",
  family: [
    {
      word: "incredible",
      meaning: "in-（不）+ cred + -ible → 难以相信；也可表示惊人的。",
    },
    { word: "credibility", meaning: "可信这种性质 → 可信度。" },
  ],
  source: {
    title: "Etymonline · credible",
    url: "https://www.etymonline.com/word/credible",
  },
};
BATCH2_LESSONS.incredible = {
  ...BATCH2_LESSONS.credible,
  parts: [
    {
      text: "in-",
      role: "否定前缀",
      meaning: "不；这里与 inspect 中表示向内的 in- 不同。",
    },
    ...BATCH2_LESSONS.credible.parts,
  ],
  logic:
    "不 + 可以相信 → 令人难以相信的。可以是真的不可信，也可以夸张地形容非同寻常、令人惊叹的人或事。",
  origin: "来自拉丁语 incredibilis，由否定 in- 与 credibilis 组成。",
  note: "incredible performance 常是称赞表演惊人，不是在指控它虚假；必须结合语境。",
  family: [
    {
      word: "credible",
      meaning: "值得相信的；credible 与 incredible 的区别先从否定关系理解。",
    },
    { word: "credibility", meaning: "可信度；名词不再表示具体的人或事物。" },
  ],
  source: {
    title: "Etymonline · incredible",
    url: "https://www.etymonline.com/word/incredible",
  },
};
BATCH2_LESSONS.credibility = {
  ...BATCH2_LESSONS.credible,
  parts: [
    {
      text: "credibil",
      role: "词干",
      meaning:
        "来自 credible 的对应词干，核心是值得相信；包含 cred 与形容词成分。",
    },
    { text: "-ity", role: "名词后缀", meaning: "某种性质或状态。" },
  ],
  logic:
    "值得相信 + 这种性质 → 可信度。研究、证人或消息来源的 credibility 指它有多值得信任，而不是相信这件事本身。",
  origin: "与拉丁语 credibilitas 有关，与 credible 同根。",
  note: "不是在 credible 后面原样拼上 ity；可以记 credible → credibility，留意拼写变化。",
  family: [
    { word: "credible", meaning: "可信的：形容词，描述性质。" },
    { word: "incredible", meaning: "难以相信的、惊人的：加入否定前缀。" },
  ],
  source: {
    title: "Etymonline · credibility",
    url: "https://www.etymonline.com/word/credibility",
  },
};
