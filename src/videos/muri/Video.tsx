// "জব্বার মামার অদ্ভুত ভাঙা মুড়ি": a man in the evening city hears a jhalmuri spoon and is back at his school gate,
// where Jabbar mama "broke" whole muri every day so a boy with no money would take it. Twenty years later he comes back.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Char, CharProps, INK, Look, Pose, POSES, mixPose } from "../dorji/chars";
import { Sparkle, Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import { SepiaDefs } from "../bondhu/set";
import { Avatar } from "../bondhu/Video";
import {
  Banyan, Bowl, Cane, City, Coin, Copy, Crush, Envelope, GROUND, Grille, Mango, Note, RustySign, SchoolYard, Spoon, Stalls, Thonga, Van, YARD,
} from "./set";
import timing from "./timing.json";

const FPS = 60;
export const MURI_FRAMES = timing.total;
const DROP = 120;
const END = timing.total / FPS;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ramp = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const pop = (t: number, at: number, damping = 11) => (t < at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: { damping, stiffness: 190, mass: 0.7 } }));

type Line = { k: string; who: string; a: number; b: number; words: (string | number)[][] };
const LN = timing.lines as Line[];
const LK: Record<string, Line> = Object.fromEntries(LN.map((l) => [l.k, l]));
const L = (k: string) => LK[k]?.a ?? 999;
const LE = (k: string) => LK[k]?.b ?? 999;
const Wd = (k: string, key: string) => (LK[k]?.words.find((w) => String(w[0]).startsWith(key))?.[1] as number) ?? L(k);
const speaking = (t: number, who: string) => LN.some((l) => l.who === who && t >= l.a && t < l.b);
const mouthOf = (t: number, who: string) => (speaking(t, who) ? timing.env[Math.floor(t * FPS)] ?? 0 : 0);
const C = (t: number, p: Omit<CharProps, "frame" | "mouth"> & { who?: string }) => <Char {...p} frame={t * FPS} mouth={p.who ? mouthOf(t, p.who) : 0} />;

type Cam = { x: number; y: number; z: number };
type Anchor = { x: number; y: number };
type Shot = { cam: Cam; at: Record<string, Anchor>; world: React.ReactNode; over?: React.ReactNode; tag?: string; old?: boolean; dim?: number; blur?: number };
const lerpCam = (a: Cam, b: Cam, k: number): Cam => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: a.z + (b.z - a.z) * k });
const top = (x: number, y: number, s: number): Anchor => ({ x, y: y - 560 * s });

const skin = ["#c98b55", "#dca36c", "#b97c4a", "#e6ae78"];
const uni = (i: number, style: Look["style"]): Look => ({ skin: skin[i % 4], hair: "#1f1c24", style, top: "#f4f4ee", outfit: "shirt", legs: "#2c3e70", shorts: "#2c3e70", fat: 0.9 });
export const CAST = {
  mama: { skin: "#b97c4a", hair: "#26222a", style: "short", top: "#7fb6d9", outfit: "shirt", legs: "#2f6b4f", lungi: true, mustache: true, band: "#d8323c" },
  bro: { skin: skin[1], hair: "#1f1c24", style: "wave", top: "#f4f4ee", outfit: "shirt", legs: "#2c3e70" },
  girl: { skin: skin[3], hair: "#1f1c24", style: "girl", top: "#3d6fb5", outfit: "frock", legs: "#3d6fb5", fat: 0.9 },
  sir: { skin: skin[0], hair: "#77737c", style: "bald", top: "#ece6d6", outfit: "panjabi", legs: "#ece6d6", glasses: true, mustache: true, streaks: true },
  sajib: { skin: skin[2], hair: "#1f1c24", style: "kid", top: "#c9b98f", outfit: "shirt", legs: "#5a4b3a", shorts: "#5a4b3a", patches: true, sleeve: 0.6, fat: 0.85 },
  man: { skin: skin[2], hair: "#1f1c24", style: "short", top: "#4f8fd6", outfit: "shirt", legs: "#363c4c" },
  seller: { skin: skin[0], hair: "#2a2630", style: "short", top: "#e8504f", outfit: "shirt", legs: "#41475a", mustache: true },
  k1: uni(0, "kid"), k2: uni(1, "wave"), k3: uni(3, "short"), k4: uni(2, "kid"), k5: uni(1, "girl"),
} satisfies Record<string, Look>;
const KIDS = [CAST.k1, CAST.k2, CAST.k3, CAST.k4, CAST.k5];

/* ---------- the gate: one fixed layout so every shot matches ---------- */
const MX = 660; // mama outside the gate, by his van
const MS = 1.15;
const KS = 0.8; // kids' scale
const MAMA_TOP = top(MX, GROUND, MS);
const sepia = (on: boolean, n: React.ReactNode) => (on ? <g filter="url(#sepia)">{n}</g> : n);

