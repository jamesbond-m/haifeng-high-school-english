import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
const url = "http://127.0.0.1:5199/";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const out = "output/playwright/";
fs.mkdirSync(out, { recursive: true });
const issues = [];
const pass = [];
const ok = (msg) => {
  console.log("PASS", msg);
  pass.push(msg);
};
const ctx = await browser.newContext({
  viewport: { width: 1280, height: 840 },
  locale: "zh-CN",
  reducedMotion: "reduce",
  acceptDownloads: true,
});
const page = await ctx.newPage();
page.setDefaultTimeout(7500);
page.on("pageerror", (e) => issues.push(e.message));
page.on("response", (r) => {
  if (r.status() >= 400) issues.push(r.status() + " " + r.url());
});
const sel = (s) => page.locator(s);
const click = (t) => page.getByRole("button", { name: t, exact: true }).click();
const visible = async (s) => sel(s).first().waitFor({ state: "visible" });
const shot = async (n) => {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(270);
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 2,
    ),
    "overflow: " + n,
  );
  await page.screenshot({ path: out + n + ".png", animations: "disabled" });
};
const nav = async (x) => {
  await page
    .locator("nav:visible")
    .first()
    .getByRole("link", { name: x, exact: true })
    .click();
};
const progress = () =>
  page.evaluate(() =>
    JSON.parse(localStorage.getItem("haifeng-hs:v2:haifeng-hs-2025")),
  );
