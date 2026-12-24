// one bundle, all sheets: node story/mayer_kotha_ache/sheets.mjs
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
import path from "path";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const puppeteerInstance = await openBrowser("chrome");
await Promise.all(["KothaSheet1", "KothaSheet2", "KothaSheet3"].map(async (id) => {
  const composition = await selectComposition({ serveUrl, id, puppeteerInstance });
  await renderStill({ composition, serveUrl, puppeteerInstance, output: `out/kotha/${id}.png` });
}));
await puppeteerInstance.close({ silent: true });
process.exit(0);