/** a small arm through the bars, holding out a coin */
const HandOut: React.FC<{ x: number; y: number; s?: number; skin: string; coin?: boolean; r?: number }> = ({ x, y, s = 1, skin: sk, coin = true, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-90 20 L0 0" stroke={INK} strokeWidth={44} strokeLinecap="round" />
    <path d="M-90 20 L0 0" stroke="#f4f4ee" strokeWidth={32} strokeLinecap="round" />
    <circle cx={14} cy={-4} r={24} fill={sk} stroke={INK} strokeWidth={6} />
    {coin && <Coin x={30} y={-26} s={0.8} />}
  </g>
);

type GateOpts = {
  t: number; old?: boolean; later?: boolean; heads?: number; bell?: number;
  mama?: { face?: CharProps["face"]; gaze?: number; pose?: Pose; tilt?: number; bowl?: number; shake?: number; sweat?: number; hide?: boolean; thonga?: number };
  kids?: { look: Look; x: number; face?: CharProps["face"]; gaze?: number; pose?: Pose; who?: string; red?: boolean; y?: number; tilt?: number }[];
  hands?: { x: number; y: number; skin: string; coin?: boolean; r?: number; s?: number }[];
  front?: React.ReactNode; // drawn after everything (props in hands, cones passing through the bars)
  van?: boolean; smoke?: number;
};
const gateWorld = (o: GateOpts) => {
  const f = o.t * FPS;
  const m = o.mama ?? {};
  const pose = m.pose ?? POSES.hold;
  const hands = { x: MX + ((pose.l[0] + pose.r[0]) / 2) * MS, y: GROUND + ((pose.l[1] + pose.r[1]) / 2) * MS };
  return (
    <g>
      <SchoolYard frame={f} heads={o.heads} bell={o.bell} later={o.later ? 1 : 0} />
      {(o.kids ?? []).map((k, i) => (
        <g key={i}>{C(o.t, { look: k.look, x: k.x, y: k.y ?? YARD, s: KS, seed: 10 + i, face: k.face ?? "smile", gaze: k.gaze ?? 1, pose: k.pose ?? POSES.down, who: k.who, redEyes: k.red, tilt: k.tilt })}</g>
      ))}
      <Grille rust={o.later ? 1 : 0} />
      {(o.hands ?? []).map((h, i) => <HandOut key={i} {...h} />)}
      <Banyan x={1000} frame={f} />
      {o.van !== false && <Van x={930} s={0.95} />}
      {!m.hide && (
        <g>
          {C(o.t, { look: CAST.mama, x: MX, y: GROUND, s: MS, seed: 2, face: m.face ?? "smile", gaze: m.gaze ?? -1, pose, tilt: m.tilt ?? -3, who: "mama" })}
          {(m.bowl ?? 1) > 0 && <Bowl x={hands.x} y={hands.y + 30} s={0.42} frame={f} shake={m.shake ?? 0} smoke={o.smoke ?? 0} />}
          {(m.thonga ?? 0) > 0 && <Thonga x={MX + pose.l[0] * MS - 10} y={GROUND + pose.l[1] * MS - 40} s={0.5} r={-20} full={m.thonga} />}
          {(m.sweat ?? 0) > 0 && [0, 1].map((i) => {
            const q = ((o.t * 1.2 + i / 2) % 1);
            return <path key={i} d={`M${MX + 100 + i * 30} ${MAMA_TOP.y + 140 + q * 60} q-12 20 0 30 q12 -10 0 -30Z`} fill="#bfe6ff" stroke={INK} strokeWidth={4} opacity={(1 - q) * m.sweat!} />;
          })}
        </g>
      )}
      {o.front}
    </g>
  );
};
const kidRow = (n = 5, x0 = -150, gap = 150, face: CharProps["face"] = "smile") => KIDS.slice(0, n).map((look, i) => ({ look, x: x0 + i * gap, face }));
const coinHands = (t: number, at: number, n = 5) => Array.from({ length: n }, (_, i) => ({ x: -100 + i * 150, y: 1090 + (i % 2) * 34, skin: skin[i % 4], r: -14 + (i % 3) * 8, s: t >= at + i * 0.12 ? 0.85 * pop(t, at + i * 0.12, 12) : 0 }));
const smokeTo = (t: number, a: number, x0: number, y0: number, x1: number, y1: number, k = 1) => (
  <g>
    {[0, 1, 2].map((i) => {
      const q = (((t - a) * 0.45 + i / 3) % 1);
      if (t < a) return null;
      const x = x0 + (x1 - x0) * q, y = y0 + (y1 - y0) * q - Math.sin(q * Math.PI) * 120;
      return <path key={i} d={`M${x} ${y} q30 -30 60 0 q30 30 60 0`} stroke="#ffffff" strokeWidth={16} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.75 * k} />;
    })}
  </g>
);

/* ---------- shots ---------- */
const blurOf = (b: number) => (b > 0.5 ? "url(#soft)" : b > 0.1 ? "url(#softer)" : undefined);

// HOOK: the title is the hook, on screen from frame 0, over a bowl of jhalmuri
const hook = (t: number): Shot => ({
  cam: { x: 540, y: 960, z: interpolate(t, [0, L("roar")], [1.05, 1.15], clamp) },
  at: {},
  world: <City frame={t * FPS} />,
  blur: 1,
  dim: 0.45,
  over: <HookTitle t={t} />,
});
const HookTitle: React.FC<{ t: number }> = ({ t }) => {
  const out = ramp(t, L("roar") - 0.15, L("roar") + 0.2);
  if (out >= 1) return null;
  const enter = interpolate(pop(t, 0, 10), [0, 1], [1.25, 1]);
  const kick = (at: number) => (t < at ? 0 : Math.exp(-(t - at) * 7) * 0.08);
  const wO = Wd("title", "অদ্ভুত"), wB = Wd("title", "ভাঙা");
  const stick = t < wO ? 0.88 : interpolate(pop(t, wO, 8), [0, 1], [1.45, 1]);
  const slam = t < wB ? 0.9 : interpolate(pop(t, wB, 8), [0, 1], [1.5, 1]);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${-out * 900}px) scale(${enter})`, opacity: 1 - out, transformOrigin: "540px 900px" }}>
      <div style={{ position: "absolute", top: 400, width: 1080, textAlign: "center", fontSize: 112, fontWeight: 700, transform: `scale(${1 + kick(0.3)})`, ...outlined("#fff", 20) }}>জব্বার মামার</div>
      <div style={{ position: "absolute", left: 540, top: 700, transform: `translate(-50%,-50%) rotate(-5deg) scale(${stick})` }}>
        <div style={{ background: "#e02f3c", border: `10px solid ${INK}`, borderRadius: 34, padding: "4px 56px 22px", fontSize: 140, fontWeight: 700, color: "#fff", lineHeight: 1.15, boxShadow: "0 14px 0 #0006" }}>অদ্ভুত</div>
        {t >= wO && (
          <svg width={620} height={300} viewBox="-310 -150 620 300" style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%,-50%) scale(${pop(t, wO + 0.05, 9)})`, overflow: "visible" }}>
            <path d="M270 -70 l58 -20 M276 0 l62 4 M268 66 l52 22 M-270 -70 l-58 -20 M-276 0 l-62 4 M-268 66 l-52 22" stroke="#ffd62e" strokeWidth={14} strokeLinecap="round" />
          </svg>
        )}
      </div>
      <div style={{ position: "absolute", top: 860, width: 1080, textAlign: "center", fontSize: 200, fontWeight: 700, lineHeight: 1, transform: `rotate(-3deg) scale(${slam})`, ...outlined("#ffd62e", 28) }}>ভাঙা মুড়ি!</div>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
        <Bowl x={540} y={1560} s={1.15} frame={t * FPS} shake={t > wB ? 0.6 : 0.25} smoke={1} />
        <Thonga x={180} y={1500} s={0.9} r={-14} />
        <Thonga x={900} y={1500} s={0.9} r={14} marks={false} />
      </svg>
    </div>
  );
};

