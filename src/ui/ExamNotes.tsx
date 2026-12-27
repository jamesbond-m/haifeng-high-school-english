import type { Entry } from "../atlas/types";
import { BookMarked } from "lucide-react";
export function Marked({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/(\[[^\]]+\])/)
        .map((t, i) =>
          t.startsWith("[") ? <mark key={i}>{t.slice(1, -1)}</mark> : t,
        )}
    </>
  );
}
export function ExamNotes({ entry: e }: { entry: Entry }) {
  const senses = e.senses;
  const notes = e.compare ?? [];
  const forms = e.forms || e.fam.slice(0, 4).join("　");
  const related = (e.variants ?? []).filter((w) => w !== "humourous");
  return (
    <section className="hs-notes">
      <div className="hs-note-head">
        <BookMarked size={16} />
        高考用法 <small>学习补充</small>
      </div>
      <p>
        <b>常见义</b>
        {senses
          .slice(0, 3)
          .map((s) => s.zh.split(/[；，]/)[0])
          .join(" / ")}
      </p>
      {e.reading?.map((r) => (
        <div className="hs-reading" key={r.en}>
          <b>熟词生义 · {r.meaning}</b>
          <p lang="en">
            <Marked text={r.en} />
          </p>
          <span>{r.zh}</span>
        </div>
      ))}
      {e.col[0] && (
        <p>
          <b>重点搭配</b>
          {e.col[0].replace(/[|｜]/, "　")}
        </p>
      )}
      {forms && (
        <p>
          <b>{e.forms ? "词形变化" : "同根词"}</b>
          {forms}
        </p>
      )}
      {notes.map((t) => (
        <p key={t}>
          <b>易混辨析</b>
          {t}
        </p>
      ))}
      {e.tip && !notes.includes(e.tip) && (
        <p>
          <b>用法提示</b>
          {e.tip}
        </p>
      )}
      {related.length > 0 && (
        <p>
          <b>相关写法</b>
          {related.join(" · ")}
        </p>
      )}
      <div className="hs-ref">
        课标原文　<strong>{e.raw}</strong>　·　PDF 第 {e.sourcePage} 页（印刷页{" "}
        {e.bookPage}）
      </div>
    </section>
  );
}
