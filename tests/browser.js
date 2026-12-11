import { chromium } from "playwright";
import assert from "node:assert/strict";
import { serve } from "../serve.js";
import { sources, topics } from "../web/library.js";
const server = serve();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const errors = [];
  const cold = await browser.newPage();
  await cold.goto("http://127.0.0.1:4173/");
  await cold.waitForSelector("main");
  console.log(
    "Local cold navigation (ms)",
    await cold.evaluate(
      () => performance.getEntriesByType("navigation")[0].loadEventEnd,
    ),
  );
  await cold.close();
  const offline = await browser.newPage({ javaScriptEnabled: false });
  await offline.goto("http://127.0.0.1:4173/");
  assert(await offline.isVisible("footer a"));
  assert(await offline.isDisabled("select"));
  assert(!(await offline.isVisible("main")));
  await offline.close();
  for (const width of [360, 390, 768, 1024, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("requestfailed", (req) => errors.push(req.url()));
    await page.addInitScript({ path: "node_modules/axe-core/axe.min.js" });
    const root = "http://127.0.0.1:4173/";
    const response = await page.goto(root);
    assert.equal(response.status(), 200);
    assert.match(
      response.headers()["content-security-policy"],
      /connect-src 'none'/,
    );
    assert.equal(response.headers()["referrer-policy"], "no-referrer");
    for (const path of [
      "package.json",
      "_headers",
      "data/Test.csv",
      "README.md",
      "?query=example",
    ]) {
      assert.equal((await page.request.get(root + path)).status(), 404);
    }
    page.on("request", (req) => {
      if (
        req.url() !== "http://127.0.0.1:4173/mark.svg" ||
        req.method() !== "GET"
      )
        errors.push(req.url());
    });
    for (const [lang, sample, danger] of [
      ["en", "coffee", "bleeding"],
      ["sw", "kahawa", "damu nyingi"],
      ["ar", "قهوة", "نزيف شديد"],
    ]) {
      await page.selectOption("select", lang);
      assert.equal(
        await page.getAttribute("html", "dir"),
        lang === "ar" ? "rtl" : "ltr",
      );
      const ask = async (q) => {
        await page.fill("input", q);
        await page.press("input", "Enter");
        await page.waitForSelector("article");
      };
      await ask("");
      assert(!(await page.isVisible("#evidence")));
      await ask("x".repeat(301));
      assert(!(await page.isVisible("#evidence")));
      await ask(sample);
      assert.equal(await page.innerText("#result"), topics[4][lang].title);
      assert.equal(await page.getAttribute("#source", "href"), sources[3].url);
      if (width === 390 && lang === "ar")
        await page.screenshot({ path: "docs/arabic.png", fullPage: true });
      await page.click("#reset");
      await ask("xyz");
      assert(!(await page.isVisible("#evidence")));
      await ask(sample + " xyz");
      assert(!(await page.isVisible("#evidence")));
      await page.click("#suggestions button");
      assert.equal(await page.innerText("#result"), topics[4][lang].title);
      await ask(danger);
      assert.equal(
        await page.evaluate(() => location.search + location.hash),
        "",
      );
      assert.equal(
        await page.evaluate(() => localStorage.length + sessionStorage.length),
        0,
      );
      assert(!(await page.isVisible("#suggestions button")));
      assert.equal(await page.getAttribute("#source", "href"), sources[0].url);
      await page.click('[value="syphilis"]');
      assert.equal(await page.getAttribute("#source", "href"), sources[7].url);
      await page.click('[value="latch"]');
      assert.equal(await page.innerText("#result"), topics[3][lang].title);
      await page.click("summary");
      assert(await page.isVisible("#method"));
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      if (width === 360 || width === 1440) {
        const issues = await page.evaluate(async () =>
          (
            await window.axe.run({
              runOnly: {
                type: "tag",
                values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"],
              },
            })
          ).violations.map((x) => [x.id, x.nodes.map((n) => n.target)]),
        );
        if (issues.length) errors.push(issues);
      }
      await page.click("summary");
      await page.click("#reset");
      await page.evaluate(() => {
        document.activeElement.blur();
        scrollTo(0, 0);
      });
      if (width === 1440 && lang === "en")
        await page.screenshot({ path: "docs/search.png" });
      if (width === 1440 && lang === "en")
        await page.screenshot({ path: "docs/guide.png", fullPage: true });
      if (process.env.CAPTURES)
        await page.screenshot({
          path: process.env.CAPTURES + "/" + width + lang + ".png",
          fullPage: true,
        });
    }
    await page.close();
    console.log(width, "checked");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.close();
}
