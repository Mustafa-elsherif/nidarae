import { chromium } from "playwright";
import assert from "node:assert/strict";
import { serve } from "../serve.js";
import { topics } from "../web/library.js";
const server = serve();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  page.on("pageerror", (e) => console.log(e.message));
  page.on("console", (e) => {
    if (e.type() === "error") console.log(e.text().slice(0, 250));
  });
  const requests = [];
  const issues = [];
  page.on("pageerror", (e) => issues.push(e.message));
  page.on("request", (r) => requests.push(r.url()));
  await page.goto("http://127.0.0.1:4173/");
  assert.equal(await page.locator(".index button").count(), 26);
  assert(!requests.some((url) => url.endsWith(".bin")));
  const start = performance.now();
  await page.click("#enable");
  await page.waitForFunction(
    () =>
      /search on|Could not/.test(document.querySelector("#engine").textContent),
    null,
    { timeout: 60000 },
  );
  assert.equal(await page.innerText("#engine"), "Semantic search on");
  console.log("warmup ms", performance.now() - start);
  assert(requests.every((u) => u.startsWith("http://127.0.0.1:4173/")));
  requests.length = 0;
  for (const [lang, q] of [
    ["en", "can a nursing parent have an espresso"],
    ["ar", "هل يصل أثر القهوة إلى الرضيع"],
    ["sw", "kahawa wakati wa kunyonyesha"],
  ]) {
    await page.selectOption("select", lang);
    await page.fill("input", q);
    const begin = performance.now();
    await page.press("input", "Enter");
    await page.waitForSelector("article", { timeout: 4000 });
    const first = page.locator("#suggestions button").first();
    console.log(
      lang,
      performance.now() - begin,
      await page.innerText("#result"),
    );
    if (lang === "en") {
      await page.evaluate(() =>
        document.querySelector("article").scrollIntoView({ block: "end" }),
      );
      await page.screenshot({ path: "docs/semantic.png" });
    }
    if (await first.count()) await first.click();
    assert.equal(await page.innerText("#result"), topics[4][lang].title);
  }
  await page.fill("input", "bleeding");
  await page.click("#submit");
  assert.match(await page.getAttribute("#source", "href"), /hearher/);
  assert.deepEqual(requests, []);
  assert.deepEqual(issues, []);
  await page.click("#enable");
  await page.route("**/manifest.json", (r) => r.abort());
  await page.selectOption("select", "en");
  await page.click("#enable");
  await page.waitForFunction(() =>
    document.querySelector("#engine").textContent.includes("Could not"),
  );
  await page.fill("input", "coffee");
  await page.click("#submit");
  assert.equal(await page.innerText("#result"), topics[4].en.title);
} finally {
  await browser.close();
  server.close();
}
