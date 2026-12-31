// one bundle, all sheets: node story/apon_bheve/sheets.mjs
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
import path from "path";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const puppeteerInstance = await openBrowser("chrome");
// optional: only some sheets, e.g. node story/apon_bheve/sheets.mjs 2
const only = process.argv.slice(2);
await Promise.all((only.length ? only : ["1", "2", "3"]).map((n) => `AponSheet${n}`).map(async (id) => {
  const composition = await selectComposition({ serveUrl, id, puppeteerInstance });
  await renderStill({ composition, serveUrl, puppeteerInstance, output: `out/apon/${id}.png` });
}));
await puppeteerInstance.close({ silent: true });
process.exit(0);
