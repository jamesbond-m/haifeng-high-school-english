import type { WordOrigin } from "./wordOrigins";
// Transparent modern English derivations. These explain word formation, not an asserted borrowing history.
const agent: [string, string, string, string][] = [
  [
    "teacher",
    "teach",
    "教、指导",
    "教别人知识或技能 → 从事教学的人 → 教师；-er 把行为联系到执行者。",
  ],
  [
    "worker",
    "work",
    "工作",
    "做工作 → 从事工作的人 → 工作者、工人；具体职业由前面的修饰词或上下文决定。",
  ],
  [
    "driver",
    "drive",
    "驾驶",
    "驾驶车辆 → 操作车辆的人 → 驾驶员；计算机的 driver 则借用使设备运行这一功能，指驱动程序。",
  ],
  [
    "writer",
    "write",
    "写作",
    "写文字、创作作品 → 做这件事的人 → 作者、作家；不只指写小说的人。",
  ],
  [
    "reader",
    "read",
    "阅读",
    "读文字 → 阅读的人 → 读者；也可指供阅读的读物或读取数据的设备，需看语境。",
  ],
  [
    "singer",
    "sing",
    "唱歌",
    "唱歌 → 从事唱歌的人 → 歌手；把行为和执行者连在一起记。",
  ],
  [
    "painter",
    "paint",
    "绘画、刷漆",
    "绘画或涂漆 → 从事这种工作的人 → 画家、油漆工；同一个基础词有不同动作义。",
  ],
  [
    "player",
    "play",
    "玩、比赛、演奏",
    "参与活动、比赛或演奏 → 做这些事的人 → 玩家、运动员、演奏者；播放器则是执行播放功能的设备。",
  ],
  [
    "farmer",
    "farm",
    "经营农场、务农",
    "在农场务农、经营 → 做这件事的人 → 农民、农场经营者，不仅指拥有土地的人。",
  ],
  ["dancer", "dance", "跳舞", "跳舞 → 跳舞的人 → 舞者；由动作变成人的称呼。"],
];
const qualities: [string, string, string, string][] = [
  [
    "happiness",
    "happy",
    "快乐的",
    "快乐的 → 快乐这种状态 → 幸福、快乐；从描述一个人，变成谈论一种感受或状态。",
  ],
  [
    "sadness",
    "sad",
    "悲伤的",
    "悲伤的 → 悲伤这种感受或状态 → 悲伤。不同于 sad 描述某人难过，sadness 直接命名这种感受。",
  ],
  [
    "kindness",
    "kind",
    "友善的、体贴的",
    "对人友善 → 这种品质或表现 → 善意、体贴；也可指一次善行，具体数量用法依语境。",
  ],
  [
    "weakness",
    "weak",
    "虚弱的、薄弱的",
    "不够强 → 薄弱这种状态 → 虚弱；在能力或计划中薄弱的地方 → 弱点。",
  ],
  [
    "darkness",
    "dark",
    "黑暗的",
    "缺少光 → 黑暗的状态 → 黑暗；比喻义也可联系不了解、看不清，但不能把所有语境都理解为夜晚。",
  ],
  [
    "illness",
    "ill",
    "生病的",
    "处于生病状态 → 疾病、患病；可以谈健康不佳的总体状态，也可指某一种疾病。",
  ],
];
const qualityWords: [string, string, string, string, string][] = [
  [
    "careful",
    "care",
    "留意、用心",
    "ful",
    "有留意、有照顾 → 做事注意细节 → 小心的、仔细的；careful driver 是注意安全的驾驶员。",
  ],
  [
    "careless",
    "care",
    "留意、用心",
    "less",
    "缺少留意 → 没有给予必要注意 → 粗心的；并非完全没有感情或永远不会关心别人。",
  ],
  [
    "useful",
    "use",
    "用途、使用",
    "ful",
    "具有用途、能发挥作用 → 有用的；它描述对目标的帮助，不是说明使用次数多。",
  ],
  [
    "useless",
    "use",
    "用途、使用",
    "less",
    "缺少用途、对当前目标不起作用 → 无用的；能否有用还与具体目的有关。",
  ],
  [
    "hopeful",
    "hope",
    "希望",
    "ful",
    "抱有希望 → 相信事情有机会变好 → 有希望的、抱希望的；不是已经确定成功。",
  ],
  [
    "hopeless",
    "hope",
    "希望",
    "less",
    "缺乏希望 → 看不到改善或成功的可能 → 无望的；也可夸张地形容在某方面很不擅长。",
  ],
  [
    "homeless",
    "home",
    "家、住所",
    "less",
    "没有稳定的住所 → 无家可归的；不要把这种处境理解为一种个人品质。",
  ],
  [
    "harmful",
    "harm",
    "伤害、损害",
    "ful",
    "会造成伤害 → 有害的；重点是带来损害的作用，不是自身受了伤。",
  ],
  [
    "peaceful",
    "peace",
    "和平、安宁",
    "ful",
    "具有安宁、没有冲突 → 平静的、和平的；既可形容环境，也可形容解决事情的方式。",
  ],
  [
    "powerful",
    "power",
    "力量、权力、效力",
    "ful",
    "具有力量或影响力 → 强大的、有力的；发动机、人物和论证的强大分别体现不同方面。",
  ],
  [
    "wonderful",
    "wonder",
    "惊奇、赞叹",
    "ful",
    "令人惊奇、赞叹 → 令人觉得极好的 → 精彩的、美妙的；现代用法常是赞美。",
  ],
  [
    "beautiful",
    "beauty",
    "美、美丽",
    "ful",
    "具有美的性质 → 美丽的；beauty 在构词时 y 变 i，得到 beauti-，并非一个新的词根。",
  ],
  [
    "colourful",
    "colour",
    "颜色",
    "ful",
    "具有丰富颜色 → 色彩鲜艳的；用于故事或生活，也可比喻丰富多彩、有趣。",
  ],
  [
    "successful",
    "success",
    "成功",
    "ful",
    "取得成功、达到预期 → 成功的；描述的是结果或表现，不保证每次都成功。",
  ],
];
const actions: [string, string, string, string][] = [
  [
    "movement",
    "move",
    "移动",
    "移动的过程 → 运动、移动；许多人朝同一目标行动 → 社会运动，这是集体行动义。",
  ],
  [
    "development",
    "develop",
    "发展、开发",
    "逐步展开、成长或开发 → 发展的过程与成果 → 发展；也可指一个新进展或开发项目。",
  ],
  [
    "improvement",
    "improve",
    "改善、提高",
    "变得更好或使更好 → 改进的过程与结果 → 改善、提高；重点是相较原先有进步。",
  ],
  [
    "agreement",
    "agree",
    "同意、一致",
    "意见相同 → 一致的状态；各方形成共同约定 → 协议。不是所有 agreement 都必须是一份书面合同。",
  ],
  [
    "achievement",
    "achieve",
    "达到、完成",
    "通过行动达到目标 → 取得的结果 → 成就；突出实际完成，而非单纯计划。",
  ],
  [
    "arrangement",
    "arrange",
    "安排、排列",
    "把人或事物按一定方式放好 → 安排；安排完成后形成的布置或约定 → arrangement。",
  ],
  [
    "enjoyment",
    "enjoy",
    "享受、喜爱",
    "体验到愉快 → 享受的过程或感受 → 乐趣；不是指一个固定的娱乐项目。",
  ],
  [
    "employment",
    "employ",
    "雇用、使用",
    "雇用某人 → 雇用的关系或状态 → 就业；也可以表示某物的使用，需按语境理解。",
  ],
  [
    "management",
    "manage",
    "管理、处理",
    "组织、处理工作 → 管理的过程；负责这种工作的一群人 → 管理层。两个义项不能只靠一个管理动作概括。",
  ],
  [
    "government",
    "govern",
    "治理、管理",
    "治理公共事务 → 治理的组织或制度 → 政府；具体是机构还是治理行为，要看句中用法。",
  ],
];
export const MODERN_LESSONS: Record<string, WordOrigin> = {};
const source = {
  title: "Cambridge · Word formation（构词规则）",
  url: "https://dictionary.cambridge.org/us/grammar/british-grammar/word-formation_2",
};
function add(
  word: string,
  base: string,
  ending: string,
  baseMeaning: string,
  suffixMeaning: string,
  logic: string,
  note: string,
  family: { word: string; meaning: string }[],
) {
  MODERN_LESSONS[word] = {
    kind: "基础词与后缀",
    parts: [
      { text: base, role: "基础词", meaning: baseMeaning },
      { text: "-" + ending, role: "后缀", meaning: suffixMeaning },
    ],
    logic,
    note,
    family,
    source,
  };
}
for (const [word, base, meaning, logic] of agent)
  add(
    word,
    base,
    "er",
    meaning,
    "表示做某事的人，也可表示执行某种功能的工具或设备。",
    logic,
    base.endsWith("e")
      ? `基础词 ${base} 以 e 结尾，合成 ${word} 时不能写成两个 e。`
      : "构词讲的是动作与执行者的联系，不是音节划分。",
    [
      {
        word: base,
        meaning: `基础词，表示${meaning}；${word} 则把注意力转向做这件事的人或物。`,
      },
    ],
  );
