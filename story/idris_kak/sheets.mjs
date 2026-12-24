// node story/idris_kak/sheets.mjs  → out/idris/IdrisSheet1.png, IdrisSheet2.png
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "path";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
for (const id of ["IdrisSheet1", "IdrisSheet2"]) {
  const composition = await selectComposition({ serveUrl, id });
  await renderStill({ composition, serveUrl, output: `out/idris/${id}.png` });
}
process.exit(0);
