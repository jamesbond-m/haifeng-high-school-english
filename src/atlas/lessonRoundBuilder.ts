import type { WordOrigin } from "./wordOrigins";
import lexicon from "./originRoundLexicon.json";
type Lexicon = Record<string, { word: string; meaning: string }>;
const lex = lexicon.entries as Lexicon;
const suffixes: Record<string, string> = {
  est: "形容词或副词的最高级词尾，表示比较范围内程度最高；结合本词具体义项",
  ee: "表示接受某种动作、服务或安排的人，须结合本词的关系方向",
  ure: "表示相关行为、状态或结果的名词后缀，词干可能有拼写变化",
  ular: "表示与相应结构、单元有关或由其组成的形容词后缀",
  iate: "构成开始、使发生或使成为相应状态的动词成分",
  icate: "构成使具有相应作用、进行相应活动的动词成分",
  an: "表示与相应事物、地区或制度有关的，也可表示相关的人",
  ally: "构成副词，表达方式、程度、范围或相关方面",
  ly: "形成副词，表示方式、程度、范围或对整句的评价",
  ness: "把性质、状态或程度表达为名词",
  ment: "把动作、相关结果或事物表达为名词",
  able: "形成形容词，说明可以、适合或具有相应性质",
  ible: "形成形容词，说明能够或适于发生相应情况",
  er: "表示相关动作的执行者、具有某功能的器具或处于某关系中的人",
  or: "表示相关动作的执行者或承担某功能的器具",
  ist: "表示从事某领域活动或持某种主张的人",
  ism: "表示相关的思想体系、制度、活动或状态",
  ing: "把动作表达为活动、过程、结果，或具有相应作用的性质",
  ed: "表示动作后的状态、承受相关作用或具有相应特征",
  tion: "形成名词，表达相关动作、结果或事物",
  ation: "形成名词，表达相关过程、结果或事物",
  ion: "形成名词，表达相关行为、状态或结果",
  sion: "形成名词，表达相关行为、状态或结果",
  al: "形成与基础词相关的形容词；部分词用作动作或结果名词",
  ic: "形成与相关事物、领域或性质有关的形容词",
  ical: "形成与某领域或性质有关的形容词",
  ial: "形成与相应事物、领域或性质有关的形容词",
  ual: "形成与相应事物或行为有关的形容词",
  etic: "形成相应性质或领域的形容词成分，基础词有词干变化",
  ific: "形成与相应作用、领域有关的形容词成分",
  ative: "表示相应作用、倾向或性质的形容词成分",
  itive: "表示相应作用、倾向或性质的形容词成分",
  istic: "形成与某种类型、风格或立场有关的形容词",
  ious: "形成具有相应性质的形容词，词干可能变化",
  atic: "形成相应性质、领域或方式的形容词成分",
  tic: "形成相应性质或领域的形容词成分",
  ition: "形成相关动作、过程、结果的名词，基础词可能有词干变化",
  ous: "形成形容词，表示具有相关性质或充满某种特征",
  ive: "形成形容词，表示相关作用、倾向或性质",
  ity: "把性质、状态或程度表达为名词",
  y: "形成形容词，说明有某种特征、类似某物或受到相应影响",
  ful: "形成形容词，表示富有相应特征、充满或带来相应感受；少数名词表示容纳的量",
  less: "形成缺少相应事物、性质或条件的形容词",
  ship: "表示身份、关系、技能、状态或制度相关的名词成分",
  hood: "表示身份、阶段、群体或范围的名词成分",
  dom: "表示领域、地位或状态的名词成分",
  en: "形成使成为或变得具有相应性质的动词；也可表示相关材料的形容词",
  ize: "使成为、按某种方式处理或从事某种活动的动词后缀",
  ise: "使成为或进行相应活动的动词后缀；部分词有 -ize 拼写",
  ance: "把动作、状态或相关性质表达为名词",
  ence: "把行为、性质或状态表达为名词",
  ant: "表示执行相应动作的人，或具有相应性质",
  ent: "表示具有相应性质或处于相应状态",
  ward: "表示朝某个方向或趋向",
  wise: "表示某种方向、方式或方面",
  let: "表示小型的相关物品",
  age: "形成相关集合、结果、数量或活动的名词",
  ess: "传统称呼中表示女性身份的名词后缀；现代用语可能采用不区分性别的称呼",
  cy: "形成状态、性质、身份或程度的名词；基础词可能有词干变化",
  ancy: "形成相关行为、状态、性质或程度的名词",
  ency: "形成相关性质、状态或程度的名词",
  ty: "把性质、状态或程度表达为名词",
  plural: "名词复数形式",
  past: "动词过去式或过去分词的不规则形式",
  ish: "表示具有相应性质、类似相应对象的形容词成分",
  ry: "形成相关状态、行为、技艺或集合的名词成分",
  ery: "形成活动、相关制品或从事相应活动的场所名词",
  ary: "表示相关领域、性质、场所或从事相应活动者的构词成分",
  itory: "表示供相应活动使用的场所等的构词成分",
  atory: "表示相关作用、场所或性质的构词成分",
  ory: "表示相应作用或性质的形容词成分",
  itary: "表示相应性质、关系的形容词成分",
  yer: "表示从事相应工作者的名词成分，如 lawyer",
  ier: "表示从事相应领域活动者的名词成分",
  itor: "表示相关行为执行者的名词成分，词干可能变化",
  ient: "表示相关行为或状态中的人的名词成分",
  eer: "表示从事某种工作或领域活动者的名词成分",
  s: "某些学科、活动或领域名称的词尾，不一律按普通可数名词复数理解",
  wards: "表示朝相应方向的副词成分，与 -ward 的用法有重叠",
  ify: "使成为或实行相应动作的动词成分；基础词常有词干变化",
  fy: "使成为或产生相应作用的动词成分，见于特定词形",
  ate: "形成使成为、施行相应动作的动词成分",
  ar: "形成与相应形状、领域或性质有关的形容词成分",
  e: "本词的拼写词尾，不当作可以自由套用的独立派生后缀",
  uous: "表示具有相应性质的形容词成分，见于特定词形",
  aneous: "表示相应时间、状态或性质的形容词成分",
  eous: "表示具有相应性质的形容词成分，基础词可能变化",
  eal: "表示与相应事物或领域相关的形容词成分",
};
const prefixes: Record<string, string> = {
  a: "否定或缺少相应性质的组合成分，见于希腊语来源的相关词",
  en: "使处于、具有或进入相应状态的构词成分",
  em: "en- 在某些字母前的形式，表示使进入或具有相应状态",
  trans: "跨越、通过、从一处转到另一处",
  un: "不、相反；部分动作词表示解除原状态",
  dis: "否定、相反或解除原状态",
  in: "不、非，或在内；具体作用须结合本词",
  im: "否定 in- 的同化形式，或进入之意；依本词解释",
  ir: "否定 in- 的同化形式，表示不",
  il: "否定 in- 的同化形式，表示不",
  non: "非、没有相应属性",
  re: "再次、向回或恢复",
  over: "在上、超过或过度",
  under: "在下面、不足或处于某种条件下",
  out: "向外、超过或外部",
  mis: "错误地、不恰当地，或导致不良结果",
  pre: "在前、事先",
  post: "之后、后续",
  inter: "在……之间、相互",
  anti: "反对、相反或抵抗",
  co: "共同、协同",
  de: "解除、去除或使程度降低",
  sub: "在下、次级或进一步细分",
  super: "在上、超过或更高层次",
  semi: "半、部分地",
  multi: "多、多个",
  bi: "二、两个",
  tri: "三、三个",
};

