// "নতুন স্যান্ডেল" — 16 scenes, 1080x1920 at 60 fps. Timing and lip-sync come from sandal/mix.py (timing.json, env.json).
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Face, INK, Person, Pose } from "../rafi/art";
import { ANGRY, BRIDE, Blur, CLASP, Cam, FY, Frame, MIL, Tear, k, live, mixN, say } from "../kitchen/Video";
import { Home, Sandal } from "./set";
import timing from "./timing.json";
import subs from "./subs.json";

export const SANDAL_FRAMES = timing.total;
const FPS = 60;
const XF = 14;
type P = { f: number; n: number; t: number; g: number; cut?: number };

const MX = 800; // where the mother-in-law stands
const hand = (x: number, p: [number, number], s = 1): [number, number] => [x + p[0] * s, FY + p[1] * s];
const HOLD_LOW: Pose = { armL: [[-132, -378], [-136, -280]], armR: [[150, -380], [172, -300]] };

const Mil: React.FC<{ id: string; x?: number; flip?: boolean; pose: Pose; face: Partial<Face>; f: number; t: number; lean?: number; tilt?: number }> = ({ id, x = MX, flip, pose, face, f, t, lean = -3, tilt = 0 }) => (
  <Person id={id} x={x} y={FY} look={MIL} flip={flip} breath={t * 2.3} lean={lean} tilt={tilt + Math.sin(t * 3.3) * 2.5} pose={pose} face={live(f, face, 4)} />
);

// 1. she comes home with a new pair
const S1: React.FC<P> = ({ f, n, t }) => {
  const bx = mixN(230, 540, k(t, 0.2, 3.4));
  const moving = t > 0.2 && t < 3.4;
  const [hx, hy] = hand(bx, HOLD_LOW.armR[1]);
  const hook = Math.min(k(t, 0.2, 0.7), 1 - k(t, 3.0, 3.8));
  return (
    <Frame>
      <Cam x={540} y={990} z={1.0}>
        <Home t={t} />
        <Person id="b1" x={bx} y={FY} look={BRIDE} pose={HOLD_LOW} walk={moving ? Math.sin(t * 10) * 9 : 0} breath={t * 2} face={live(f, { smile: 0.85, turn: 0.1, lookX: 0.3, sad: 0 }, 3)} />
        <Sandal x={hx} y={hy + 28} s={0.55} rot={90} fresh />
      </Cam>
      <g opacity={hook} fontFamily="Nirmala UI, Noto Sans Bengali, sans-serif" fontWeight={800} textAnchor="middle" strokeLinejoin="round">
        <text x={540} y={300} fontSize={96} fill="#fff" stroke="#1d1226" strokeWidth={19} paintOrder="stroke">দেড়শ টাকার স্যান্ডেল</text>
        <text x={540} y={420} fontSize={96} fill="#ffd53d" stroke="#1d1226" strokeWidth={19} paintOrder="stroke">কেনাও কি অপরাধ?</text>
      </g>
    </Frame>
  );
};

// 2. the old pair had torn
const S2: React.FC<P> = ({ f, n, t }) => {
  const sad = k(t, 0.4, 1.6);
  const sway = Math.sin(t * 3) * 3;
  return (
    <Frame tint="rgba(70,90,150,0.06)">
      <Cam x={540} y={1240} z={mixN(2.0, 2.2, f / n)}>
        <Blur px={9}><Home t={t} sandals={false} /></Blur>
        <Person id="b2" x={540} y={FY} look={BRIDE} breath={t * 2} tilt={mixN(0, 5, sad)}
          pose={{ armL: [[-150, -380], [-104, -400]], armR: [[150, -380], [104, -400]] }}
          face={live(f, { smile: mixN(0.7, -0.2, sad), sad: mixN(0, 0.85, sad), lookX: -0.5, lookY: 0.6, wet: sad * 0.6 }, 3)} />
        <Sandal x={436} y={FY - 392} s={0.95} rot={-14 + sway} torn />
        <Sandal x={644} y={FY - 392} s={0.95} rot={14 - sway} fresh />
      </Cam>
    </Frame>
  );
};

