import type { WordOrigin } from "./wordOrigins";

export function finishRemainingNineRounds(lessons: Record<string, WordOrigin>) {
  // Whole borrowed forms need an origin reference rather than a generic
  // modern affix-rule reference when the lesson describes their provenance.
  for (const word of [
    "abolish",
    "attitude",
    "manipulate",
    "receipt",
    "recipe",
    "deceit",
    "discipline",
    "climax",
    "enhance",
    "surgeon",
    "embassy",
    "miniature",
    "poverty",
    "superstition",
    "excrement",
    "piggyback",
    "urbane",
    "stationer",
    "sewage",
    "transistor",
    "protein",
    "mortgage",
    "sonnet",
    "doctrine",
    "sincere",
    "carnival",
    "window",
    "sandwich",
    "piano",
    "magazine",
    "restaurant",
    "vitamin",
    "candidate",
    "control",
    "genius",
    "journey",
    "company",
    "etiquette",
    "religion",
    "outrage",
    "movie",
    "taxi",
    "bike",
    "exam",
    "maths",
    "corps",
    "bureau",
    "alchemy",
    "salary",
    "soldier",
    "pencil",
    "wardrobe",
    "garlic",
    "cigarette",
    "enemy",
    "pantry",
    "marshal",
    "system",
    "corridor",
    "helicopter",
    "blog",
    "moped",
    "burger",
    "soccer",
    "badminton",
    "vocabulary",
    "diary",
    "noon",
    "slogan",
    "borrow",
    "million",
    "mister",
    "christmas",
    "saucer",
    "forgive",
    "forbid",
    "within",
    "await",
    "slip",
    "slipper",
    "cigar",
    "logo",
    "rugby",
    "fahrenheit",
    "atlantic",
    "prayer",
    "vegan",
    "treadmill",
    "twilight",
    "plumb",
    "noble",
  ]) {
    if (lessons[word])
      lessons[word].source = {
        title: `Etymonline · ${word}`,
        url: `https://www.etymonline.com/word/${word}`,
      };
  }
  const examples: Record<string, { en: string; zh: string }> = {
    concrete: {
      en: "We need concrete evidence, not a guess.",
      zh: "我们需要具体的证据，而不是猜测。",
    },
    individual: {
      en: "Each individual has different needs.",
      zh: "每个人都有不同的需要。",
    },
    coherent: {
      en: "The report presents a coherent argument.",
      zh: "这份报告提出了连贯的论证。",
    },
    resilient: {
      en: "The community remained resilient after the storm.",
      zh: "暴风雨过后，这个社区依然展现出恢复力。",
    },
    depreciate: {
      en: "Cars usually depreciate over time.",
      zh: "汽车通常会随时间贬值。",
    },
    constrain: {
      en: "A small budget can constrain our choices.",
      zh: "有限的预算可能会限制我们的选择。",
    },
    defraud: {
      en: "The scheme was designed to defraud investors.",
      zh: "这个计划旨在诈骗投资者。",
    },
    herbivorous: {
      en: "Many herbivorous animals eat leaves and grass.",
      zh: "许多食草动物吃树叶和草。",
    },
    synthesis: {
      en: "The essay offers a synthesis of several theories.",
      zh: "这篇文章综合了几种理论。",
    },
    criterion: {
      en: "Cost is only one criterion for the decision.",
      zh: "成本只是这项决定的一条判断标准。",
    },
    criteria: {
      en: "Applicants must meet all the criteria.",
      zh: "申请者必须符合所有标准。",
    },
    literal: {
      en: "That is not the literal meaning of the expression.",
      zh: "那不是这个表达的字面意思。",
    },
    exhibit: {
      en: "The museum will exhibit local artists' work.",
      zh: "博物馆将展出当地艺术家的作品。",
    },
    broadcast: {
      en: "The interview will be broadcast tomorrow.",
      zh: "这段采访将于明天播出。",
    },
    research: {
      en: "Their research focuses on language learning.",
      zh: "他们的研究关注语言学习。",
    },
  };
  for (const [word, example] of Object.entries(examples))
    if (lessons[word]) lessons[word].example = example;
}

