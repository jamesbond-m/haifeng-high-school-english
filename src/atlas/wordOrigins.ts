export interface WordOrigin {
  memory?: {
    chunks: string;
    hooks: string;
    scene: string;
    sceneSource?: "illustration";
    chain: string;
    recall?: string;
  };
  kind: string;
  parts: { text: string; role: string; meaning: string }[];
  logic: string;
  origin?: string;
  structureNote?: string;
  note: string;
  family: { word: string; meaning: string }[];
  source?: { title: string; url: string };
  example?: { en: string; zh: string };
}

export const WORD_ORIGINS: Record<string, WordOrigin> = {
  solution: {
    kind: "词根与词义推导",
    parts: [
      {
        text: "solut",
        role: "词根变体",
        meaning:
          "来自拉丁语 solvere 的过去分词词干 solut-，本义为“松开、解开、溶解”；与 solv- 属同一词族。",
      },
      {
        text: "-ion",
        role: "名词后缀",
        meaning:
          "用于构成表示行为、过程或结果的名词。这里与 solut- 结合，形成 solution。",
      },
    ],
    structureNote: "这里没有另外的英语前缀；solut 不是一个独立的现代英语单词。",
    logic:
      "解开、松开 → 把难题的结解开 → 解决问题的办法；另一条词义线是“使物质溶解 → 溶解形成的液体 → 溶液”。这两种常用义都能联系到 solvere 的本义，不是“解决办法”后来直接变成了“溶液”。",
    origin:
      "英语 solution 经古法语及拉丁语 solutio / solutionem 传入。solut- 是 solvere 的词干变体；solut + -ion 是帮助理解构词的分析，不是现代英语把 solve 简单加上 -tion。",
    note: "构词拆解是 solut + -ion；拼读分块可以是 so-lu-tion。前者解释意思，后者帮助发音，不能混为一谈。",
    family: [
      {
        word: "solve",
        meaning:
          "solv-（解开）→ 解开问题 → 解决；末尾 e 是拼写组成，不是有独立词义的后缀。",
      },
      {
        word: "dissolve",
        meaning:
          "dis-（分开）+ solv-（松开）→ 松散、分解开 → 溶解；也可指解散组织。",
      },
      {
        word: "resolve",
        meaning:
          "re- + solv-：原指松开、分解，后引申为分析后解决、作出决定；re- 在这里不能机械翻译成“再一次”。",
      },
    ],
    source: {
      title: "Etymonline · solution",
      url: "https://www.etymonline.com/word/solution",
    },
  },
  solve: {
    kind: "同根词串联",
    parts: [
      {
        text: "solv",
        role: "拉丁词根",
        meaning: "来自 solvere，本义为松开、解开、释放，也有解释、消除的意思。",
      },
      {
        text: "e",
        role: "拼写词尾",
        meaning: "是现代单词 solve 的拼写组成，不是表示意义或词性的派生后缀。",
      },
    ],
    structureNote: "没有另外的英语前缀。solv / solut 是同一词族的词干变体。",
    logic:
      "把绳结解开 → 把复杂的事情理清 → 找到问题的答案 → 解决。solve 强调找到答案，常见搭配是 solve a problem / puzzle。",
    origin:
      "solve 源自拉丁语 solvere，经由“松开、化解”的含义发展出“解释、解答”。",
    note: "用“解开一个结”的画面帮助理解抽象的“解题”，这是基于本义的教学联想。",
    family: [
      {
        word: "solution",
        meaning: "solut- + -ion → 解开的行为或结果 → 解决办法；另有溶液义。",
      },
      { word: "dissolve", meaning: "dis-（分开）+ solv- → 溶解；解散。" },
      {
        word: "resolve",
        meaning: "同根，引申为解决、决定；不要把它仅理解为“重新解决”。",
      },
    ],
    source: {
      title: "Etymonline · solve",
      url: "https://www.etymonline.com/word/solve",
    },
  },
  dissolve: {
    kind: "前缀与词根推导",
    parts: [
      { text: "dis-", role: "前缀", meaning: "分开、散开。" },
      {
        text: "solv",
        role: "词根",
        meaning: "松开、解开，来自拉丁语 solvere。",
      },
      {
        text: "e",
        role: "拼写词尾",
        meaning: "组成现代拼写，不是另一个有词义的后缀。",
      },
    ],
    structureNote: "这里的 dis- 不是简单表示“不”；它强调分开、散开。",
    logic:
      "分开 + 松开 → 使原来结合在一起的东西散开 → 物质溶解；把同一个概念用于组织或议会 → 解散。",
    origin: "源于拉丁语 dissolvere，由 dis- 与 solvere 组成。",
    note: "糖溶入水时看不见了，可以帮助记忆 dissolve；“看不见”不等于物质凭空消失。",
    family: [
      { word: "solve", meaning: "同根：解开问题 → 解决。" },
      { word: "solution", meaning: "solut- + -ion → 溶解的液体或解决办法。" },
      { word: "resolve", meaning: "同根：经分析后解决、作出决定。" },
    ],
    source: {
      title: "Etymonline · dissolve",
      url: "https://www.etymonline.com/word/dissolve",
    },
  },
  resolve: {
    kind: "词义的引申",
    parts: [
      {
        text: "re-",
        role: "前缀",
        meaning:
          "在这个词中可能起加强作用或含“回、返”义，不能一概解释成“再次”。",
      },
      { text: "solv", role: "词根", meaning: "松开、解开、释放、解释。" },
      { text: "e", role: "拼写词尾", meaning: "不是独立的派生后缀。" },
    ],
    logic:
      "松开、分解 → 把事情分析清楚 → 确定怎样处理 → 解决争议、作出决定。表示“决心做某事”时，重点是决定已经明确。",
    origin:
      "来自拉丁语 resolvere。早期具有分解、溶解义，后由分析、确定发展出决定及解决的意思。",
    note: "词根解释帮助理解义项的联系，但不能代替搭配学习：resolve a dispute 是解决争议，resolve to do 是决心做某事。",
    family: [
      { word: "solve", meaning: "解开问题、找出答案。" },
      { word: "solution", meaning: "解开的结果 → 解决办法；另有溶液义。" },
      { word: "dissolve", meaning: "分开、松散 → 溶解或解散。" },
    ],
    source: {
      title: "Etymonline · resolve",
      url: "https://www.etymonline.com/word/resolve",
    },
  },

  unhappy: {
    kind: "前缀改变词义",
    parts: [
      { text: "un-", role: "否定前缀", meaning: "不；非" },
      { text: "happy", role: "基础词", meaning: "快乐的" },
    ],
    logic:
      "happy 是“快乐的”，前面加上表示否定的 un-，就变成 unhappy：“不快乐的；难过的”。词性仍是形容词。",
    note: "这里的 un- 表示“不”。不能只看到单词开头有 un，就认定它一定是否定前缀。",
    family: [
      { word: "happy", meaning: "快乐的" },
      { word: "happiness", meaning: "幸福；快乐" },
      { word: "unhappiness", meaning: "不快乐；悲伤" },
    ],
    source: {
      title: "Etymonline · unhappy",
      url: "https://www.etymonline.com/word/unhappy",
    },
  },
  helpful: {
    kind: "后缀构成形容词",
    parts: [
      { text: "help", role: "基础词", meaning: "帮助" },
      { text: "-ful", role: "形容词后缀", meaning: "具有……性质的" },
    ],
    logic:
      "help 表示“帮助”，加上 -ful，构成形容词 helpful，形容人、建议或做法“有帮助的；有用的”。",
    note: "后缀 -ful 只有一个 l。helpful 和 helpless 不是简单的一对反义词：helpless 通常指“无助的”，不是“不愿帮助的”。",
    family: [
      { word: "help", meaning: "帮助" },
      { word: "helpfully", meaning: "有帮助地" },
      { word: "helpless", meaning: "无助的" },
    ],
    source: {
      title: "Etymonline · helpful",
      url: "https://www.etymonline.com/word/helpful",
    },
  },
  transport: {
    kind: "拉丁词根理解词义",
    parts: [
      { text: "trans-", role: "前缀", meaning: "跨越；到另一边" },
      { text: "port", role: "拉丁词根", meaning: "搬运；携带" },
    ],
    logic:
      "“跨越”加上“搬运”，可以理解为把人或物从一处运到另一处，所以 transport 表示“运输；运送”。",
    origin:
      "来自拉丁语 transportare，由 trans（跨越）与 portare（搬运）组成，经法语及拉丁语进入英语。这里讲的是词根。",
    note: "这里的 port 不是直接拿现代英语 port“港口”来拼意思；构词分析也不等同于拼读分块。",
    family: [
      { word: "portable", meaning: "便携的：可以携带的" },
      { word: "import", meaning: "进口：运入" },
      { word: "export", meaning: "出口：运出" },
    ],
    source: {
      title: "Etymonline · transport",
      url: "https://www.etymonline.com/word/transport",
    },
  },
  sunshine: {
    kind: "两个词合成新词",
    parts: [
      { text: "sun", role: "基础词", meaning: "太阳" },
      { text: "shine", role: "基础词", meaning: "光亮；照耀" },
    ],
    logic:
      "太阳（sun）发出的光亮（shine），合起来就是 sunshine：“阳光”。这两个部分都是完整的词，不是前缀和后缀。",
    origin:
      "由 sun 与 shine 合成；后来也用来比喻带来快乐、温暖或积极影响的人与事。",
    note: "先记住“太阳的光”这个画面，再联系“让人心情明亮”的比喻义。比喻记忆不代表每个语境都能直接翻译成“快乐”。",
    family: [
      { word: "sunlight", meaning: "日光；阳光" },
      { word: "sunrise", meaning: "日出" },
      { word: "sunset", meaning: "日落" },
    ],
    source: {
      title: "Etymonline · sunshine",
      url: "https://www.etymonline.com/word/sunshine",
    },
  },
  butterfly: {
    kind: "构词与整体记忆",
    parts: [
      { text: "butter", role: "构词成分", meaning: "黄油" },
      { text: "fly", role: "构词成分", meaning: "飞虫" },
    ],
    logic:
      "butterfly 的意思是“蝴蝶”。虽然早期拼写可以追溯到 butter 与 fly，但不能把今天的词义直译成“黄油苍蝇”。",
    origin:
      "古英语已有 buttorfleoge。为什么用“黄油”命名这种昆虫，并没有确定解释；翅膀颜色像黄油等说法只是推测。",
    note: "记忆联想：想象一只黄油色的蝴蝶。这个画面可以帮助记词，但不是已经证实的词源。",
    family: [
      { word: "butterflies", meaning: "蝴蝶的复数形式" },
      { word: "butterfly effect", meaning: "蝴蝶效应" },
    ],
    source: {
      title: "Etymonline · butterfly",
      url: "https://www.etymonline.com/word/butterfly",
    },
  },
};
