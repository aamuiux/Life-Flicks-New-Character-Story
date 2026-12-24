import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
import path from "path";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const puppeteerInstance = await openBrowser("chrome");
const composition = await selectComposition({ serveUrl, id: "DorjiDemo", puppeteerInstance });
const times = process.argv.slice(2).map(Number);
for (const [i, t] of times.entries()) {
  await renderStill({ composition, serveUrl, puppeteerInstance, frame: Math.round(t * 60), output: `out/dorji/stills/${String(i).padStart(2, "0")}.jpg`, imageFormat: "jpeg", scale: 0.5 });
}
await puppeteerInstance.close({ silent: true });
