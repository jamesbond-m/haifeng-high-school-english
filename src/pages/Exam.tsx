import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  RotateCcw,
  Check,
  X,
  BookOpen,
} from "lucide-react";
import { useAtlas } from "../atlas/context";
import { store, useStore } from "../store/store";
import { openWord } from "../lib/router";
import { hashSeed, shuffle } from "../lib/text";
import { Marked } from "../ui/ExamNotes";

const kinds = {
  reading: ["熟词生义", "结合上下文，选出标记词在句中的含义。", "education"],
  pair: ["易混词辨析", "根据句意与语法，选出最合适的词。", "thinking"],
  phrase: ["固定搭配", "根据中文提示，补全英文搭配。", "daily"],
  form: ["词形变化", "根据句意和语法，选出正确的词形。", "work"],
};
type Kind = keyof typeof kinds;
type Question = {
  id: string;
  uid: string;
  kind: Kind;
  prompt: string;
  zh: string;
  options: string[];
  why: string;
};
type Round = {
  questions: Question[];
  answers: string[];
  index: number;
  seed: number;
};
export function Exam() {
  const atlas = useAtlas();
  const p = useStore((s) => s.progress);
  const [items, setItems] = useState<Question[]>([]);
  const [round, setRound] = useState<Round | null>(null);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let live = true;
    fetch(import.meta.env.BASE_URL + "atlas/exam.json")
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then(
        (d: Question[]) => {
          if (live) setItems(d.filter((q) => atlas.byId.has(q.id)));
        },
        () => {
          if (live) setError(true);
        },
      );
    return () => {
      live = false;
    };
  }, [atlas, retry]);
  const begin = (list: Question[]) => {
    if (!list.length) return;
    const seed = Date.now();
    setRound({
      questions: shuffle(list, seed).slice(0, 10),
      index: 0,
      answers: [],
      seed,
    });
    window.scrollTo(0, 0);
  };
  const back = () => {
    setRound(null);
    window.scrollTo(0, 0);
  };
  if (error)
    return (
      <div className="page">
        <p>专项题库未能加载，请检查连接。</p>
        <button
          className="btn btn-primary"
          onClick={() => {
            setError(false);
            setRetry((n) => n + 1);
          }}
        >
          重试
        </button>
      </div>
    );
  if (!items.length)
    return (
      <div className="boot">
        <span className="spinner" />
      </div>
    );
  const wrongSet = new Set(p.examWrong);
  const mistakes = items.filter((t) => wrongSet.has(t.uid));
  if (!round) {
    return (
      <div className="page exam">
        <header className="page-head">
          <p className="eyebrow">高中英语 · 自编练习</p>
          <h1 className="display">高考专项</h1>
          <p className="lede">
            每轮 10 题，答完即看解析。从全词库抽题，单独记录错题。
          </p>
        </header>
        <section className="exam-grid">
          {(Object.keys(kinds) as Kind[]).map((k, i) => {
            const pool = items.filter((t) => t.kind === k);
            return (
              <button
                className="panel exam-tile"
                key={k}
                onClick={() => begin(pool)}
              >
                <img
                  src={
                    import.meta.env.BASE_URL +
                    "brand/topic-" +
                    kinds[k][2] +
                    ".webp"
                  }
                  alt=""
                />
                <span>
                  <small>
                    0{i + 1}　/　{pool.length.toLocaleString()} 题
                  </small>
                  <strong>{kinds[k][0]}</strong>
                  <span>{kinds[k][1]}</span>
                </span>
                <ArrowRight size={21} />
              </button>
            );
          })}
        </section>
        <section className="panel exam-history">
          <div>
            <h2>专项错题本 · {mistakes.length}</h2>
            <p>
              {p.examCount
                ? `累计答题 ${p.examCount} 次，答对 ${p.examRight} 次。`
                : ""}
              重答正确后，题目会自动移出。
            </p>
          </div>
          <button
            className="btn btn-primary"
            disabled={!mistakes.length}
            onClick={() => begin(mistakes)}
          >
            <RotateCcw size={17} />
            重练错题
          </button>
        </section>
      </div>
    );
  }
  const { questions, answers, index, seed } = round;
  const total = questions.length;
  const missed = questions.filter(
    (q, i) => answers[i] !== undefined && answers[i] !== q.options[0],
  );
  if (index >= total)
    return (
      <div className="page exam-round">
        <section className="panel">
          <p className="eyebrow">本轮完成</p>
          <h1 className="display">
            答对 {total - missed.length} / {total} 题
          </h1>
          {missed.map((q) => (
            <button
              className="exam-missed"
              key={q.uid}
              onClick={() => openWord(q.id)}
            >
              <b>{atlas.byId.get(q.id)?.word}</b>
              <span>{q.why}</span>
              <BookOpen size={18} />
            </button>
          ))}
          <div className="summary-actions">
            <button className="btn btn-ghost" onClick={back}>
              返回专项
            </button>
            {missed.length > 0 && (
              <button className="btn btn-primary" onClick={() => begin(missed)}>
                重练本轮错题
              </button>
            )}
          </div>
        </section>
      </div>
    );
  const q = questions[index];
  const choices = shuffle(q.options, hashSeed(q.uid + seed));
  const chosen = answers[index],
    key = q.options[0];
  const choose = (answer: string) => {
    if (chosen !== undefined) return;
    const ok = answer === key;
    setRound({ ...round, answers: [...answers, answer] });
    store.progress((previous) => ({
      ...previous,
      examCount: previous.examCount + 1,
      examRight: previous.examRight + Number(ok),
      examWrong: [
        ...(ok ? [] : [q.uid]),
        ...previous.examWrong.filter((id) => id !== q.uid),
      ],
    }));
  };
  return (
    <div className="page exam-round">
      <header className="exam-top">
        <button className="btn btn-ghost" onClick={back}>
          <ChevronLeft size={15} />
          专项
        </button>
        <strong>{kinds[q.kind][0]}</strong>
        <span>
          {index + 1} / {total}
        </span>
      </header>
      <div className="exam-meter">
        <i
          style={{ width: ((index + Number(!!chosen)) / total) * 100 + "%" }}
        />
      </div>
      <section className="panel" key={q.uid}>
        <p className="eyebrow">{kinds[q.kind][1]}</p>
        <h2 className="exam-question">
          <Marked
            text={chosen ? q.prompt.replace("___", "[" + key + "]") : q.prompt}
          />
        </h2>
        {q.kind === "phrase" && <p className="exam-cn">{q.zh}</p>}
        <div className="exam-options">
          {choices.map((x, i) => (
            <button
              key={x}
              className={
                chosen ? (x === key ? "yes" : x === chosen ? "no" : "") : ""
              }
              disabled={!!chosen}
              onClick={() => choose(x)}
            >
              <span>{String.fromCharCode(65 + i)}</span>
              {x}
              {chosen && x === key ? (
                <Check size={18} />
              ) : chosen && x === chosen ? (
                <X size={18} />
              ) : null}
            </button>
          ))}
        </div>
        {chosen && (
          <div className="exam-response" role="status">
            <b>{chosen === key ? "回答正确" : "正确答案是 " + key}</b>
            {q.kind !== "phrase" && q.zh && <p>{q.zh}</p>}
            <p>{q.why}</p>
            <div className="summary-actions">
              <button className="link" onClick={() => openWord(q.id)}>
                查看词卡 · {atlas.byId.get(q.id)?.word}
              </button>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setRound({ ...round, index: index + 1 });
                  window.scrollTo(0, 0);
                }}
              >
                {index + 1 === total ? "查看结果" : "下一题"}
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
