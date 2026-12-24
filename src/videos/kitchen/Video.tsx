// "গোসলের আগে রান্না" — 14 scenes, 1080x1920 at 60 fps. Scene lengths and the lip-sync envelope come from
// kitchen/mix.py (timing.json, env.json), which are driven by the narration file.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Face, FACE, INK, Look, Person, Pose, STAND } from "../rafi/art";
import { Kitchen } from "./set";
import timing from "./timing.json";
import env from "./env.json";
import subs from "./subs.json";

export const KITCHEN_FRAMES = timing.total;
const FPS = 60;
const XF = 14;

type P = { f: number; n: number; t: number; g: number; cut?: number };

const ease = Easing.inOut(Easing.cubic);
const k = (t: number, a: number, b: number, v0 = 0, v1 = 1) => interpolate(t, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const mixN = (a: number, b: number, q: number) => a + (b - a) * q;
const blink = (f: number, seed: number) => {
  const h = Math.floor(f / 2);
  const c = (h + seed * 37) % (78 + (seed % 3) * 17);
  return c < 5 ? [0.6, 0.15, 0.04, 0.35, 0.75][c] : 1;
};
const live = (f: number, face: Partial<Face>, seed = 1): Face => {
  const v = { ...FACE, ...face };
  return { ...v, open: v.open * blink(f, seed) };
};
const say = (g: number, amt = 0.85) => Math.min(1, ((env as number[])[g] ?? 0) * amt);

const BRIDE: Look = { shirt: "#d9552f", trousers: "#d9552f", shoes: "#d9c7a3", hair: "#17131c", skin: "#e6ad86", style: "bun", dress: "#d9552f", sash: "#d9552f", hood: "#d9552f", border: "#f6b92d" }; // orange saree, yellow border, pallu over the head, no bindi
const MIL: Look = { shirt: "#f1ede2", trousers: "#f1ede2", shoes: "#b8ab94", hair: "#cdced6", skin: "#d9a07c", style: "bun", dress: "#f1ede2", sash: "#f1ede2", hood: "#f1ede2", border: "#8a3050", glasses: true }; // white saree, maroon border, pallu over the head
const HUSBAND: Look = { shirt: "#f3f1ec", trousers: "#2f3b57", shoes: "#2b2530", hair: "#1d1a22", skin: "#e0a882", style: "side" };

const COOK: Pose = { armL: [[-132, -378], [-136, -280]], armR: [[150, -430], [165, -484]] };
const CLASP: Pose = { armL: [[-104, -372], [-24, -312]], armR: [[104, -372], [24, -312]] };
const AKIMBO: Pose = { armL: [[-200, -392], [-112, -304]], armR: [[200, -392], [112, -304]] };
const FY = 1790; // feet line

const Cam: React.FC<{ x: number; y: number; z: number; children: React.ReactNode }> = ({ x, y, z, children }) => (
  <g transform={`translate(540,960) scale(${z}) translate(${-x},${-y})`}>{children}</g>
);
const Frame: React.FC<{ children: React.ReactNode; tint?: string; vignette?: number }> = ({ children, tint, vignette = 0.34 }) => (
  <AbsoluteFill style={{ background: "#14101c" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      {children}
      {tint && <rect width={1080} height={1920} fill={tint} />}
      <radialGradient id="vig" cx="0.5" cy="0.46" r="0.78">
        <stop offset="0.55" stopColor="#0c0716" stopOpacity={0} /><stop offset="1" stopColor="#0c0716" stopOpacity={1} />
      </radialGradient>
      <rect width={1080} height={1920} fill="url(#vig)" opacity={vignette} />
    </svg>
  </AbsoluteFill>
);
const Blur: React.FC<{ px: number; children: React.ReactNode }> = ({ px, children }) => <g style={{ filter: `blur(${px}px)` }}>{children}</g>;
const Tear: React.FC<{ x: number; y: number; p: number; len?: number }> = ({ x, y, p, len = 90 }) =>
  p <= 0 || p >= 1 ? null : (
    <g opacity={Math.min(1, p * 6) * (1 - Math.max(0, p - 0.85) * 6)}>
      <path d={`M${x},${y} L${x},${y + p * len}`} stroke="#bfe6ff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      <ellipse cx={x} cy={y + p * len} rx={8} ry={12} fill="#bfe6ff" stroke="#8cc6ee" strokeWidth={2} />
      <circle cx={x - 3} cy={y + p * len - 3} r={3} fill="#fff" />
    </g>
  );

const ANGRY: Partial<Face> = { sad: -0.75, smile: -0.7, open: 0.82 };
const Husband: React.FC<{ x: number; f: number; t: number; face?: Partial<Face>; pose?: Pose; flip?: boolean; s?: number; y?: number }> = ({ x, f, t, face, pose, flip, s = 1, y = FY }) => (
  <Person id={`h${x | 0}`} x={x} y={y} s={s} look={HUSBAND} breath={t * 2.2} flip={flip} pose={pose} face={live(f, { smile: 0.6, turn: 0.2, ...face }, 2)} />
);

// ---------------- scenes ----------------
// 1. hook: her face by the stove
const S1: React.FC<P> = ({ f, n, t }) => {
  const z = k(t, 0, n / FPS, 2.0, 2.4);
  return (
    <Frame tint="rgba(70,90,150,0.08)">
      <Cam x={570} y={1190} z={z}>
        <Blur px={10}><Kitchen t={t} /></Blur>
        <Person id="b1" x={560} y={FY} look={BRIDE} pose={COOK} breath={t * 2} tilt={-3 + Math.sin(t * 0.8) * 1.5}
          face={live(f, { turn: 0.3, lookX: 0.5, lookY: 0.5, sad: 0.85, smile: -0.35, open: 0.9, wet: k(t, 0.4, 3, 0.3, 1) })} />
        <Tear x={627} y={1196} p={k(t, 3.2, 6.8)} len={95} />
      </Cam>
    </Frame>
  );
};

// 2. morning: he is getting ready, she is cooking
const S2: React.FC<P> = ({ f, n, t }) => (
  <Frame>
    <Cam x={mixN(530, 590, f / n)} y={mixN(980, 1000, f / n)} z={mixN(1.02, 1.1, f / n)}>
      <Kitchen t={t} />
      <Husband x={230} f={f} t={t} pose={{ armL: [[-150, -410], [-70, -520]], armR: [[132, -378], [136, -290]] }} face={{ lookX: 0.6, lookY: 0.7, smile: 0.5 }} />
      <g transform={`translate(${230 + 136},${FY - 276})`}>
        <rect x={-48} y={0} width={96} height={72} rx={10} fill="#8a5a3c" stroke={INK} strokeWidth={6} /><rect x={-20} y={-14} width={40} height={18} rx={6} fill="none" stroke={INK} strokeWidth={6} />
      </g>
      <Person id="b2" x={560} y={FY} look={BRIDE} pose={COOK} breath={t * 2} face={live(f, { turn: 0.8, lookX: 0.9, lookY: 0.3, smile: 0.25, sad: 0.15 }, 3)} tilt={3} />
    </Cam>
  </Frame>
);

// 3. the mother-in-law walks in
const S3: React.FC<P> = ({ f, n, t }) => {
  const mx = mixN(1040, 800, k(t, 0.2, 2.1));
  const moving = t > 0.2 && t < 2.1;
  return (
    <Frame>
      <Cam x={mixN(600, 660, f / n)} y={1000} z={1.1}>
        <Kitchen t={t} />
        <Husband x={230} f={f} t={t} pose={{ armL: [[-150, -410], [-70, -520]], armR: [[132, -378], [136, -290]] }} face={{ lookX: 0.5, lookY: 0.5, smile: 0.4 }} />
        <Person id="b3" x={520} y={FY} look={BRIDE} pose={COOK} breath={t * 2} face={live(f, { turn: 0.7, lookX: k(t, 1.2, 2, 0.8, 1), lookY: 0.2, smile: 0.1, sad: 0.2 }, 3)} tilt={3} />
        <Person id="m3" x={mx} y={FY} look={MIL} flip walk={moving ? Math.sin(t * 10) * 9 : 0} breath={t * 2} lean={-3}
          pose={{ armL: [[-170, -404], [-110, -300]], armR: [[170, -404], [110, -300]] }} face={live(f, { ...ANGRY, turn: -0.4, lookX: -0.6, mouth: 0 }, 4)} />
      </Cam>
    </Frame>
  );
};

// 4. she scolds: close-up, finger pointing
const S4: React.FC<P> = ({ f, n, t, g }) => (
  <Frame>
    <Cam x={mixN(755, 735, f / n)} y={1195} z={mixN(2.0, 2.15, f / n)}>
      <Blur px={11}><Kitchen t={t} /></Blur>
      <Person id="m4" x={760} y={FY} look={MIL} breath={t * 2.2} tilt={Math.sin(t * 4) * 3} lean={-2}
        pose={{ armL: [[-190, -460 + Math.sin(t * 7) * 10], [-262, -520 + Math.sin(t * 7) * 24]], armR: [[190, -392], [112, -304]] }}
        face={live(f, { ...ANGRY, turn: -0.35, lookX: -0.8, mouth: say(g) }, 4)} />
    </Cam>
  </Frame>
);

// 5. her calm answer: close-up
const S5: React.FC<P> = ({ f, n, t, g }) => (
  <Frame tint="rgba(70,90,150,0.06)">
    <Cam x={mixN(580, 555, f / n)} y={1190} z={mixN(2.0, 2.25, f / n)}>
      <Blur px={11}><Kitchen t={t} /></Blur>
      <Person id="b5" x={560} y={FY} look={BRIDE} pose={CLASP} breath={t * 2} tilt={Math.sin(t * 0.9) * 2 + 2}
        face={live(f, { turn: 0.25, lookX: 0.35, lookY: 0.15, sad: 0.5, smile: 0.1, wet: 0.55, mouth: say(g, 0.7) }, 3)} />
    </Cam>
  </Frame>
);

// 6. she lays down the rules: two-shot, then a close-up on her
const S6: React.FC<P> = ({ f, n, t, g, cut = n }) => {
  const two = f < cut;
  return (
    <Frame>
      {two ? (
        <Cam x={mixN(535, 560, f / cut)} y={1140} z={1.25}>
          <Kitchen t={t} />
          <Person id="b6" x={330} y={FY} look={BRIDE} pose={COOK} breath={t * 2} tilt={6} face={live(f, { turn: 0.55, lookX: 0.8, lookY: 0.7, sad: 0.85, smile: -0.2, wet: 0.5 }, 3)} />
          <Person id="m6" x={780} y={FY} look={MIL} flip breath={t * 2.3} lean={-3} tilt={Math.sin(t * 3) * 2}
            pose={{ armL: [[-190, -440], [-250, -510 + Math.sin(t * 6) * 26]], armR: [[190, -392], [112, -304]] }}
            face={live(f, { ...ANGRY, turn: -0.4, lookX: -0.8, mouth: say(g, 0.6) }, 4)} />
        </Cam>
      ) : (
        <Cam x={mixN(770, 750, (f - cut) / (n - cut))} y={1185} z={mixN(2.05, 2.2, (f - cut) / (n - cut))}>
          <Blur px={11}><Kitchen t={t} /></Blur>
          <Person id="m6b" x={760} y={FY} look={MIL} breath={t * 2.3} tilt={Math.sin(t * 3.3) * 3} lean={2}
            pose={{ armL: [[-200, -392], [-112, -304]], armR: [[210, -470], [250, -560 + Math.sin(t * 5) * 30]] }}
            face={live(f, { ...ANGRY, turn: 0.3, lookX: 0.7, mouth: say(g) }, 4)} />
        </Cam>
      )}
    </Frame>
  );
};

// 7. she looks down at the pot
const S7: React.FC<P> = ({ f, n, t }) => (
  <Frame tint="rgba(70,90,150,0.1)">
    <Cam x={mixN(630, 650, f / n)} y={1250} z={mixN(1.5, 1.62, f / n)}>
      <Blur px={5}><Kitchen t={t} /></Blur>
      <Person id="b7" x={560} y={FY} look={BRIDE} pose={COOK} breath={t * 2} tilt={mixN(2, 8, k(t, 0, 1.5))}
        face={live(f, { turn: 0.85, lookX: 0.8, lookY: 0.85, sad: 0.9, smile: -0.3, open: 0.8, wet: 0.7 }, 3)} />
    </Cam>
  </Frame>
);

// 8. the insult: her, then him-less answer: bride listens and blushes
const S8: React.FC<P> = ({ f, n, t, g, cut = n }) => (
  <Frame>
    {f < cut ? (
      <Cam x={mixN(740, 765, f / cut)} y={1180} z={mixN(2.0, 2.2, f / cut)}>
        <Blur px={11}><Kitchen t={t} /></Blur>
        <Person id="m8" x={760} y={FY} look={MIL} breath={t * 2.3} tilt={Math.sin(t * 3.8) * 4} lean={-2}
          pose={{ armL: [[-210, -520], [-236, -630 + Math.sin(t * 9) * 14]], armR: [[210, -520], [236, -630 - Math.sin(t * 9) * 14]] }}
          face={live(f, { ...ANGRY, turn: -0.2, lookX: -0.4, mouth: say(g) }, 4)} />
      </Cam>
    ) : (
      <Cam x={600} y={1200} z={mixN(2.2, 2.4, (f - cut) / (n - cut))}>
        <Blur px={11}><Kitchen t={t} /></Blur>
        <Person id="b8" x={560} y={FY} look={BRIDE} pose={CLASP} breath={t * 2} tilt={mixN(0, 7, k(t, (cut / FPS), (cut / FPS) + 2))}
          face={live(f, { turn: 0.2, lookX: -0.5, lookY: mixN(0.2, 0.8, k(t, cut / FPS, cut / FPS + 2)), sad: 0.9, smile: -0.4, wet: 0.8, blush: mixN(0, 0.9, k(t, cut / FPS, cut / FPS + 2.5)) }, 3)} />
      </Cam>
    )}
  </Frame>
);

// 9. she waves her off; the bride bows her head
const S9: React.FC<P> = ({ f, n, t, g, cut = n }) => (
  <Frame>
    {f < cut ? (
      <Cam x={760} y={1190} z={2.0}>
        <Blur px={11}><Kitchen t={t} /></Blur>
        <Person id="m9" x={760} y={FY} look={MIL} breath={t * 2.3} tilt={Math.sin(t * 3) * 3} lean={-2}
          pose={{ armL: [[-200, -392], [-112, -304]], armR: [[190, -430], [300 + Math.sin(t * 8) * 22, -470]] }}
          face={live(f, { ...ANGRY, turn: -0.3, lookX: -0.7, mouth: say(g) }, 4)} />
      </Cam>
    ) : (
      <Cam x={560} y={mixN(1190, 1235, k(t, cut / FPS, n / FPS))} z={mixN(1.95, 2.1, (f - cut) / (n - cut))}>
        <Blur px={11}><Kitchen t={t} /></Blur>
        <Person id="b9" x={560} y={FY} look={BRIDE} pose={CLASP} breath={t * 2} tilt={mixN(0, 14, k(t, cut / FPS, cut / FPS + 1.2))}
          face={live(f, { turn: 0.15, lookX: 0, lookY: 1, open: 0.62, sad: 1, smile: -0.5, wet: 0.95, blush: 0.9 }, 3)} />
      </Cam>
    )}
  </Frame>
);

// 10. "মা, এমন করে বলছেন কেন?"
const S10: React.FC<P> = ({ f, n, t, g }) => (
  <Frame tint="rgba(70,90,150,0.06)">
    <Cam x={mixN(590, 560, f / n)} y={mixN(1330, 1260, f / n)} z={mixN(1.5, 1.8, f / n)}>
      <Blur px={9}><Kitchen t={t} /></Blur>
      <Person id="b10" x={560} y={FY} look={BRIDE} pose={CLASP} breath={t * 2} tilt={Math.sin(t * 0.8) * 2 - 1}
        face={live(f, { turn: 0.2, lookX: 0.5, lookY: 0.1, sad: 0.8, smile: -0.1, wet: 0.8, blush: 0.5, mouth: say(g, 0.7) }, 3)} />
      <Tear x={619} y={1196} p={k(t, 3.5, 7.2)} len={95} />
    </Cam>
  </Frame>
);

// 11. she snaps back: two-shot, then close
const S11: React.FC<P> = ({ f, n, t, g, cut = n }) => (
  <Frame>
    {f < cut ? (
      <Cam x={545} y={1140} z={mixN(1.25, 1.35, f / cut)}>
        <Kitchen t={t} />
        <Person id="b11" x={330} y={FY} look={BRIDE} pose={CLASP} breath={t * 2} tilt={9} face={live(f, { turn: 0.5, lookX: 0.7, lookY: 0.9, open: 0.7, sad: 1, smile: -0.4, wet: 0.8, blush: 0.6 }, 3)} />
        <Person id="m11" x={780} y={FY} look={MIL} flip breath={t * 2.3} lean={-6} tilt={-3}
          pose={{ armL: [[-190, -450], [-285, -500]], armR: [[190, -392], [112, -304]] }}
          face={live(f, { ...ANGRY, sad: -1, turn: -0.4, lookX: -0.8, mouth: say(g, 0.6) }, 4)} />
      </Cam>
    ) : (
      <Cam x={mixN(765, 745, (f - cut) / (n - cut))} y={1180} z={mixN(2.05, 2.25, (f - cut) / (n - cut))}>
        <Blur px={11}><Kitchen t={t} /></Blur>
        <Person id="m11b" x={760} y={FY} look={MIL} breath={t * 2.4} tilt={Math.sin(t * 4.2) * 4} lean={-2}
          pose={{ armL: [[-210, -470], [-270, -560 + Math.sin(t * 6) * 40]], armR: [[210, -470], [270, -560 - Math.sin(t * 6) * 40]] }}
          face={live(f, { ...ANGRY, sad: -0.95, turn: -0.15, lookX: -0.4, mouth: say(g) }, 4)} />
      </Cam>
    )}
  </Frame>
);

// 12. she says nothing and turns the flame down
const S12: React.FC<P> = ({ f, n, t }) => {
  const flame = mixN(1, 0.12, k(t, 1.45, 2.1));
  const reach = k(t, 0.3, 1.2);
  return (
    <Frame tint="rgba(70,90,150,0.1)">
      <Cam x={mixN(615, 625, f / n)} y={1350} z={mixN(1.85, 1.95, f / n)}>
        <Blur px={4}><Kitchen t={t} flame={flame} glow={0.8} /></Blur>
        <Person id="b12" x={560} y={FY} look={BRIDE} breath={t * 2} tilt={4}
          pose={{ armL: [[-132, -378], [-136, -280]], armR: [[mixN(150, 112, reach), mixN(-430, -396, reach)], [mixN(165, 58, reach), mixN(-484, -318, reach)]] }}
          face={live(f, { turn: 0.55, lookX: 0.5, lookY: 0.9, open: 0.78, sad: 0.9, smile: -0.35, wet: k(t, 1, 3.5, 0.5, 1) }, 3)} />
        <Tear x={606} y={1196} p={k(t, 3.4, 5.9)} len={95} />
      </Cam>
    </Frame>
  );
};

// 13. tears, and a thought of him
const S13: React.FC<P> = ({ f, n, t }) => {
  const b = k(t, 0.6, 1.6);
  return (
    <Frame tint="rgba(70,90,150,0.12)">
      <Cam x={560} y={1190} z={mixN(2.3, 2.5, f / n)}>
        <Blur px={12}><Kitchen t={t} flame={0.12} glow={0.6} /></Blur>
        <Person id="b13" x={560} y={FY} look={BRIDE} pose={CLASP} breath={t * 2} tilt={mixN(2, -2, k(t, 0, 5))}
          face={live(f, { turn: 0.15, lookX: 0.1, lookY: mixN(0.7, 0.1, k(t, 0, 3)), open: 0.9, sad: 1, smile: -0.3, wet: 1 }, 3)} />
        <Tear x={620} y={1200} p={k(t, 0.3, 2.9)} len={110} />
        <Tear x={500} y={1200} p={k(t, 2.2, 5.2)} len={110} />
      </Cam>
      <g opacity={b}>
        <circle cx={760} cy={520} r={16} fill="#fff" stroke={INK} strokeWidth={5} />
        <circle cx={822} cy={440} r={26} fill="#fff" stroke={INK} strokeWidth={5} />
        <clipPath id="bubble"><circle cx={790} cy={250} r={168} /></clipPath>
        <circle cx={790} cy={250} r={176} fill="#fff" stroke={INK} strokeWidth={8} />
        <g clipPath="url(#bubble)">
          <rect x={600} y={80} width={380} height={340} fill="#ffe8b8" />
          <rect x={600} y={330} width={380} height={100} fill="#d9b48a" />
          <Person id="bh" x={790} y={392} s={0.34} look={HUSBAND} flip breath={t * 2.4} pose={{ armL: [[-132, -378], [-136, -280]], armR: [[160, -470], [215 + Math.sin(t * 6) * 10, -600]] }}
            face={live(f, { smile: 0.9, mouth: 0.25, turn: 0.1 }, 2)} />
        </g>
      </g>
    </Frame>
  );
};

// 14. morning light and the question
const S14: React.FC<P> = ({ f, n, t }) => {
  const wipe = k(t, 1.2, 2.0) * (1 - k(t, 3.2, 4.0));
  const cta = k(t, 4.8, 6.0);
  const hope = k(t, 3.5, 7);
  return (
    <Frame tint="rgba(255,220,150,0.07)" vignette={0.28}>
      <Cam x={mixN(430, 520, f / n)} y={mixN(1130, 1340, k(t, 0, n / FPS))} z={mixN(1.55, 1.05, f / n)}>
        <Kitchen t={t} flame={0.1} glow={mixN(1.0, 1.6, hope)} />
        <Person id="b14" x={560} y={FY} look={BRIDE} breath={t * 2} tilt={mixN(4, -1, hope)}
          pose={{ armL: [[-132, -378], [-136, -280]], armR: [[mixN(110, 100, wipe), mixN(-420, -520, wipe)], [mixN(60, 48, wipe), mixN(-330, -560, wipe)]] }}
          face={live(f, { turn: -0.85, lookX: -0.9, lookY: mixN(0.5, -0.1, hope), sad: mixN(0.9, 0.2, hope), smile: mixN(-0.3, 0.35, hope), wet: mixN(0.9, 0.2, hope), blush: mixN(0.5, 0, hope) }, 3)} />
      </Cam>
      <g opacity={cta} fontFamily="Nirmala UI, Noto Sans Bengali, sans-serif" fontWeight={700} textAnchor="middle" strokeLinejoin="round">
        {[["আপনার বাড়িতেও কি", 1530, "#ffffff"], ["এমন কথা শুনতে হয়?", 1622, "#ffd53d"], ["কমেন্টে জানান", 1714, "#ffffff"]].map(([s, y, c]) => (
          <text key={s as string} x={540} y={y as number} fontSize={80} fill={c as string} stroke="#2a1830" strokeWidth={15} paintOrder="stroke">{s as string}</text>
        ))}
      </g>
    </Frame>
  );
};

const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14];

const Scene: React.FC<{ i: number; n: number; from: number; cut?: number }> = ({ i, n, from, cut }) => {
  const f = useCurrentFrame();
  const C = SCENES[i];
  return (
    <AbsoluteFill style={{ opacity: i === 0 ? Math.min(1, f / 24) : Math.min(1, f / XF) }}>
      <C f={f} n={n} t={f / FPS} g={from + f} cut={cut} />
    </AbsoluteFill>
  );
};

const Subtitles: React.FC = () => {
  const f = useCurrentFrame();
  const page = subs.find((p) => f >= p.from && f < p.to);
  if (!page) return null;
  const a = Math.min(1, (f - page.from) / 5, (page.to - f) / 5);
  const y0 = 1500 - (page.lines.length - 1) * 50;
  return (
    <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <g opacity={a} fontFamily="Nirmala UI, Noto Sans Bengali, sans-serif" fontWeight={700} fontSize={68} textAnchor="middle" strokeLinejoin="round">
        {page.lines.map((l, i) => <text key={i} x={540} y={y0 + i * 100} fill="#fff" stroke="#1d1226" strokeWidth={15} paintOrder="stroke">{l}</text>)}
      </g>
    </svg>
  );
};

export const KitchenShort: React.FC = () => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [KITCHEN_FRAMES - 70, KITCHEN_FRAMES - 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {timing.scenes.map((s, i) => (
        <Sequence key={i} from={s.from} durationInFrames={s.frames + (i < SCENES.length - 1 ? XF : 0)}>
          <Scene i={i} n={s.frames} from={s.from} cut={(s as { cut?: number }).cut} />
        </Sequence>
      ))}
      <Subtitles />
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
      <Audio src={staticFile("kitchen/mix.wav")} />
    </AbsoluteFill>
  );
};

export { STAND };
export { BRIDE, MIL, COOK, CLASP, FY, Cam, Blur, Tear, Frame, ANGRY };
export { k, mixN, live, say };
