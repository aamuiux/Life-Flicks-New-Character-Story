import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
const be = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
const composition = await selectComposition({ serveUrl, id: "SandalShort", browserExecutable: be });
for (const [n, f] of [["a", 400], ["b", 6000], ["c", 5420]]) await renderStill({ composition, serveUrl, frame: f, output: `out/sandal/chk_${n}.jpg`, imageFormat: "jpeg", scale: 0.4, browserExecutable: be });
