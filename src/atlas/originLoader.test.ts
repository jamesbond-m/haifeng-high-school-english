import test from "node:test";
import assert from "node:assert/strict";
import { createOriginLoader } from "./originLoader";

test("only requested lessons load, with base path and shared successful reads", async () => {
  const calls: string[] = [];
  const lesson = { logic: "test lesson" };
  const loader = createOriginLoader(
    { solution: "word-origins/one.json", transport: "word-origins/two.json" },
    "/words/",
    async (url) => {
      calls.push(String(url));
      return new Response(JSON.stringify(lesson));
    },
  );
  assert.deepEqual(calls, []);
  assert.equal(loader.peek("solution"), undefined);
  assert.equal(await loader.load("missing"), null);
  assert.equal(await loader.load("toString"), null);
  const first = loader.load("SOLUTION");
  assert.equal(loader.load("solution"), first);
  assert.deepEqual(await first, lesson);
  assert.deepEqual(loader.peek("SOLUTION"), lesson);
  assert.deepEqual(await loader.load("solution"), lesson);
  assert.deepEqual(calls, ["/words/word-origins/one.json"]);
});

test("failed reads can retry instead of leaving an error cached", async () => {
  let calls = 0;
  const loader = createOriginLoader(
    { solution: "lesson.json" },
    "/",
    async () => {
      calls++;
      return calls === 1
        ? new Response("unavailable", { status: 503 })
        : new Response(JSON.stringify({ logic: "loaded" }));
    },
  );
  await assert.rejects(loader.load("solution"));
  assert.equal(loader.peek("solution"), undefined);
  assert.equal((await loader.load("solution"))?.logic, "loaded");
  assert.equal(calls, 2);
});
