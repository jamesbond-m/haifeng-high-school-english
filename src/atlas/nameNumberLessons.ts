import type { WordOrigin } from "./wordOrigins";
export const NAME_NUMBER_LESSONS: Record<string, WordOrigin> = {};
const numberSource = {
  title: "Cambridge · Number（基数词和序数词）",
  url: "https://dictionary.cambridge.org/grammar/british-grammar/number",
};
const ordinals: [string, string, string, string, string][] = [
  [
    "fourth",
    "four",
    "四",
    "four + -th → 数量四转为顺序位置第四。a fourth 还可表示四分之一，与把整体分为四份相联系。",
    "fourth 保留 four 中的 u；注意不要误写成 forth，后者通常是向前。",
  ],
  [
    "seventh",
    "seven",
    "七",
    "seven + -th → 从七这个数量变为队列或时间中的第七位 → 第七。",
    "seven 回答多少，seventh 回答排第几，意义类型不同。",
  ],
  [
    "eighth",
    "eight",
    "八",
    "八这个数的序数形式 → 第八。构词联系 eight 与序数标记，但拼写不重复写两个 t。",
    "写作 eighth，而不是 eightth；字母拼写关系不等于按每个辅音都额外加一个元音来读。",
  ],
  [
    "ninth",
    "nine",
    "九",
    "九这个数转为顺序位置 → 第九。九个对象与其中的第九个对象是不同概念。",
    "nine 的词尾 e 不保留，形成 ninth，不写成 nineth。",
  ],
  [
    "tenth",
    "ten",
    "十",
    "ten + -th → 排在第十位；作为分数名称时可表示十分之一。",
    "序数讲位置，分数讲把整体等分后的份额；具体意义由句子决定。",
  ],
  [
    "twelfth",
    "twelve",
    "十二",
    "十二这个数的序数形式 → 第十二；分数语境中可表示十二分之一。",
    "twelve 到 twelfth 有拼写变化：ve 变为 f 后再接 th，不能直接写 twelveth。",
  ],
  [
    "hundredth",
    "hundred",
    "一百",
    "hundred + -th → 第一百；作为分数名称也可指百分之一。",
    "a hundred 是数量一百，a hundredth 在合适语境中是一百分之一，差别很大。",
  ],
];
for (const [word, base, meaning, logic, note] of ordinals)
  NAME_NUMBER_LESSONS[word] = {
    kind: "数量到顺序的变化",
    parts: [
      { text: base, role: "基础数词", meaning },
      {
        text: "-th",
        role: "序数标记",
        meaning: "常把数量关系转为顺序位置；具体拼写可能调整。",
      },
    ],
    logic,
    note,
    family: [
      {
        word: base,
        meaning: `${meaning}这个数量；与 ${word} 所表达的顺序位置对照。`,
      },
    ],
    source: numberSource,
  };
