import { chromium } from "playwright";
import { readFileSync } from "node:fs";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 640 },
  });
  await page.setContent(`<html lang="en"><style>
body{margin:0;background:#e0efe6;color:#143f39;padding:84px;font:32px Arial}
header{display:flex;gap:24px;align-items:center;font:bold 82px Georgia}
svg{width:108px}
h1{font:68px/1.12 Georgia;letter-spacing:-2px;margin:54px 0 62px}
footer{border-top:2px solid #87aba0;padding-top:28px}
span{margin:0 24px;color:#a14220}
</style><header>${readFileSync("web/mark.svg", "utf8")} Nidarae</header>
<h1>Maternal &amp; reproductive health<br>in three languages</h1>
<footer>English<span>·</span>Kiswahili<span>·</span><bdi lang="ar">العربية</bdi></footer></html>`);
  await page.screenshot({ path: "docs/social.png" });
} finally {
  await browser.close();
}
