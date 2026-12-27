import type { WordOrigin } from "./wordOrigins";
type Row = [string, string, string, string, string, string, string];
const rows: Row[] = [
  [
    "visible",
    "see",
    "vis|-ible",
    "看，与拉丁语 videre 的词干变体有关|可以被……的形容词成分",
    "可以被看见 → 可见的。也可引申为明显进入公众注意范围，但基本线索仍是能够看见。",
    "visible 描述能否被看见，visual 则更偏与视觉有关；两者不能总互换。",
    "vision,visual",
  ],
  [
    "vision",
    "see",
    "vis|-ion",
    "看|行为、能力或所见结果的名词成分",
    "看这件事 → 视觉、视力；在心中看见的图景 → 想象、愿景。观察外物与想象未来，都可由看的线索串联。",
    "a vision for the future 是未来愿景，不一定是视觉功能；先看搭配。",
    "visible,visual,video",
  ],
  [
    "visual",
    "see",
    "visu|-al",
    "看、视觉，对应拉丁语 visus 相关词干|与某事物有关的形容词成分",
    "与看和视觉有关 → 视觉的。visual information 是通过视觉呈现的信息，不等于所有信息都显而易见。",
    "visual 与 visible 相近但不同：一个常说明信息通道，一个说明可见性。",
    "visible,vision,video",
  ],
  [
    "visit",
    "see",
    "visit",
    "与拉丁语 visitare 有关，联系去看、察看",
    "去看某人或某地 → 拜访、访问。它命名到场探望或参观的行为，而不是所有看见都叫 visit。",
    "作为完整借入词理解，不要把末尾 it 解释成现代英语代词它。",
    "visitor,vision,revise",
  ],
  [
    "revise",
    "see",
    "re-|vis|e",
    "再次、重新|看，来自 videre 的相关词干|拼写词尾，没有独立派生意义",
    "再看一次 → 为改进而重新查看 → 修改、修订；在英式学习语境中，还可指复习。",
    "re- 在这里表示重新，但 revise 不只是重新观看一张图片，还常包含检查、改进。",
    "revision,vision,supervise",
  ],
  [
    "supervise",
    "see",
    "super-|vis|e",
    "在上、从整体上|看、察看|拼写词尾",
    "从整体上看管、察看 → 对工作进行监督、管理。它强调对过程负有责任，不是仅仅看到了某人工作。",
    "super- 不是所有时候都表示特别优秀；这里提供监督层级的线索。",
    "supervisor,revise,vision",
  ],
  [
    "video",
    "see",
    "video",
    "拉丁语中意为我看见的词形，与 videre 同族",
    "看到的内容与声音 audio 对照 → 视频信号、影像记录。现代可指录像、视频，也可作录制视频的动词。",
    "这是采用现成来源形式的命名，不需要把 o 硬拆成现代英语后缀。",
    "vision,visual,audio-visual",
  ],
  [
    "audience",
    "hear",
    "audi|-ence",
    "听，来自拉丁语 audire 的相关形式|这里对应听的行为或状态的名词形式",
    "听 → 听的人们 → 听众；范围扩展后也可包括读者、电视观众或目标受众。",
    "audience 今天不只指在场听声音的人，不能用词源限制所有现代义项。",
    "audition,auditorium",
  ],
  [
    "audition",
    "hear",
    "audit|-ion",
    "听，audi- 的词干变体|行为名词成分",
    "听的过程 → 听表演者展现技能 → 试演、试镜。现代试镜也可观察动作、演技，不局限于听声音。",
    "audition 是表演角色等的选拔测试，不等于普通学校考试。",
    "audience,auditorium",
  ],
  [
    "auditorium",
    "hear",
    "audit|-orium",
    "听|用于表示场所的拉丁语来源成分",
    "让人聚在一起听演讲、表演的场所 → 礼堂、观众厅。核心是供人听、观看活动的空间。",
    "并不是每个有声音的房间都叫 auditorium，实际词义有场所类型限制。",
    "audience,audition",
  ],
  [
    "produce",
    "duc",
    "pro-|duc|e",
    "向前、向外|引导、带来，来自拉丁语 ducere|拼写词尾",
    "向外带来、使出现 → 生产、产生。农产品名词 produce 则命名生产出的某类产品，词性与读音要分开学。",
    "produce 不总是工厂制造，也可说某件事产生某种结果。",
    "product,production,reduce",
  ],
  [
    "reduce",
    "duc",
    "re-|duc|e",
    "回、向后|引导、带来|拼写词尾",
    "带回到某种状态 → 使数量、程度或规模退回较小水平 → 减少。现代义不能只按再次引导直译。",
    "reduce by 表示减少了多少，reduce to 表示减少到多少，关系不同。",
    "reduction,produce,conduct",
  ],
  [
    "introduce",
    "duc",
    "intro-|duc|e",
    "向内、进入|引导、带来|拼写词尾",
    "带入一个环境 → 引进新方法；把某人带入他人的认识范围 → 介绍。两个义项都能联系让新对象进入。",
    "introduce a person 与 introduce a rule 的对象不同，不能只记一个中文词。",
    "introduction,produce,conduct",
  ],
  [
    "conduct",
    "duc",
    "con-|duct",
    "一起、共同|引导，duc- 的词干变体",
    "引导、带领 → 组织、实施活动；引导电流或热通过材料 → 传导。名词 conduct 还可指行为表现。",
    "指挥乐队、开展研究、导电是不同语境中的引导线索，不能互相当同义词。",
    "conductor,produce,reduce",
  ],
  [
    "educate",
    "educ",
    "educ|-ate",
    "与拉丁语 educare 有关，意为养育、训练、教育|对应动词形式的词尾",
    "养育、训练 → 使人获得知识、技能和行为规范 → 教育。它可以发生在学校，也可以发生在其他环境。",
    "不能把教育的原义确定地说成引出头脑中的潜能；那是常见教学解释，不是可靠的原义证明。",
    "education,educational",
  ],
  [
    "education",
    "educ",
    "educ|-ation",
    "养育、训练、教育，对应 educare 的词干|表示行为、过程或体系的名词成分",
    "养育与训练 → 有组织地学习和培养 → 教育、教育体系。education 讨论过程或体系，educate 表示施行教育。",
    "词源联系到引导，不等于已证明教育这个词最初就是引出内在潜能。",
    "educate,educational",
  ],
  [
    "sign",
    "sign",
    "sign",
    "标记、符号，与拉丁语 signum 有关",
    "能指示某种意思的标记 → 标志、迹象；写下识别自己的标记 → 签名。对象与语境决定它是符号还是行为。",
    "sign 不是每次都表示签字；a sign of rain 是降雨迹象，不是一份签名。",
    "signal,signature,assign",
  ],
  [
    "signal",
    "sign",
    "sign|-al",
    "标记、指示|这里对应与标记有关的来源形式，后来用作名词",
    "用来传达信息、引起注意的标记 → 信号。信号可以通过声音、光、电等通道出现，不限于手势。",
    "末尾 al 不能保证是形容词；signal 常作名词或动词。",
    "sign,signature",
  ],
  [
    "signature",
    "sign",
    "signat|-ure",
    "做标记、签署，来自 signare 的相关词干|行为或结果的名词成分",
    "用于确认、识别身份的标记 → 签名；具有识别作用的特点也可称 signature。",
    "signature dish 是招牌菜，强调代表性和可辨识性，不是菜上真的写了签名。",
    "sign,signal",
  ],
  [
    "assign",
    "sign",
    "as-|sign",
    "向、给，是 ad- 的形式|作标记、指定",
    "标记给某人 → 把任务、责任或资源指派给某人 → 分配、指派。重点是确定谁负责或获得什么。",
    "assign 不能只译成签字；as- 在这里也不是独立单词作为。",
    "assignment,sign,resign",
  ],
  [
    "resign",
    "sign",
    "re-|sign",
    "在这里联系撤销、交回，与反向关系有关|作标记、登记",
    "把原有登记或权利撤回、交回 → 放弃职务或权利 → 辞职。常用 resign from a position。",
    "resign 辞职与 re-sign 重新签署不同，连字符和发音可以改变词义。",
    "resignation,assign,sign",
  ],
  [
    "significant",
    "sign",
    "signific|-ant",
    "传达意义、指明，对应拉丁语 significare 的词干|表示相应作用或性质的成分",
    "有意义、能指示某事 → 值得特别注意 → 重要的、显著的。表示统计显著时，还需按专业语境理解。",
    "不要把 sign + if + cant 当作现代英语单词相加；这里的来源词干是一个整体。",
    "significance,sign,signal",
  ],
];
export const PERCEPTION_LESSONS: Record<string, WordOrigin> = {};
for (const [word, group, split, meanings, logic, note, related] of rows) {
  const parts = split.split("|"),
    defs = meanings.split("|");
  PERCEPTION_LESSONS[word] = {
    kind: "词根与词义推导",
    parts: parts.map((text, i) => ({
      text,
      role: text.startsWith("-")
        ? "后缀 / 来源词尾"
        : text.endsWith("-")
          ? "前缀"
          : text === "e"
            ? "拼写词尾"
            : "词根 / 来源词干",
      meaning: defs[i],
    })),
    logic,
    note,
    origin:
      group === "educ"
        ? "直接来源联系拉丁语 educare（养育、训练）；它与 educere 相关，但不能据此把现代教育理念当作已确定的原始词义。"
        : `本词与 ${group} 所代表的词族相关。具体来源形式见各成分解释及下方词源参考。`,
    family: related.split(",").map((word) => ({ word, meaning: "" })),
    source: {
      title: `Etymonline · ${word}`,
      url: `https://www.etymonline.com/word/${word}`,
    },
  };
}