const nationalSource = {
  title: "Cambridge · Nationalities, languages, countries and regions",
  url: "https://dictionary.cambridge.org/uk/grammar/british-grammar/nationalities-languages-",
};
const names: [string, string, string, string, string, string][] = [
  [
    "Japanese",
    "Japan",
    "日本",
    "-ese",
    "日本这个国家 → 与日本有关的；也可指日本人、日语。-ese 把地名联系到人员、语言或相关性质。",
    "Japan 是国家，Japanese 的具体词性和指代需看上下文；不能仅凭国籍词就推断个人特征。",
  ],
  [
    "Chinese",
    "China",
    "中国",
    "-ese",
    "中国这个国家 → 与中国有关的，也可指中国人或中文。这里地名在接后缀时出现拼写调整。",
    "China 去掉末尾 a 再对应 Chinese；语言、人员和国家不是同一种词义。",
  ],
  [
    "Australian",
    "Australia",
    "澳大利亚",
    "-n",
    "Australia 的名称加人员或关联性质的词尾 → 澳大利亚人、澳大利亚的。",
    "Australia 是国家名，Australian 可作形容词或人的称呼；名词单复数和语境需分别学习。",
  ],
  [
    "Russian",
    "Russia",
    "俄罗斯",
    "-n",
    "Russia → 与俄罗斯有关的；也可表示俄罗斯人或俄语。后缀让地名与相关人员、语言建立联系。",
    "俄语使用者不一定都是俄罗斯国籍；语言名称和国籍概念不能完全混同。",
  ],
  [
    "American",
    "America",
    "美洲、美国（依语境）",
    "-n",
    "America → 相关人员或性质。日常国家、国籍表达中 American 常指美国人、美国的。",
    "America 与 American 的具体地理范围需看语境，不应靠一个后缀解决所有地区称谓差异。",
  ],
  [
    "African",
    "Africa",
    "非洲",
    "-n",
    "非洲这个大洲 → 非洲的、非洲人。前一部分说明区域，后缀把它转为人员或性质名称。",
    "Africa 是大洲，不能把 African 当作一个单独国家的名称。",
  ],
  [
    "Indian",
    "India",
    "印度",
    "-n",
    "India → 印度的、印度人。它和国家名的关系帮助理解，不是独立的否定 in- 加后缀。",
    "某些文本中 Indian 有其他约定用法，尤其人群称呼需留意上下文和当事者偏好。",
  ],
  [
    "Canadian",
    "Canada",
    "加拿大",
    "-ian",
    "Canada → 加拿大的、加拿大人。地名词干在派生时有拼写调整，末尾 a 不直接保留在 ian 前。",
    "Canadian 不是一种单一语言的名称；不能把每个国籍词都自动当语言名。",
  ],
  [
    "European",
    "Europe",
    "欧洲",
    "-an",
    "Europe + -an → 欧洲的、欧洲人。它把地区名转为与该地区相关的性质或人的称呼。",
    "欧洲与欧盟范围不同；European 不能在所有语境中自动等于欧盟的。",
  ],
  [
    "Asian",
    "Asia",
    "亚洲",
    "-n",
    "亚洲这个大洲 → 亚洲的、亚洲人。后缀提供地区与相关人或事物的联系。",
    "亚洲包含很多国家和语言；Asian 本身不代表一种单一国籍或语言。",
  ],
  [
    "Italian",
    "Italy",
    "意大利",
    "-an",
    "Italy 对应词干与 -an 形成 Italian → 意大利的、意大利人，也可指意大利语。",
    "Italy 到 Italian 的拼写并非原样追加，需要作为固定词族形式记忆。",
  ],
  [
    "Korean",
    "Korea",
    "朝鲜半岛、韩国（依语境）",
    "-n",
    "Korea → 与朝鲜半岛或相应国家有关的，也可指朝鲜语、韩语或相应人群。",
    "涉及韩国、朝鲜及语言名称时需看原文语境，不只凭词尾判断具体政治或国籍指代。",
  ],
  [
    "Egyptian",
    "Egypt",
    "埃及",
    "-ian",
    "Egypt + -ian → 埃及的、埃及人。后缀提供地名到相关人员、性质的关系。",
    "古埃及和现代埃及的语言、时期不同；Egyptian 的精确意思需结合语境。",
  ],
];
for (const [word, base, meaning, ending, logic, note] of names)
  NAME_NUMBER_LESSONS[word.toLowerCase()] = {
    kind: "地名与相关称呼",
    parts: [
      { text: base, role: "地名基础", meaning },
      {
        text: ending,
        role: "派生词尾",
        meaning:
          "用于形成相关人员、地区性质或某些语言名称，具体范围由该词决定。",
      },
    ],
    logic,
    note: note + " 这类专名通常首字母大写。",
    family: [
      {
        word: base,
        meaning: `${meaning}，作为地区或国家名称；与派生词的词性和指代区分。`,
      },
    ],
    source: nationalSource,
  };
NAME_NUMBER_LESSONS.nationality = {
  kind: "性质与身份名称",
  parts: [
    {
      text: "national",
      role: "基础形容词",
      meaning: "国家的、民族的，与 nation 有关。",
    },
    { text: "-ity", role: "名词后缀", meaning: "表示相应性质、状态或身份。" },
  ],
  logic:
    "与国家、民族相关的性质或身份 → 国籍、民族身份等。现代常用的国籍义是人与国家之间的身份关系，不能只译成国家的性质。",
  note: "national 是形容词，nationality 是身份类名词；与出生地、现居地或日常使用的语言不必完全一致。",
  family: [
    {
      word: "national",
      meaning: "nation（国家、民族）+ -al → 国家的、民族的。",
    },
    {
      word: "nation",
      meaning: "国家、民族；是 national 和 nationality 的词族基础。",
    },
  ],
  source: nationalSource,
};