// 3. the mother-in-law notices
const S3: React.FC<P> = ({ f, n, t }) => (
  <Frame>
    <Cam x={mixN(600, 650, f / n)} y={1090} z={mixN(1.1, 1.2, f / n)}>
      <Home t={t} />
      <Person id="b3" x={430} y={FY} look={BRIDE} pose={HOLD_LOW} breath={t * 2} face={live(f, { smile: mixN(0.6, 0.05, k(t, 0.4, 1.8)), turn: 0.6, lookX: 0.9, sad: mixN(0, 0.5, k(t, 0.4, 1.8)) }, 3)} />
      <Sandal x={hand(430, HOLD_LOW.armR[1])[0]} y={hand(430, HOLD_LOW.armR[1])[1] + 28} s={0.55} rot={90} fresh />
      <Mil id="m3" flip f={f} t={t} face={{ ...ANGRY, sad: -0.4, smile: -0.3, turn: -0.5, lookX: -0.9, lookY: 0.5 }}
        pose={{ armL: [[-170, -404], [-110, -300]], armR: [[170, -404], [110, -300]] }} />
    </Cam>
  </Frame>
);

// 4. "এটা আবার কী কিনে এনেছো?"
const S4: React.FC<P> = ({ f, n, t, g }) => (
  <Frame>
    <Cam x={mixN(770, 750, f / n)} y={1195} z={mixN(2.0, 2.15, f / n)}>
      <Blur px={11}><Home t={t} /></Blur>
      <Mil id="m4" f={f} t={t} tilt={Math.sin(t * 4) * 2} face={{ ...ANGRY, turn: -0.35, lookX: -0.8, mouth: say(g) }}
        pose={{ armL: [[-190, -460 + Math.sin(t * 7) * 10], [-262, -520 + Math.sin(t * 7) * 24]], armR: [[190, -392], [112, -304]] }} />
    </Cam>
  </Frame>
);

// 5. "মা, আমার পুরোনোটা ছিঁড়ে গিয়েছিল"
const S5: React.FC<P> = ({ f, n, t, g }) => (
  <Frame tint="rgba(70,90,150,0.06)">
    <Cam x={mixN(540, 548, f / n)} y={1250} z={mixN(1.85, 2.0, f / n)}>
      <Blur px={11}><Home t={t} sandals={false} /></Blur>
      <Person id="b5" x={540} y={FY} look={BRIDE} breath={t * 2} tilt={2}
        pose={{ armL: [[-150, -380], [-100, -410]], armR: [[104, -372], [24, -312]] }}
        face={live(f, { turn: 0.2, lookX: 0.3, lookY: 0.2, sad: 0.6, smile: 0.05, wet: 0.5, mouth: say(g, 0.7) }, 3)} />
      <Sandal x={440} y={FY - 400} s={0.9} rot={-12 + Math.sin(t * 2) * 4} torn />
    </Cam>
  </Frame>
);

