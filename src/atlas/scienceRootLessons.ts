import type { WordOrigin } from "./wordOrigins";
type Row = [string, string, string, string, string, string, string, string];
const rows: Row[] = [
  [
    "telephone",
    "tele",
    "tele-|phone",
    "远、远处；来自希腊语相关成分|声音、话音；来自希腊语 phone",
    "把远处 + 声音联系起来 → 让相隔很远的人能听到彼此的话音 → 电话。重点是远距离声音通信，不是声音本身很遥远。",
    "该名称由表示远与声音的成分构成，早期曾用于不同的声音通信装置。",
    "构词解释名称，不说明今天所有电话都使用同一种传输技术。",
    "television,microphone",
  ],
  [
    "television",
    "tele",
    "tele-|vision",
    "远、远处|看、视觉，与拉丁语 visio 有关",
    "远距离 + 看 → 把远处的活动影像传来供人观看 → 电视。它可以指传播媒介，也可指接收设备。",
    "名称结合了希腊语来源的 tele- 与拉丁语来源的视觉成分。",
    "电话侧重声音，电视名称突出看；现代电视同时有声音，不受名称字面限制。",
    "telephone,telescope",
  ],
  [
    "telescope",
    "scope",
    "tele-|-scope",
    "远、远处|观察的仪器，与希腊语观看成分相关",
    "远处 + 观察仪器 → 用来观察远处事物的仪器 → 望远镜。构词强调观察距离。",
    "经意大利语及新拉丁语相关形式进入英语，核心是远距离观看。",
    "词名不能替代仪器分类；现代 telescope 可以检测不同类型的信号。",
    "microscope,television",
  ],
  [
    "microscope",
    "scope",
    "micro-|-scope",
    "小、微小|观察的仪器",
    "微小 + 观察仪器 → 帮助观察细小物体或细节的仪器 → 显微镜。和 telescope 比较，一个突出小，一个突出远。",
    "与新拉丁语 microscopium 相关，由希腊语来源的成分构造。",
    "micro- 描述所观察对象的细小，不是在说显微镜本身一定很小。",
    "telescope,microfilm",
  ],
  [
    "photograph",
    "graph",
    "photo-|-graph",
    "光；来自希腊语相关成分|写下、记录下的东西",
    "光 + 记录 → 利用光形成的图像记录 → 照片。作为动词时表示拍摄，重点转为产生这种记录的动作。",
    "十九世纪采用的名称，结合光与记录的希腊语来源成分。",
    "不是用笔在光上写字；这是命名方式，不能用它代替摄影成像原理。",
    "photography,photographic",
  ],
  [
    "geography",
    "graph",
    "geo-|-graphy",
    "地球、土地|描述、记录",
    "地球 + 描述 → 对地表及其分布关系的描述与研究 → 地理。今天学科范围比单纯画地图更广。",
    "来自希腊语 geographia，经过拉丁语和法语等途径传入。",
    "-graphy 在这里表示描述与记录体系，不是随意在 geo 后加一个表示学科的字母。",
    "geometry,biography",
  ],
  [
    "biology",
    "bio",
    "bio-|-logy",
    "生命、生物|研究、学问",
    "生命 + 研究 → 研究生命及生物的学科 → 生物学。研究对象不仅限于人，也不只是记住生物名称。",
    "由希腊语来源的生命成分与学科后缀构造，进入现代科学术语体系。",
    "-logy 指学科，不能把 biology 理解为一本关于个人生平的书。",
    "biologist,biography",
  ],
  [
    "biography",
    "bio",
    "bio-|-graphy",
    "生命、生平|书写、记述",
    "一个人的生平 + 记述 → 关于其一生的记述 → 传记。生物学研究生命现象，传记则围绕具体人生。",
    "与希腊语 bios、graphia 对应的词结合有关，经相关欧洲语言形式传入。",
    "biography 是文体或作品，不是 biology 的另一种拼写。",
    "autobiography,biographer",
  ],
  [
    "autobiography",
    "bio",
    "auto-|bio-|-graphy",
    "自己、本人|生命、生平|书写、记述",
    "自己 + 自己的生平 + 记述 → 本人讲述自己的生平 → 自传。与由别人撰写的 biography 对照记。",
    "由表示自己的 auto- 与 biography 组合构成。",
    "auto- 在这里是自己，不是汽车；自传中的叙述也不自动等于每个细节都无偏差。",
    "biography,biographer",
  ],
  [
    "geometry",
    "geo",
    "geo-|-metry",
    "土地、地球|测量",
    "土地 + 测量 → 与土地测量有关的知识 → 几何。现代几何进一步研究形状、空间及其关系，不只研究土地。",
    "与希腊语 geometria 的土地测量义有关，经法语及拉丁语形式传入。",
    "词源解释名称的出发点，不是对今天学科范围的完整定义。",
    "geography,geometric",
  ],
];
export const SCIENCE_LESSONS: Record<string, WordOrigin> = {};
for (const [
  word,
  _group,
  split,
  meanings,
  logic,
  origin,
  note,
  related,
] of rows) {
  const parts = split.split("|"),
    defs = meanings.split("|");
  SCIENCE_LESSONS[word] = {
    kind: "组合成分与命名逻辑",
    parts: parts.map((text, i) => ({
      text,
      role: text.startsWith("-") ? "组合成分 / 后缀" : "组合成分",
      meaning: defs[i],
    })),
    logic,
    origin,
    note,
    family: related.split(",").map((word) => ({ word, meaning: "" })),
    source: {
      title: `Etymonline · ${word}`,
      url: `https://www.etymonline.com/word/${word}`,
    },
  };
}
const derived: [string, string, string, string, string][] = [
  [
    "photography",
    "photograph|-y",
    "光的记录、摄影|用于构成活动或领域名称的词尾",
    "从拍摄、光的记录 → 摄影这一活动、技术或领域 → photography。它不是某一张照片；单张照片用 photograph。",
    "photograph 与 photography 的重音不同，不应只按增加一个词尾机械朗读。",
  ],
  [
    "photographic",
    "photograph|-ic",
    "照片、摄影|与某事物有关的形容词后缀",
    "与照片或摄影有关 → photographic。photographic equipment 是摄影器材，不是设备长得像照片。",
    "由基础词理解关联，再注意形容词修饰什么对象。",
  ],
  [
    "biologist",
    "biolog|-ist",
    "biology 对应词干，生物研究领域|从事某领域的人",
    "研究生命和生物的学科 → 从事这类研究的人 → 生物学家。学科与研究者不是同一种名词。",
    "biology 变成 biologist 有词尾与读音变化，不是把完整 biology 原样接在 ist 前。",
  ],
  [
    "biographer",
    "biograph|-er",
    "记述生平，与 biography 的词干相关|从事相应活动的人",
    "写传记这件事 → 撰写传记的人 → 传记作者。作者与被写传记的人可能不同。",
    "biographer 是作者，不是被记述生平的那个人；自传作者二者才重合。",
  ],
  [
    "microfilm",
    "micro-|film",
    "微小、缩小|胶片、影像记录材料",
    "把文件或影像缩小记录到胶片 → 缩微胶片；也可以作记录到缩微胶片上的动词。",
    "micro- 突出记录的缩小形式，不是所有体积小的胶片都属于同一种技术。",
  ],
  [
    "photocopy",
    "photo-|copy",
    "光、与摄影成像相关|复制、复制件",
    "用成像方式复制文档 → 复印、复印件。copy 提供复制这个核心，photo- 提供成像方式线索。",
    "构词只解释命名，不保证每种复印设备的具体技术相同。",
  ],
  [
    "photocopier",
    "photocopy|-er",
    "复印|执行某种功能的设备",
    "进行复印的设备 → 复印机。-er 在这里不是职业人员，而是工具或机器。",
    "photocopy 派生时 y 变 i；不是把 photocopy 原样接成 photocopyer。",
  ],
  [
    "smartphone",
    "smart|phone",
    "具备计算、联网等智能功能|电话、通信设备",
    "带有智能功能的电话 → 智能手机。smart 在这里不是说设备具有人的全部思维能力。",
    "phone 是 telephone 的常用缩略形式；不要把 smart 当作人的聪明义直接照搬。",
  ],
  [
    "headphone",
    "head|phone",
    "头部|发声装置、与声音有关的成分",
    "在头部佩戴的听音装置 → 耳机。这里 phone 联系声音装置，不一定是电话本身。",
    "日常常用复数 headphones；具体数量和单复数依器材及表达方式。",
  ],
  [
    "earphone",
    "ear|phone",
    "耳朵|与声音相关的装置",
    "靠近或放入耳部的听音装置 → 耳机、听筒。ear 说明佩戴与使用部位。",
    "它与 headphone 的范围有重叠；具体外形不能只由构词推断。",
  ],
];
const rules = {
  title: "Cambridge · Word formation（构词规则）",
  url: "https://dictionary.cambridge.org/us/grammar/british-grammar/word-formation_2",
};
for (const [word, split, meanings, logic, note] of derived) {
  const parts = split.split("|"),
    defs = meanings.split("|");
  SCIENCE_LESSONS[word] = {
    kind: "词族与派生关系",
    parts: parts.map((text, i) => ({
      text,
      role: text.startsWith("-")
        ? "后缀"
        : text.endsWith("-")
          ? "组合成分"
          : "基础词 / 词干",
      meaning: defs[i],
    })),
    logic,
    note,
    family: [],
    source: rules,
  };
}
const compare: Record<string, string> = {
  photograph: "用光产生的图像记录 → 照片；也可作拍摄的动词。",
  photography: "摄影这一活动或领域，和单张照片不同。",
  photographic: "与摄影、照片有关的。",
  biologist: "从事生物学研究的人。",
  biographer: "撰写传记的人。",
  microfilm: "把文件影像缩小记录到胶片 → 缩微胶片。",
  geometric: "与几何形状或几何学有关。",
};
for (const [word, lesson] of Object.entries(SCIENCE_LESSONS)) {
  if (!lesson.family.length) {
    const base = word.startsWith("photo")
      ? "photograph"
      : word.startsWith("bio")
        ? "biology"
        : "telephone";
    lesson.family = [{ word: base, meaning: SCIENCE_LESSONS[base].logic }];
  }
  for (const item of lesson.family)
    item.meaning =
      SCIENCE_LESSONS[item.word]?.logic ?? compare[item.word] ?? item.meaning;
}

