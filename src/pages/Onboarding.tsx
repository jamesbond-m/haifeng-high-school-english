import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useAtlas } from "../atlas/context";
import { store } from "../store/store";
import { inScope, scopeLabels } from "../store/scope";
export function Onboarding() {
  const atlas = useAtlas();
  const [level, setLevel] = useState(1);
  const [goal, setGoal] = useState(10);
  const finish = () =>
    store.settings({ onboarded: true, startLevel: level, dailyNew: goal });
  return (
    <div
      className="hs-welcome"
      role="dialog"
      aria-modal="true"
      aria-label="制定学习计划"
    >
      <div className="hs-book">
        <section className="hs-cover">
          <img
            src={import.meta.env.BASE_URL + "brand/starry-night.webp"}
            alt=""
            fetchPriority="high"
          />
          <div className="hs-imprint">
            <img
              src={import.meta.env.BASE_URL + "brand/maple-school-logo.png"}
              alt=""
            />
            极简主义学习空间
          </div>
          <div className="hs-caption">
            <span>WORD ATLAS　 /　 2025</span>
            <h1>
              高中英语
              <br />
              课标词汇
            </h1>
            <p>分级背诵　·　间隔复习　·　高考强化</p>
          </div>
        </section>
        <section className="hs-plan">
          <header>
            <p className="eyebrow">我的学习计划</p>
            <h2>从哪些词开始？</h2>
          </header>
          <div className="hs-ranges" role="group" aria-label="新词范围">
            {scopeLabels.map((label, i) => (
              <button
                key={i}
                type="button"
                aria-pressed={i === level}
                onClick={() => setLevel(i)}
              >
                <span>{label}</span>
                <b>
                  {atlas.words
                    .filter((w) => inScope(w, i))
                    .length.toLocaleString()}{" "}
                  <small>词</small>
                </b>
                {i === level && <CheckCircle2 size={17} />}
              </button>
            ))}
          </div>
          <section className="hs-daily">
            <h3>每天学几个新词？</h3>
            <div className="segmented segmented-wide">
              {[5, 10, 15, 20, 30].map((n) => (
                <button
                  key={n}
                  className={goal === n ? "is-on" : ""}
                  aria-pressed={goal === n}
                  onClick={() => setGoal(n)}
                >
                  {n}
                </button>
              ))}
            </div>
          </section>
          <button className="btn btn-primary btn-xl" onClick={finish}>
            进入学习 <ArrowRight size={19} />
          </button>
          <p className="hs-help">
            进度保存在本机，可在「我的」中调整或备份。
            <a href="#/about">词表说明</a>
          </p>
        </section>
      </div>
    </div>
  );
}