// 6. "নিজের জন্য কিনলে, একবার শাশুড়ির কথা মনে পড়ল না?" two-shot, then a close-up
const S6: React.FC<P> = ({ f, n, t, g, cut = n }) => (
  <Frame>
    {f < cut ? (
      <Cam x={mixN(610, 640, f / cut)} y={1140} z={1.22}>
        <Home t={t} />
        <Person id="b6" x={400} y={FY} look={BRIDE} pose={HOLD_LOW} breath={t * 2} tilt={5} face={live(f, { turn: 0.5, lookX: 0.7, lookY: 0.6, sad: 0.8, smile: -0.2, wet: 0.5 }, 3)} />
        <Sandal x={hand(400, HOLD_LOW.armR[1])[0]} y={hand(400, HOLD_LOW.armR[1])[1] + 28} s={0.55} rot={90} fresh />
        <Mil id="m6" flip f={f} t={t} lean={-5} face={{ ...ANGRY, turn: -0.4, lookX: -0.8, mouth: say(g, 0.6) }}
          pose={{ armL: [[-190, -440], [-262, -510 + Math.sin(t * 6) * 26]], armR: [[190, -392], [112, -304]] }} />
      </Cam>
    ) : (
      <Cam x={mixN(790, 770, (f - cut) / (n - cut))} y={1185} z={mixN(2.05, 2.2, (f - cut) / (n - cut))}>
        <Blur px={11}><Home t={t} /></Blur>
        <Mil id="m6b" f={f} t={t} lean={2} face={{ ...ANGRY, turn: 0.2, lookX: 0.5, mouth: say(g) }}
          pose={{ armL: [[-200, -392], [-112, -304]], armR: [[160, -450], [60 + Math.sin(t * 4) * 12, -470]] }} />
      </Cam>
    )}
  </Frame>
);

// 7. "ইনকাম করে বলে ভেবো না তুমি সব টাকার মালিক!"
const S7: React.FC<P> = ({ f, n, t, g }) => (
  <Frame>
    <Cam x={mixN(780, 800, f / n)} y={1180} z={mixN(2.05, 2.25, f / n)}>
      <Blur px={11}><Home t={t} /></Blur>
      <Mil id="m7" f={f} t={t} tilt={Math.sin(t * 4) * 3} face={{ ...ANGRY, sad: -0.9, turn: -0.15, lookX: -0.4, mouth: say(g) }}
        pose={{ armL: [[-210, -520], [-236, -630 + Math.sin(t * 9) * 14]], armR: [[210, -520], [236, -630 - Math.sin(t * 9) * 14]] }} />
    </Cam>
  </Frame>
);

// 8. "না মা… আপনার লাগলে আপনি নিয়ে নেবেন" — she holds the new pair out
const S8: React.FC<P> = ({ f, n, t, g }) => {
  const o = k(t, 2.3, 3.3);
  const hx = mixN(104, 300, o), hy = mixN(-400, -430, o);
  return (
    <Frame tint="rgba(70,90,150,0.06)">
      <Cam x={mixN(600, 650, f / n)} y={1240} z={1.7}>
        <Blur px={9}><Home t={t} /></Blur>
        <Person id="b8" x={520} y={FY} look={BRIDE} breath={t * 2} tilt={mixN(2, 6, o)}
          pose={{ armL: [[-132, -378], [-136, -280]], armR: [[mixN(150, 190, o), -420], [hx, hy]] }}
          face={live(f, { turn: 0.35, lookX: 0.6, lookY: 0.3, sad: 0.85, smile: -0.15, wet: 0.7, mouth: say(g, 0.6) }, 3)} />
        <Sandal x={520 + hx} y={FY + hy + 8} s={0.9} rot={mixN(10, -5, o)} fresh />
      </Cam>
    </Frame>
  );
};

// 9. "আমি কি বলেছি নিয়ে নেব? সংসারে শুধু নিজের প্রয়োজন…"
const S9: React.FC<P> = ({ f, n, t, g, cut = n }) => (
  <Frame>
    {f < cut ? (
      <Cam x={620} y={1140} z={mixN(1.22, 1.32, f / cut)}>
        <Home t={t} />
        <Person id="b9" x={400} y={FY} look={BRIDE} pose={HOLD_LOW} breath={t * 2} tilt={9} face={live(f, { turn: 0.5, lookX: 0.6, lookY: 0.9, open: 0.7, sad: 1, smile: -0.4, wet: 0.8, blush: 0.5 }, 3)} />
        <Sandal x={hand(400, HOLD_LOW.armR[1])[0]} y={hand(400, HOLD_LOW.armR[1])[1] + 28} s={0.55} rot={90} fresh />
        <Mil id="m9" flip f={f} t={t} lean={-5} face={{ ...ANGRY, sad: -0.95, turn: -0.4, lookX: -0.8, mouth: say(g, 0.6) }}
          pose={{ armL: [[-190, -450], [-285, -500 + Math.sin(t * 5) * 20]], armR: [[190, -392], [112, -304]] }} />
      </Cam>
    ) : (
      <Cam x={mixN(790, 770, (f - cut) / (n - cut))} y={1185} z={mixN(2.05, 2.2, (f - cut) / (n - cut))}>
        <Blur px={11}><Home t={t} /></Blur>
        <Mil id="m9b" f={f} t={t} face={{ ...ANGRY, turn: -0.1, mouth: say(g) }}
          pose={{ armL: [[-220, -470], [-300, -540 + Math.sin(t * 5) * 20]], armR: [[220, -470], [300, -540 - Math.sin(t * 5) * 20]] }} />
      </Cam>
    )}
  </Frame>
);

