import type { WordOrigin } from "./wordOrigins";
type Row = [string, string, string, string, string, string, string];
// word, decomposition, component meanings, semantic chain, source note, usage distinction, related words
const rows: Row[] = [
  [
    "information",
    "in-|form|-ation",
    "向内|赋予形态、塑造，与拉丁语 formare 有关|构成表示过程或结果的名词",
    "赋予形态、使理解形成 → 教导、告知 → 传达给人的内容 → 信息。这里的信息可以改变人的理解，不是把物体装进某个形状。",
    "经法语及拉丁语 informatio 相关形式传入，与 inform 同根。",
    "通常是不可数名词：一条信息说 a piece of information，不说 an information。",
    "inform,formation",
  ],
  [
    "formation",
    "form|-ation",
    "形态、使成形|行为、过程或结果的名词后缀",
    "使事物形成 → 形成的过程 → 形成；各部分排列成一定形态 → 队形、构造。岩层的形成和队伍的排列，分别突出过程与结果。",
    "与拉丁语 formatio 及 formare 相关，经法语等途径进入英语。",
    "formation 不等于所有 information；二者虽然有 form 片段，整个词的结构与意思不同。",
    "form,information",
  ],
  [
    "independent",
    "in-|depend|-ent",
    "不，否定前缀|依赖；由悬挂、依靠引申|构成表示状态的形容词",
    "依赖某物 → dependent；不处于这种依赖状态 → independent → 独立的。国家、判断或个人生活，都可能从不同方面独立。",
    "由否定 in- 与 dependent 构成。",
    "independent of 表示不依赖某事物；不能把这里的 in- 解释成向内。",
    "dependent,independence",
  ],
  [
    "dependence",
    "depend|-ence",
    "悬挂、依靠 → 依赖|名词后缀，表示状态或关系",
    "需要某物支撑 → 依赖；把这种关系作为一种状态来谈 → dependence。对某个人的依靠和对某种物质的依赖，内容不同但关系相似。",
    "与法语 dépendance、拉丁语 dependentia 有关。",
    "常见 dependence on；它表达关系或状态，不是直接描述一个人独立与否的形容词。",
    "depend,independent",
  ],
  [
    "description",
    "de-|script|-ion",
    "记下、写下|写；scrib- 在这里变为 script-|表示行为、过程或结果的名词后缀",
    "写下事物的情况 → 描述；把描述的行为或具体内容作为名词 → description。a description of a place 是对地方情况的描述。",
    "来自法语及拉丁语 descriptio 相关形式，与 describe 同根。",
    "describe 变成 description 时是 scrib/script 的词干变化；不是随便在 describe 后添加 tion。",
    "describe,prescription,subscription",
  ],
  [
    "prescription",
    "pre-|script|-ion",
    "预先|写，scrib- 的变体|行为或结果的名词后缀",
    "预先写下应当怎么做 → 规定；医生指定治疗或用药 → 处方。处方是指定方案的具体结果，不等于药本身。",
    "与拉丁语 praescriptio 及 praescribere 有关，与 prescribe 同根。",
    "a prescription for medicine 指药的处方；不要把 prescription 直接译为药丸。",
    "prescribe,description,subscription",
  ],
  [
    "permission",
    "per-|miss|-ion",
    "在这里联系放行、让通过|发送、放开，是 mit- 的词干变体|行为或状态的名词后缀",
    "让通过、放行 → 允许；把这种授权作为名词 → permission。ask for permission 是向有权决定的人请求允许。",
    "来自拉丁语 permissio，相关动词 permittere 具有允许、放行之义。",
    "permission 通常不可数；不能把 per- 机械译成每一个，也不能把这个词理解为丢失。",
    "permissible,permissive,submission",
  ],
  [
    "submission",
    "sub-|miss|-ion",
    "置于下面、交由他人处理|送、放，是 mit- 的词干变体|构成行为或结果名词",
    "交由他人判断 → 提交；把自己置于他人权力之下 → 服从。submission 既可指提交的行为，也可指提交的作品或材料。",
    "来自法语或拉丁语 submissio，与 submit 同根。",
    "写作比赛的 submissions 常指投稿作品，而不只是一个抽象的提交动作。",
    "submit,admission,permission",
  ],
  [
    "conclusion",
    "con-|clus|-ion",
    "合在一起、收拢|关闭，clud- 的词干变体|行为或结果的名词后缀",
    "把论证收拢、结束 → 推理最后得出的判断 → 结论；把活动收束 → 结束。文章的 conclusion 是收束讨论的部分。",
    "来自法语及拉丁语 conclusio，与 concludere 同根。",
    "结论必须有证据支撑；有一个 conclusion 不代表推理已经正确。",
    "conclusive,inclusive,exclusive",
  ],
  [
    "exclusive",
    "ex-|clus|-ive",
    "在外面|关闭，是 clud- 的词干变体|构成表示性质的形容词",
    "把其他人或事物关在范围外 → 排他的、独有的。exclusive rights 表示权利只属于指定主体；exclusive club 表示不轻易让外人进入。",
    "来自拉丁语 exclusivus，与 exclude 同根。",
    "exclusive of 表示不包括；不要仅把它当成昂贵或高档的同义词。",
    "inclusive,exclusivity,conclusion",
  ],
  [
    "inclusive",
    "in-|clus|-ive",
    "在里面|关闭、围合，是 clud- 的词干变体|构成表示性质的形容词",
    "把事物纳入范围内 → 包括在内的；把不同人也纳入参与范围 → 包容的。all-inclusive 表示约定范围内的项目都已包含。",
    "来自拉丁语 inclusivus，与 include 同根。",
    "涉及日期范围时 inclusive 包括所说的端点；与 exclusive 的内外方向对照记。",
    "include,exclusive,conclusion",
  ],
  [
    "eruption",
    "e-|rupt|-ion",
    "向外，来自 ex-|破裂、爆开|表示行为、过程的名词后缀",
    "从内部爆开、冲出 → 爆发这一过程 → eruption。火山的 eruption 是一次喷发事件，而 volcano 是火山本身。",
    "来自法语或拉丁语 eruptio，含向外爆开之义。",
    "eruption 与动词 erupt 对应；不是所有爆发都必须伴随火山或火焰。",
    "erupt,interruption,disrupt",
  ],
  [
    "interruption",
    "inter-|rupt|-ion",
    "在中间|打破连续性|表示行为或结果的名词后缀",
    "在连续进行的事情中打断 → 中断这一行为或状态 → interruption。讲话、供电或服务都可能发生中断。",
    "来自法语及拉丁语 interruptio，与 interrupt 同根。",
    "中断强调原本连续的过程被打断，不一定意味着再也不能恢复。",
    "interrupt,eruption,disrupt",
  ],
  [
    "gradually",
    "gradual|-ly",
    "一步一步发生的、逐渐的|把形容词变为描述方式的副词",
    "一步一步 → gradual；以一步一步变化的方式发生 → gradually → 逐渐地。它说明变化如何进行，不是单独命名一个过程。",
    "英语由 gradual 与副词后缀 -ly 构成。",
    "形容逐渐的变化用 gradual change，说明正在逐渐变化用 change gradually，注意词性。",
    "gradual,graduate,graduation",
  ],
  [
    "graduation",
    "gradu|-ation",
    "级、阶段、取得学位，与 gradus 有关|构成行为或过程名词",
    "达到一个学习阶段、获得学位 → 毕业的过程；庆祝授予学位的活动 → 毕业典礼。",
    "与 graduate 相关，另有分等级、刻度等义的演变。",
    "graduate 可以指毕业生或毕业，graduation 是毕业或授位过程，不直接指某位毕业生。",
    "graduate,gradual,gradually",
  ],
  [
    "destruction",
    "de-|struct|-ion",
    "向下、拆下|建造、堆砌；来自 struere|构成表示行为或结果的名词",
    "把原来搭建好的事物拆倒、破坏 → 毁坏这一行为及后果 → destruction。与 construction 的建立方向相对照。",
    "来自法语及拉丁语 destructio，相关动词 destruere 含拆除、毁坏之义。",
    "词根提供的是毁坏构造的线索；destruction 不只用于建筑，也可指生态系统等被严重破坏。",
    "construction,structure,construct",
  ],
];
export const BATCH4_LESSONS: Record<string, WordOrigin> = {};
for (const [
  word,
  decomposition,
  meanings,
  logic,
  origin,
  note,
  family,
] of rows) {
  const pieces = decomposition.split("|"),
    defs = meanings.split("|");
  BATCH4_LESSONS[word] = {
    kind: "构词与词义推导",
    parts: pieces.map((text, i) => ({
      text,
      role: text.startsWith("-")
        ? "后缀"
        : text.endsWith("-")
          ? "前缀"
          : pieces.length === 2 && i === 0
            ? "基础词 / 词干"
            : "词根 / 词干",
      meaning: defs[i],
    })),
    logic,
    origin,
    note,
    family: family.split(",").map((w) => ({ word: w, meaning: "" })),
    source: {
      title: `Etymonline · ${word}`,
      url: `https://www.etymonline.com/word/${word}`,
    },
  };
}
