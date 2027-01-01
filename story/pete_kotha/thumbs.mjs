// one bundle, several covers: node story/pete_kotha/thumbs.mjs <out folder> main 1 2 3
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
import path from "path";
const [out, ...looks] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const puppeteerInstance = await openBrowser("chrome");
await Promise.all(looks.map(async (v) => {
  const inputProps = { v };
  const composition = await selectComposition({ serveUrl, id: "PeteThumb", inputProps, puppeteerInstance });
  await renderStill({ composition, serveUrl, inputProps, puppeteerInstance, output: `${out}/cover_${v}.png` });
}));
await puppeteerInstance.close({ silent: true });
process.exit(0);