SCIENCE_LESSONS.microphone = {
  kind: "命名来源与今天的用法",
  parts: [
    { text: "micro-", role: "组合成分", meaning: "小、微小。" },
    { text: "phone", role: "组合成分", meaning: "声音、话音。" },
  ],
  logic:
    "微小 + 声音 → 早期让细小声音能够被听见的装置；名称后来用于声音传输设备 → 麦克风。今天通常指把声音转换成电信号的装置。",
  origin: "这个名称早期用于助听装置，后来用于电话发话装置及现代麦克风。",
  note: "不是把声音变小，也不单指体积小的电话。词源所指的早期用途，与现代设备功能需要分开。",
  family: [
    { word: "telephone", meaning: SCIENCE_LESSONS.telephone.logic },
    { word: "microscope", meaning: SCIENCE_LESSONS.microscope.logic },
  ],
  source: {
    title: "Etymonline · microphone",
    url: "https://www.etymonline.com/word/microphone",
  },
};
SCIENCE_LESSONS.microwave = {
  kind: "构词与意义转用",
  parts: [
    {
      text: "micro-",
      role: "组合成分",
      meaning: "小、短；在此联系较短的波长。",
    },
    { text: "wave", role: "基础词", meaning: "波、波动。" },
  ],
  logic:
    "较短波长的波 → 微波；利用微波加热食物的设备叫 microwave oven，日常可简称 microwave。因此同一个词既可指波，也可指微波炉。",
  origin:
    "由 micro- 与 wave 组合，用于电磁波名称；设备简称及动词用法随后形成。",
  note: "不能从 micro- 推断微波炉必须是小型的；加热设备与电磁波是不同义项。",
  family: [
    { word: "wave", meaning: "波；这里指电磁波，不是海浪。" },
    { word: "microphone", meaning: SCIENCE_LESSONS.microphone.logic },
  ],
  source: {
    title: "Etymonline · microwave",
    url: "https://www.etymonline.com/word/microwave",
  },
};
for (const lesson of Object.values(SCIENCE_LESSONS))
  for (const related of lesson.family)
    if (!related.meaning)
      related.meaning = SCIENCE_LESSONS[related.word]?.logic ?? "";