// 10. "সংসার কীভাবে চলে, কত খরচ… কোনো খবর রাখো?"
const S10: React.FC<P> = ({ f, n, t, g }) => (
  <Frame>
    <Cam x={mixN(800, 775, f / n)} y={1180} z={mixN(2.05, 2.2, f / n)}>
      <Blur px={11}><Home t={t} /></Blur>
      <Mil id="m10" f={f} t={t} lean={-2} face={{ ...ANGRY, turn: -0.2, lookX: -0.5, mouth: say(g) }}
        pose={{ armL: [[-200, -392], [-112, -304]], armR: [[200, -520], [236 + Math.sin(t * 6) * 10, -650 + Math.sin(t * 9) * 12]] }} />
    </Cam>
  </Frame>
);

// 11. "মা, আমি তো খুব দামি কিছু কিনিনি…"
const S11: React.FC<P> = ({ f, n, t, g }) => (
  <Frame tint="rgba(70,90,150,0.08)">
    <Cam x={540} y={mixN(1330, 1260, f / n)} z={mixN(1.5, 1.8, f / n)}>
      <Blur px={9}><Home t={t} sandals={false} /></Blur>
      <Person id="b11" x={540} y={FY} look={BRIDE} breath={t * 2} tilt={Math.sin(t) * 2}
        pose={{ armL: [[-150, -380], [-90, -400]], armR: [[104, -372], [24, -312]] }}
        face={live(f, { turn: 0.2, lookX: 0.4, lookY: 0.2, sad: 0.9, smile: -0.1, wet: 0.85, blush: 0.4, mouth: say(g, 0.7) }, 3)} />
      <Sandal x={450} y={FY - 394} s={0.9} rot={-10} fresh />
      <Tear x={598} y={1196} p={k(t, 4.4, 7.7)} len={95} />
    </Cam>
  </Frame>
);

// 12. "তোমার কাছে তোমার প্রয়োজনটাই বড়! …আমার ছেলে কত কষ্ট করে…"
const S12: React.FC<P> = ({ f, n, t, g, cut = n }) => (
  <Frame>
    {f < cut ? (
      <Cam x={640} y={1140} z={mixN(1.22, 1.34, f / cut)}>
        <Home t={t} />
        <Person id="b12" x={400} y={FY} look={BRIDE} pose={CLASP} breath={t * 2} tilt={10} face={live(f, { turn: 0.5, lookX: 0.6, lookY: 1, open: 0.62, sad: 1, smile: -0.5, wet: 0.9, blush: 0.7 }, 3)} />
        <Mil id="m12" flip f={f} t={t} lean={-7} face={{ ...ANGRY, sad: -1, turn: -0.4, lookX: -0.8, mouth: say(g, 0.6) }}
          pose={{ armL: [[-190, -450], [-290, -500 + Math.sin(t * 6) * 22]], armR: [[190, -392], [112, -304]] }} />
      </Cam>
    ) : (
      <Cam x={mixN(795, 775, (f - cut) / (n - cut))} y={1180} z={mixN(2.05, 2.25, (f - cut) / (n - cut))}>
        <Blur px={11}><Home t={t} /></Blur>
        <Mil id="m12b" f={f} t={t} tilt={Math.sin(t * 4.2) * 4} face={{ ...ANGRY, sad: -0.95, turn: -0.15, mouth: say(g) }}
          pose={{ armL: [[-210, -470], [-270, -560 + Math.sin(t * 6) * 40]], armR: [[210, -470], [270, -560 - Math.sin(t * 6) * 40]] }} />
      </Cam>
    )}
  </Frame>
);