// Lexicalized names and borrowing direction need more than a suffix rule.
export function finishRoundLessons(lessons: Record<string, WordOrigin>) {
  for (const word of [
    "breakfast",
    "pineapple",
    "hallmark",
    "flagstone",
    "editor",
    "meantime",
    "commonwealth",
  ]) {
    lessons[word].source = {
      title: `Etymonline · ${word}`,
      url: `https://www.etymonline.com/word/${word}`,
    };
  }
  lessons.editor.parts[0] = {
    text: "edit",
    role: "词干（与英语 edit 对照）",
    meaning:
      "来源联系拉丁语 editus 的发布、产出；现代英语可与 edit（编辑）联系理解",
  };
  lessons.editor.logic =
    "发布、产出相关词干 + 表执行者的成分 → 从事内容出版、编审的人 → 编辑。现代英语 edit 与 editor 可配对记忆，但这不是借入先后的说明。";
  lessons.editor.note =
    "英语 editor 早于动词 edit；不能把现代词形对照误说成英语先有 edit 再造 editor。";
  lessons.editor.structureNote = "现代词形关系与英语词语出现顺序分开理解。";
  lessons.hallmark.parts[0].meaning =
    "伦敦 Goldsmiths’ Hall，金银器成色检验所的场所名称";
  lessons.hallmark.logic =
    "Goldsmiths’ Hall 的检验场所 + mark（标记）→ 金银制品上的成色检验戳记 → 能识别某事物的典型特征。";
  lessons.hallmark.note =
    "这里的 Hall 与具体检验场所有关，不是任何大厅里的记号。";
  lessons.bedsit.kind = "缩略与固定名称";
  lessons.bedsit.parts = [
    {
      text: "bedsit",
      role: "完整名称",
      meaning:
        "兼具卧室与起居用途的单间出租房，可联系 bed 与 sitting-room 的用途理解",
    },
  ];
  lessons.bedsit.logic =
    "同一个房间兼作睡眠与日常起居空间 → 卧室兼起居室的出租单间。它命名一种居住安排，而不只是坐在床上的动作。";
  lessons.bedsit.note =
    "常见于英式英语；独立厨房、浴室等设施仍须看具体房源，不能由词名推定。";
  lessons.bedsit.source = {
    title: "Cambridge Dictionary · bedsit",
    url: "https://dictionary.cambridge.org/dictionary/english/bedsit",
  };
}

