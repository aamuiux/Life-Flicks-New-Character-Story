// node story/baba_ma_jhogra/stills.mjs <seconds…>  → out/babama/stills/<t>.jpg
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
import path from "path";
import fs from "fs";
const dir = process.env.OUT || "out/babama/stills";
fs.mkdirSync(dir, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const puppeteerInstance = await openBrowser("chrome");
const composition = await selectComposition({ serveUrl, id: "BabaMaVideo", puppeteerInstance });
const times = process.argv.slice(2).map(Number);
let i = 0;
await Promise.all([0, 1, 2].map(async () => {
  while (i < times.length) {
    const t = times[i++];
    await renderStill({ composition, serveUrl, puppeteerInstance, frame: Math.min(composition.durationInFrames - 1, Math.round(t * 60)), output: `${dir}/${t.toFixed(2).padStart(5, "0")}.jpg`, imageFormat: "jpeg", scale: 0.35 });
  }
}));
await puppeteerInstance.close({ silent: true });
process.exit(0);