try {
  await page.goto(url);
  await visible(".hs-book");
  await page.setViewportSize({ width: 390, height: 844 });
  await shot("手机-计划");
  await page.setViewportSize({ width: 1280, height: 840 });
  await shot("首次进入");
  await click("5");
  await click("进入学习");
  await visible(".journey-body");
  await shot("今日学习");
  await click("开始学习");
  await visible(".entry-intro");
  assert.equal((await sel(".headword").first().innerText()).trim(), "abandon");
  await shot("新词卡");
  await click("认识了");
  await visible(".entry-intro");
  await click("暂停并返回");
  await visible(".journey-body");
  await page.reload();
  await visible(".journey-body");
  await click("继续学习");
  await visible(".entry-intro");
  assert.equal((await sel(".headword").first().innerText()).trim(), "abnormal");
  for (let i = 0; i < 4; i++) {
    await click("认识了");
  }
  await visible(".quiz");
  let trial = 0;
  while ((await sel(".summary-card").count()) === 0 && trial < 14) {
    await visible(".quiz");
    await page.waitForTimeout(320);
    const s = (await progress()).session;
    const step = s.steps[s.index];
    if (step.kind === "spell") {
      const words = JSON.parse(fs.readFileSync("dist/atlas/index.json")).words;
      await sel(".spell-input").fill(words.find((w) => w[0] === step.id)[1]);
      await sel(".spell-input").press("Enter");
    } else {
      const choice = trial
        ? step.id
        : step.options.find((id) => id !== step.id);
      await sel('[data-option="' + choice + '"]').click();
    }
    await visible(".feedback");
    if (trial === 0) {
      await page.reload();
      await visible(".feedback");
      assert.equal((await progress()).session.pending.correct, false);
    }
    await sel(".feedback .btn").click();
    trial++;
    await page
      .locator(".summary-card,.quiz:not(.is-right):not(.is-wrong)")
      .first()
      .waitFor();
  }
  await visible(".summary-card");
  await shot("学习小结");
  assert.equal(trial, 6);
  await page.waitForTimeout(310);
  const p = await progress();
  assert.equal(Object.keys(p.cards).length, 5);
  assert.equal(p.mistakes.length, 1);
  await click("完成");
  await visible(".journey");
  ok("5 张初见卡、5 道回忆题和 1 道错题重练，进度与答后刷新一致");
  await click("高考专项");
  await visible(".exam-grid");
  await shot("高考专项");
  const data = JSON.parse(fs.readFileSync("dist/atlas/exam.json"));
  await sel(".exam-tile").first().click();
  for (let i = 0; i < 10; i++) {
    await visible(".exam-question");
    let text = await sel(".exam-question").innerText();
    const item = data.find(
      (q) => q.prompt.replaceAll("[", "").replaceAll("]", "") === text,
    );
    assert(item, text);
    await sel(".exam-options button")
      .filter({ hasText: i === 0 ? item.options[1] : item.options[0] })
      .first()
      .click();
    await visible(".exam-response");
    if (i === 0) await shot("语境题解析");
    await sel(".exam-response .btn").click();
  }
  await visible(".exam-missed");
  await click("返回专项");
  await visible(".exam-grid");
  await page.reload();
  await visible(".exam-grid");
  await click("重练错题");
  await visible(".exam-question");
  const txt = await sel(".exam-question").innerText();
  const item = data.find(
    (q) => q.prompt.replaceAll("[", "").replaceAll("]", "") === txt,
  );
  await sel(".exam-options button")
    .filter({ hasText: item.options[0] })
    .first()
    .click();
  await click("查看结果");
  await click("返回专项");
  assert.equal(
    await page.getByRole("button", { name: "重练错题" }).isDisabled(),
    true,
  );
  for (let i = 1; i < 4; i++) {
    await sel(".exam-tile").nth(i).click();
    await sel(".exam-options button").first().click();
    await visible(".exam-response");
    await sel(".exam-top button").click();
  }
  ok("四类专项、逐题反馈、专项错题持久化及重练移除");
  await nav("图鉴");
  await visible(".atlas-head");
  const input = sel(".atlas-head input");
  await input.fill("color");
  await visible(".tile");
  assert((await sel(".tile").first().innerText()).includes("colour"));
  await input.fill("瓷器");
  await visible(".tile");
  await sel(".tile").filter({ hasText: "china" }).first().click();
  await visible(".sheet .entry-detail");
  assert.equal((await sel(".sheet .headword").innerText()).trim(), "china");
  await sel(".sheet")
    .getByRole("button", { name: "收藏", exact: true })
    .click();
  await click("关闭");
  await input.fill("address");
  await sel(".tile").first().click();
  await visible(".hs-reading");
  await shot("词卡详情");
  await click("关闭");
  await input.fill("");
  await click("选择性必修");
  assert((await sel(".filters").innerText()).includes("997"));
  await shot("课标图鉴");
  ok("中英文、拼写变体搜索、分级筛选、熟词生义卡片与收藏");
  await nav("练习");
  await visible(".practice-grid");
  await click("收藏");
  await click("开始一轮");
  await visible(".typing-input");
  assert.equal((await sel(".typing-text").textContent()).trim(), "china");
  await sel(".typing-input").fill("china");
  await visible(".typing-done");
  await click("返回");
  ok("收藏词拼写训练与本轮统计");
  await nav("我的");
  await visible(".settings");
  await click("必修");
  await page.waitForTimeout(325);
  const dl = page.waitForEvent("download");
  await click("导出备份");
  const dlfile = await dl;
  const backup = JSON.parse(fs.readFileSync(await dlfile.path(), "utf8"));
  assert.equal(backup.settings.startLevel, 3);
  assert.equal(backup.progress.bookmarks.length, 1);
  assert.equal(backup.progress.examCount, 14);
  await sel("input[type=file]").setInputFiles({
    name: "check.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(backup)),
  });
  await visible(".toast");
  assert.match(await sel(".toasts").innerText(), /已恢复/);
  ok("学习范围调整、备份导出与恢复");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(3300);
  await page.evaluate(() => window.scrollTo(0, 0));
  await shot("手机-设置");
  await nav("今日");
  await visible(".journey");
  await shot("手机-今日");
  await nav("高考");
  await visible(".exam-grid");
  await shot("手机-高考");
  await sel(".exam-tile").first().click();
  await sel(".exam-options button").first().click();
  await visible(".exam-response");
  await shot("手机-答题");
  await sel(".exam-response .link").click();
  await visible(".sheet .entry-detail");
  await shot("手机-词卡");
  await click("关闭");
  await page.setViewportSize({ width: 320, height: 700 });
  await nav("图鉴");
  await visible(".atlas-head");
  await shot("小屏-图鉴");
  ok("390 与 320 像素手机宽度无横向溢出");
  const media = await page.evaluate(async () => {
    const d = await (await fetch("./atlas/index.json")).json();
    const row = d.words.find((w) => w[1] === "aboard");
    const list = [
      "./atlas/audio/uk/abandon.mp3",
      "./atlas/audio/us/abandon.mp3",
      "./local-voice/uk/" + row[0] + ".wav",
      "./local-voice/us/" + row[0] + ".wav",
    ];
    const ac = new AudioContext();
    const verified = [];
    for (const file of list) {
      const response = await fetch(file);
      const buf = await ac.decodeAudioData(await response.arrayBuffer());
      verified.push(buf.duration);
    }
    await ac.close();
    return verified;
  });
  assert(media.every((x) => x > 0.1));
  ok("英美音源抽检，MP3 与本机 WAV 均可解码");
  assert.deepEqual(issues, []);
} catch (e) {
  console.error(e);
  console.error(issues);
  console.log((await page.locator("body").innerText()).slice(0, 680));
  await page.screenshot({ path: out + "查看异常.png" });
  process.exitCode = 1;
} finally {
  fs.writeFileSync(
    "qa/browser.json",
    JSON.stringify({ pass, issues, success: !process.exitCode }, null, 2),
  );
  await browser.close();
}
