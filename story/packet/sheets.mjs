// one bundle, all sheets: node story/packet/sheets.mjs
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
import path from "path";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const puppeteerInstance = await openBrowser("chrome");
// optional: only some sheets, e.g. node story/packet/sheets.mjs 2
const only = process.argv.slice(2);
await Promise.all((only.length ? only : ["1", "2", "3"]).map((n) => `PacketSheet${n}`).map(async (id) => {
  const composition = await selectComposition({ serveUrl, id, puppeteerInstance });
  await renderStill({ composition, serveUrl, puppeteerInstance, output: `out/packet/${id}.png` });
}));
await puppeteerInstance.close({ silent: true });
process.exit(0);
