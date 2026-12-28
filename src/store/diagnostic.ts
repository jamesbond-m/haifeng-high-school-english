import type { Atlas, WordRef } from "../atlas/types";
import { inScope } from "./scope";
import { MASTERED_STABILITY, type CardState } from "./srs";
import {
  bumpDay,
  dayKey,
  store,
  type Progress,
} from "./store";

/**
 * Full-vocabulary placement check (“摸底”).
 *
 * Words are walked in atlas order (no shuffling). For each unseen word the
 * learner judges: 认识 (I know it) or 不认识 (not yet).
 *
 * - 认识 on a never-seen word creates a card that already satisfies
 *   `isMastered` (Review state, stability = MASTERED_STABILITY) and is due
 *   again after 21 days, so the claim is re-checked by spaced repetition
 *   instead of being trusted forever.
 * - 不认识 leaves the word unseen: it stays in the normal new-word queue.
 * - Words that already have a card are skipped (they are in FSRS already).
 *
 * Progress is stored on Progress.diagnostic so a long run over 3,099 words
 * can be paused and resumed across days. Only the cursor and counters are
 * persisted; the verdicts themselves are already reflected in `cards`
 * (known) or in the absence of a card (unknown), so a backup that drops the
 * diagnostic block still keeps every verdict that matters.
 */

export type { DiagnosticState } from "./store";

export const BATCH_SIZE = 50;
const DAY = 86400000;

/** Words still to check: in scope, never seen, not already judged unknown. */
export function diagnosticPool(
  atlas: Atlas,
  p: Progress,
  startLevel: number,
): WordRef[] {
  const judged = new Set(Object.keys(p.diagnostic?.unknownIds ?? {}));
  return atlas.words.filter(
    (w) =>
      inScope(w, startLevel) && !p.cards[w.id] && !judged.has(w.id),
  );
}

export function diagnosticTotals(
  atlas: Atlas,
  p: Progress,
  startLevel: number,
) {
  const d = p.diagnostic;
  const pool = diagnosticPool(atlas, p, startLevel);
  const scopeTotal = atlas.words.filter((w) => inScope(w, startLevel)).length;
  const seenKnown = atlas.words.filter(
    (w) => inScope(w, startLevel) && p.cards[w.id],
  ).length;
  return {
    scopeTotal,
    remaining: pool.length,
    known: d?.known ?? 0,
    unknown: d?.unknown ?? 0,
    cursor: d?.cursor ?? 0,
    /** How many scoped words already have a card (incl. pre-diagnostic study). */
    alreadySeen: seenKnown,
    started: !!d,
  };
}

/** Card stamped as mastered, due again in 21 days for a spaced re-check. */
export function masteredCard(now: number, seen?: number): CardState {
  return {
    due: now + MASTERED_STABILITY * DAY,
    s: MASTERED_STABILITY,
    d: 5,
    el: 0,
    sd: MASTERED_STABILITY,
    ls: 0,
    reps: 1,
    lapses: 0,
    st: 2,
    last: now,
    seen: seen ?? now,
  };
}

export function judgeKnown(id: string) {
  const now = Date.now();
  store.progress((p) => {
    const existing = p.cards[id];
    const d = p.diagnostic;
    const next: Progress = {
      ...p,
      cards: existing
        ? p.cards
        : { ...p.cards, [id]: masteredCard(now) },
      diagnostic: d
        ? {
            ...d,
            cursor: d.cursor + 1,
            known: existing ? d.known : d.known + 1,
            updatedAt: now,
          }
        : d,
    };
    return bumpDay(next, {
      n: existing ? 0 : 1,
      r: existing ? 0 : 1,
      c: existing ? 0 : 1,
    });
  });
}

export function judgeUnknown(id: string) {
  const now = Date.now();
  store.progress((p) => {
    const d = p.diagnostic;
    if (!d) return p;
    return {
      ...p,
      diagnostic: {
        ...d,
        cursor: d.cursor + 1,
        unknown: d.unknown + 1,
        unknownIds: { ...d.unknownIds, [id]: 1 },
        updatedAt: now,
      },
    };
  });
}

export function startDiagnostic() {
  const now = Date.now();
  store.progress((p) => ({
    ...p,
    diagnostic: p.diagnostic
      ? // Beginning a new batch: re-anchor the batch counter (persisted, so
        // a reload mid-batch resumes at the right position).
        {
          ...p.diagnostic,
          batchStart: p.diagnostic.known + p.diagnostic.unknown,
          updatedAt: now,
        }
      : {
          cursor: 0,
          known: 0,
          unknown: 0,
          unknownIds: {},
          batchStart: 0,
          startedAt: now,
          updatedAt: now,
        },
  }));
}

export function resetDiagnostic() {
  store.progress((p) => ({ ...p, diagnostic: null }));
}

export const diagnosticDay = () => dayKey();
