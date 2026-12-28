import assert from "node:assert/strict";
import { test } from "node:test";
import type { Atlas, WordRef } from "../atlas/types";
import {
  diagnosticPool,
  diagnosticTotals,
  masteredCard,
} from "./diagnostic";
import { MASTERED_STABILITY, isMastered } from "./srs";
import { emptyProgress, sanitizeProgress, type Progress } from "./store";

const ref = (id: string, order: number, cefr = 1): WordRef => ({
  id,
  word: id,
  zh: "",
  ipa: "",
  cefr,
  topic: 0,
  media: 0,
  order,
});

const atlas = {
  words: [ref("a", 0), ref("b", 1), ref("c", 2), ref("d", 3, 0)],
} as unknown as Atlas;

const base = (): Progress => emptyProgress("test");

test("pool walks atlas order, skipping carded and already-judged-unknown words", () => {
  const p = base();
  p.cards.b = masteredCard(1000); // already learned -> skipped
  p.diagnostic = {
    cursor: 2,
    known: 1,
    unknown: 1,
    unknownIds: { c: 1 },
    batchStart: 0,
    startedAt: 1,
    updatedAt: 1,
  };
  assert.deepEqual(
    diagnosticPool(atlas, p, 0).map((w) => w.id),
    ["a", "d"],
  );
});

test("pool follows the selected scope", () => {
  const p = base();
  // scope 2 = cefr 0 only ("d")
  assert.deepEqual(
    diagnosticPool(atlas, p, 2).map((w) => w.id),
    ["d"],
  );
  assert.equal(diagnosticTotals(atlas, p, 0).scopeTotal, 4);
  assert.equal(diagnosticTotals(atlas, p, 2).scopeTotal, 1);
});

test("masteredCard satisfies the app-wide mastered standard and is due in 21 days", () => {
  const now = 1_700_000_000_000;
  const c = masteredCard(now);
  assert.equal(isMastered(c), true);
  assert.equal(c.s, MASTERED_STABILITY);
  assert.equal(c.st, 2);
  assert.equal(c.due - now, MASTERED_STABILITY * 86400000);
});

test("totals report remaining pool and pre-existing learned words separately", () => {
  const p = base();
  p.cards.a = masteredCard(1000);
  const t = diagnosticTotals(atlas, p, 0);
  assert.equal(t.scopeTotal, 4);
  assert.equal(t.remaining, 3);
  assert.equal(t.alreadySeen, 1);
  assert.equal(t.started, false);
});

test("sanitizeProgress restores diagnostic state incl. unknownIds and batchStart", () => {
  const p = sanitizeProgress(
    {
      version: 2,
      diagnostic: {
        cursor: 3,
        known: 2,
        unknown: 1,
        unknownIds: { c: 1, d: 1 },
        batchStart: 50,
        startedAt: 1,
        updatedAt: 2,
      },
    },
    "test",
  );
  assert.equal(p.diagnostic?.known, 2);
  assert.equal(p.diagnostic?.unknown, 1);
  assert.deepEqual(p.diagnostic?.unknownIds, { c: 1, d: 1 });
  assert.equal(p.diagnostic?.batchStart, 50);
});

test("sanitizeProgress derives batchStart for backups predating the field", () => {
  const p = sanitizeProgress(
    {
      version: 2,
      diagnostic: {
        cursor: 73,
        known: 60,
        unknown: 13,
        startedAt: 1,
        updatedAt: 2,
      },
    },
    "test",
  );
  // 73 judged -> learner was in the second batch, which began at 50.
  assert.equal(p.diagnostic?.batchStart, 50);
  assert.deepEqual(p.diagnostic?.unknownIds, {});
});