// the roar, a memory: mama at his van, hand up
const roarFlash = (t: number): Shot => ({
  cam: { x: MX - 40, y: 1080, z: 1.35 },
  at: { mama: MAMA_TOP },
  world: gateWorld({ t, mama: { face: "talk", pose: { l: [-150, -400], le: [-150, -290], r: [44, -228], re: [132, -220] }, bowl: 0 }, kids: kidRow(4, -60, 140, "happy") }),
  old: true,
});

// the evening city: the spoon on the bowl
const bowlClose = (t: number): Shot => ({
  cam: { x: 540, y: 1100, z: 1.0 },
  at: {},
  world: (
    <g>
      <City frame={t * FPS} />
      <rect x={-300} y={1150} width={1680} height={900} fill="#a86a38" stroke={INK} strokeWidth={7} />
      <Bowl x={540} y={1500} s={1.5} frame={t * FPS} shake={1} smoke={1} oil={ramp(t, LE("roar") + 1.0, LE("roar") + 1.6)} />
      <Spoon x={760 + Math.sin(t * 18) * 30} y={1380} r={30 + Math.sin(t * 18) * 14} s={1.4} />
    </g>
  ),
});

// "কিছু শব্দ আছে…": the tired man stops by the jhalmuri cart and closes his eyes
const cityMan = (t: number): Shot => {
  const stop = Wd("sound", "শব্দ");
  const walk = ramp(t, L("sound") - 0.4, stop);
  const x = interpolate(walk, [0, 1], [-80, 360]);
  const closed = t > Wd("sound", "বয়স");
  return {
    cam: { x: 520, y: 1060, z: ramp(t, stop, LE("sound"), 1.0, 1.35) },
    at: {},
    world: (
      <g>
        <City frame={t * FPS} />
        <Van x={850} s={0.85} plain />
        {C(t, { look: CAST.seller, x: 760, y: GROUND, s: 1.05, seed: 4, face: "smile", gaze: -1, pose: POSES.hold })}
        <Bowl x={760} y={GROUND - 210} s={0.38} frame={t * FPS} shake={0.8} smoke={1} />
        {smokeTo(t, stop - 0.2, 720, GROUND - 330, x + 40, GROUND - 560)}
        {C(t, { look: CAST.man, x, y: GROUND, s: 1.15, seed: 5, face: closed ? "sleepy" : "flat", gaze: walk < 1 ? 0.6 : 1, tilt: closed ? -6 : 0,
          pose: walk < 1 ? { l: [-112, -170], r: [40, -330], re: [120, -260] } : POSES.down })}
        {walk < 1 && <rect x={x + 30} y={GROUND - 410} width={44} height={74} rx={8} fill="#2a2630" stroke={INK} strokeWidth={5} />}
      </g>
    ),
    blur: ramp(t, LE("sound") - 0.2, LE("sound") + 0.3),
  };
};

// tiffin bell: the bell swings, kids pour out of the door towards the gate
const bellShot = (t: number): Shot => {
  const a = LE("sound") + 0.3;
  const run = ramp(t, a + 0.8, a + 2.6);
  return {
    cam: lerpCam({ x: 400, y: 520, z: 1.7 }, { x: 520, y: 900, z: 0.95 }, ramp(t, a + 0.6, a + 1.6)),
    at: {},
    world: (
      <g>
        <SchoolYard frame={t * FPS} bell={1 - ramp(t, a + 1.4, a + 2)} />
        {KIDS.map((look, i) => C(t, { look, x: 540 + (i - 2) * 70 + (i - 2) * 120 * run, y: 820 + run * (YARD - 820) + (i % 2) * 20, s: 0.5 + 0.3 * run, seed: 20 + i, face: "happy",
          pose: Math.sin(t * 14 + i) > 0 ? POSES.raise : POSES.down }))}
      </g>
    ),
    tag: "২০ বছর আগে",
  };
};

// the gate: kids crowd the grille, hands with coins, mama raises his hand; the smell reaches their noses
const gateRush = (t: number): Shot => {
  const a = LE("sound") + 2.9;
  const smelled = t > Wd("smell", "সরিষার");
  return {
    cam: lerpCam({ x: 560, y: 1080, z: 0.95 }, { x: 420, y: 1120, z: 1.3 }, ramp(t, L("smell") - 0.5, L("smell") + 1.5)),
    at: {},
    world: gateWorld({
      t, smoke: 1,
      mama: { face: t < L("smell") - 1.6 ? "talk" : "smile", shake: t > L("smell") - 1.6 ? 1 : 0, pose: t < L("smell") - 1.6 && t > a + 0.8 ? { l: [-150, -400], le: [-150, -290], r: [44, -228], re: [132, -220] } : POSES.hold, bowl: t < L("smell") - 1.6 && t > a + 0.8 ? 0 : 1 },
      kids: kidRow(5, -170, 150, smelled ? "sleepy" : "happy").map((k) => ({ ...k, tilt: smelled ? 6 : 0 })),
      hands: coinHands(t, a + 0.2),
      front: smokeTo(t, L("smell"), MX - 60, GROUND - 330, 200, 1000),
    }),
  };
};