// 13. "ছেলে আমি বড় করেছি, সংসার আমি চালিয়েছি… সবার জন্য নিজেকে বিলিয়ে দিতে হয়!"
const S13: React.FC<P> = ({ f, n, t, g, cut = n }) => (
  <Frame>
    {f < cut ? (
      <Cam x={785} y={1185} z={mixN(2.05, 2.2, f / cut)}>
        <Blur px={11}><Home t={t} /></Blur>
        <Mil id="m13" f={f} t={t} face={{ ...ANGRY, sad: -0.6, smile: -0.4, turn: 0.1, mouth: say(g) }}
          pose={{ armL: [[-200, -392], [-112, -304]], armR: [[130, -430], [mixN(20, 34, Math.abs(Math.sin(t * 5))), -475]] }} />
      </Cam>
    ) : (
      <Cam x={mixN(610, 650, (f - cut) / (n - cut))} y={1140} z={mixN(1.22, 1.35, (f - cut) / (n - cut))}>
        <Home t={t} />
        <Person id="b13" x={400} y={FY} look={BRIDE} pose={CLASP} breath={t * 2} tilt={mixN(8, 13, k(t, cut / FPS, n / FPS))} face={live(f, { turn: 0.4, lookX: 0.5, lookY: 1, open: 0.6, sad: 1, smile: -0.5, wet: 1, blush: 0.7 }, 3)} />
        <Mil id="m13b" flip f={f} t={t} lean={-4} face={{ ...ANGRY, turn: -0.4, lookX: -0.8, mouth: say(g, 0.7) }}
          pose={{ armL: [[-190, -440], [-262, -480 + Math.sin(t * 5) * 18]], armR: [[190, -392], [112, -304]] }} />
      </Cam>
    )}
  </Frame>
);

// 14. she says nothing and sets the sandal down
const S14: React.FC<P> = ({ f, n, t }) => {
  const d = k(t, 0.9, 3.4);
  const hx = mixN(24, 170, d), hy = mixN(-312, -48, d);
  const lean = mixN(0, 12, d);
  return (
    <Frame tint="rgba(70,90,150,0.1)">
      <Cam x={mixN(560, 600, f / n)} y={mixN(1330, 1450, d)} z={1.65}>
        <Blur px={6}><Home t={t} sandals={false} /></Blur>
        <Person id="b14" x={540} y={FY} look={BRIDE} breath={t * 2} lean={lean} tilt={mixN(2, 8, d)}
          pose={{ armL: [[-132, -378], [-136, -280]], armR: [[mixN(104, 190, d), mixN(-372, -190, d)], [hx, hy]] }}
          face={live(f, { turn: 0.4, lookX: 0.5, lookY: 0.9, open: 0.72, sad: 1, smile: -0.4, wet: 0.9 }, 3)} />
        <Sandal x={540 + hx + (d >= 1 ? 6 : 0)} y={FY + hy + 20} s={0.95} rot={mixN(0, 90, 1 - d) * 0 + mixN(8, 0, d)} fresh />
        <Tear x={606} y={1196} p={k(t, 2.6, 4.9)} len={95} />
      </Cam>
    </Frame>
  );
};

