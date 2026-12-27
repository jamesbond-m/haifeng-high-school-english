import type { WordOrigin } from "./wordOrigins";
type Row = [string, string, string, string, string, string];
const rows: Row[] = [
  [
    "support",
    "sup-|port",
    "从下面，对应 sub- 的同化形式|搬运、承载",
    "从下面承载重量 → 支撑；把支撑扩展到行动、资源和立场 → 支持、资助。",
    "support an argument 是提供论据支持，support a family 是负担家庭生活，不能一律译成托住。",
    "report,porter",
  ],
  [
    "report",
    "re-|port",
    "回来、向回|携带、传递",
    "把消息带回来 → 向别人说明所见所知 → 报告、报道；记录这些消息的成文材料 → 报告。",
    "这里的 port 是携带词根，不是港口这个独立名词；报道是否准确仍须核实。",
    "reporter,support",
  ],
  [
    "porter",
    "port|-er",
    "搬运、承载|表示执行者的名词成分",
    "承担搬运行李、货物的工作的人 → 搬运工、行李员。",
    "这里讲搬运者；表示守门人的 porter 是另一条与门有关的来源，不能混为一个词根。",
    "support,report",
  ],
  [
    "dictionary",
    "diction|-ary",
    "说出的词语，联系拉丁语 dictio|来源中表示与词语有关、构成词汇集的成分",
    "词语的集合 → 汇集词语并提供释义等信息的书或工具 → 词典。",
    "英语经中世纪拉丁语 dictionarium 等形式借入；不是现代先有 diction 再随意加 ary 得出的任何事物。",
    "diction,verdict",
  ],
  [
    "diction",
    "dict|-ion",
    "说，联系拉丁语 dicere|行为或表达方式的名词成分",
    "说话、表达 → 用词方式与说话的清晰程度 → 措辞、吐字。",
    "写作中的 diction 常指词语选择；演讲中的 diction 也可谈吐字。不是词典的简称。",
    "dictionary,verdict",
  ],
  [
    "verdict",
    "ver|dict",
    "真，联系古法语表示真实的成分|说、陈述，与拉丁语 dicere 同族",
    "真实的陈述这一来源线索 → 陪审团等作出的正式裁决 → 裁决、定论。",
    "经法语借入后，拼写受拉丁语形式影响；名称包含真，不代表任何裁决必然没有错误。",
    "diction,dictionary",
  ],
  [
    "subject",
    "sub-|ject",
    "在下面|投放、放置，联系拉丁语 iacere",
    "放在下面 → 处于某种权力或作用之下；被放在讨论或研究之下的内容 → 主题、学科。",
    "这是串联多义的线索。主语、臣民、使遭受等义项还要看词性与搭配，不能逐字直译。",
    "object,subjective",
  ],
  [
    "object",
    "ob-|ject",
    "在前面、相对、对着|投放、放置",
    "放在眼前或意识面前的东西 → 对象、物体；提出相反意见 → 反对。",
    "名词 object 与动词 object 的重音通常不同；反对常用 object to，其中 to 是介词。",
    "subject,objection",
  ],
  [
    "objection",
    "ob-|ject|-ion",
    "对着、反对|投放、提出|行为或结果的名词成分",
    "把相反意见提出 → 对某事的异议、反对理由。",
    "an objection 常是具体的一项反对意见；objection to 后接名词或动名词。",
    "object,subject",
  ],
  [
    "concept",
    "con-|cept",
    "来源中有加强作用|拿取、容纳，联系 capere 的词干变体",
    "将想法在心中形成并把握 → 概念、观念。词根提供把握的线索，不等于手拿实物。",
    "这是从拉丁语 conceptum 等形式借入的词；con- 在这里不能机械解释成和别人共同。",
    "conception,reception",
  ],
  [
    "receive",
    "re-|ceive",
    "来源含 re-，其具体作用在此不宜机械直译|拿取、接纳，联系拉丁语 capere 的组合词干",
    "把给到或传来的东西接纳到自己这里 → 收到、接收；接待来访者也是接纳的一种。",
    "收到礼物、收到信号和接待来宾共用接纳线索；这里不能把 re- 一概讲成再次。",
    "reception,concept",
  ],
  [
    "reception",
    "re-|cept|-ion",
    "与 receive 同源的前部成分|接纳、接收|行为或结果的名词成分",
    "接收这件事 → 接收信号的情况；接待来宾 → 接待、接待处；迎接宾客的聚会 → 招待会。",
    "接待处、招待会与信号接收是不同义项，靠前后的场景词判断。",
    "receive,receptionist",
  ],
];
export const COMMUNICATION_LESSONS: Record<string, WordOrigin> = {};
for (const [word, split, defs, logic, note, related] of rows) {
  const meanings = defs.split("|");
  COMMUNICATION_LESSONS[word] = {
    kind: "词根与词义推导",
    parts: split.split("|").map((text, i) => ({
      text,
      role: text.endsWith("-")
        ? "前缀"
        : text.startsWith("-")
          ? "后缀"
          : "词根 / 词干",
      meaning: meanings[i],
    })),
    logic,
    note,
    family: related.split(",").map((word) => ({ word, meaning: "" })),
    source: {
      title: `Etymonline · ${word}`,
      url: `https://www.etymonline.com/word/${word}`,
    },
  };
}
const derived: Row[] = [
  [
    "reporter",
    "report|-er",
    "报告、报道|做某项工作的人",
    "把新闻采访、报道作为工作的人 → 记者；也可指进行报告的人或工具。",
    "记者的职责包含获取、核实和传达信息；不是任何转发消息的人都一定具有记者身份。",
    "report,support",
  ],
  [
    "supportive",
    "support|-ive",
    "支持、帮助|具有某种性质的形容词后缀",
    "提供支持和帮助 → 支持的、给予鼓励的。从承载重量引申到帮助别人面对困难。",
    "a supportive friend 强调给予帮助和鼓励，不是朋友的身体承重能力。",
    "support,report",
  ],
  [
    "receptionist",
    "reception|-ist",
    "接待、接待处|从事某项工作的人",
    "负责接待来访者、处理前台事务的人 → 接待员、前台人员。",
    "reception 有招待会等义项，但 receptionist 通常指岗位，不是所有参加招待会的人。",
    "reception,receive",
  ],
  [
    "subjective",
    "subject|-ive",
    "感受、判断的主体|具有某种性质或关系的形容词后缀",
    "依赖感受主体自身的经验与判断 → 主观的。观察者不同，评价可能不同。",
    "主观不自动等于虚假；subjective experience 可以是真实发生的个人感受。",
    "subject,objective",
  ],
  [
    "objective",
    "object|-ive",
    "认识指向的对象|具有某种性质或关系的形容词后缀",
    "侧重对象本身、尽量不受个人偏好左右 → 客观的；名词还可指行动指向的目标。",
    "客观的与目标两个义项要依词性区分，不能见到 objective 都译成客观。",
    "object,subjective",
  ],
  [
    "acceptable",
    "accept|-able",
    "接受、认可|可以被……、达到可接受条件的形容词后缀",
    "能够被接受或符合基本要求 → 可接受的、合意的。",
    "acceptable 不一定表示优秀，常只是已经满足最低标准或得到认可。",
    "acceptance,receive",
  ],
  [
    "acceptance",
    "accept|-ance",
    "接受、认可|行为、状态或结果的名词后缀",
    "接受或认可这件事 → 接受、认可；在申请等场景可指录取、接纳。",
    "收到东西 receive 与认可接受 accept 不完全一样，acceptance 侧重接纳或同意。",
    "acceptable,receive",
  ],
  [
    "rejection",
    "reject|-ion",
    "拒绝、驳回|行为或结果的名词后缀",
    "拒绝某事的行为或结果 → 拒绝、驳回；身体排斥移植物也用这一名词。",
    "可联系 reject 中向回投的词根线索，但医学排斥不是有意识说不。",
    "object,objection",
  ],
  [
    "exceptional",
    "exception|-al",
    "例外、超出常规的情况|与某事有关的形容词后缀",
    "不属于通常情况 → 异常的、特殊的；好得超出常规 → 杰出的。",
    "exceptional circumstances 强调特殊情况，未必是好事；exceptional talent 常是赞扬。",
    "exception,acceptable",
  ],
  [
    "conception",
    "conceiv|-tion",
    "构想、形成想法，对应 conceive 的词干变化|行为或结果的名词成分",
    "在心中形成想法 → 构想、理解；在生育语境中另指受孕。",
    "名词形式实际写作 conception，和 conceive 共享 ceiv/cept 词干变化；不能按显示式直接拼接。",
    "concept,reception",
  ],
];
for (const [word, split, defs, logic, note, related] of derived) {
  const meanings = defs.split("|");
  COMMUNICATION_LESSONS[word] = {
    kind: "基础词与派生",
    parts: split.split("|").map((text, i) => ({
      text,
      role: text.startsWith("-") ? "后缀" : "基础词 / 词干",
      meaning: meanings[i],
    })),
    logic,
    note,
    family: related.split(",").map((word) => ({ word, meaning: "" })),
    source: {
      title: "Cambridge · Word formation（现代构词规则）",
      url: "https://dictionary.cambridge.org/us/grammar/british-grammar/word-formation_2",
    },
  };
}
// 名词使用实际的 cept 词干，以免读者把分析式当成错误拼写。
COMMUNICATION_LESSONS.conception.parts[0] = {
  text: "concept",
  role: "词干",
  meaning: "与 conceive 对应的形成、构想词干，联系拉丁语 concipere",
};
COMMUNICATION_LESSONS.conception.parts[1].text = "-ion";
COMMUNICATION_LESSONS.conception.note =
  "conceive 与 conception 共享 ceiv/cept 词干变化；构想与受孕两个义项须依语境区分。";
const glosses: Record<string, string> = {
  acceptance: "接受、接纳或认可所形成的行为或状态。",
  exception: "从一般规则或常见情况中排除的个别情况 → 例外。",
};
for (const lesson of Object.values(COMMUNICATION_LESSONS))
  for (const f of lesson.family)
    f.meaning = COMMUNICATION_LESSONS[f.word]?.logic ?? glosses[f.word] ?? "";