// the big brother jumps the queue; mama doesn't even look at his note
const broShot = (t: number): Shot => {
  const bx = interpolate(ramp(t, L("bro") - 1.2, L("bro") - 0.2), [0, 1], [-260, 300]);
  const shamed = t > LE("line");
  return {
    cam: lerpCam({ x: 470, y: 1100, z: 1.18 }, { x: 600, y: 1060, z: 1.55 }, ramp(t, L("line"), LE("line"))),
    at: { bro: top(bx, YARD, 0.95), mama: MAMA_TOP },
    world: gateWorld({
      t,
      mama: { face: t > L("line") ? "angry" : "flat", gaze: t > L("line") ? -1 : 0.3, shake: 1 },
      kids: [
        ...kidRow(3, -200, 150, shamed ? "happy" : "flat"),
        { look: CAST.bro as Look, x: bx, face: (shamed ? "sheepish" : "sly") as CharProps["face"], who: "bro", gaze: 1, pose: { l: [-112, -170], r: [170, -330], re: [140, -250] } as Pose },
      ],
      front: !shamed && bx > 300 ? <Note x={bx + 165} y={YARD - 330 * 0.95 - 10} r={-10 + Math.sin(t * 9) * 10} s={0.9} /> : null,
    }),
  };
};
// "শাশুড়ি আম্মা": the girl with two braids; mama winks and folds a cone from an old exercise book
const shashShot = (t: number): Shot => ({
  cam: { x: 470, y: 1100, z: 1.25 },
  at: { girl: top(380, YARD, 0.85), mama: MAMA_TOP },
  world: gateWorld({
    t,
    mama: { face: t > L("shash2") ? "flat" : "sly", gaze: -1, thonga: 1, pose: { l: [-170, -250], le: [-150, -200], r: [44, -228], re: [132, -220] } },
    kids: [
      { look: KIDS[0], x: -120, face: "happy" }, { look: KIDS[3], x: 60, face: "happy" },
      { look: CAST.girl, x: 380, who: "girl", face: t > L("girl") ? (t > LE("shash2") ? "happy" : "sheepish") : "smile", gaze: 1, pose: POSES.chest },
    ],
  }),
});
// the crowd at the end of tiffin: ten hands, salt and tamarind
const crowdShot = (t: number): Shot => {
  const self = t > LE("nula");
  return {
    cam: { x: 470, y: 1100, z: 1.12 },
    at: { kids: top(400, YARD, KS), mama: MAMA_TOP },
    world: gateWorld({
      t,
      mama: { face: t > L("nula") ? "angry" : "flat", gaze: 0, shake: 1, sweat: 1 },
      kids: kidRow(5, -170, 150, self ? "happy" : "talk").map((k, i) => ({ ...k, who: i === 4 ? "kids" : undefined, pose: self && i % 2 ? POSES.raise : POSES.down })),
      hands: self ? [] : [...coinHands(t, L("kids") - 0.6, 5), ...coinHands(t, L("kids") - 0.3, 4).map((h) => ({ ...h, x: h.x - 40, y: h.y + 26, coin: false }))],
    }),
  };
};
// the boy with a red zero on his copy; mama makes his cone without a word: less chilli, a slice of green mango
const sadKid = (t: number): Shot => {
  const give = ramp(t, L("kha") - 0.6, L("kha") + 0.4);
  return {
    cam: { x: 400, y: 1120, z: 1.45 },
    at: { mama: MAMA_TOP },
    world: gateWorld({
      t,
      mama: { face: "smile", gaze: -1, pose: { l: [-180, -260], le: [-150, -200], r: [44, -228], re: [132, -220] } },
      kids: [{ look: KIDS[2], x: 360, face: give > 0.5 ? "smile" : "sad", red: true, gaze: 1, pose: POSES.hold }],
      front: (
        <g>
          <Copy x={360} y={YARD - 190} s={0.7} r={-4} />
          <g transform={`translate(${interpolate(give, [0, 1], [MX - 200, 470])} ${GROUND - 330})`}>
            <Thonga x={0} y={0} s={0.55} r={-20} />
            <Mango x={-10} y={-90} s={0.5} r={-20} />
          </g>
        </g>
      ),
    }),
  };
};
// the headmaster sneaks up for his own cone; mama shouts; heads pop out of every window
const sirShot = (t: number): Shot => {
  const a = L("sir") - 1.8;
  const sx = interpolate(ramp(t, a, L("sir") - 0.2), [0, 1], [-200, 330]);
  const heads = ramp(t, LE("shout") + 0.1, LE("shout") + 0.8);
  const wide = ramp(t, LE("shout") - 0.1, LE("shout") + 0.4) * (1 - ramp(t, L("beshi") - 0.3, L("beshi") + 0.2));
  return {
    cam: lerpCam({ x: 470, y: 1100, z: 1.2 }, { x: 540, y: 820, z: 0.82 }, wide),
    at: { sir: top(sx, YARD, 1.0), mama: MAMA_TOP },
    world: gateWorld({
      t, heads,
      mama: { face: t > L("shout") ? "talk" : "sly", gaze: -1 },
      kids: [{ look: CAST.sir, x: sx, who: "sir", face: t > L("beshi") - 0.3 ? "sheepish" : "flat", gaze: t < L("sir") ? Math.sign(Math.sin(t * 3)) : 1, pose: POSES.chest, y: YARD }],
      front: <Cane x={sx - 130} y={YARD - 60} r={-8} s={0.9} />,
    }),
  };
};
// SAJIB: away from the crowd, at the corner of the gate, holding the bars; no tiffin box, nothing in his pocket
const sajibShot = (t: number): Shot => {
  const closer = ramp(t, L("sajib") - 0.2, L("sajib") + 1.0);
  const gulp = t > LE("sajib") + 0.2;
  const away = t > LE("sajib") + 1.1;
  const seen = t > LE("sajib") + 1.6;
  const looksMama = ramp(t, LE("sajib") + 1.5, LE("sajib") + 1.9);
  return {
    cam: lerpCam(lerpCam({ x: 300, y: 1100, z: 1.1 }, { x: 60, y: 1080, z: 1.75 }, closer), { x: 420, y: 1100, z: 1.15 }, looksMama),
    at: { mama: MAMA_TOP },
    world: gateWorld({
      t, smoke: 1,
      mama: { face: seen ? "smile" : "flat", gaze: seen ? -1 : 0.5, shake: seen ? 0 : 1, pose: seen ? { l: [-150, -400], le: [-150, -290], r: [44, -228], re: [132, -220] } : POSES.hold, bowl: seen ? 0 : 1 },
      kids: [
        { look: KIDS[1], x: 360, face: "happy", gaze: 1 }, { look: KIDS[4], x: 220, face: "happy", gaze: 1 },
        { look: CAST.sajib, x: -40, face: gulp ? "sad" : "flat", gaze: away ? -1 : 1, pose: { l: [-112, -170], r: [80, -300], re: [110, -230] } },
      ],
      front: (
        <g>
          {smokeTo(t, LE("sajib") - 0.6, MX - 60, GROUND - 330, 30, 1030, 0.9)}
          {t > W_SAJIB_POCKET && t < LE("sajib") + 0.3 && [-1, 1].map((d) => <rect key={d} x={-40 + d * 62 - 18} y={YARD - 160} width={36} height={46} rx={8} fill="#efe7d2" stroke={INK} strokeWidth={5} strokeDasharray="8 5" />)}
        </g>
      ),
    }),
  };
};
const W_SAJIB_POCKET = Wd("sajib", "পকেটে");
// "এদিকে আয়": the full cone comes through the bars into his hands
const ayShot = (t: number): Shot => {
  const pass = ramp(t, LE("ay") + 0.1, LE("ay") + 1.1);
  return {
    cam: lerpCam({ x: 420, y: 1100, z: 1.15 }, { x: 120, y: 1040, z: 1.8 }, ramp(t, LE("ay") + 0.6, LE("ay") + 1.3)),
    at: { mama: MAMA_TOP },
    world: gateWorld({
      t,
      mama: { face: "smile", gaze: -1, pose: { l: [-200, -300], le: [-150, -230], r: [44, -228], re: [132, -220] }, bowl: 0 },
      kids: [{ look: CAST.sajib, x: 80, face: pass > 0.7 ? "shock" : "flat", gaze: 1, pose: pass > 0.7 ? POSES.hold : { l: [-112, -170], r: [80, -300], re: [110, -230] } }],
      front: <Thonga x={interpolate(pass, [0, 1], [MX - 230, 90])} y={interpolate(pass, [0, 1], [GROUND - 360, YARD - 160])} s={0.6} r={-10} />,
    }),
  };
};
// every day: days of the week turn, a cone every tiffin
const DAYS = ["শনিবার", "রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার"];
const dailyShot = (t: number): Shot => {
  const a = L("daily") - 0.3;
  const d = Math.min(4, Math.floor(Math.max(0, t - a) / 0.75));
  return {
    cam: { x: 540, y: 960, z: 1 },
    at: {},
    world: (
      <g>
        <Sunburst a="#f6c15a" b="#f9d27a" frame={t * FPS} cy={1120} />
        <g transform="translate(540 1130)">
          <rect x={-230} y={-260} width={460} height={420} rx={26} fill="#fffdf6" stroke={INK} strokeWidth={9} />
          <rect x={-230} y={-260} width={460} height={110} rx={26} fill="#e8333f" stroke={INK} strokeWidth={9} />
          <text x={0} y={-182} fontSize={62} fill="#fff" textAnchor="middle" fontFamily={HIND} fontWeight={700}>{DAYS[d]}</text>
          <Thonga x={0} y={60} s={0.8} r={6 * Math.sin(t * 3)} />
        </g>
        {[0, 1, 2, 3, 4].slice(0, d).map((i) => <Thonga key={i} x={170 + i * 185} y={1640} s={0.42} r={-8 + i * 4} marks={false} />)}
        {C(t, { look: CAST.sajib, x: 170, y: 1500, s: 0.62, seed: 30, face: "happy", gaze: 1, pose: POSES.hold })}
      </g>
    ),
  };
};
// one day sajib comes early and sees it: mama crushing whole, puffed muri with his fist
const crushShot = (t: number): Shot => {
  const a = L("notbroken") - 3.0;
  const reveal = t > a + 1.4;
  const pause = t > L("notbroken") && t < LE("notbroken") + 0.2;
  return {
    cam: reveal ? { x: 540, y: 960, z: 1 } : { x: 300, y: 1100, z: 1.15 },
    at: reveal ? {} : {},
    world: reveal ? (
      <g>
        <rect x={-300} y={-300} width={1680} height={2520} fill="#f3e3bd" />
        <path d="M60 640 C40 420 520 400 560 640Z" fill="#e2c98f" stroke={INK} strokeWidth={7} />
        {Array.from({ length: 20 }, (_, i) => <ellipse key={i} cx={150 + (i * 37) % 330} cy={560 - ((i * 53) % 90)} rx={18} ry={12} fill="#fff5d8" stroke="#c8a868" strokeWidth={3} />)}
        <Crush x={640} y={980} frame={t * FPS} k={pause ? 0 : 1} skin={CAST.mama.skin} />
        <Thonga x={600} y={1660} s={1.4} full={ramp(t, a + 1.4, LE("chup"))} />
      </g>
    ) : gateWorld({ t, mama: { face: "flat", gaze: 1, bowl: 0, pose: { l: [-40, -150], le: [-120, -200], r: [100, -160], re: [150, -220] } }, kids: [{ look: CAST.sajib, x: 80, face: "smile", gaze: 1 }] }),
    tag: "একদিন, টিফিনের আগেই",
  };
};
// the whisper, and mama's answer, on their faces
const notBroken = (t: number): Shot => {
  const onMama = t > L("chup") - 0.3;
  return {
    cam: onMama ? { x: MX, y: 1000, z: 1.9 } : { x: 120, y: 1030, z: 1.9 },
    at: onMama ? { mama: MAMA_TOP } : { sajib: top(80, YARD, KS) },
    world: gateWorld({
      t,
      mama: { face: "sad", gaze: -0.3, tilt: 8, bowl: 0, pose: { l: [-40, -150], le: [-120, -200], r: [100, -160], re: [150, -220] } },
      kids: [{ look: CAST.sajib, x: 80, face: "shock", gaze: 1, who: "sajib", pose: { l: [-112, -170], r: [80, -300], re: [110, -230] } }],
    }),
  };
};
// back in the city: he opens his eyes; a tear; "a very old debt"; the envelope
const present = (t: number): Shot => {
  const a = LE("chup") + 0.8;
  const envOut = ramp(t, LE("baki") + 0.2, LE("baki") + 0.9);
  return {
    cam: lerpCam({ x: 380, y: 980, z: 2.1 }, { x: 520, y: 1060, z: 1.25 }, ramp(t, L("nibe") - 0.3, L("nibe") + 0.4)),
    at: { seller: top(760, GROUND, 1.05), man: top(360, GROUND, 1.15) },
    world: (
      <g>
        <City frame={t * FPS} />
        <Van x={850} s={0.85} plain />
        {C(t, { look: CAST.seller, x: 760, y: GROUND, s: 1.05, seed: 4, face: "smile", gaze: -1, pose: POSES.hold, who: "seller" })}
        <Bowl x={760} y={GROUND - 210} s={0.38} frame={t * FPS} shake={0.5} smoke={1} />
        {C(t, { look: CAST.man, x: 360, y: GROUND, s: 1.15, seed: 5, face: t < a + 0.6 ? "sleepy" : "sad", gaze: envOut > 0.5 ? 0 : 1, who: "man",
          pose: envOut > 0 ? { l: [-112, -170], r: [60, -300], re: [130, -240] } : POSES.down })}
        {t > a + 0.6 && <path d={`M${360 + 36 * 1.15} ${GROUND - 420 * 1.15 + ramp(t, a + 0.6, a + 2) * 40} q-10 18 0 28 q10 -10 0 -28Z`} fill="#bfe6ff" stroke={INK} strokeWidth={4} />}
        {envOut > 0 && <Envelope x={360 + 60 * 1.15} y={GROUND - 330 * 1.15} s={0.55 * envOut} r={-8} />}
      </g>
    ),
  };
};
// TWENTY YEARS LATER: the same gate; chips, drinks and burgers; under the banyan, nothing but the rusted sign
const later = (t: number): Shot => {
  const a = L("twenty") - 3.4;
  const walk = ramp(t, a + 0.4, a + 2.6);
  const sx = interpolate(walk, [0, 1], [-200, 470]);
  const w1 = W_EMPTY, wg = Wd("twenty", "গেটজুড়ে"), wn = Wd("twenty", "নেই");
  const cams: [number, Cam][] = [[a, { x: 560, y: 1000, z: 0.9 }], [w1 - 0.3, { x: 880, y: 1240, z: 1.5 }], [wg - 0.2, { x: 200, y: 1180, z: 1.3 }], [wn - 0.2, { x: 520, y: 1020, z: 1.8 }]];
  let cam = cams[0][1];
  for (let i = 1; i < cams.length; i++) cam = lerpCam(cam, cams[i][1], ramp(t, cams[i][0], cams[i][0] + 0.7));
  const missing = ramp(t, w1, w1 + 0.8);
  return {
    cam,
    at: {},
    world: (
      <g>
        <SchoolYard frame={t * FPS} later={1} />
        <Grille rust={1} />
        <Stalls x={-40} frame={t * FPS} />
        {KIDS.slice(0, 3).map((look, i) => C(t, { look: { ...look, top: ["#e8504f", "#4f8fd6", "#f6c445"][i] }, x: -60 + i * 260, y: GROUND + 60, s: KS, seed: 40 + i, face: "happy", gaze: 0, pose: i === 1 ? POSES.hold : { l: [-112, -170], r: [60, -300], re: [130, -240] } }))}
        <Banyan x={1000} frame={t * FPS} />
        {missing > 0 && (
          <g opacity={missing} fill="none" stroke="#fff6dc" strokeWidth={8} strokeDasharray="22 16">
            <rect x={930 - 230 * 0.95} y={GROUND - 330 * 0.95} width={460 * 0.95} height={240 * 0.95} rx={16} />
            <circle cx={930 - 130 * 0.95} cy={GROUND - 57} r={57} /><circle cx={930 + 150 * 0.95} cy={GROUND - 57} r={57} />
            <circle cx={MX + 40} cy={GROUND - 428 * MS} r={110} /><path d={`M${MX - 60} ${GROUND - 320 * MS} L${MX - 80} ${GROUND} M${MX + 140} ${GROUND - 320 * MS} L${MX + 160} ${GROUND}`} />
          </g>
        )}
        <RustySign x={880} y={GROUND - 70} s={0.7} glow={ramp(t, w1 + 0.4, w1 + 1.4)} />
        {C(t, { look: CAST.man, x: sx, y: GROUND + 40, s: 1.15, seed: 5, face: t > w1 ? "sad" : "flat", gaze: 1, pose: { l: [-112, -170], r: [60, -300], re: [130, -240] } })}
        <Envelope x={sx + 60 * 1.15} y={GROUND + 40 - 250 * 1.15} s={0.5} r={-8} />
      </g>
    ),
    tag: "২০ বছর পর",
  };
};
const W_EMPTY = Wd("twenty", "খুঁজে");
// he kneels at the roots; the envelope shakes in his hand
const kneel = (t: number): Shot => ({
  cam: { x: 760, y: 1200, z: ramp(t, L("debt") - 1.5, LE("debt"), 1.5, 1.75) },
  at: {},
  world: (
    <g>
      <SchoolYard frame={t * FPS} later={1} />
      <Grille rust={1} />
      <Banyan x={1000} frame={t * FPS} sway={2} />
      <RustySign x={900} y={GROUND - 70} s={0.7} />
      <clipPath id="kneelClip"><rect x={400} y={0} width={600} height={GROUND - 40} /></clipPath>
      <g clipPath="url(#kneelClip)">
        {C(t, { look: CAST.man, x: 640, y: GROUND + 150, s: 1.15, seed: 5, face: t > LE("debt") ? "sleepy" : "sad", gaze: 1, tilt: 8, pose: { l: [-60, -300], le: [-130, -250], r: [60, -300], re: [130, -250] } })}
      </g>
      <Envelope x={640} y={GROUND + 150 - 300 * 1.15 + 10} s={0.55} shake={1} frame={t * FPS} />
      {t > Wd("debt", "শেষবারের") - 0.2 && (
        <g transform={`translate(560 760) scale(${pop(t, Wd("debt", "শেষবারের") - 0.2, 12) * 0.62})`}>
          <clipPath id="memo"><circle r={260} /></clipPath>
          <circle r={278} fill="#fffdf6" stroke={INK} strokeWidth={10} />
          <g clipPath="url(#memo)" filter="url(#sepia)">
            <g transform={`scale(0.62) translate(${-MX + 200} ${-1150})`}>
              {gateWorld({ t, mama: { face: "happy", gaze: -1, pose: { l: [-200, -300], le: [-150, -230], r: [44, -228], re: [132, -220] }, bowl: 0 }, kids: [{ look: CAST.sajib, x: 300, face: "happy", gaze: 1, pose: POSES.hold }], front: <Thonga x={360} y={YARD - 200} s={0.6} /> })}
            </g>
          </g>
        </g>
      )}
      {[0, 1, 2, 3].map((i) => {
        const q = ((t * 0.3 + i / 4) % 1);
        return <ellipse key={i} cx={500 + i * 140 + Math.sin(t + i) * 60} cy={500 + q * 1000} rx={24} ry={12} fill="#5fa34a" stroke={INK} strokeWidth={4} transform={`rotate(${q * 400} ${500 + i * 140} ${500 + q * 1000})`} />;
      })}
    </g>
  ),
});
// the echo: under the banyan, for a moment, the van and mama are there again, laughing
const echoShot = (t: number): Shot => {
  const ghost = ramp(t, L("echo") - 0.8, L("echo") + 0.2) * (1 - ramp(t, LE("echo") + 1.6, L("cta") - 0.3));
  return {
    cam: { x: 760, y: 1100, z: 1.2 },
    at: {},
    world: (
      <g>
        <SchoolYard frame={t * FPS} later={1} />
        <Grille rust={1} />
        <Banyan x={1000} frame={t * FPS} sway={2} />
        <RustySign x={900} y={GROUND - 70} s={0.7} />
        <g opacity={ghost * 0.85} filter="url(#sepia)">
          <Van x={930} s={0.95} />
          {C(t, { look: CAST.mama, x: MX + 60, y: GROUND, s: MS, seed: 2, face: "happy", gaze: -1, pose: { l: [-150, -400], le: [-150, -290], r: [44, -228], re: [132, -220] }, who: "mama" })}
        </g>
        <clipPath id="echoClip"><rect x={-300} y={0} width={1600} height={GROUND - 40} /></clipPath>
        <g clipPath="url(#echoClip)">{C(t, { look: CAST.man, x: 380, y: GROUND + 150, s: 1.15, seed: 5, face: "sleepy", gaze: 1, tilt: -6, pose: POSES.down })}</g>
        {ghost > 0.3 && [0, 1, 2].map((i) => <Sparkle key={i} x={760 + i * 120} y={1000 - i * 90 + Math.sin(t * 3 + i) * 20} s={1 + i * 0.2} c="#ffe9a0" />)}
      </g>
    ),
  };
};
// CTA: warm rays, the bowl in the middle, everyone from the school days around it; a comment being typed
const OUT: [Look, string][] = [[CAST.mama, "#fff1c2"], [CAST.sajib, "#dff3d8"], [CAST.girl, "#fde0e0"], [CAST.bro, "#d7f0f5"], [CAST.sir, "#efe2fb"], [KIDS[0], "#cfe6f7"]];
const ctaShot = (t: number): Shot => {
  const a = L("cta") - 0.3;
  const spots = [[160, 840], [920, 840], [160, 1090], [920, 1090], [160, 1340], [920, 1340]];
  return {
    cam: { x: 540, y: 960, z: 1 },
    at: {},
    world: (
      <g>
        <Sunburst a="#ffb347" b="#ffc76b" frame={t * FPS} cy={1100} />
        <circle cx={540} cy={1150} r={420} fill="#fff1c2" opacity={0.4} />
        <Bowl x={540} y={1260} s={0.95 * (1 + 0.15 * ramp(t, Wd("cta", "গেটের"), Wd("cta", "গেটের") + 0.6))} frame={t * FPS} shake={0.4} smoke={1} />
        <Thonga x={540} y={1060} s={0.6} />
        {[["🍔", 300, 640], ["🍕", 540, 590], ["🍣", 780, 640]].map(([e, x, y], i) => {
          const on = ramp(t, Wd("cta", "দামি") - 0.2 + i * 0.2, Wd("cta", "দামি") + 0.2 + i * 0.2) * (1 - ramp(t, Wd("cta", "গেটের") - 0.2, Wd("cta", "গেটের") + 0.4));
          return on > 0 ? <text key={i} x={x as number} y={y as number} fontSize={130 * on} textAnchor="middle" opacity={on}>{e}</text> : null;
        })}
        {OUT.map(([look, bg], i) => <Avatar key={i} id={`muriOut${i}`} x={spots[i][0]} y={spots[i][1] + Math.sin(t * 1.5 + i) * 10} r={100} look={look} face={i === 4 ? "smile" : "happy"} bg={bg} seed={i} s={pop(t, a + 0.2 + i * 0.2, 11)} />)}
      </g>
    ),
    over: <Comment t={t} />,
  };
};
const Comment: React.FC<{ t: number }> = ({ t }) => {
  const at = Wd("cta", "তাদের") - 0.2;
  if (t < at) return null;
  const chars = Array.from("@বন্ধু, চল ঝালমুড়ি খাই! 🌶️");
  const typed = chars.slice(0, Math.ceil(ramp(t, at + 0.3, at + 2.2) * chars.length)).join("");
  const sent = t > at + 2.5;
  return (
    <div style={{ position: "absolute", left: 90, top: 1650, width: 900, transform: `scale(${pop(t, at, 11)})`, display: "flex", alignItems: "center", gap: 20, background: "#fffdf6", border: `8px solid ${INK}`, borderRadius: 70, padding: "18px 26px 22px 40px", boxShadow: "0 14px 0 #0004" }}>
      <div style={{ flex: 1, fontSize: 52, fontWeight: 700, color: typed ? INK : "#8a8f9c", whiteSpace: "nowrap" }}>{typed || "কমেন্ট লিখুন…"}</div>
      <div style={{ width: 96, height: 96, borderRadius: 48, background: sent ? "#2fb56a" : "#1877f2", color: "#fff", fontSize: 56, display: "flex", alignItems: "center", justifyContent: "center" }}>{sent ? "✓" : "➤"}</div>
    </div>
  );
};

