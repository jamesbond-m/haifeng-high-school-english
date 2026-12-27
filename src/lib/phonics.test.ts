import { test } from "node:test";
import assert from "node:assert/strict";
import {
  spellingBlocks,
  normalizedSounds,
  readingChunks,
  pronunciationVariants,
} from "./phonics";

test("phonics keeps spelling combinations aligned with the supplied reading", () => {
  for (const [word, ipa, letters] of [
    ["teacher", "/ˈtiːtʃə/", "t|ea|ch|er"],
    ["teacher", "/ˈtiːtʃɚ/", "t|ea|ch|er"],
    ["solution", "/səˈluːʃən/", "so|lu|tion"],
    ["ship", "/ʃɪp/", "sh|i|p"],
    ["rain", "/reɪn/", "r|ai|n"],
    ["night", "/naɪt/", "n|igh|t"],
    ["make", "/meɪk/", "m|a|k|e"],
  ]) {
    const blocks = spellingBlocks(word, ipa);
    assert.ok(blocks);
    assert.equal(blocks.map((b) => b.letters).join("|"), letters);
    assert.equal(blocks.map((b) => b.letters).join(""), word);
    assert.equal(blocks.map((b) => b.sound).join(""), normalizedSounds(ipa));
  }
});
test("unmatched and missing pronunciations never produce invented blocks", () => {
  assert.equal(spellingBlocks("ship", "/kæt/"), null);
  assert.equal(spellingBlocks("ship", ""), null);
});

test("reading chunks combine graphemes into blendable units", () => {
  for (const [word, ipa, expected] of [
    ["transport", "/ˈtrænspɔːt/", "trans-port"],
    ["teacher", "/ˈtiːtʃə/", "teach-er"],
    ["solution", "/səˈluːʃən/", "so-lu-tion"],
    ["ship", "/ʃɪp/", "ship"],
    ["make", "/meɪk/", "make"],
  ]) {
    const chunks = readingChunks(word, ipa);
    assert.ok(chunks);
    assert.equal(chunks.map((c) => c.letters).join("-"), expected);
    assert.equal(chunks.map((c) => c.sound).join(""), normalizedSounds(ipa));
    assert.ok(chunks.every((c) => c.sound.length > 0));
  }
});

test("multiple readings stay separate and exceptional spelling has complete chunks", () => {
  assert.deepEqual(pronunciationVariants("/juːz/, /juːs/"), [
    "/juːz/",
    "/juːs/",
  ]);
  assert.deepEqual(pronunciationVariants("/ˈprezənt/; /prɪˈzent/"), [
    "/ˈprezənt/",
    "/prɪˈzent/",
  ]);
  for (const [word, ipa] of [
    ["p.m.", "/ˌpiː ˈem/"],
    ["choir", "/kwaɪə/"],
    ["island", "/ˈaɪlənd/"],
    ["wherever", "/weərˈevə/"],
    ["reading", "/ˈriːdɪŋ/"],
  ]) {
    const chunks = readingChunks(word, ipa);
    assert.ok(chunks);
    assert.equal(chunks.map((c) => c.letters).join(""), word);
    assert.equal(chunks.map((c) => c.sound).join(""), normalizedSounds(ipa));
    assert.ok(chunks.every((c) => c.sound));
  }
});
