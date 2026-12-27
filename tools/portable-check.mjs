import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const [url, sha256] = process.argv.slice(2);
assert.match(url, /^http:\/\/127\.0\.0\.1:\d+\/school\/$/);
const browser = await chromium.launch({ channel: "chrome", headless: true });
const ctx = await browser.newContext({
  viewport: { width: 1366, height: 860 },
  locale: "zh-CN",
  reducedMotion: "reduce",
});
const page = await ctx.newPage();
page.setDefaultTimeout(9000);
const issues = [],
  pass = [];
const ok = (t) => {
  console.log("PASS", t);
  pass.push(t);
};
const s = (k) => page.locator(k),
  click = (label) =>
    page.getByRole("button", { name: label, exact: true }).click();
const nav = (k) =>
  s("nav:visible").first().getByRole("link", { name: k, exact: true }).click();
const visible = (k) => s(k).first().waitFor({ state: "visible" });
page.on("pageerror", (e) => issues.push(e.message));
ctx.on("response", (r) => {
  if (r.status() >= 400) issues.push(r.status() + " " + r.url());
});
ctx.on("request", (r) => {
  if (/^https?:/.test(r.url()) && !r.url().startsWith(url))
    issues.push("out of scope " + r.url());
});
try {
  await page.goto(url);
  await visible(".hs-book");
  assert.equal(await s('meta[name="local-voice"]').count(), 0);
  assert.equal(await s('.hs-daily [aria-pressed="true"]').innerText(), "10");
  assert.match(
    await s('.hs-ranges [aria-pressed="true"]').innerText(),
    /高中新增/,
  );
  await s(".hs-ranges button").first().click();
  await click("进入学习");
  await visible(".journey-body");
  await page.waitForFunction(async () =>
    Boolean((await navigator.serviceWorker.getRegistration())?.active),
  );
  assert.equal(
    await page.evaluate(
      async () => (await navigator.serviceWorker.ready).scope,
    ),
    url,
  );
  await click("开始学习");
  await visible(".entry-intro");
  assert.equal((await s(".headword").first().innerText()).trim(), "a.m.");
  await click("认识了");
  await visible(".entry-intro img[src*='symbols/']");
  assert.equal((await s(".headword").first().innerText()).trim(), "a");
  await page.waitForFunction(
    () =>
      document.querySelector(".entry-intro img[src*='symbols/']")
        ?.naturalWidth > 0,
  );
  assert.equal(await s(".entry-intro .pron button").count(), 2);
  ok("子目录入口、缓存作用域、新词分级、原图及补充图符词卡");
  await click("暂停并返回");
  await visible(".journey-body");
  await nav("图鉴");
  await visible(".atlas-head");
  const input = s(".atlas-head input");
  await input.fill("abandon");
  await visible(".tile");
  await s(".tile").first().click();
  await visible(".sheet .entry-detail");
  assert.equal((await s(".sheet .headword").innerText()).trim(), "abandon");
  await s(".sheet").getByRole("button", { name: "收藏", exact: true }).click();
  const sentence = (await s(".sheet .ex-en").first().innerText()).trim();
  assert(sentence.length > 5);
  await click("关闭");
  await nav("练习");
  await visible(".practice-grid");
  await click("收藏");
  for (const m of ["例句", "听写"]) {
    await s(".mode-card").filter({ hasText: m }).last().click();
    await click("开始一轮");
    await visible(".typing-input");
    if (m === "听写") {
      await visible(".typing-text.is-hidden");
      await click("再听一遍");
    }
    await s(".typing-input").fill(sentence);
    await visible(".typing-done");
    await click("返回");
    await visible(".practice-grid");
  }
  ok("例句跟打、整句听写与重播均可完成");
  await nav("高考");
  await visible(".exam-grid");
  await s(".exam-tile").last().click();
  await visible(".exam-question");
  await s(".exam-options button").first().click();
  await visible(".exam-response");
  await s(".exam-response .link").click();
  await visible(".entry-detail .hs-notes");
  await click("关闭");
  await page.reload();
  await visible(".exam-grid");
  const numbers = await page.evaluate(async () => {
    const load = async (p) => (await fetch(p)).json();
    const idx = await load("./atlas/index.json");
    const quiz = await load("./atlas/exam.json");
    const audio = await fetch("./atlas/audio/ex/abandon.mp3");
    const ac = new AudioContext();
    const buffer = await ac.decodeAudioData(await audio.arrayBuffer());
    await ac.close();
    return [idx.count, quiz.length, buffer.duration > 0.1];
  });
  assert.deepEqual(numbers, [3099, 3209, true]);
  ok("专项题、解析、返回词卡、刷新及例句音频解码");
  await page.waitForTimeout(350);
  assert.deepEqual(issues, []);
  ok("本轮未发现站外资源请求、资源路径错误或浏览器脚本错误");
} catch (e) {
  console.error(e, issues);
  console.error((await s("body").innerText()).slice(0, 420));
  process.exitCode = 1;
} finally {
  fs.writeFileSync(
    "qa/portable.json",
    JSON.stringify(
      { sha256, scope: "/school/", pass, issues, success: !process.exitCode },
      null,
      2,
    ),
  );
  await browser.close();
}