const SHOTS: [number, (t: number) => Shot][] = ([
  [0, hook], [L("roar") - 0.05, roarFlash], [LE("roar") + 0.2, bowlClose], [L("sound") - 0.4, cityMan], [LE("sound") + 0.3, bellShot],
  [LE("sound") + 2.9, gateRush], [L("bro") - 1.3, broShot], [L("shash1") - 0.7, shashShot], [L("kids") - 0.7, crowdShot], [LE("nula") + 0.4, sadKid],
  [L("sir") - 1.8, sirShot], [L("but") - 0.6, sajibShot], [L("ay") - 0.2, ayShot], [L("daily") - 0.3, dailyShot], [L("notbroken") - 3.0, crushShot],
  [L("notbroken") - 0.1, notBroken], [LE("chup") + 0.8, present], [L("twenty") - 3.4, later], [LE("twenty") + 0.6, kneel], [L("echo") - 1.4, echoShot], [L("cta") - 0.3, ctaShot],
] as [number, (t: number) => Shot][]).sort((a, b) => a[0] - b[0]);
// a place/time label shows only the first time we enter that place
const TAG_FIRST: Record<string, number> = {};
for (const [a, make] of SHOTS) {
  const tag = make(a + 0.01).tag;
  if (tag && TAG_FIRST[tag] === undefined) TAG_FIRST[tag] = a;
}

