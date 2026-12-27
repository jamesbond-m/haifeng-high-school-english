import type { WordOrigin } from "./wordOrigins";

export const MEMORY_PREVIEWS: Record<
  string,
  Pick<WordOrigin, "memory" | "example">
> = {
  eclipse: {
    memory: {
      chunks: "e · clip · se",
      hooks:
        "中间的 clip 想成“剪”；两边的 e、se 留在单词两侧，把整词拼写一起看熟。",
      scene:
        "看天空中间的黑圆和四周的一圈光。月球遮住了太阳明亮的表面，外缘仍有光露出来，这就是图上的日全食。",
      sceneSource: "illustration",
      chain: "图上的黑圆遮住太阳 → eclipse（日食；遮蔽）",
      recall:
        "图上的黑圆像一块剪好的圆片。借「剪」想起 clip，再补上两侧的 e 和 se。",
    },
    example: {
      en: "We watched a solar eclipse.",
      zh: "我们观看了一次日食。",
    },
  },
  consignment: {
    memory: {
      chunks: "con · sign · ment",
      hooks:
        "con 想成“一起”，sign 想成“签字、打标记”，-ment 把这次交付或交出去的货物变成名词。",
      scene:
        "看货车和店门之间：一摞橙色货箱放在同一块托盘上，搬运员正用托盘车移动它们。这些箱子作为同一批货交接，就是 a consignment。",
      sceneSource: "illustration",
      chain:
        "con（共同）+ sign（签字、标记）→ 确认后交货 → consignment（托运、寄售；一批货物）",
      recall:
        "看到图上整托交接的货箱，联想到交货时共同确认：con + sign，再接上 -ment。",
    },
    example: {
      en: "A consignment of books arrived this morning.",
      zh: "一批托运的书今天早上到了。",
    },
  },
  transport: {
    memory: {
      chunks: "trans · port",
      hooks:
        "trans 是“跨过去”，port 是“搬、携带”。两个片段合起来，想成“搬到另一边”。",
      scene:
        "前景里，乘客正上车；后方轨道上，列车载着一排集装箱。一边载人，一边载货，都是把人或货从一处送到另一处。",
      sceneSource: "illustration",
      chain: "trans（跨过）+ port（运载）→ 客车运人、列车运货 → transport（运输）",
      recall: "看图上的客车和货运列车，想到运载 port、送到别处 trans。",
    },
    example: {
      en: "Trucks transport the goods to the port.",
      zh: "卡车把货物运到港口。",
    },
  },
  distract: {
    memory: {
      chunks: "dis · tract",
      hooks: "dis 想成“离开原来的位置”，tract 想成“拉”。先合成一个动作：拉走。",
      scene:
        "书摊在女孩面前，书页上还放着铅笔。她的目光却偏向桌上亮着的手机，注意力已经离开了本来在看的书。",
      sceneSource: "illustration",
      chain: "dis（离开）+ tract（拉）→ 把注意力拉走 → distract（使分心）",
      recall: "看图中从书移向手机的目光，想到离开 dis + 拉 tract。",
    },
    example: {
      en: "Please don't distract me while I'm reading.",
      zh: "我看书时，请别让我分心。",
    },
  },
};
