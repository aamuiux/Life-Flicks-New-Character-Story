// usage: node rafi/stills.mjs — one still near 25 % and 80 % of every scene, plus the character reference
import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
const browserExecutable = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const timing = JSON.parse(fs.readFileSync("src/videos/rafi/timing.json", "utf8"));
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
const shot = async (id, frame, output) => {
  const composition = await selectComposition({ serveUrl, id, browserExecutable });
  await renderStill({ composition, serveUrl, frame, output, imageFormat: "jpeg", jpegQuality: 90, scale: output.includes("reference") ? 1 : 0.5, browserExecutable });
};
for (const [i, s] of timing.scenes.entries())
  for (const [tag, q] of [["a", 0.25], ["b", 0.8]])
    await shot("RafiShort", s.from + Math.round(s.frames * q), `out/rafi/s${String(i + 1).padStart(2, "0")}${tag}.jpg`);
await shot("RafiReference", 0, "out/rafi/rafi_reference.jpg");
console.log("ok");
