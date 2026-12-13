import process from "node:process";
import { chromium } from "playwright";

const [url, out, width = "1440", height = "900", scheme = "light", selector] =
  process.argv.slice(2);

const browser = await chromium.launch({
  args: [
    "--enable-unsafe-swiftshader",
    "--ignore-gpu-blocklist",
    "--use-angle=swiftshader",
  ],
});
const page = await browser.newPage({
  colorScheme: scheme,
  viewport: { height: Number(height), width: Number(width) },
});

const errors = [];
page.on("console", (message) => {
  if (message.type() === "error") errors.push(message.text());
});
page.on("pageerror", (error) => errors.push(String(error)));

await page.goto(url, { waitUntil: "networkidle" });
if (selector) await page.locator(selector).first().scrollIntoViewIfNeeded();
await page.waitForTimeout(2000);
await page.screenshot({ path: out });

const overflow = await page.evaluate(() =>
  document.documentElement.scrollWidth > innerWidth
);
console.log(JSON.stringify({ errors, overflow }));
await browser.close();
