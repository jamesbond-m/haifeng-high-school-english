import { Sprout, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import type { WordOrigin as OriginInfo } from "../atlas/wordOrigins";
import { originClient } from "../atlas/originClient";
import type { Entry } from "../atlas/types";
import { useAtlas } from "../atlas/context";
import { openWord } from "../lib/router";

export function WordOrigin({ entry }: { entry: Entry }) {
  const atlas = useAtlas();
  const word = entry.w;
  const key = word.toLowerCase();
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{
    key: string;
    info?: OriginInfo | null;
    error?: boolean;
  }>({ key, info: originClient.peek(key) });
  useEffect(() => {
    let active = true;
    const cached = originClient.peek(key);
    setResult({ key, info: cached });
    if (cached) return;
    originClient.load(key).then(
      (info) => {
        if (active) setResult({ key, info });
      },
      () => {
        if (active) setResult({ key, error: true });
      },
    );
    return () => {
      active = false;
    };
  }, [key, attempt]);
  if (!originClient.has(key)) return null;
  const current = result.key === key ? result : undefined;
  if (current?.error)
    return (
      <section className="word-origin" aria-label={`${word} 构词与记忆`}>
        <p role="status">构词讲解暂时未能加载。</p>
        <button
          className="link"
          type="button"
          onClick={() => setAttempt((n) => n + 1)}
        >
          重新加载
        </button>
      </section>
    );
  const info = current?.info ?? originClient.peek(key);
  if (info === undefined)
    return (
      <section
        className="word-origin"
        aria-label={`${word} 构词与记忆`}
        aria-busy="true"
      >
        <p role="status">正在加载构词讲解…</p>
      </section>
    );
  if (!info) return null;
  const usesCardIllustration =
    info.memory?.sceneSource === "illustration" &&
    atlas.kind === "open" &&
    Boolean(atlas.img(entry));
  if (info.memory)
    return (
      <section className="word-origin" aria-label={`${word} 拆词联想`}>
        <header className="word-origin-heading">
          <span>
            <Sprout size={17} /> 拆词联想
          </span>
        </header>
        <p className="origin-equation memory-chunks" lang="en">
          {info.memory.chunks.split(" · ").map((chunk, index) => (
            <span key={index}>{chunk}</span>
          ))}
        </p>
        <p className="word-origin-logic">{info.memory.hooks}</p>
        {usesCardIllustration && (
          <div className="origin-logic-section">
            <h4>看上面的图</h4>
            <p className="word-origin-logic">{info.memory.scene}</p>
          </div>
        )}
        <aside className="word-origin-note">
          <b>顺着这条线记</b>
          <p>{info.memory.chain}</p>
        </aside>
        {usesCardIllustration && info.memory.recall && (
          <div className="word-origin-example">
            <h4>反过来，也能想起拼写</h4>
            <p>{info.memory.recall}</p>
          </div>
        )}
      </section>
    );
  return (
    <section className="word-origin" aria-label={`${word} 构词与记忆`}>
      <header className="word-origin-heading">
        <span>
          <Sprout size={17} /> 构词与记忆
        </span>
        <small>{info.kind}</small>
      </header>
      <p className="origin-equation">
        <span>构词拆解：</span>
        <strong lang="en">{info.parts.map((p) => p.text).join(" + ")}</strong>
      </p>
      <ol className="origin-explanations">
        {info.parts.map((part, index) => (
          <li key={`${part.text}-${index}`}>
            <b>
              {part.role}：<span lang="en">{part.text}</span>
            </b>
            <p>{part.meaning}</p>
          </li>
        ))}
      </ol>
      {info.structureNote && (
        <p className="origin-structure-note">{info.structureNote}</p>
      )}
      <div className="origin-logic-section">
        <h4>构词逻辑</h4>
        <p className="word-origin-logic">{info.logic}</p>
      </div>
      <aside className="word-origin-note">
        <b>记忆提醒</b>
        <p>{info.note}</p>
      </aside>
      {info.family.length > 0 && (
        <div className="word-origin-family">
          <h4>同根词 / 相关构词对照</h4>
          {info.family.map((item) => {
            const match = atlas.words.find(
              (w) => w.word.toLowerCase() === item.word.toLowerCase(),
            );
            return (
              <div key={item.word}>
                {match ? (
                  <button
                    type="button"
                    className="link"
                    onClick={() => openWord(match.id)}
                    lang="en"
                  >
                    {item.word}
                  </button>
                ) : (
                  <b lang="en">{item.word}</b>
                )}
                <span>{item.meaning}</span>
              </div>
            );
          })}
        </div>
      )}
      {info.origin && (
        <details className="origin-extra">
          <summary>词源补充</summary>
          <p>{info.origin}</p>
        </details>
      )}
      {info.source && (
        <a
          className="word-origin-source"
          href={info.source.url}
          target="_blank"
          rel="noreferrer"
        >
          参考 · {info.source.title}
          <ArrowUpRight size={12} />
        </a>
      )}
    </section>
  );
}
