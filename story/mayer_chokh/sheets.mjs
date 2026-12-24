// one bundle, both sheets: node story/mayer_chokh/sheets.mjs
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
import path from "path";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const puppeteerInstance = await openBrowser("chrome");
await Promise.all(["ChokhSheet1", "ChokhSheet2"].map(async (id) => {
  const composition = await selectComposition({ serveUrl, id, puppeteerInstance });
  await renderStill({ composition, serveUrl, puppeteerInstance, output: `out/chokh/${id}.png` });
}));
await puppeteerInstance.close({ silent: true });
process.exit(0);
