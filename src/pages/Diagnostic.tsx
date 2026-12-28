import { ArrowRight, Check, ChevronLeft, Eye, RotateCcw, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { prefetch, useAtlas, useEntry } from "../atlas/context";
import { go } from "../lib/router";
import { cue } from "../lib/sound";
import {
  diagnosticPool,
  diagnosticTotals,
  judgeKnown,
  judgeUnknown,
  resetDiagnostic,
  startDiagnostic,
} from "../store/diagnostic";
import { scopeLabels } from "../store/scope";
import { useStore } from "../store/store";
import { Illustration } from "../ui/Illustration";
import { Pronounce } from "../ui/EntryView";

const BATCH = 50;

/**
 * 摸底：按词表顺序逐词判断认识与否。
 * 认识 → 建卡并直接标为已掌握（21 天后复测）；不认识 → 跳过，留在正常学习队列。
 * 只测还没学过的词；已学过的词已经在 FSRS 里，不重复测。
 */
export function Diagnostic() {
  const atlas = useAtlas();
  const progress = useStore((s) => s.progress);
  const settings = useStore((s) => s.settings);
  const startLevel = settings.startLevel;

  const totals = useMemo(
    () => diagnosticTotals(atlas, progress, startLevel),
    [atlas, progress, startLevel],
  );
  const pool = useMemo(
    () => diagnosticPool(atlas, progress, startLevel),
    [atlas, progress, startLevel],
  );
  const current = pool[0];
  const { entry } = useEntry(current?.id);

  const [revealed, setRevealed] = useState(false);

  // Prefetch the next few entries so judging feels instant.
  useEffect(() => {
    if (!pool.length) return;
    const ids = pool.slice(0, 8).map((w) => w.id);
    void prefetch(atlas, ids);
  }, [atlas, pool]);

  // Reset reveal state whenever the word changes.
  useEffect(() => {
    setRevealed(false);
  }, [current?.id]);

  // batchStart is persisted in Progress, so a reload mid-batch resumes
  // at the right position instead of restarting the count at zero.
  const judgedThisBatch =
    totals.known + totals.unknown - (progress.diagnostic?.batchStart ?? 0);
  const batchDone = judgedThisBatch >= BATCH;
  const finished = totals.started && pool.length === 0;

  const judge = (known: boolean) => {
    if (!current) return;
    if (known) {
      judgeKnown(current.id);
      if (settings.sfx) void cue("correct");
    } else {
      judgeUnknown(current.id);
      if (settings.sfx) void cue("tap");
    }
  };

  const beginBatch = () => {
    startDiagnostic();
    if (settings.sfx) void cue("start");
  };

  return (
    <div className="page diagnostic">
      <header className="page-head">
        <p className="eyebrow">摸底 · Placement</p>
        <h1 className="display">全词摸底</h1>
        <p className="lede">
          按词表顺序逐个过：认识的直接标为已掌握，不认识的跳过、留着慢慢学。
          只测还没学过的词，已学过的不会重复。随时可以离开，下次从断点继续。
        </p>
      </header>

      {!totals.started && !finished ? (
        <section className="panel diag-intro">
          <dl className="mini-stats diag-stats">
            <div>
              <dt>本次范围</dt>
              <dd>
                {totals.scopeTotal.toLocaleString()}
                <small>词</small>
              </dd>
            </div>
            <div>
              <dt>待摸底</dt>
              <dd>
                {totals.remaining.toLocaleString()}
                <small>词</small>
              </dd>
            </div>
            <div>
              <dt>已学过</dt>
              <dd>
                {totals.alreadySeen.toLocaleString()}
                <small>词</small>
              </dd>
            </div>
          </dl>
          <p className="muted">
            范围跟随「我的」里的新词范围（当前：
            {scopeLabels[startLevel] ?? "全部课标"}）。每轮测 {BATCH} 个，测完
            21 天后会再复习一轮确认是真记住。
          </p>
          <button
            className="btn btn-primary btn-xl"
            onClick={beginBatch}
            disabled={totals.remaining === 0}
          >
            开始摸底 <ArrowRight size={19} />
          </button>
          {totals.remaining === 0 && (
            <p className="muted">这个范围的词都已经学过或测完了。</p>
          )}
        </section>
      ) : finished ? (
        <section className="panel diag-intro">
          <p className="eyebrow">摸底完成</p>
          <h2 className="diag-done-title">
            认识 {totals.known.toLocaleString()} 个 · 不认识{" "}
            {totals.unknown.toLocaleString()} 个
          </h2>
          <p className="muted">
            认识的词已经标为已掌握，21 天后会再出现一次确认；不认识的{" "}
            {totals.unknown.toLocaleString()} 个词留在正常学习队列里，按每天的新词计划慢慢学。
            也可以扩大「新词范围」再测剩下的词。
          </p>
          <div className="diag-actions">
            <button className="btn btn-primary" onClick={() => go({ page: "today" })}>
              回今日学习
            </button>
            <button
              className="btn btn-glass"
              onClick={() => {
                if (confirm("重新开始摸底？已标为已掌握的词不会被删除，只是重新从头测未学的词。")) {
                  resetDiagnostic();
                }
              }}
            >
              <RotateCcw size={17} /> 重新摸底
            </button>
          </div>
        </section>
      ) : batchDone && current ? (
        <section className="panel diag-intro">
          <p className="eyebrow">本轮 {BATCH} 个已测完</p>
          <h2 className="diag-done-title">
            已摸底 {(totals.known + totals.unknown).toLocaleString()} /{" "}
            {totals.scopeTotal.toLocaleString()}
          </h2>
          <p className="muted">
            认识 {totals.known.toLocaleString()} 个（已标已掌握）· 不认识{" "}
            {totals.unknown.toLocaleString()} 个（留待学习）。还剩{" "}
            {totals.remaining.toLocaleString()} 个词。
          </p>
          <div className="diag-meter" aria-hidden="true">
            <i
              style={{
                width: `${Math.round(((totals.scopeTotal - totals.remaining) / Math.max(1, totals.scopeTotal)) * 100)}%`,
              }}
            />
          </div>
          <button className="btn btn-primary btn-xl" onClick={beginBatch}>
            继续下一轮 <ArrowRight size={19} />
          </button>
        </section>
      ) : current ? (
        <section className="diag-run">
          <div className="diag-top">
            <button
              className="btn btn-ghost"
              onClick={() => go({ page: "today" })}
            >
              <ChevronLeft size={16} /> 先离开，下次继续
            </button>
            <span className="muted">
              第 {(current.order + 1).toLocaleString()} /{" "}
              {atlas.count.toLocaleString()} 词 · 本轮还剩{" "}
              {Math.max(0, BATCH - judgedThisBatch)} 个
            </span>
          </div>
          <div className="diag-meter" aria-hidden="true">
            <i
              style={{
                width: `${Math.round(((totals.scopeTotal - totals.remaining) / Math.max(1, totals.scopeTotal)) * 100)}%`,
              }}
            />
          </div>

          <article className="panel diag-card">
            <p className="eyebrow">
              {atlas.cefr[current.cefr] ?? ""} ·{" "}
              {atlas.topics[current.topic]?.[1] ?? ""}
            </p>
            <h2 className="diag-word" lang="en">
              {current.word}
            </h2>
            <p className="diag-ipa" lang="en">
              {current.ipa}
            </p>
            <div className="diag-illo">
              <Illustration
                src={atlas.img(current, "thumb")}
                word={current.word}
                topic={current.topic}
              />
            </div>

            {revealed ? (
              entry ? (
                <div className="diag-reveal">
                  <p className="diag-zh">{current.zh}</p>
                  <Pronounce entry={entry} refw={current} />
                  {entry.ex[0] && (
                    <p className="muted diag-ex" lang="en">
                      {entry.ex[0].en}
                    </p>
                  )}
                </div>
              ) : (
                <p className="muted">正在加载释义…</p>
              )
            ) : (
              <button
                className="btn btn-glass diag-peek"
                onClick={() => setRevealed(true)}
              >
                <Eye size={18} /> 看一眼答案
              </button>
            )}

            <div className="diag-verdict">
              <button
                className="btn diag-btn-no"
                onClick={() => judge(false)}
              >
                <X size={20} /> 不认识
              </button>
              <button
                className="btn btn-primary diag-btn-yes"
                onClick={() => judge(true)}
              >
                <Check size={20} /> 认识
              </button>
            </div>
            <p className="muted diag-hint">
              「认识」会标为已掌握并在 21 天后复测；「不认识」只是跳过这个词，
              以后按计划正常学。判断时不要偷看上面的插画和释义。
            </p>
          </article>

          <p className="muted diag-count">
            本轮进度：认识 {totals.known.toLocaleString()} · 不认识{" "}
            {totals.unknown.toLocaleString()} · 还剩{" "}
            {totals.remaining.toLocaleString()} 个词
          </p>
        </section>
      ) : null}
    </div>
  );
}
