import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
import path from "path";
import fs from "fs";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const puppeteerInstance = await openBrowser("chrome");
const composition = await selectComposition({ serveUrl, id: "PakhiVideo", puppeteerInstance });
fs.mkdirSync("out/pakhi/stills", { recursive: true });
for (const t of process.argv.slice(2).map(Number)) {
  await renderStill({ composition, serveUrl, puppeteerInstance, frame: Math.round(t * 60), output: `out/pakhi/stills/${t.toFixed(1)}.jpg`, imageFormat: "jpeg", scale: 0.35 });
}
await puppeteerInstance.close({ silent: true });
