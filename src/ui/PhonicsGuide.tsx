import { ChevronDown, Lightbulb } from "lucide-react";
import { useState } from "react";
import type { Entry } from "../atlas/types";
import { useAtlas } from "../atlas/context";
import { useStore } from "../store/store";
import { readingChunks, pronunciationVariants } from "../lib/phonics";
import { Speak } from "./Speak";

export function PhonicsGuide({ entry }: { entry: Entry }) {
  const preferred = useStore((s) => s.settings.accent);
  const [selected, setSelected] = useState<"uk" | "us">(preferred);
  const [variant, setVariant] = useState(0);
  const atlas = useAtlas();
  const accent = entry[selected] ? selected : selected === "uk" ? "us" : "uk";
  const variants = pronunciationVariants(entry[accent]);
  const ipa = variants[variant] ?? variants[0] ?? "";
  const blocks = readingChunks(entry.w, ipa);
  return (
    <details className="phonics-guide">
      <summary>
        <span>
          <Lightbulb size={16} /> 拼读指导
        </span>
        <ChevronDown size={16} className="phonics-chevron" />
      </summary>
      <div className="phonics-content">
        <div className="phonics-toolbar">
          <div className="phonics-accents" role="group" aria-label="拼读口音">
            {(["uk", "us"] as const).map(
              (a) =>
                entry[a] && (
                  <button
                    type="button"
                    key={a}
                    aria-pressed={accent === a}
                    onClick={() => {
                      setSelected(a);
                      setVariant(0);
                    }}
                  >
                    {a === "uk" ? "英音" : "美音"}
                  </button>
                ),
            )}
          </div>
          <Speak
            url={atlas.audio(entry, accent)}
            text={entry.w}
            accent={accent}
            size="sm"
            label="听完整读音"
          />
        </div>
        {variants.length > 1 && (
          <div className="phonics-variants" role="group" aria-label="选择读音">
            {variants.map((v, i) => (
              <button
                type="button"
                key={v}
                aria-pressed={ipa === v}
                onClick={() => setVariant(i)}
              >
                读音 {i + 1} <span className="ipa">{v}</span>
              </button>
            ))}
            <p className="phonics-note">
              不同词义或词性可能对应不同读音；录音可能只包含其中一种。
            </p>
          </div>
        )}
        <div className="phonics-syllables phonics-word-blocks" lang="en">
          {blocks ? (
            blocks.map((block, i) => (
              <span key={i}>
                {i > 0 && <i>-</i>}
                <strong>{block.letters}</strong>
              </span>
            ))
          ) : (
            <strong>{entry.w}</strong>
          )}
        </div>
        {ipa ? (
          <>
            <p className="phonics-transcription ipa">{ipa}</p>
            <p className="phonics-stress">
              {ipa.includes("ˈ")
                ? "ˈ 后面的音节重读"
                : "跟随完整录音，模仿发音和节奏"}
              {ipa.includes("ˌ") ? "；ˌ 后面的音节次重读" : ""}
            </p>
            {blocks ? (
              <>
                <p className="phonics-chunk-reading ipa">
                  /{blocks.map((b) => b.sound).join(" - ")}/
                </p>
                <p className="phonics-caption">
                  按上面的音块依次读，再连成整个单词。
                </p>
              </>
            ) : (
              <p className="phonics-note">
                这个词按完整读音学习，请点击上方播放并跟读。
              </p>
            )}
            <p className="phonics-blend">
              <b>试着连起来</b>
              <span>
                看字母音块 → 读对应的声音 → 连成单词 → 跟随录音模仿重音
              </span>
            </p>
            <p className="phonics-note">
              辅音后不要额外加一个“呃”。拆音用于练习，连读时保持自然、流畅。
            </p>
            <p className="phonics-note">
              分块用于辅助拼读；连起来时不要停顿，重音以完整音标和录音为准。
            </p>
          </>
        ) : (
          <p className="phonics-note">先听完整读音，再跟读，留意重音和节奏。</p>
        )}
      </div>
    </details>
  );
}