for (const [word, base, meaning, logic] of qualities)
  add(
    word,
    base,
    "ness",
    meaning,
    "把形容词变成表示状态、性质或感受的名词。",
    logic,
    base.endsWith("y")
      ? `${base} 的 y 在这里变成 i：happy → happiness，注意拼写变化。`
      : "形容词描述人或事物的性质，-ness 名词把这种性质当作可以讨论的概念。",
    [
      {
        word: base,
        meaning: `${meaning}：形容词；与 ${word} 的名词用法对照。`,
      },
    ],
  );
for (const [word, base, meaning, ending, logic] of qualityWords) {
  const opposite = ending === "ful" ? base + "less" : base + "ful";
  add(
    word,
    base,
    ending,
    meaning,
    ending === "ful"
      ? "具有某种性质、带来某种作用的；形成形容词。"
      : "没有、缺少某物或性质的；形成形容词。",
    logic,
    ending === "ful"
      ? "后缀 -ful 只有一个 l，不写成独立单词 full。词义要结合这个基础词和具体语境理解。"
      : "-less 表示缺少，不是数量比较中的 less。词尾相同不代表任何单词都能照此拆解。",
    [
      { word: base, meaning: `基础词：${meaning}。` },
      ...(qualityWords.some((r) => r[0] === opposite)
        ? [
            {
              word: opposite,
              meaning: qualityWords.find((r) => r[0] === opposite)![4],
            },
          ]
        : []),
    ],
  );
}
for (const [word, base, meaning, logic] of actions)
  add(
    word,
    base,
    "ment",
    meaning,
    "把行为联系到过程、状态、结果，有时也指执行该行为的组织。",
    logic,
    "-ment 帮助判断名词性质，但整个词可能有多个具体义项，不能只译成某某的过程。",
    [
      {
        word: base,
        meaning: `${meaning}：动词，重在做什么；${word} 为名词，重在过程、结果或相关事物。`,
      },
    ],
  );