/* ---------- overlay text ---------- */
const outlined = (fill: string, stroke: number): React.CSSProperties => ({ color: fill, WebkitTextStroke: `${stroke}px ${INK}`, paintOrder: "stroke fill", textShadow: "0 10px 0 #0004" });
const COLOR: Record<string, string> = { yellow: "#ffd62e", red: "#ff4a55", white: "#fff", gold: "#ffc45a" };

const Tag: React.FC<{ text: string; s: number }> = ({ text, s }) => (
  <div style={{ position: "absolute", left: 540, top: 300, transform: `translate(-50%,-50%) rotate(-2deg) scale(${s})`, background: "#ffd53d", color: INK, fontSize: 56, fontWeight: 700, padding: "6px 30px 12px", borderRadius: 60, border: `6px solid ${INK}`, whiteSpace: "nowrap", boxShadow: "0 9px 0 #0002" }}>{text}</div>
);
const Bubble: React.FC<{ t: number; line: Line; x: number; y: number }> = ({ t, line, x, y }) => {
  const s = pop(t, line.a, 12);
  const left = Math.min(Math.max(x, 330), 750);
  return (
    <div style={{ position: "absolute", left, top: y, transform: `translate(-50%,-100%) scale(${0.6 + 0.4 * s})`, transformOrigin: "50% 100%" }}>
      <div style={{ background: "#fff", border: `7px solid ${INK}`, borderRadius: 44, padding: "12px 34px 18px", fontSize: 56, lineHeight: 1.25, fontWeight: 700, color: INK, textAlign: "center", width: "max-content", maxWidth: 680 }}>
        {line.words.map((w, i) => <span key={i} style={{ opacity: t >= Number(w[1]) ? 1 : 0.15, color: t >= Number(w[1]) && t < Number(w[2]) ? "#d8323c" : INK }}>{w[0]} </span>)}
      </div>
      <svg width={60} height={46} style={{ position: "absolute", left: `calc(50% + ${x - left}px - 30px)`, top: "calc(100% - 8px)" }}>
        <path d="M4 3 L30 40 L56 3" fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      </svg>
    </div>
  );
};
const BigWords: React.FC<{ t: number; y?: number }> = ({ t, y }) => {
  const w = timing.big.find((b) => t >= b.a && t < b.b) as { text: string; a: number; b: number; c: string; soft: boolean; y?: number } | undefined;
  if (!w) return null;
  const s = pop(t, w.a, w.soft ? 14 : 9);
  const shake = w.soft ? 0 : Math.sin((t - w.a) * 55) * 12 * Math.exp(-(t - w.a) * 6);
  const two = w.text.includes("\n");
  const parts = w.text.split(/(\*[^*]+\*|_[^_]+_)/);
  return (
    <div style={{ position: "absolute", top: y ?? w.y ?? (two ? 500 : 520), left: 10, width: 1060, textAlign: "center", whiteSpace: "pre-line", fontSize: two ? 104 : 116, lineHeight: 1.15, fontWeight: 700,
      transform: `translate(${shake}px, -50%) rotate(-3deg) scale(${w.soft ? interpolate(s, [0, 1], [0.85, 1]) : interpolate(s, [0, 1], [w.text.length > 14 ? 1.2 : 1.5, 1])})`,
      opacity: Math.min(1, (t - w.a) * 14) * (1 - ramp(t, w.b - 0.12, w.b)), ...outlined(COLOR[w.c], 22) }}>
      {parts.map((p, i) => (p.startsWith("*") ? <span key={i} style={outlined("#ffd62e", 22)}>{p.slice(1, -1)}</span> : p.startsWith("_") ? <span key={i} style={outlined("#ff4a55", 22)}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>))}
    </div>
  );
};

