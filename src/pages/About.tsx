import { useAtlas } from "../atlas/context";
import { REPO_URL } from "../config";
export function About() {
  const atlas = useAtlas();
  return (
    <div className="page hs-about">
      <a className="link" href="#/">
        ← 返回今日
      </a>
      <h1 className="display">词表与学习说明</h1>
      <h2>课标原文与收词口径</h2>
      <p>
        本应用使用《2025高中课标词汇表－16开 无中文.pdf》的第 1–57 页，即印刷页
        73–129。首页说明标称 3100 词，分为 1600、500、1000
        词。按正文逐项核对，实际可见 {atlas.count} 条，其中无星 1600 条、单星
        502 条、双星 997 条。高中新增共 1499
        条。国家信息与语法附录未作为单词收录。
      </p>
      <p>
        一行中的英美写法、简称和并列形式归在同一张卡上。比如 colour 和 color
        可搜到同一词条。China 和 china 分开学习。原表中的 humourous 按常用拼写
        humorous 练习，保留原文供核对。
      </p>
      <h2>怎样学习</h2>
      <p>
        每日优先复习已到期的单词，再每五个一组学习新词。FSRS
        根据答题表现安排复习。修改新词范围会保留已学词的复习安排。图鉴始终可以查全部词。跟打按屏幕原文练习，复习拼写题接受已收录的等价拼写。
      </p>
      <p>
        高考专项为自编题。题后的解释和例句用于学习，不代表历年真题或词频排名。错题单独记录，重答正确后移出专项错题本。数据保存在本浏览器，换设备或清理缓存前请在「我的」中导出备份。
      </p>
      <h2>配套内容与署名</h2>
      <p>
        课标只提供词目及分级。音标、释义、例句、配图及训练题均为学习补充。词条有原版插画或图符助记。本机版优先使用已有录音，静态版缺少录音时调用设备语音，音色和可用性取决于设备。
      </p>
      <p>
        改编自{" "}
        <a className="link" href={REPO_URL} target="_blank" rel="noreferrer">
          Word Atlas
        </a>
        ，代码和界面采用 MIT 许可。原词库、例句、插画与录音署名 Word Atlas
        contributors —{" "}
        <a
          className="link"
          href="https://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noreferrer"
        >
          CC BY 4.0
        </a>
        。高中版筛选并调整了词条、分级和学习流程，另行补写词条与专项题。部分学习材料由
        AI 生成，未经逐条人工审校。
      </p>
    </div>
  );
}
