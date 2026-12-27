import type { WordOrigin } from "./wordOrigins";
type Row = [string, string, string, string, string, string];
const rows: Row[] = [
  [
    "act",
    "act",
    "做、行动、表演；与拉丁语 agere 的相关形式有关。",
    "行动、做事 → 行为；在舞台上执行角色的行动 → 表演。作名词时也可指一个行为、戏剧的一幕等。",
    "这是基础词，不需要硬拆出不存在的英语前缀后缀。",
    "actor,action,active",
  ],
  [
    "actor",
    "act|-or",
    "做、表演|表示行为执行者的名词成分",
    "从事表演的人 → 演员；在更广泛语境中，也可指参与某件事并发挥作用的行动者。",
    "actor 现在可用于不同性别的演员，不必把它仅理解为男性；特定奖项或表达另按惯例。",
    "act,action,active",
  ],
  [
    "action",
    "act|-ion",
    "做、行动|表示行为、过程或结果的名词后缀",
    "做某事 → 做事的行为或过程 → 行动。take action 侧重实际采取措施，不只是在心中有想法。",
    "action 还可指诉讼、情节中的动作等具体用法，不能只用一个中文标签覆盖。",
    "act,active,activity",
  ],
  [
    "active",
    "act|-ive",
    "做、行动|具有某种作用、倾向或状态的形容词后缀",
    "处在行动中、能发挥作用 → 活跃的、积极活动的；设备或账户处于工作状态，也可用 active。",
    "active 的反面要看语境：可能是 inactive，不一定是 lazy。",
    "act,activity,activate",
  ],
  [
    "activity",
    "activ|-ity",
    "active 对应的词干：活跃、行动中的|表示性质、状态或活动的名词后缀",
    "行动、活跃的状态 → 活动；具体的一项活动 → an activity。它可指总体活动程度，也可指安排的一件事。",
    "active 变 activity 有词尾变化，不能写成 activeity。",
    "active,action,activate",
  ],
  [
    "activate",
    "activ|-ate",
    "active 对应词干：处于作用中的|使进入某种状态、构成动词",
    "使某物进入能够工作、发挥作用的状态 → 激活。程序、装置或账户都可以成为对象。",
    "activate 强调启动作用，不等于任何情况下都要创建一个新对象。",
    "active,activity,activated",
  ],
  [
    "activated",
    "activate|-ed",
    "激活、使发挥作用|过去式或过去分词形式",
    "激活这个动作已经发生，或物体处在被激活的状态 → activated。具体是过去动作还是被动、状态，需看句法。",
    "不是所有 -ed 形式都只是过去时间标签；也可用于被动或形容词式描述。",
    "activate,active,activity",
  ],
  [
    "react",
    "re-|act",
    "回、回应|行动、做事",
    "对外界刺激作出回过来的行动 → 反应。人可对消息作出反应，物质也可发生化学反应。",
    "re- 在这里不能一律译成再做一次；重点是回应。",
    "act,reactor,action",
  ],
  [
    "interact",
    "inter-|act",
    "相互、在……之间|行动、发挥作用",
    "双方或多方彼此作用 → 互动、相互影响。人与人可以互动，两个系统也可以相互作用。",
    "相互作用不自动意味着影响大小相等；需看实际关系。",
    "act,react,action",
  ],
  [
    "enact",
    "en-|act",
    "使进入、使成为|行动、执行",
    "使某事落实为行动 → 实施、制定；把故事付诸表演，也可表示演出。现代常见 enact a law 是制定法律。",
    "制定法律的意义是约定用法，不可仅凭字面推断所有实施都该用 enact。",
    "act,action,actor",
  ],
  [
    "create",
    "creat|e",
    "使产生、带来、创造；与拉丁语 creare 的相关词干有关|拼写词尾，没有独立派生词义",
    "使原来没有的事物产生 → 创造、创作。可以是作品、机会，也可以是问题；创造不一定是正面结果。",
    "不表示所有 create 都是从绝对的无中生有；也可利用现有材料形成新结果。",
    "creation,creative,creature",
  ],
  [
    "creation",
    "creat|-ion",
    "产生、创造|表示行为或结果的名词后缀",
    "使事物产生 → 创造的过程；被创作出来的结果 → 创作物。两种用法分别侧重过程和成果。",
    "create 到 creation 是词干与名词后缀的关系，不是按拼读音节划分。",
    "create,creative,creature",
  ],
  [
    "creative",
    "creat|-ive",
    "创造、产生|具有相应能力或特点的形容词后缀",
    "能产生新想法、方法或作品 → 有创造力的。它可以描述人，也可描述做法和解决问题的方式。",
    "creative 不只用于绘画音乐，也不保证每个新点子都有效或合适。",
    "create,creation,creature",
  ],
  [
    "creature",
    "creat|-ure",
    "产生、创造|这里联系被创造的事物、产物这一名词形式",
    "产生出来的事物 → 有生命的存在 → 生物、动物。现代常用义不要求说话者对生命起源作出特定判断。",
    "creature 不等于 creation 的任意同义词；现代语境常指生命体，尤其动物。",
    "create,creation,creative",
  ],
];
export const ACTION_LESSONS: Record<string, WordOrigin> = {};
const grammar = {
  title: "Cambridge · Word formation（构词规则）",
  url: "https://dictionary.cambridge.org/us/grammar/british-grammar/word-formation_2",
};
for (const [word, split, meanings, logic, note, related] of rows) {
  const parts = split.split("|"),
    defs = meanings.split("|");
  ACTION_LESSONS[word] = {
    kind: "词根、词性与词义",
    parts: parts.map((text, i) => ({
      text,
      role: text.startsWith("-")
        ? "后缀 / 词尾"
        : text.endsWith("-")
          ? "前缀"
          : text === "e"
            ? "拼写词尾"
            : "基础词 / 词根",
      meaning: defs[i],
    })),
    logic,
    note,
    family: related.split(",").map((word) => ({ word, meaning: "" })),
    source: ["create", "creature", "actor"].includes(word)
      ? {
          title: `Etymonline · ${word}`,
          url: `https://www.etymonline.com/word/${word}`,
        }
      : grammar,
  };
}
for (const item of Object.values(ACTION_LESSONS))
  for (const f of item.family)
    f.meaning =
      ACTION_LESSONS[f.word]?.logic ??
      (f.word === "reactor"
        ? "执行某种反应过程的装置 → 反应器；具体类型由语境限定。"
        : "");
