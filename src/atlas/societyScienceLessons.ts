import type { WordOrigin } from "./wordOrigins";
type Row = [string, string, string, string, string, string];
const roots: Row[] = [
  [
    "sense",
    "sense",
    "来自拉丁语 sensus，联系 sentire：感受、察觉",
    "感知外界的能力 → 感觉、感官；心中理解到的内容 → 意义；作判断的能力 → 判断力、常识。",
    "a sense of humour 是幽默感，make sense 是有道理；不同搭配激活不同义项。",
    "sensible,sensitive,consensus",
  ],
  [
    "sensible",
    "sens|-ible",
    "感知、理解|来源中表示能够感知或被感知的成分",
    "能感知、能理解 → 有判断能力 → 明智的、合理的；用于衣物还可指实用的。",
    "现代常用义不是敏感的。a sensible decision 是合理的决定，敏感的皮肤则用 sensitive。",
    "sense,sensitive",
  ],
  [
    "sensitive",
    "sensit|-ive",
    "与感觉、感知有关的词干|具有某种性质的形容词成分",
    "能够受到外界刺激 → 对变化反应明显 → 敏感的、灵敏的；信息需要谨慎处理 → 敏感的。",
    "敏感既可以说皮肤、情绪，也可以说仪器或信息，不能只记成容易伤心。",
    "sense,sensible",
  ],
  [
    "consensus",
    "con-|sens|us",
    "共同、一起|感受、想法，联系 sentire|来源词形的名词词尾",
    "共同感受、意见相合 → 对某事形成普遍一致的看法 → 共识。",
    "达成共识不一定等于每个人的所有想法完全相同，也不是投票人数这个意思。",
    "sense,sensible",
  ],
  [
    "technology",
    "techno-|-logy",
    "技艺、技能，来自希腊语 tekhne 的组合形式|系统研究、论述的学科成分",
    "对技艺与方法的系统论述 → 工业技术相关知识 → 技术、科技及其应用。",
    "technology 常指技术体系或应用，technique 更常指完成具体工作的手法。",
    "technical,technique,technological",
  ],
  [
    "technical",
    "technic|-al",
    "与技艺、专业技能有关的词干|与某事有关的形容词后缀",
    "与专门技艺、专业知识有关 → 技术的、专业的。technical vocabulary 是某领域的专门词汇。",
    "technical 不限于电脑；音乐、医学等领域也有 technical terms。",
    "technology,technique,technician",
  ],
  [
    "technique",
    "technique",
    "经法语借入，联系希腊语 tekhnikos：与技艺有关",
    "运用技艺的具体方式 → 技巧、手法、技术方法。侧重怎样做，而不是整套科技体系。",
    "它是完整借入形式，不能把结尾 que 拆成英语后缀；比较 swimming technique 与 medical technology。",
    "technical,technology",
  ],
  [
    "psychology",
    "psycho-|-logy",
    "心灵、精神，来自希腊语 psykhe|研究、学科",
    "关于心灵的研究 → 对心理过程与行为的科学研究 → 心理学。",
    "来源中的心灵不等于现代研究在证明灵魂存在；现代词义应按学科实际理解。",
    "psychologist,psychiatry",
  ],
  [
    "psychiatry",
    "psych|-iatry",
    "心智、精神|治疗、医疗，联系希腊语 iatreia",
    "精神方面的医疗 → 研究与诊治精神障碍的医学领域 → 精神医学。",
    "与 psychology 心理学有关但范围不同；-iatry 给出医疗这一关键线索。",
    "psychology,psychologist",
  ],
  [
    "ecology",
    "eco-|-logy",
    "居所、生存环境，联系希腊语 oikos|研究、学科",
    "把生物所处环境作为研究线索 → 研究生物之间及其与环境的关系 → 生态学。",
    "eco- 不只是环保商品的广告标签；ecology 本身指一门研究相互关系的学科。",
    "biology,technology",
  ],
  [
    "chronology",
    "chrono-|-logy",
    "时间，来自希腊语 khronos|研究、系统叙述",
    "研究时间先后与年代 → 年代学；按发生时间列出的事件系统 → 年表、事件次序。",
    "chronology 侧重先后顺序，不等于单次事件持续了多久。",
    "chronological,technology",
  ],
  [
    "anthropology",
    "anthropo-|-logy",
    "人、人类，来自希腊语 anthropos|研究、学科",
    "以人类为研究对象 → 研究人类的生物、社会与文化等方面 → 人类学。",
    "anthropo- 指人类，不是某个国家的人；研究范围也不只限于古人。",
    "psychology,ecology",
  ],
  [
    "meteorology",
    "meteoro-|-logy",
    "来源指高空的事物、空中现象|研究、系统论述",
    "对空中现象的研究 → 研究大气、天气与气候的科学 → 气象学。",
    "虽然与 meteor 有来源联系，现代气象学不是专门研究陨石的学科。",
    "meteorologist,ecology",
  ],
  [
    "monologue",
    "mono-|-logue",
    "单一、独自|说话、话语，联系希腊语 logos",
    "一个人连续说话 → 独白；戏剧中由一人说的一段台词也可这样称呼。",
    "日常把谈话称作 monologue，常暗示某人一直讲、不给别人说话的机会。",
    "dialogue,dialog",
  ],
  [
    "dialogue",
    "dia-|-logue",
    "穿过、在……之间|说话、交谈",
    "话语在参与者之间往来 → 对话；引申为不同群体之间的交流、协商。",
    "dia- 不是表示二的 di-，所以 dialogue 并不严格限于两个人。",
    "dialog,monologue",
  ],
  [
    "gramophone",
    "gramo-|-phone",
    "记录、书写，联系希腊语 gramma|声音，联系希腊语 phone",
    "声音与刻写记录相联系 → 从唱片记录重放声音的装置 → 留声机。",
    "gramo- 在这里与记录有关，不能按重量单位克解释；不要与现代手机混为一类设备。",
    "monologue,technology",
  ],
  [
    "society",
    "soci|-ety",
    "伙伴、联合，联系拉丁语 socius、societas|来源形式中表示状态或集合的名词成分",
    "伙伴之间共同生活、联合 → 社团；由持续关系联系起来的人群 → 社会。",
    "society 可指整个社会，也可指有特定目的的学会、社团；看名称与语境。",
    "social,sociable",
  ],
  [
    "social",
    "soci|-al",
    "同伴、共同生活，联系拉丁语 socius|与某事有关的形容词成分",
    "与人共同生活和交往有关 → 社交的；与社会组织和群体生活有关 → 社会的。",
    "social problems 是社会问题，不是社交技巧的问题；social events 则常指社交活动。",
    "society,sociable",
  ],
  [
    "sociable",
    "soci|-able",
    "联系拉丁语 sociare：联合、结伴|来源中表示易于形成相应关系的成分",
    "容易与他人结伴相处 → 喜欢交往的、合群的、友善的。",
    "sociable 多描述人或气氛是否便于交往；social 的社会领域义不能都替换成它。",
    "society,social",
  ],
];
export const SOCIETY_SCIENCE_LESSONS: Record<string, WordOrigin> = {};
function add(rows: Row[], modern = false) {
  for (const [word, split, defs, logic, note, related] of rows) {
    const meanings = defs.split("|");
    SOCIETY_SCIENCE_LESSONS[word] = {
      kind: modern ? "基础词与现代派生" : "词根与词义推导",
      parts: split
        .split("|")
        .map((text, i) => ({
          text,
          role: text.startsWith("-")
            ? "后缀 / 学科成分"
            : text.endsWith("-")
              ? "前缀 / 组合成分"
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
      "nonsense",
      "non-|sense",
      "没有、非|意义、道理",
      "没有道理的内容 → 胡话、荒谬的说法；也可指无意义的东西。",
      "non- 否定的是内容的意义或合理性，不是说一个人没有任何感官。",
      "sense,sensible",
    ],
    [
      "commonsense",
      "common|sense",
      "共同的、一般的|合理判断、常识",
      "通常应具备的判断力 → 常识；作定语时说明合乎常识、切实可行。",
      "也常见分写 common sense；不要把它理解为大家拥有同一种生理感觉。",
      "sense,sensible",
    ],
    [
      "sensational",
      "sensation|-al",
      "感觉；引起强烈注意或激动的事|具有某种性质的形容词后缀",
      "引起强烈感受或关注 → 轰动的、耸人听闻的；口语也可称赞极出色的事物。",
      "sensational news 可能暗示刻意制造刺激，不能与 sensitive news 等同。",
      "sense,sensitive",
    ],
    [
      "technician",
      "technic|-ian",
      "技术、专业操作技能相关词干|从事某项专业工作的人",
      "掌握某项技术并负责实际操作、维护等工作的人 → 技术员。",
      "技术员的具体工作随领域变化，不只指修电脑的人。",
      "technical,technology",
    ],
    [
      "technological",
      "technolog|-ical",
      "technology 的科技、技术词干，去掉结尾 y|与某领域有关的形容词后缀",
      "与技术体系及发展有关 → 技术的、科技的。technological advances 是科技进步。",
      "technical 更常说具体技能、专业细节；technological 常说科技应用与变化，两者并非处处互换。",
      "technology,technical",
    ],
    [
      "psychologist",
      "psycholog|-ist",
      "psychology 的心理学词干，去掉 y|从事研究或专业工作的人",
      "研究心理过程、行为或从事相关专业工作的人 → 心理学家、心理专业人员。",
      "职业要求因地区与岗位而不同；不要仅凭名称把 psychologist 与精神科医生等同。",
      "psychology,psychiatry",
    ],
    [
      "chronological",
      "chronolog|-ical",
      "chronology 的时间次序词干，去掉 y|与某事有关的形容词后缀",
      "以事件发生的时间作为排列依据 → 按年代顺序的、依时间先后的。",
      "chronological order 是按时间排列，不等于按重要性排列。",
      "chronology,monologue",
    ],
    [
      "meteorologist",
      "meteorolog|-ist",
      "meteorology 的气象学词干，去掉 y|研究某领域或从事相关专业工作的人",
      "研究大气与天气等现象的人 → 气象学家、气象专业人员。",
      "天气预报是相关应用之一；气象学工作不只是在电视上播报天气。",
      "meteorology,psychologist",
    ],
    [
      "socialism",
      "social|-ism",
      "社会的、社会组织相关的|思想体系或制度主张的名词后缀",
      "以社会组织与资源配置等问题为核心的一类思想、制度主张 → 社会主义。",
      "这是约定形成的政治经济术语，不能把它简单理解为喜欢参加社交活动。",
      "social,socialist",
    ],
    [
      "socialist",
      "social|-ist",
      "社会的；在本词中联系 socialism 的思想主张|某种思想主张的支持者或与之相关者",
      "支持社会主义主张的人 → 社会主义者；作形容词表示社会主义的。",
      "-ist 在这里标示思想立场，与 technician 等职业名称的功能不同。",
      "socialism,society",
    ],
    [
      "dialog",
      "dia-|-log",
      "在……之间|交谈、话语",
      "与 dialogue 同词的简化拼写 → 对话；也见于计算机界面中的交互对话。",
      "拼写缩短没有改变 dia- 的含义；它不是专门表示仅两人聊天的另一个词。",
      "dialogue,monologue",
    ],
  ],
  true,
);
const glosses: Record<string, string> = {
  biology:
    "bio-（生命）+ -logy（研究）→ 生物学；与 ecology 侧重生物环境关系不同。",
};
for (const lesson of Object.values(SOCIETY_SCIENCE_LESSONS))
  for (const f of lesson.family)
    f.meaning = SOCIETY_SCIENCE_LESSONS[f.word]?.logic ?? glosses[f.word] ?? "";