export const MuriVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const idx = SHOTS.length - 1 - [...SHOTS].reverse().findIndex(([a]) => t >= a);
  const [a0, make] = SHOTS[idx];
  const shot = make(t);
  const { cam } = shot;
  const line = LN.find((l) => l.who !== "narrator" && t >= l.a && t < l.b + 0.4 && shot.at[l.who]);
  const toScreen = (p: Anchor) => ({ x: 540 + (p.x - cam.x) * cam.z, y: 960 + DROP + (p.y - cam.y) * cam.z - 20 });
  const anchor = line ? toScreen(shot.at[line.who]) : null;
  const sinceCut = t - a0;
  const bigOn = timing.big.some((b) => t >= b.a && t < b.b);
  const lineBig = !!line && timing.big.some((b) => b.a < line.b + 0.4 && b.b > line.a);
  const merged = bigOn && lineBig && !!anchor;
  const tagFrom = shot.tag ? TAG_FIRST[shot.tag] ?? a0 : a0;
  const tagIn = shot.tag && tagFrom === a0 ? pop(t, a0 + 0.05) * (1 - ramp(t, a0 + 2.4, a0 + 2.8)) : 0;
  return (
    <AbsoluteFill style={{ fontFamily: HIND, background: "#f1cf7f" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <SepiaDefs />
        <defs>
          <filter id="soft"><feGaussianBlur stdDeviation="14" /></filter>
          <filter id="softer"><feGaussianBlur stdDeviation="6" /></filter>
        </defs>
        <g filter={shot.blur ? blurOf(shot.blur) : undefined}>
          <g filter={shot.old ? "url(#sepia)" : undefined}>
            <g transform={`translate(540 ${960 + DROP}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>{shot.world}</g>
          </g>
        </g>
      </svg>
      {shot.dim ? <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 30%, #05081a 100%)", opacity: shot.dim * 2 }} /> : null}
      {shot.old && <AbsoluteFill style={{ boxShadow: "inset 0 0 260px #5a3a10a0", border: "26px solid #f3e6c8", outline: "4px solid #8a6a40", outlineOffset: -30 }} />}
      <AbsoluteFill style={{ boxShadow: "inset 0 0 220px #1a1a3040" }} />
      {tagIn > 0 && !bigOn && <Tag text={shot.tag!} s={tagIn} />}
      {line && anchor && !lineBig && <Bubble t={t} line={line} x={anchor.x} y={Math.min(Math.max(anchor.y, 600), 1220)} />}
      {shot.over}
      <BigWords t={t} y={merged && anchor ? Math.max(Math.min(anchor.y - 170, 560), 300) : undefined} />
      {a0 > 0 && sinceCut < 0.1 && <AbsoluteFill style={{ background: "#fff", opacity: 0.6 * (1 - sinceCut / 0.1) }} />}
      <AbsoluteFill style={{ background: "#000", opacity: ramp(t, END - 0.6, END) }} />
      <Audio src={staticFile("muri/mix.wav")} />
    </AbsoluteFill>
  );
};