function componentRole(meaning: string, index: number): string {
  if (/前缀/.test(meaning)) return "前缀";
  if (
    /后缀|^(?:.*?)(?:形容词|动词|名词|人物|性质|状态).*成分/.test(meaning) &&
    !/组合成分/.test(meaning)
  )
    return "后缀";
  if (/词尾/.test(meaning)) return "词尾";
  if (/词根|词干/.test(meaning)) return "词根 / 词干";
  if (/组合成分/.test(meaning)) return "组合成分";
  return index === 0 ? "前部基础词 / 成分" : "后部基础词 / 成分";
}
export function buildLessonRound(text: string): Record<string, WordOrigin> {
  const result: Record<string, WordOrigin> = {};
  for (const line of text.trim().split("\n")) {
    const [word, rawBase, code, explanation] = line.trim().split("|");
    if (!word || !rawBase || !code || !explanation)
      throw new Error(`Incomplete authored lesson: ${line}`);
    if (result[word]) throw new Error(`Duplicate lesson: ${word}`);
    const refs = rawBase.split("+").map((raw) => {
      const [key, override] = raw.split("~");
      const item = lex[key];
      if (!item && !override)
        throw new Error(`Missing base ${key} for ${word}`);
      return {
        key,
        word: item?.word ?? key,
        meaning: override ?? item.meaning,
      };
    });
    const target = lex[word];
    if (!target) throw new Error(`Missing headword ${word}`);
    const prefix = code.startsWith("p:") ? code.slice(2) : null;
    const compound = code === "c";
    const rootCombination =
      compound &&
      refs.some((r) => /词根|词干|前缀|后缀|词尾|组合成分/.test(r.meaning));
    const basic = code === "b";
    const whole = code === "w" || basic;
    const inflected = code === "plural" || code === "past";
    let affix = prefix ? prefixes[prefix] : suffixes[code];
    if (
      code === "er" &&
      [
        "lower",
        "later",
        "earlier",
        "higher",
        "greater",
        "smaller",
        "larger",
        "longer",
        "shorter",
        "younger",
        "older",
        "taller",
        "wider",
        "deeper",
        "faster",
        "slower",
      ].includes(word)
    )
      affix =
        "形容词或副词的比较级词尾，表示程度相对更高或更多，不表示人或器具";
    if (word === "rejoice") affix = "本词来源中主要起加强作用，不表示必须再次";
    if (
      code === "y" &&
      [
        "archery",
        "anatomy",
        "embroidery",
        "carpentry",
        "entry",
        "delivery",
        "stationery",
        "inquiry",
        "enquiry",
        "expiry",
        "assembly",
        "monotony",
        "symmetry",
        "tyranny",
      ].includes(word)
    )
      affix = "名词成分，表示相关行为、状态、结果或活动领域；不是形容词的 -y";
    const adjectiveLy = new Set([
      "friendly",
      "lovely",
      "lively",
      "deadly",
      "costly",
      "elderly",
      "orderly",
      "homely",
    ]);
    if (code === "ly" && adjectiveLy.has(word))
      affix = "形成具有相关性质的形容词；部分词另有副词用法，依本词说明";
    if (code === "ly" && ["weekly", "monthly", "quarterly"].includes(word))
      affix = "按相应时间单位发生的、每逢相应周期地，可形成形容词或副词";
    if (code === "en" && ["mistaken", "forbidden"].includes(word))
      affix =
        "动词的过去分词词尾；在这里说明动作形成的状态，不是使变成的派生后缀";
    if (code === "ful" && ["handful", "spoonful"].includes(word))
      affix = "表示相应容器或空间所能盛放的一份量，形成名词";
    if (!compound && !whole && !affix)
      throw new Error(`Unknown analysis ${code}`);
    const base = refs[0];
    const parts = whole
      ? [
          {
            text: target.word,
            role: basic ? "基础词 / 完整词形" : "整体词形",
            meaning: target.meaning,
          },
        ]
      : inflected
        ? [
            {
              text: target.word,
              role: code === "plural" ? "完整复数词形" : "完整变化词形",
              meaning: `${base.word} 的对应词形；${target.meaning}`,
            },
          ]
        : compound
          ? refs.map((r, i) => ({
              text: r.word,
              role: componentRole(r.meaning, i),
              meaning: r.meaning,
            }))
          : prefix
            ? [
                { text: `${prefix}-`, role: "前缀", meaning: affix },
                {
                  text: base.word,
                  role: /词干|词根/.test(base.meaning)
                    ? "词根 / 词干"
                    : "基础词",
                  meaning: base.meaning,
                },
              ]
            : [
                {
                  text: base.word,
                  role: /词干|词根/.test(base.meaning)
                    ? "词根 / 词干"
                    : "基础词",
                  meaning: base.meaning,
                },
                { text: `-${code}`, role: "后缀 / 词尾", meaning: affix },
              ];
    const equation = parts.map((p) => `${p.text}（${p.meaning}）`).join(" + ");
    const spelling =
      !compound && !whole && !prefix && !inflected && base.key + code !== word;
    const rootBased = !whole && refs.some((r) => /词干|词根/.test(r.meaning));
    result[word] = {
      kind: inflected
        ? "词形变化与具体用法"
        : basic
          ? "基础词与派生词族"
          : whole
            ? "整体理解与相关词对照"
            : rootCombination
              ? "词根、词缀与词义形成"
              : compound
                ? "合成与具体词义"
                : prefix
                  ? "前缀与词义变化"
                  : "基础词派生与词义变化",
      parts,
      logic: basic
        ? `${target.word}（基础词）：${target.meaning}。`
        : `${equation} → ${target.word}：${target.meaning}。`,
      note: explanation,
      structureNote: spelling
        ? `拆解以基础词形式显示构词关系；${base.word} 到 ${target.word} 有词干或拼写调整，按完整词形记写，不直接拼接显示式。`
        : undefined,
      family: [...new Map(refs.map((r) => [r.key, r])).values()]
        .filter(
          (r, i) =>
            !["前缀", "后缀", "词尾"].includes(componentRole(r.meaning, i)),
        )
        .map((r) => ({
          word: /词干|词根/.test(r.meaning) ? `${r.word}-` : r.word,
          meaning: whole
            ? r.meaning
            : `${r.meaning}；本词保留这一含义线索，${target.word} 则表示${target.meaning}。`,
        })),
      source: {
        title:
          rootBased || rootCombination
            ? `Etymonline · ${target.word}`
            : whole
              ? `Cambridge Dictionary · ${target.word}`
              : compound
                ? "Cambridge · Compounds（现代合成词规则）"
                : "Cambridge · Word formation（现代构词规则）",
        url:
          rootBased || rootCombination
            ? `https://www.etymonline.com/word/${word}`
            : whole
              ? `https://dictionary.cambridge.org/dictionary/english/${word}`
              : compound
                ? "https://dictionary.cambridge.org/grammar/british-grammar/compounds?q=Compound+words"
                : "https://dictionary.cambridge.org/us/grammar/british-grammar/word-formation_2",
      },
    };
  }
  return result;
}