export function finishNextRoundLessons(lessons: Record<string, WordOrigin>) {
  const explanations: [string, string][] = [
    [
      "clothes",
      "来自 cloth 对应的较早复数形式，后来固定表示穿在身上的衣物。现代 clothes 与 cloths 已分工：前者是衣服，后者通常是多块布。",
    ],
    [
      "heavy",
      "来源形式 hefig 已有重量大、负担重的意思 → 重的；把重量负担转到雨势、工作量等 → 程度大、繁重。它不是把现代 heft 的字母机械改写出来。",
    ],
    [
      "tidy",
      "来源中的 tid 联系时间、时节 → 合时宜、合适、良好 → 安排得当、整齐。现代先记整洁、有条理，不用 tide 的潮汐义硬拼。",
    ],
    [
      "empty",
      "古英语来源词与闲暇、未被占用相联系 → 空着、没有内容。空房间、空容器、空话的共同线索是应有的内容没有在里面。",
    ],
    [
      "sturdy",
      "经古法语来源形式进入英语，早期涉及强硬、强壮等含义，现代常突出强健、结实耐用。按整体词形记，不虚构 sturd 这个现代英语基础词。",
    ],
    [
      "dizzy",
      "古英语 dysig 早期含头脑不清的意思；后来形成感觉旋转、失去平衡的常用义。现代描述眩晕，也可比喻被过多变化弄得晕头转向。",
    ],
    [
      "volunteer",
      "来源联系拉丁语 voluntas 的意愿 → 出于本人意愿参与服务的人 → 志愿者；作动词指主动提出做某事。重点在自愿，不是凭空增加一个通用 -teer 后缀。",
    ],
    [
      "practitioner",
      "与较早 practician、practitian 等表示实际从业者的形式联系，后来形成 practitioner。核心是把知识用于专业实践的人，不把 -tioner 当作任意词都能使用的后缀。",
    ],
    [
      "electric",
      "electr- 联系希腊语表示琥珀的 elektron；早期观察到琥珀摩擦后吸引轻物的现象 → 与这类电现象有关 → 电的。现代意义已不限于琥珀。",
    ],
    [
      "usual",
      "来源联系 usus（习惯、惯常使用）→ 按惯常方式出现的 → 通常的。常见不代表每一次都相同，也不代表规范上一定正确。",
    ],
    [
      "royal",
      "经古法语 roial，联系拉丁语 regalis（国王的）→ 属于国王、女王或王室的。不能把 royal 任意拆成现代英语独立词。",
    ],
    [
      "legal",
      "leg- 联系拉丁语 lex、legis 的法律 + -al（有关的）→ 与法律有关、法律允许的。这里不是英语 leg（腿）。",
    ],
    [
      "dynamic",
      "dynam- 联系希腊语 dynamis（力量、能力）+ -ic → 与产生运动的力量有关 → 动态的、有活力的。静态与动态的对照关注是否发生变化。",
    ],
    [
      "vocal",
      "voc- 联系拉丁语 vox、vocis（声音）+ -al → 用声音表达的、歌唱的；进一步指积极公开表达意见的。不是只有职业歌手才能 vocal。",
    ],
    [
      "chemistry",
      "chemist（相关研究实践者）+ -ry（活动或领域）→ 化学研究领域。现代 chemistry 研究物质的性质与变化，chemical 则可作相关形容词或化学品名词。",
    ],
    [
      "majesty",
      "经法语来源形式，联系拉丁语 maiestas 的伟大、尊贵 → 威严、庄严；用于君主称谓时表达对其地位的尊称，不是名字的一部分。",
    ],
    [
      "accessory",
      "来源联系 accedere（来到近旁）以及 accessorius（附属的）→ 加在主体旁边起辅助作用的物品 → 附件、配件。法律中的从犯义是另一个约定用法。",
    ],
    [
      "hideous",
      "经法语来源形式借入，早期含令人惊恐、可怕 → 外观或性质令人强烈不快 → 极丑的、令人厌恶的。这里不从英语 hide（藏）直接推导。",
    ],
    [
      "obnoxious",
      "拉丁语来源形式涉及受制、暴露于伤害，后来词义转向令人不快、令人讨厌。它与 nox- 的伤害词族有关，但 ob- 不是表示不的否定前缀。",
    ],
    [
      "infinitesimal",
      "联系近代拉丁语 infinitesimus，把 infinite 与类似 hundredth（百分之一）的序数形式结合，用来表达极微小的量。现代常用义是微乎其微，不是无限巨大。",
    ],
  ];
  for (const [word, logic] of explanations) {
    const lesson = lessons[word];
    if (!lesson) continue;
    lesson.kind = "词形、来源与含义";
    lesson.logic = logic;
    lesson.source = {
      title: `Etymonline · ${word}`,
      url: `https://www.etymonline.com/word/${word}`,
    };
  }
  const part = (text: string, role: string, meaning: string) => ({
    text,
    role,
    meaning,
  });
  lessons.clothes.parts = [
    part(
      "clothes",
      "完整衣物名称",
      "通常按复数使用的衣服总称，与现代 cloths（多块布）区分",
    ),
  ];
  lessons.clothes.note =
    "现代一件衣服通常说 an item/piece of clothing；不要把一件衣服写成 a clothes。";
  lessons.tidy.parts = [
    part(
      "tid",
      "来源词干",
      "时节、合时宜的来源线索，不是直接取现代 tide 的潮汐义",
    ),
    part("-y", "形容词成分", "表示相应性质"),
  ];
  lessons.legal.parts = [
    part("leg", "词根", "法律，联系 lex/legis"),
    part("-al", "形容词成分", "与某事物有关"),
  ];
  lessons.dynamic.parts = [
    part("dynam", "词根", "力量、能力，联系 dynamis"),
    part("-ic", "形容词成分", "与相应性质、领域有关"),
  ];
  lessons.vocal.parts = [
    part("voc", "词根", "声音，联系 vox/vocis"),
    part("-al", "形容词成分", "与某事物有关"),
  ];
  lessons.electric.parts = [
    part("electr", "词根", "琥珀，联系 elektron；电现象命名的来源线索"),
    part("-ic", "形容词成分", "与相应性质、领域有关"),
  ];
  lessons.chemistry.parts = [
    part("chemist", "基础词", "化学研究实践者的名称"),
    part("-ry", "名词成分", "相应活动或研究领域"),
  ];
  lessons.chemistry.family = [
    {
      word: "chemist",
      meaning:
        "化学家；英式某些语境也指药剂师，与 chemistry 的研究领域名对照。",
    },
    {
      word: "chemical",
      meaning: "与化学有关；作名词可指化学品，不等于 chemistry 这门学科。",
    },
  ];
  lessons.bespectacled.parts = [
    part("be-", "前缀", "使带有、使具有"),
    part(
      "spectacle",
      "名词词干",
      "眼镜对应的构词形式；眼镜日常通常用复数 spectacles",
    ),
    part("-ed", "形容词成分", "具有相应特征的"),
  ];
  lessons.bespectacled.kind = "前缀、词干与特征";
  lessons.bespectacled.logic =
    "be-（使具有）+ spectacle（眼镜对应词干）+ -ed（带有该特征）→ 戴眼镜的。这里的 spectacle 不取大型演出、奇观的常用义。";
  lessons.bespectacled.source = {
    title: "Etymonline · bespectacled",
    url: "https://www.etymonline.com/word/bespectacled",
  };
  lessons.grateful.source = {
    title: "Etymonline · grateful",
    url: "https://www.etymonline.com/word/grateful",
  };
  lessons.tidy.family = [
    {
      word: "tidiness",
      meaning: "tidy 的整洁状态名词，y 改 i 加 -ness；不是 tide 的潮汐义。",
    },
    {
      word: "untidy",
      meaning: "un- 否定 tidy：不整洁、凌乱，与 tidy 的性质对照。",
    },
  ];
  lessons.heavy.family = [
    {
      word: "heavily",
      meaning:
        "heavy 的相关副词，y 改 i 加 -ly；如 rain heavily 表示雨下得大。",
    },
  ];
  lessons.empty.family = [
    {
      word: "emptiness",
      meaning:
        "empty 的状态名词，y 改 i 加 -ness；可说空间空着，也可说内心空虚。",
    },
  ];
  lessons.dizzy.family = [
    {
      word: "dizziness",
      meaning: "dizzy 的状态名词，保留双 z，y 改 i 加 -ness → 眩晕。",
    },
  ];
  lessons.sturdy.family = [
    {
      word: "sturdiness",
      meaning: "sturdy 的性质名词，y 改 i 加 -ness → 结实、强健。",
    },
  ];
  lessons.accessory.family = [
    {
      word: "accessorize",
      meaning:
        "accessory 的相关动词，表示配上饰品、附件；y 变化后形成 -ize 动词。",
    },
  ];

  // Identical spelling is insufficient: leg- (law) and leg- (read) must not
  // become links to leg (a body part), or be grouped with each other.
  const rootGroups = new Map<string, { word: string; lesson: WordOrigin }[]>();
  for (const [word, lesson] of Object.entries(lessons)) {
    for (const part of lesson.parts.filter((p) => /词根|词干/.test(p.role))) {
      const key = `${part.text.toLowerCase()}|${part.meaning}`;
      const group = rootGroups.get(key) ?? [];
      group.push({ word, lesson });
      rootGroups.set(key, group);
    }
  }
  for (const group of rootGroups.values()) {
    for (const current of group) {
      for (const other of group
        .filter((item) => item.word !== current.word)
        .slice(0, 2)) {
        if (!current.lesson.family.some((f) => f.word === other.word)) {
          current.lesson.family.push({
            word: other.word,
            meaning: other.lesson.logic,
          });
        }
      }
    }
  }
}
