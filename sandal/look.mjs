import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
const be = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
for (const [id, f, n] of [["SandalShort", 460, "a"], ["SandalShort", 1500, "b"], ["KitchenShort", 1300, "c"], ["KitchenShort", 3000, "d"]]) {
  const composition = await selectComposition({ serveUrl, id, browserExecutable: be });
  await renderStill({ composition, serveUrl, frame: f, output: `out/sandal/look_${n}.jpg`, imageFormat: "jpeg", scale: 0.45, browserExecutable: be });
}