const prefixWords: [string, string, string, string, string][] = [
  [
    "unusual",
    "usual",
    "平常的",
    "不平常 → 不常见、不同寻常。它可以是有趣的新奇，也可以是令人担心的异常，不能单看前缀决定褒贬。",
    "不是 usually 的否定形式；usual/unusual 是形容词，usually 通常作副词。",
  ],
  [
    "unable",
    "able",
    "能够的",
    "不具备完成某事的能力或条件 → 不能的。unable to attend 表示无法到场，不一定是不愿意。",
    "unable 强调做不到，unwilling 强调不愿意，原因不同。",
  ],
  [
    "unfair",
    "fair",
    "公平的",
    "不公平 → 对待不同对象时缺少应有的公正 → 不公正的。不是否定所有 fair 的其他义项。",
    "fair 在其他语境还可表示浅色、天气晴好等；unfair 的常用义主要围绕不公正。",
  ],
  [
    "uncomfortable",
    "comfortable",
    "舒适的、自在的",
    "不舒适 → 身体感觉不舒服；在社交或心理上不自在 → 尴尬的、不安的。",
    "身体或心情不舒服不自动等于某种疾病，需看语境。",
  ],
  [
    "unbelievable",
    "believable",
    "可以相信的",
    "不能让人相信 → 难以置信；也可以夸张地强调事物惊人。不是每次都表示说话者认为它是假的。",
    "believe → believable 时词尾 e 有调整；un- 否定整个 believable，不只否定一个字母片段。",
  ],
];
for (const [word, base, meaning, logic, note] of prefixWords) {
  MODERN_LESSONS[word] = {
    kind: "前缀与词义变化",
    parts: [
      { text: "un-", role: "否定前缀", meaning: "不；与基础词所指性质相反。" },
      { text: base, role: "基础词", meaning },
    ],
    logic,
    note,
    family: [
      {
        word: base,
        meaning: `${meaning}；与 ${word} 对照，比较被否定的具体性质。`,
      },
    ],
    source,
  };
}
const relational: [string, string, string, string, string][] = [
  [
    "friendship",
    "friend",
    "朋友",
    "ship",
    "朋友之间的关系 → 友谊。这个词讨论相互之间的关系，而不是某一位具体的朋友。",
  ],
  [
    "childhood",
    "child",
    "儿童",
    "hood",
    "作为孩子的阶段 → 童年。与 child 指人不同，childhood 指生命中的时期及相关经历。",
  ],
  [
    "leadership",
    "leader",
    "领导者",
    "ship",
    "领导者的角色与活动 → 领导、领导能力；也可指承担领导职责的一群人。",
  ],
  [
    "national",
    "nation",
    "国家、民族",
    "al",
    "与国家或民族有关 → 国家的、全国的。national event 的范围是一个国家，而不是每个国家共同发生。",
  ],
  [
    "natural",
    "nature",
    "自然、本性",
    "al",
    "与自然或本性有关 → 自然的、天生的。它不自动意味着安全、健康或适用于所有人。",
  ],
  [
    "personal",
    "person",
    "人、个人",
    "al",
    "与某个人有关 → 个人的、私人的。personal opinion 是个人意见，不代表共同结论。",
  ],
  [
    "cultural",
    "culture",
    "文化",
    "al",
    "与文化、共同的生活和表达方式有关 → 文化的。cultural differences 指文化方面的差异，不是简单判断优劣。",
  ],
  [
    "environmental",
    "environment",
    "环境",
    "al",
    "与环境及其影响有关 → 环境的。environmental protection 是对环境的保护，而不是环境自己去保护别的东西。",
  ],
  [
    "traditional",
    "tradition",
    "传统",
    "al",
    "与延续下来的做法或观念有关 → 传统的。传统只说明传承关系，不自动保证正确或过时。",
  ],
  [
    "musical",
    "music",
    "音乐",
    "al",
    "与音乐有关 → 音乐的；用于人时还可能指有音乐才能。作名词可指音乐剧，不能逐个词片硬译。",
  ],
  [
    "freedom",
    "free",
    "自由的、免于限制的",
    "dom",
    "处于自由、不受某种限制的状态 → 自由。freedom from 与 freedom to 后面连接不同的关系。",
  ],
  [
    "wisdom",
    "wise",
    "明智的、有判断力的",
    "dom",
    "明智这种品质 → 智慧。它强调理解和判断，不只表示记住了大量事实。",
  ],
];
const suffixMeanings: Record<string, string> = {
  ship: "表示关系、身份、职责或相关活动。",
  hood: "表示某种身份或生命阶段。",
  al: "构成形容词，表示与某事物有关或具有其性质。",
  dom: "构成表示状态、领域或性质的名词。",
};
for (const [word, base, meaning, ending, logic] of relational)
  add(
    word,
    base,
    ending,
    meaning,
    suffixMeanings[ending],
    logic,
    word === "natural"
      ? "nature 变成 natural 时有拼写调整；词根联系不等于把完整单词原样连起来。"
      : word === "wisdom"
        ? "wise 与 wisdom 的拼写有变化；这里分析的是词族联系，不是机械去掉或添加任意字母。"
        : "后缀说明构词关系，整个词的具体义项仍应结合搭配理解。",
    [
      {
        word: base,
        meaning: `${meaning}：与派生词对照，注意讨论的对象和词性发生了什么变化。`,
      },
    ],
  );
const specialist: [string, string, string, string][] = [
  [
    "artist",
    "art",
    "艺术",
    "从事艺术创作或表演 → 艺术家。artist 可以指多个艺术领域的人，不只指画家。",
  ],
  [
    "scientist",
    "science",
    "科学",
    "从事科学研究 → 科学家。science 变成 scientist 时词干有拼写调整，不是把 science 原样加在 ist 前。",
  ],
  [
    "pianist",
    "piano",
    "钢琴",
    "演奏钢琴的人 → 钢琴演奏者。词尾 o 在派生时不保留，不能写成 pianoist。",
  ],
  [
    "tourist",
    "tour",
    "旅行、游览",
    "为了旅行、游览而到访的人 → 游客。它说明活动和来访目的，并不涵盖所有旅居国外的人。",
  ],
];
for (const [word, base, meaning, logic] of specialist)
  add(
    word,
    base,
    "ist",
    meaning,
    "从事某种专业、活动或与某领域相关的人。",
    logic,
    "-ist 提供从事者的线索；基础词在派生时可能有拼写调整。",
    [
      {
        word: base,
        meaning: `${meaning}：一个是领域、活动或事物，一个是与它相关的人。`,
      },
    ],
  );
