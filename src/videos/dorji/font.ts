// Hind Siliguri (Google Fonts, OFL) for every Bengali text in this project.
import { continueRender, delayRender, staticFile } from "remotion";

export const HIND = "'Hind Siliguri', 'Nirmala UI', sans-serif";

if (typeof document !== "undefined") {
  const handle = delayRender("Loading Hind Siliguri");
  Promise.all(
    [["Bold", "700"], ["SemiBold", "600"]].map(([name, weight]) =>
      new FontFace("Hind Siliguri", `url(${staticFile(`fonts/HindSiliguri-${name}.ttf`)})`, { weight }).load().then((f) => document.fonts.add(f)),
    ),
  ).then(() => continueRender(handle));
}
