import type { WordOrigin } from "./wordOrigins";
type Row = [string, string, string, string, string, string];
const roots: Row[] = [
  [
    "nature",
    "nature",
    "经法语借入，来自拉丁语 natura，联系出生、天生的性质",
    "天生具有的性质 → 本性、性质；自然生长与存在的世界 → 自然界。两条常见用法都围绕事物本来的状态展开。",
    "the nature of a problem 是问题的性质，不是问题旁边的风景；不要将 ture 硬当独立词根。",
    "naturally,native",
  ],
  [
    "native",
    "nat|-ive",
    "出生，联系拉丁语 natus|来源中表示与出生相关的形容词成分",
    "与出生地或生来具有的条件有关 → 本地出生的、天生的；物种在某地自然存在 → 原生的。",
    "native speaker 是母语使用者；native species 是原生物种，二者都须结合对象理解。",
    "nature,nation",
  ],
  [
    "nation",
    "nat|-ion",
    "出生、出身，联系拉丁语 natus|来源形式中的名词成分",
    "共同出身的人群这一来源线索 → 民族、国民群体；现代也常用来表示国家。",
    "来源线索不等于现代国家只能由共同血缘组成；现代词义与社会制度已更广泛。",
    "native,international",
  ],
  [
    "donation",
    "donat|-ion",
    "给予、赠送，联系拉丁语 donare 的词干|行为或结果的名词成分",
    "赠送的行为 → 捐赠；被赠送的钱物等 → 捐赠物、捐款。",
    "a donation 可指一笔捐赠；donation 也可不数具体次数而泛指捐赠行为。",
    "donate,nation",
  ],
  [
    "donate",
    "don|-ate",
    "赠送，联系 donation 所含的给予词干|动词形式的构词线索",
    "把钱、物等作为赠与提供 → 捐赠。可用 donate something to an organization 表达捐给某组织。",
    "英语 donate 由较早的 donation 逆构形成；不能将现代分析式当成英语先有动词再造名词的证据。",
    "donation,fortune",
  ],
  [
    "fortune",
    "fortune",
    "经法语借入，来自拉丁语 fortuna：运气、命运",
    "命运与遭遇 → 运气；一个人在生活中的境况 → 财富，尤其一大笔财富。",
    "good fortune 是好运，a fortune 常是一大笔钱；末尾 tune 在此不是曲调这个词。",
    "fortunate,unfortunate",
  ],
  [
    "fortunate",
    "fortun|-ate",
    "幸运、好运，联系拉丁语 fortuna|来源中表示具有相应状态的成分",
    "具有好运、处境顺利 → 幸运的。它说明有利的遭遇，不等于凭努力获得的所有成功。",
    "be fortunate to do something 是有幸做某事；和 fortuitous 偶然发生的并不相同。",
    "fortune,fortunately",
  ],
  [
    "human",
    "human",
    "经法语借入，来自拉丁语 humanus：人的、人类的",
    "属于人的 → 人的、人类的；名词用来指一个人、人类成员。",
    "把 human 作为完整基础词理解，不要拆成 hu 加 man 并编造前缀意义。",
    "humanities,humanitarian",
  ],
];
export const NATURE_LIFE_LESSONS: Record<string, WordOrigin> = {};
function add(rows: Row[], modern = false) {
  for (const [word, split, defs, logic, note, related] of rows) {
    const meanings = defs.split("|");
    NATURE_LIFE_LESSONS[word] = {
      kind: modern ? "基础词与现代派生" : "来源与词义推导",
      parts: split
        .split("|")
        .map((text, i) => ({
          text,
          role: text.startsWith("-")
            ? "后缀"
            : text.endsWith("-")
              ? "前缀"
              : "基础词 / 词干",
          meaning: meanings[i],
        })),
      logic,
      note,
      family: related.split(",").map((word) => ({ word, meaning: "" })),
      source: modern
        ? {
            title: "Cambridge · Word formation（构词规则）",
            url: "https://dictionary.cambridge.org/us/grammar/british-grammar/word-formation_2",
          }
        : {
            title: `Etymonline · ${word}`,
            url: `https://www.etymonline.com/word/${word}`,
          },
    };
  }
}
add(roots);
add(
  [
    [
      "naturally",
      "natural|-ly",
      "自然的、天生的|构成副词，说明方式或评价",
      "以自然的方式 → 自然地；情况符合预期 → 自然、当然。接在句首时常表达说话人的判断。",
      "Naturally, I was worried 意为我当然担心，不是我在自然界里担心。",
      "nature,native",
    ],
    [
      "international",
      "inter-|nation|-al",
      "在……之间、相互|国家、国民群体|与某事有关的形容词后缀",
      "发生在国家之间或涉及多个国家 → 国际的。国际合作就是不同国家之间的合作。",
      "inter- 给出跨国家关系的线索；不等于任何国外事物都必须用 international。",
      "nation,native",
    ],
    [
      "fortunately",
      "fortunate|-ly",
      "幸运的|构成副词，说明对整件事的评价",
      "事情具有幸运的一面 → 幸运地、幸好。常在句首评价随后发生的有利结果。",
      "Fortunately, nobody was hurt 是幸好无人受伤；副词不必只修饰旁边的动词。",
      "fortunate,unfortunately",
    ],
    [
      "unfortunate",
      "un-|fortunate",
      "不、与之相反|幸运的",
      "没有得到好运或遭遇不利 → 不幸的；用于事件还可表示令人遗憾的。",
      "an unfortunate remark 常指不妥、令人遗憾的话，不是说那句话本身需要好运。",
      "fortunate,unfortunately",
    ],
    [
      "unfortunately",
      "unfortunate|-ly",
      "不幸的、令人遗憾的|构成副词，说明对事件的评价",
      "对不利情况作评价 → 不幸地、遗憾的是。由 un- 否定 fortunate，再用 -ly 形成副词。",
      "句首 Unfortunately 常提示坏消息或未如愿的结果，不表示说话者本人一定处于灾难中。",
      "unfortunate,fortunately",
    ],
    [
      "humanities",
      "humanit|-ies",
      "humanity 的词干，联系人的文化、修养|以辅音字母加 y 结尾的名词复数变化",
      "以人的思想、语言、文化表达等为核心的一组学科 → 人文学科。这里是已经固定的复数用法。",
      "humanities 不是简单的很多个人；也不能把它直接当作 humanity 人性、仁慈的任意复数。",
      "human,humanitarian",
    ],
    [
      "humanitarian",
      "humanit|-arian",
      "联系 humanity 的人类福祉、仁爱含义的词干|与某种理念有关，或实践该理念的人",
      "关心人的生命与福祉、致力于减轻苦难 → 人道主义的；名词指致力于这些目标的人。",
      "humanitarian aid 是为减轻人的苦难提供的援助；不是所有以人为研究对象的学术活动。",
      "human,humanities",
    ],
    [
      "musician",
      "music|-ian",
      "音乐|从事某项专业或艺术活动的人",
      "从事音乐创作、演奏等活动的人 → 音乐家、乐手。后缀把活动领域变为相关人物。",
      "musician 的工作可能是演奏、作曲等，不只指歌手；也不因喜欢听歌就必然成为 musician。",
      "music,artistic",
    ],
    [
      "artistic",
      "artist|-ic",
      "艺术家；从事艺术活动的人|具有某种性质、与某事有关的形容词后缀",
      "与艺术家及其创作有关 → 艺术的；具有艺术表现能力或效果 → 有艺术性的。",
      "artistic ability 是艺术才能；不是每件昂贵或古老的物品都具有 artistic value。",
      "art,musician",
    ],
    [
      "arts",
      "art|-s",
      "艺术；技艺、学科领域|名词复数词尾",
      "多种艺术形式 → 艺术活动；在某些教育搭配中 → 人文、文科领域。",
      "the arts 常指艺术总称，a Bachelor of Arts 是文学学士等学位名称，不能只按画画理解。",
      "art,humanities",
    ],
    [
      "user",
      "use|-er",
      "使用|执行相应动作的人或主体",
      "使用某件物品、系统或服务的人 → 使用者、用户。use 保留 e 后加 r，常写为 user。",
      "user 是使用者，customer 更侧重购买或商业关系；两者可能是同一个人，也可能不是。",
      "use,comfortable",
    ],
    [
      "comfortable",
      "comfort|-able",
      "安慰；使舒适的状态或条件|能够产生相应状态、具有相应性质的形容词后缀",
      "能让人感到舒适、安稳 → 舒服的；描述人也可表示自在、安心。",
      "comfortable chair 是坐着舒服的椅子，feel comfortable 是感到自在；不是仅指经济富裕。",
      "comfort,helpless",
    ],
    [
      "helpless",
      "help|-less",
      "帮助、援助|没有、缺乏的形容词后缀",
      "缺乏能解决当前问题的帮助或能力 → 无助的、无能为力的。",
      "不是指不愿帮助别人；a helpless child 强调需要照顾，不能自行应对。",
      "help,hopefully",
    ],
    [
      "hopefully",
      "hopeful|-ly",
      "充满希望的；有望成功的|构成副词，说明方式或评价",
      "以充满希望的方式 → 抱有希望地；用于整句时 → 希望如此、但愿。hope 加 -ful 形成 hopeful，再加 -ly。",
      "Hopefully, it will stop raining 表示希望雨停，不是在断言雨一定会停。",
      "hope,fortunate",
    ],
    [
      "coloured",
      "colour|-ed",
      "颜色；给……着色|过去分词或具有某种特征的形容词成分",
      "使物体有颜色形成的状态 → 着色的、有颜色的；也用于说明某种具体颜色。",
      "这是 colour 的英式拼写派生；指物体颜色时适用，不能据此随意用它称呼人的族群。",
      "colour,colorless",
    ],
    [
      "colorless",
      "color|-less",
      "颜色，colour 的美式拼写|没有、缺乏的形容词后缀",
      "没有颜色 → 无色的；把缺乏色彩转为形象评价 → 平淡、缺少个性的。",
      "无色不等于所有场景下都透明；也可见英式拼写 colourless。",
      "colour,coloured",
    ],
    [
      "color-blind",
      "color|blind",
      "颜色|不能看见；此处表示分辨能力受限",
      "对某些颜色的辨别存在困难 → 色盲的、色觉辨别受限的。",
      "不一定完全看不到任何颜色；连字符将颜色范围和辨别受限的性质连接起来。",
      "colour,colorless",
    ],
  ],
  true,
);
const glosses: Record<string, string> = {
  natural: "nature（自然、本性）相关的形容词 → 自然的、天生的。",
  music: "音乐；musician 以此为活动领域形成称呼人的名词。",
  art: "艺术、技艺；artist 是艺术家，artistic 描述相关性质。",
  use: "使用；user 是执行使用动作的人。",
  comfort: "安慰、舒适；由心理安定到身体舒适联系两个常用义。",
  help: "帮助、援助；helpless 表示缺乏应对能力，而不是缺乏助人意愿。",
  hope: "希望、期望；hopeful 强调怀有希望或有成功可能。",
  colour: "颜色、色彩；美式写作 color，派生词通常相应改变拼写。",
};
for (const lesson of Object.values(NATURE_LIFE_LESSONS))
  for (const f of lesson.family)
    f.meaning = NATURE_LIFE_LESSONS[f.word]?.logic ?? glosses[f.word] ?? "";