const derivatives: [string, string, string, string, string, string][] = [
  [
    "product",
    "pro-|duct",
    "向前、向外|引导、带出，duc- 的词干变体",
    "被带出、产生出来的东西 → 产品、产物。数学中的乘积也是某个运算产生的结果。",
    "产品与生产过程不同：product 重在结果，production 重在生产或产出。",
    "produce,production",
  ],
  [
    "production",
    "pro-|duct|-ion",
    "向外|带出、产生，duc- 的变体|表示过程、结果的名词后缀",
    "把某物产生出来 → 生产过程、产量；用于舞台或电影，也可指制作及完成的作品。",
    "produce 是动作，product 常指具体产物，production 还可以指过程或规模。",
    "produce,product",
  ],
  [
    "reduction",
    "re-|duct|-ion",
    "向回、向较小程度|引导、带回，duc- 的变体|过程或结果名词后缀",
    "使某数量或规模变小 → 减少的过程或幅度 → reduction。价格下降也可以用它表达。",
    "a reduction in price 指价格的下降，a reduction of 10% 指减少的幅度。",
    "reduce,production",
  ],
  [
    "introduction",
    "intro-|duct|-ion",
    "向内、带入|引导、带来，duc- 的变体|行为或结果名词后缀",
    "把新对象带进某个环境 → 引入；把读者带入一个主题 → 引言、简介；让人相互认识 → 介绍。",
    "对象不同，带入的范围也不同；不能只按一个中文介绍覆盖所有用法。",
    "introduce,production",
  ],
  [
    "conductor",
    "con-|duct|-or",
    "一起|引导、带领|执行相应作用的人或物",
    "引导整体行动的人 → 指挥；引导电流、热通过的物体 → 导体。不同义项共享引导作用，但不是同一对象。",
    "-or 不只表示职业人员，conductor 的导体义是重要反例。",
    "conduct,production",
  ],
  [
    "revision",
    "re-|vis|-ion",
    "重新|看|行为或结果名词后缀",
    "再看并检查 → 修订的过程或版本；学习时重新检查知识 → 复习。",
    "英式英语的复习义常见；修订后的一个版本也可以是 a revision。",
    "revise,vision",
  ],
  [
    "supervisor",
    "super-|vis|-or",
    "从整体或上层|看、察看|承担相应职责的人",
    "对工作从整体上察看并承担管理责任 → 监督者、主管；学术语境也可指导师。",
    "不是每个看见工作的人都叫 supervisor，关键是监督指导职责。",
    "supervise,visitor",
  ],
  [
    "visitor",
    "visit|-or",
    "拜访、访问|做某事的人",
    "前来或前往访问的人 → 访客、参观者。它强调来访行为，不保证来者一定是被邀请的贵客。",
    "visitor 与 guest 在好客、邀请等语境中范围不同，不能完全互换。",
    "visit,supervisor",
  ],
  [
    "assignment",
    "assign|-ment",
    "指派、分配|行为或结果名词后缀",
    "把任务分配给某人 → 分配行为；所分配的具体任务 → 作业、任务。",
    "assignment 不限于学校作业，也可指工作中的特定任务或岗位安排。",
    "assign,sign",
  ],
  [
    "resignation",
    "resign|-ation",
    "放弃、交回职务或权利|表示行为、状态的名词后缀",
    "放弃职位 → 辞职的行为或通知；放弃继续抵抗某种处境 → 无奈接受、顺从。",
    "无奈接受这一情绪义，不等于真的从工作岗位辞职。",
    "resign,assign",
  ],
  [
    "significance",
    "signific|-ance",
    "传达意义、指明|性质或状态名词后缀",
    "承载意义 → 意义；意义值得注意 → 重要性。统计中的显著性则有专门定义，不能仅凭日常词义替代。",
    "significant 描述性质，significance 命名相应意义、重要程度或专业统计概念。",
    "significant,sign",
  ],
  [
    "educational",
    "education|-al",
    "教育、培养、教育体系|与某事有关的形容词后缀",
    "与教育有关 → 教育的；能够帮助获得知识技能 → 有教育意义的。",
    "educational programme 可以是教学项目或具有教育价值的节目，需看语境。",
    "education,educate",
  ],
];
for (const [word, split, meanings, logic, note, related] of derivatives) {
  const parts = split.split("|"),
    defs = meanings.split("|");
  PERCEPTION_LESSONS[word] = {
    kind: "词干变化与派生",
    parts: parts.map((text, i) => ({
      text,
      role: text.startsWith("-")
        ? "后缀"
        : text.endsWith("-")
          ? "前缀"
          : "词根 / 基础词",
      meaning: defs[i],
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
const modern: [string, string, string, string, string][] = [
  [
    "visualize",
    "visual|-ize",
    "视觉、视觉的|使成为、形成相应状态的动词后缀",
    "让某物在心中形成可视图景 → 想象、使形象化；也可指把数据呈现为图像。",
    "visualize 不等于直接用眼看见，心理想象与实际视觉呈现需按语境区别。",
  ],
  [
    "reproduce",
    "re-|produce",
    "再次、重新|产生、生产",
    "再产生 → 复制、再现；生物再产生新的个体 → 繁殖。复制信息和生物繁殖是不同义项。",
    "不能把所有 reproduce 都译成复印，具体对象决定过程。",
  ],
  [
    "productive",
    "product|-ive",
    "产生、产出相关的词干|具有某种作用或性质的形容词后缀",
    "能够有效产生结果 → 有生产力的、富有成效的。生产力不只体现在工作时间长。",
    "productive discussion 强调讨论有成果，而不是大家说话很多。",
  ],
  [
    "introductory",
    "introduct|-ory",
    "与 introduce 对应的引入词干|与某种作用有关的形容词后缀",
    "把人带入新主题 → 起介绍、入门作用的 → 介绍性的、入门的。",
    "introductory course 强调入门功能，不是只因为课程排在日历第一天。",
  ],
  [
    "signed",
    "sign|-ed",
    "签名、作标记|过去式、过去分词形式",
    "签署的动作发生或形成已签署状态 → signed。a signed copy 可以指有签名的书或文件。",
    "-ed 不总只表示过去时间，形容已签署状态时要结合句法理解。",
  ],
  [
    "audio-visual",
    "audio|visual",
    "声音、听觉相关内容|视觉的",
    "声音 + 视觉 → 同时使用听觉和视觉渠道的 → 视听的。影像和声音在此组合，而不是谁取代谁。",
    "连字符帮助看清两个部分；具体设备与教学方式可不同。",
  ],
];
const rules = {
  title: "Cambridge · Word formation（构词规则）",
  url: "https://dictionary.cambridge.org/us/grammar/british-grammar/word-formation_2",
};
for (const [word, split, meanings, logic, note] of modern) {
  const parts = split.split("|"),
    defs = meanings.split("|");
  const base = parts.find((p) => !p.startsWith("-") && !p.endsWith("-"))!;
  PERCEPTION_LESSONS[word] = {
    kind: "现代派生与组合",
    parts: parts.map((text, i) => ({
      text,
      role: text.startsWith("-")
        ? "后缀 / 词尾"
        : text.endsWith("-")
          ? "前缀"
          : "基础词 / 词干",
      meaning: defs[i],
    })),
    logic,
    note,
    family: [{ word: base, meaning: "" }],
    source: rules,
  };
}
const comparisons: Record<string, string> = {
  product: "产生出来的东西 → 产品、产物；与生产过程不同。",
  education: "培养、训练并获得知识技能的过程或体系 → 教育。",
  audio: "声音，尤其录制或传输的声音；与 video 的视觉内容对照。",
  introduct:
    "introduce 对应的词干形式，核心是带入新环境或主题；它不是普通独立英语动词。",
};
for (const lesson of Object.values(PERCEPTION_LESSONS))
  for (const f of lesson.family)
    f.meaning = PERCEPTION_LESSONS[f.word]?.logic ?? comparisons[f.word] ?? "";
