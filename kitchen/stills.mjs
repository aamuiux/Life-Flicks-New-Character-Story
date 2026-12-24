// usage: node kitchen/stills.mjs [a|b] — stills near 25 % and 80 % of every scene
import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
const browserExecutable = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const timing = JSON.parse(fs.readFileSync("src/videos/kitchen/timing.json", "utf8"));
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
const composition = await selectComposition({ serveUrl, id: "KitchenShort", browserExecutable });
for (const [i, s] of timing.scenes.entries())
  for (const [tag, q] of [["a", 0.25], ["b", 0.8]])
    await renderStill({ composition, serveUrl, frame: s.from + Math.round(s.frames * q), output: `out/kitchen/s${String(i + 1).padStart(2, "0")}${tag}.jpg`, imageFormat: "jpeg", jpegQuality: 88, scale: 0.4, browserExecutable });
console.log("ok");
