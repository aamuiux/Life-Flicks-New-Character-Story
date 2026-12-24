import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
const browserExecutable = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
const composition = await selectComposition({ serveUrl, id: "KitchenShort", browserExecutable });
for (const [n, f] of [["a", 1500], ["b", 2200], ["c", 5380]]) await renderStill({ composition, serveUrl, frame: f, output: `out/kitchen/sub_${n}.jpg`, imageFormat: "jpeg", scale: 0.4, browserExecutable });