// 15. what she thinks: the torn sandal
const S15: React.FC<P> = ({ f, n, t }) => {
  const b = k(t, 0.5, 1.5);
  return (
    <Frame tint="rgba(70,90,150,0.12)">
      <Cam x={560} y={1190} z={mixN(2.3, 2.5, f / n)}>
        <Blur px={12}><Home t={t} sandals={false} glow={0.6} /></Blur>
        <Person id="b15" x={560} y={FY} look={BRIDE} pose={CLASP} breath={t * 2} tilt={mixN(2, -2, k(t, 0, 5))}
          face={live(f, { turn: 0.15, lookX: 0.1, lookY: mixN(0.7, 0.1, k(t, 0, 3)), open: 0.9, sad: 1, smile: -0.3, wet: 1 }, 3)} />
        <Tear x={620} y={1200} p={k(t, 0.3, 2.9)} len={110} />
        <Tear x={500} y={1200} p={k(t, 2.2, 5.0)} len={110} />
      </Cam>
      <g opacity={b}>
        <circle cx={760} cy={520} r={16} fill="#fff" stroke={INK} strokeWidth={5} />
        <circle cx={822} cy={440} r={26} fill="#fff" stroke={INK} strokeWidth={5} />
        <circle cx={790} cy={250} r={176} fill="#fff" stroke={INK} strokeWidth={8} />
        <clipPath id="bubble2"><circle cx={790} cy={250} r={168} /></clipPath>
        <g clipPath="url(#bubble2)">
          <rect x={600} y={80} width={380} height={340} fill="#efe3d0" />
          <Sandal x={790} y={270} s={1.5} rot={-14 + Math.sin(t * 2) * 4} torn />
        </g>
      </g>
    </Frame>
  );
};

// 16. morning light by the door, and the question
const S16: React.FC<P> = ({ f, n, t }) => {
  const cta = k(t, 5.2, 6.4);
  const hope = k(t, 4, 8);
  return (
    <Frame tint="rgba(255,220,150,0.07)" vignette={0.28}>
      <Cam x={mixN(430, 520, f / n)} y={mixN(1130, 1330, k(t, 0, n / FPS))} z={mixN(1.55, 1.05, f / n)}>
        <Home t={t} sandals={false} glow={mixN(1, 1.6, hope)} />
        <Sandal x={640} y={FY + 6} s={0.8} fresh />
        <Person id="b16" x={460} y={FY} look={BRIDE} breath={t * 2} tilt={mixN(4, -1, hope)} pose={CLASP}
          face={live(f, { turn: -0.8, lookX: -0.9, lookY: mixN(0.6, -0.1, hope), sad: mixN(0.9, 0.2, hope), smile: mixN(-0.3, 0.3, hope), wet: mixN(0.9, 0.2, hope) }, 3)} />
      </Cam>
      <g opacity={cta} fontFamily="Nirmala UI, Noto Sans Bengali, sans-serif" fontWeight={800} textAnchor="middle" strokeLinejoin="round">
        {[["আপনার বাড়িতেও কি", 300, "#ffffff"], ["এমন কথা শুনতে হয়?", 410, "#ffd53d"], ["কমেন্টে জানান", 520, "#ffffff"]].map(([s, y, c]) => (
          <text key={s as string} x={540} y={y as number} fontSize={84} fill={c as string} stroke="#2a1830" strokeWidth={16} paintOrder="stroke">{s as string}</text>
        ))}
      </g>
    </Frame>
  );
};

const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16];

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

export const SandalShort: React.FC<{ captions?: boolean }> = ({ captions = true }) => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [SANDAL_FRAMES - 70, SANDAL_FRAMES - 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {timing.scenes.map((s, i) => (
        <Sequence key={i} from={s.from} durationInFrames={s.frames + (i < SCENES.length - 1 ? XF : 0)}>
          <Scene i={i} n={s.frames} from={s.from} cut={(s as { cut?: number }).cut} />
        </Sequence>
      ))}
      {captions && <Subtitles />}
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
      <Audio src={staticFile("sandal/mix.wav")} />
    </AbsoluteFill>
  );
};
