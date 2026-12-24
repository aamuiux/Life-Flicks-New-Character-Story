// one bundle, both sheets: node story/babar_pach_minute/sheets.mjs
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
import path from "path";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const puppeteerInstance = await openBrowser("chrome");
await Promise.all(["MinuteSheet1", "MinuteSheet2"].map(async (id) => {
  const composition = await selectComposition({ serveUrl, id, puppeteerInstance });
  await renderStill({ composition, serveUrl, puppeteerInstance, output: `out/minute/${id}.png` });
}));
await puppeteerInstance.close({ silent: true });
process.exit(0);
