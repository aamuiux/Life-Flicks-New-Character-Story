// "নুরু মামার অদ্ভুত ভুল": every afternoon Nuru Mama "mistakenly" makes two cups, and the second one always goes to Sajib,
// the jobless boy in the corner. Nuru Mama and his stall are cloned from the user's earlier Nuru Mama video.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Char, CharProps, INK, Look, Pose, POSES } from "../dorji/chars";
import { Sparkle, Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import { Avatar } from "../bondhu/Video";
import { BigPhone } from "../tipu/set";
import {
  BEHIND, Bench, Biscuit, Bun, Cafe, Cake, Calendar, Counter, FileFolder, FRONT, Kettle, KhataOpen, Newspaper, OldDhaka, Rain, Scissors,
  Shoe, Singara, StallBack, Sweets, TeaGlass, txt,
} from "./set";
import timing from "./timing.json";

const FPS = 60;
export const NURU_FRAMES = timing.total;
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
type Shot = { cam: Cam; at: Record<string, Anchor>; world: React.ReactNode; over?: React.ReactNode; tag?: string; dim?: number; sepia?: boolean; warm?: number; rain?: number };
const lerpCam = (a: Cam, b: Cam, k: number): Cam => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: a.z + (b.z - a.z) * k });
const camSeq = (t: number, keys: [number, Cam][], d = 0.55) => {
  let cam = keys[0][1];
  for (let i = 1; i < keys.length; i++) cam = lerpCam(cam, keys[i][1], ramp(t, keys[i][0], keys[i][0] + d));
  return cam;
};
const top = (x: number, y: number, s: number): Anchor => ({ x, y: y - 560 * s });

/* ---------- cast ---------- */
export const CAST = {
  // cloned from the earlier video: curly black hair, thick mustache, mustard panjabi, striped white gamchha on the shoulder
  nuru: { skin: "#b9784a", hair: "#2a2228", style: "curly", top: "#e9b434", trim: "#c4901f", outfit: "panjabi", legs: "#4a4f63", mustache: true, towel: "#2f9e6a" },
  nuruYoung: { skin: "#b9784a", hair: "#2a2228", style: "curly", top: "#9cc7e8", outfit: "shirt", legs: "#4a4f63" },
  sajib: { skin: "#d39a64", hair: "#1f1c24", style: "wave", top: "#8fb8e0", outfit: "shirt", legs: "#3b4050", fat: 0.92 },
  sajibNew: { skin: "#d39a64", hair: "#1f1c24", style: "wave", top: "#f7f7f2", trim: "#2b5aa8", outfit: "shirt", legs: "#2b2f45", fat: 0.92 },
  rashid: { skin: "#c98b55", hair: "#e6e2da", style: "bald", top: "#a98fd0", trim: "#ece2ff", outfit: "panjabi", legs: "#f2ede0", glasses: true, mustache: true, streaks: true, fat: 1.25 },
  roni: { skin: "#e6ae78", hair: "#1f1c24", style: "short", top: "#f08a3c", outfit: "shirt", legs: "#363c4c", fat: 0.9 },
  father: { skin: "#b97c4a", hair: "#e9e5dc", style: "bald", top: "#f2efe6", outfit: "panjabi", legs: "#4d5f9e", lungi: true, beard: "#f1eee8", cap: "#fbfaf4", mustache: true, streaks: true },
} satisfies Record<string, Look>;
const DAY_SHIRTS = ["#8fb8e0", "#c9a46a", "#a4b0be", "#b7c99a"];

const NX = 540; // Nuru behind the counter
const NS = 1.1;
const RX = 220, OX = 420, SX = 860; // rashid and roni on the bench, sajib at his corner table
const CS = 1.02;
const NURU_TOP = top(NX, BEHIND, NS);
const RASHID_TOP = top(RX, FRONT, CS);
const RONI_TOP = top(OX, FRONT, 0.95);
const SAJIB_TOP = top(SX, FRONT, CS);
const POUR: Pose = { l: [-160, -330], le: [-150, -240], r: [100, -190] }; // kettle up in the left hand
const OFFER_R: Pose = { l: [-112, -170], r: [160, -300], re: [150, -230] }; // holding something out to the right
const HOLD: Pose = { l: [-40, -250], le: [-120, -230], r: [40, -250], re: [120, -230] };
const SIP: Pose = { l: [-112, -170], r: [30, -350], re: [140, -260] };

/** the kettle in Nuru's left hand, tipped, with a stream down to a glass */
const PourKettle: React.FC<{ hx: number; hy: number; on: boolean; gx: number }> = ({ hx, hy, on, gx }) => (
  <g>
    <g transform={`translate(${hx} ${hy}) scale(-1 1)`}><Kettle x={0} y={40} s={0.6} r={on ? 42 : 8} /></g>
    {on && <path d={`M${hx - 100} ${hy + 46} Q${gx + 4} ${hy + 60} ${gx} 1100`} stroke="#b8682e" strokeWidth={9} fill="none" strokeLinecap="round" />}
  </g>
);

/* ---------- the stall: one layout for every stall shot ---------- */
type Person = { look: Look; x: number; y?: number; s?: number; face?: CharProps["face"]; gaze?: number; pose?: Pose; who?: string; tilt?: number; seed?: number; front?: React.ReactNode };
type StallOpts = {
  t: number; night?: number; dusk?: number; flap?: number; noKettle?: boolean;
  nuru?: { face?: CharProps["face"]; gaze?: number; pose?: Pose; hide?: boolean; tilt?: number };
  people?: Person[];
  bench?: boolean; table?: boolean; tableTop?: React.ReactNode;
  onCounter?: React.ReactNode; // drawn on top of the counter, behind the customers
  extra?: React.ReactNode; // drawn last
  glasses?: number;
};
const stallWorld = (o: StallOpts) => {
  const f = o.t * FPS;
  const n = o.nuru ?? {};
  return (
    <g>
      <StallBack frame={f} night={o.night} dusk={o.dusk} flap={o.flap} noKettle={o.noKettle} />
      {!n.hide && C(o.t, { look: CAST.nuru, x: NX, y: BEHIND, s: NS, seed: 1, face: n.face ?? "smile", gaze: n.gaze ?? 0, pose: n.pose ?? POSES.down, who: "nuru", tilt: n.tilt })}
      <Counter night={o.night} glasses={o.glasses ?? 4} />
      {o.onCounter}
      {(o.people ?? []).map((p, i) => <g key={i}>{C(o.t, { look: p.look, x: p.x, y: p.y ?? FRONT, s: p.s ?? CS, seed: p.seed ?? 20 + i, face: p.face ?? "smile", gaze: p.gaze ?? 0, pose: p.pose ?? POSES.down, who: p.who, tilt: p.tilt, front: p.front })}</g>)}
      {o.bench !== false && <Bench x={90} y={1600} w={540} />}
      {o.table && (
        <g>
          <rect x={745} y={1570} width={22} height={170} fill="#7a4a2a" stroke={INK} strokeWidth={5} />
          <rect x={955} y={1570} width={22} height={170} fill="#7a4a2a" stroke={INK} strokeWidth={5} />
          <rect x={720} y={1550} width={280} height={36} rx={8} fill="#b0773f" stroke={INK} strokeWidth={7} />
          {o.tableTop}
        </g>
      )}
      {o.extra}
    </g>
  );
};
const walkX = (t: number, a: number, b: number, x0: number, x1: number) => interpolate(ramp(t, a, b), [0, 1], [x0, x1]);
const bob = (t: number, a: number, b: number) => (t > a && t < b ? -Math.abs(Math.sin(t * 9)) * 14 : 0);
const WaterGlass: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <TeaGlass x={x} y={y} s={s} fill={0.55} tea="#bfe3f7" />;

/* ---------- shots ---------- */

// HOOK: the title from frame 0 over a close-up: two glasses filled, one slid towards the corner
const hook = (t: number): Shot => {
  const hand = { x: NX - 160 * NS, y: BEHIND - 330 * NS };
  const pouring = t < 1.35;
  const gx = t < 0.7 ? 268 : 330;
  const slide = ramp(t, 1.4, 2.2);
  return {
    cam: { x: 420 + 60 * slide, y: 1040, z: 2.05 - 0.15 * slide },
    at: {},
    world: stallWorld({
      t, glasses: 0,
      nuru: { face: "smile", gaze: -1, pose: POUR },
      onCounter: (
        <g>
          <TeaGlass x={268} y={1140} s={0.9} fill={ramp(t, 0.1, 0.65) * 0.8} steam={1} frame={t * FPS} />
          <TeaGlass x={330 + slide * 330} y={1140} s={0.9} fill={ramp(t, 0.75, 1.3) * 0.8} steam={1} frame={t * FPS} />
          <PourKettle hx={hand.x} hy={hand.y} on={pouring && t > 0.08} gx={gx} />
        </g>
      ),
      bench: false,
    }),
    over: <HookTitle t={t} />,
  };
};
const HookTitle: React.FC<{ t: number }> = ({ t }) => {
  const out = ramp(t, LE("B1") + 0.05, LE("B1") + 0.3);
  if (out >= 1) return null;
  const enter = interpolate(pop(t, 0, 10), [0, 1], [1.25, 1]);
  const stick = interpolate(pop(t, 0.25, 8), [0, 1], [1.45, 1]);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 900, transform: `translateY(${-out * 700}px) scale(${enter})`, opacity: 1 - out, transformOrigin: "540px 400px" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 860, background: "linear-gradient(#000a, #0006 70%, transparent)" }} />
      <div style={{ position: "absolute", top: 150, width: 1080, textAlign: "center", fontSize: 120, fontWeight: 700, ...outlined("#fff", 20) }}>নুরু মামার</div>
      <div style={{ position: "absolute", left: 540, top: 430, transform: `translate(-50%,-50%) rotate(-5deg) scale(${stick})` }}>
        <div style={{ background: "#e02f3c", border: `10px solid ${INK}`, borderRadius: 34, padding: "4px 56px 22px", fontSize: 130, fontWeight: 700, color: "#fff", lineHeight: 1.15, boxShadow: "0 14px 0 #0006" }}>অদ্ভুত</div>
      </div>
      <div style={{ position: "absolute", top: 540, width: 1080, textAlign: "center", fontSize: 200, fontWeight: 700, lineHeight: 1, transform: "rotate(-3deg)", ...outlined("#ffd62e", 28) }}>ভুল!</div>
    </div>
  );
};

// V1: the boy in the corner sips; Nuru watches; then "এটা ভুল না!" on rays
const quietCorner = (t: number): Shot => {
  const a = LE("B1") + 0.6;
  return {
    cam: camSeq(t, [[a, { x: 640, y: 1150, z: 1.05 }], [a + 1.0, { x: 700, y: 1250, z: 1.3 }], [Wd("V1", "আর") - 0.2, { x: 800, y: 1330, z: 1.6 }]], 1.6),
    at: {},
    world: stallWorld({
      t, nuru: { face: "smile", gaze: 1 }, table: true, glasses: 3,
      people: [{ look: CAST.sajib, x: SX, face: "flat", gaze: -1, pose: SIP, seed: 30, tilt: -4 }],
      extra: <g><TeaGlass x={SX + 30 * CS} y={FRONT - 350 * CS + 30} s={0.75} fill={0.6} steam={1} frame={t * FPS} /><FileFolder x={800} y={1530} s={0.5} r={-6} /></g>,
    }),
  };
};
const notMistake = (t: number): Shot => ({
  cam: { x: 540, y: 960, z: 1 },
  at: {},
  world: (
    <g>
      <Sunburst a="#f5a93a" b="#ffc65c" frame={t * FPS} cy={1250} />
      {C(t, { look: CAST.nuru, x: 560, y: 2150, s: 2.2, seed: 1, face: "sly", gaze: 1, tilt: -4, pose: { l: [-112, -170], r: [60, -330], re: [150, -250] } })}
      <TeaGlass x={560 + 60 * 2.2} y={2150 - 330 * 2.2 + 50} s={1.6} fill={0.8} steam={1} frame={t * FPS} />
    </g>
  ),
});

// SCENE 1: the 5 o'clock parliament
const BENCH = (t: number, o: { rFace?: CharProps["face"]; rPose?: Pose; rGaze?: number; rTilt?: number; oFace?: CharProps["face"]; oPose?: Pose; oGaze?: number; sajib?: boolean; sFace?: CharProps["face"]; sGaze?: number; sPose?: Pose; sLook?: Look }): Person[] => [
  { look: CAST.rashid, x: RX, face: o.rFace ?? "talk", gaze: o.rGaze ?? 1, pose: o.rPose ?? POSES.down, who: "rashid", seed: 40, tilt: o.rTilt },
  { look: CAST.roni, x: OX, s: 0.95, face: o.oFace ?? "smile", gaze: o.oGaze ?? -1, pose: o.oPose ?? POSES.down, who: "roni", seed: 41 },
  ...(o.sajib === false ? [] : [{ look: o.sLook ?? CAST.sajib, x: SX, face: o.sFace ?? "flat", gaze: o.sGaze ?? -1, pose: o.sPose ?? POSES.down, who: "sajib", seed: 30 } as Person]),
];
const corner = <g><WaterGlass x={900} y={1552} s={0.7} /><FileFolder x={800} y={1530} s={0.5} r={-6} /></g>;
const parliament = (t: number): Shot => {
  const a = LE("V1") + 0.65;
  const quiet = t > LE("B2") + 0.05 && t < L("B3") - 0.1;
  const pour = t > L("B3") + 0.1 && t < L("R3");
  const hand = { x: NX - 160 * NS, y: BEHIND - 330 * NS };
  const rHasCup = t >= Wd("B3", "একটা");
  const rFace: CharProps["face"] = quiet ? "flat" : t < L("R1") ? "smile" : t < L("N1") ? "talk" : t < L("R2") ? "sly" : t < LE("R2") ? "happy" : t < L("B2") ? "smile" : t < LE("B2") ? "shock" : t < L("R3") ? "sly" : "angry";
  const nFace: CharProps["face"] = t < L("B2") ? "smile" : t < LE("B2") ? "sly" : quiet ? "flat" : "happy";
  return {
    cam: camSeq(t, [
      [a, { x: 540, y: 1080, z: 0.92 }],
      [L("V2") + 1.6, { x: 760, y: 1280, z: 1.35 }], // the camera drifts over the silent boy in the corner
      [L("R1") - 0.3, { x: 330, y: 1250, z: 1.35 }],
      [L("B2") - 0.2, { x: 480, y: 1000, z: 1.4 }],
      [LE("B2") + 0.05, { x: 540, y: 1100, z: 0.95 }],
      [L("B3") - 0.15, { x: 400, y: 1080, z: 1.3 }],
      [L("R3") - 0.1, { x: 330, y: 1200, z: 1.4 }],
    ], 0.7),
    at: { rashid: RASHID_TOP, roni: RONI_TOP, nuru: NURU_TOP, sajib: SAJIB_TOP },
    world: stallWorld({
      t, table: true, tableTop: corner,
      nuru: { face: nFace, gaze: quiet ? 0 : pour || rHasCup ? -1 : t < L("B2") ? -1 : 0, pose: pour ? POUR : rHasCup && t < L("R3") ? { l: [-170, -220], le: [-150, -230], r: [112, -170] } : t > L("B2") && t < LE("B2") ? POSES.chest : POSES.down },
      people: BENCH(t, {
        rFace, rGaze: quiet ? 0 : 1, rTilt: quiet ? -10 : 0,
        rPose: t > L("R1") && t < LE("R1") ? POSES.pointR : t > L("R2") && t < LE("R2") ? POSES.chest : rHasCup ? { l: [-112, -170], r: [60, -270], re: [140, -220] } : POSES.down,
        oFace: quiet ? "flat" : t > L("N1") && t < LE("N1") ? "sly" : "smile", oGaze: quiet ? 1 : -1,
        oPose: quiet ? { l: [-40, -280], le: [-120, -230], r: [40, -280], re: [120, -230] } : POSES.down,
      }),
      onCounter: pour ? <g><TeaGlass x={268} y={1140} s={0.9} fill={ramp(t, L("B3") + 0.2, L("B3") + 0.9) * 0.8} /><TeaGlass x={330} y={1140} s={0.9} fill={ramp(t, L("B3") + 1.0, L("B3") + 1.6) * 0.8} /><PourKettle hx={hand.x} hy={hand.y} on gx={t < L("B3") + 0.95 ? 268 : 330} /></g> : null,
      extra: (
        <g>
          {quiet && <BigPhone x={OX} y={FRONT - 290 * 0.95} s={0.18} screen="off" frame={t * FPS} />}
          {quiet && <text x={RX + 60} y={RASHID_TOP.y - 30} {...txt(60, "#5a5f70")}>♪</text>}
          {rHasCup && <TeaGlass x={RX + 60 * CS} y={FRONT - 270 * CS + 40} s={0.7} fill={0.8} steam={1} frame={t * FPS} />}
          {rHasCup && t < L("R3") && <TeaGlass x={NX - 170 * NS} y={BEHIND - 220 * NS + 40} s={0.7} fill={0.8} />}
          {t > LE("R3") - 0.3 && <Biscuit x={RX + 30 * CS} y={FRONT - 300 * CS} s={0.6} r={-30} />}
        </g>
      ),
    }),
    tag: "বিকেল ৫টা",
  };
};
// the biscuit, slow motion: half of it breaks off and sinks
const biscuitDrop = (t: number): Shot => {
  const a = LE("R3") + 0.1;
  const dip = ramp(t, a + 0.1, a + 0.6);
  const sink = ramp(t, a + 0.65, a + 1.5);
  return {
    cam: { x: 540, y: 1000, z: 1 + 0.06 * ramp(t, a, a + 2) },
    at: {},
    world: (
      <g>
        <rect x={-400} y={-400} width={1880} height={2800} fill="#f3e3bd" />
        <circle cx={540} cy={1000} r={620} fill="#fff6dc" />
        <rect x={-400} y={1300} width={1880} height={1200} fill="#c8954f" />
        <TeaGlass x={540} y={1360} s={5} fill={0.78} steam={1} frame={t * FPS} />
        <g clipPath="url(#cupTop)">
          <Biscuit x={500 - 30 * sink} y={720 + dip * 250 + sink * 230} s={3} r={-70 + sink * 40} half />
        </g>
        <clipPath id="cupTop"><rect x={-400} y={-400} width={1880} height={1400 + 100} /></clipPath>
        {sink < 0.6 && <Biscuit x={560} y={540 + dip * 250 - sink * 120} s={3} r={-70} half />}
        {sink > 0.5 && [0, 1, 2].map((i) => <circle key={i} cx={470 + i * 50} cy={1050 - sink * 30 - i * 14} r={14 - i * 3} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - sink * 0.5} />)}
      </g>
    ),
  };
};
// "আরেকটা বিস্কুট দাও।" then the factory joke
const biscuitAfter = (t: number): Shot => {
  const joke = t >= Wd("B4", "তা") - 0.15;
  if (joke)
    return {
      cam: { x: 540, y: 960, z: 1 },
      at: {},
      world: (
        <g>
          <Sunburst a="#f5a93a" b="#ffc65c" frame={t * FPS} cy={1300} />
          {/* a factory built of soggy biscuits */}
          <g transform="translate(560 1180)">
            {Array.from({ length: 10 }, (_, i) => <Biscuit key={i} x={-180 + (i % 4) * 120} y={-Math.floor(i / 4) * 54} s={1.05} />)}
            <rect x={160} y={-330} width={60} height={200} fill="#c9a46a" stroke={INK} strokeWidth={6} />
            {[0, 1, 2].map((i) => <circle key={i} cx={190 + i * 22} cy={-370 - i * 50 - ((t * 60) % 30)} r={26 + i * 8} fill="#fff" opacity={0.85} stroke={INK} strokeWidth={4} />)}
          </g>
          {C(t, { look: CAST.nuru, x: 820, y: 2140, s: 1.9, seed: 1, face: "happy", gaze: -1, pose: POSES.pointL, who: "nuru", tilt: 4 })}
          {C(t, { look: CAST.rashid, x: 220, y: 2140, s: 1.7, seed: 40, face: "shock", gaze: 1, tilt: -6 })}
        </g>
      ),
    };
  return {
    cam: camSeq(t, [[L("R4") - 0.15, { x: 300, y: 1260, z: 1.55 }], [L("B4") - 0.1, { x: 480, y: 1020, z: 1.35 }]]),
    at: { rashid: RASHID_TOP, nuru: NURU_TOP },
    world: stallWorld({
      t, table: true, tableTop: corner,
      nuru: { face: t < L("B4") ? "flat" : "talk", gaze: -1 },
      people: BENCH(t, { rFace: "sad", rGaze: 1, rPose: { l: [-112, -170], r: [60, -270], re: [140, -220] } }),
      extra: <TeaGlass x={RX + 60 * CS} y={FRONT - 270 * CS + 40} s={0.7} fill={0.8} />,
    }),
  };
};

// SCENE 2: the boy in the corner
const askSajib = (t: number): Shot => ({
  cam: camSeq(t, [[L("R5") - 0.4, { x: 380, y: 1200, z: 1.2 }], [L("S1") - 0.15, { x: 820, y: 1280, z: 1.5 }]], 0.6),
  at: { rashid: RASHID_TOP, sajib: SAJIB_TOP },
  world: stallWorld({
    t, table: true, tableTop: corner,
    nuru: { face: "smile", gaze: 1 },
    people: BENCH(t, { rFace: "smile", rGaze: 1, rPose: POSES.pointR, sFace: t < L("S1") ? "flat" : "sheepish", sGaze: -1 }),
  }),
});
// "সজীব। মাস্টার্স পাশ। চার বছর ধরে চাকরি খুঁজছে।": the certificate photocopy, then the shoe
const insertCert = (t: number): Shot => {
  const shoe = t > Wd("V3", "চার") - 0.2;
  return {
    cam: { x: 540, y: 1000, z: 1 + 0.05 * ramp(t, L("V3"), LE("V3")) },
    at: {},
    world: shoe ? (
      <g>
        <rect x={-400} y={-400} width={1880} height={2800} fill="#c9c0b0" />
        <rect x={-400} y={1350} width={1880} height={1100} fill="#a69c8d" />
        <Shoe x={540} y={1380} s={1.6} flap={Math.abs(Math.sin(t * 5))} />
      </g>
    ) : (
      <g>
        <rect x={-400} y={-400} width={1880} height={2800} fill="#b0773f" />
        <FileFolder x={540} y={1060} s={1.6} r={-3} open />
      </g>
    ),
  };
};
const waterAndCall = (t: number): Shot => {
  const ring = t > LE("S2") + 0.1 && t < L("S3") - 0.05;
  if (ring)
    return {
      cam: { x: 540, y: 1000, z: 1 },
      at: {},
      world: (
        <g>
          <rect x={-400} y={-400} width={1880} height={2800} fill="#b0773f" />
          <BigPhone x={540 + Math.sin(t * 60) * 6} y={1000} s={1.4} screen="off" frame={t * FPS} inner={
            <g fontFamily={HIND} fontWeight={700} textAnchor="middle">
              <rect x={-150} y={-300} width={300} height={600} fill="#1f2a44" />
              <circle cx={0} cy={-90} r={100 + 14 * Math.abs(Math.sin(t * 6))} fill="#2fb56a" opacity={0.25} />
              <circle cx={0} cy={-90} r={80} fill="#fff1c2" stroke={INK} strokeWidth={5} />
              <text x={0} y={-60} fontSize={80}>👩</text>
              <text x={0} y={90} fontSize={90} fill="#fff">মা</text>
              <circle cx={-70} cy={220} r={40} fill="#e8333f" /><circle cx={70} cy={220} r={40} fill="#2fb56a" />
            </g>} />
        </g>
      ),
    };
  return {
    cam: camSeq(t, [[L("B5") - 0.3, { x: 560, y: 1050, z: 1.35 }], [L("S2") - 0.15, { x: 820, y: 1280, z: 1.5 }]], 0.5),
    at: { nuru: NURU_TOP, sajib: SAJIB_TOP },
    world: stallWorld({
      t, table: true, tableTop: <FileFolder x={800} y={1530} s={0.5} r={-6} />,
      nuru: { face: "smile", gaze: 1, pose: { l: [-112, -170], r: [80, -300], re: [150, -230] } },
      people: [{ look: CAST.sajib, x: SX, face: t < L("S2") ? "flat" : "sheepish", gaze: -1, pose: SIP, who: "sajib", seed: 30 }],
      extra: <WaterGlass x={SX + 30 * CS} y={FRONT - 350 * CS + 30} s={0.75} />,
      bench: true,
    }),
  };
};
// the call: a forced smile; "দুপুরে ভাত খাইছি" over a table with only water on it
const callMother = (t: number): Shot => {
  const lie = t > Wd("S3", "দুপুরে") - 0.15;
  const phone: Pose = { l: [-112, -170], r: [96, -400], re: [150, -290] };
  if (lie)
    return {
      cam: { x: 860, y: 1500, z: 2.2 + 0.1 * ramp(t, Wd("S3", "দুপুরে"), LE("S3")) },
      at: {},
      world: stallWorld({
        t, table: true, tableTop: <g><WaterGlass x={860} y={1552} s={0.9} /><FileFolder x={780} y={1530} s={0.45} r={-6} /></g>,
        nuru: { face: "sad", gaze: 1 },
        people: [{ look: CAST.sajib, x: SX, face: "smile", gaze: 0, pose: phone, seed: 30 }],
      }),
    };
  return {
    cam: camSeq(t, [[L("S3") - 0.2, { x: 760, y: 1200, z: 1.25 }], [L("S3") + 2.4, { x: 700, y: 1150, z: 1.15 }]], 1.2),
    at: { sajib: SAJIB_TOP },
    world: stallWorld({
      t, table: true, tableTop: <WaterGlass x={900} y={1552} s={0.7} />,
      nuru: { face: t < L("S3") + 2.2 ? "smile" : "sad", gaze: 1, pose: POSES.down },
      people: [{ look: CAST.sajib, x: SX, face: "smile", gaze: -1, pose: phone, who: "sajib", seed: 30, tilt: 4 }],
      extra: <BigPhone x={SX + 96 * CS} y={FRONT - 420 * CS} s={0.17} r={10} screen="off" frame={t * FPS} />,
    }),
  };
};
// the pour that doesn't stop: the glass overflows while Nuru stares at the corner
const overflow = (t: number): Shot => {
  const a = LE("S3") + 0.1;
  const hand = { x: NX - 160 * NS, y: BEHIND - 330 * NS };
  const spill = ramp(t, a + 0.3, a + 1.3);
  return {
    cam: { x: 420, y: 1000, z: 1.75 },
    at: {},
    world: stallWorld({
      t, glasses: 0,
      nuru: { face: "sad", gaze: 1, pose: POUR },
      onCounter: (
        <g>
          <TeaGlass x={268} y={1140} s={0.9} fill={1} />
          <path d={`M240 1086 Q230 ${1110} 236 1136 L${236 - spill * 120} 1142 L270 1142Z`} fill="#b8682e" opacity={0.9} />
          <ellipse cx={268 - spill * 60} cy={1146} rx={40 + spill * 90} ry={8} fill="#b8682e" />
          <PourKettle hx={hand.x} hy={hand.y} on gx={268} />
        </g>
      ),
    }),
  };
};

// SCENE 3: next day, mistake no. 1
const mistakeOne = (t: number): Shot => {
  const a = LE("S3") + 1.45;
  const give = t > L("B6") - 0.3;
  const wink = t > LE("R6") + 0.05;
  const push = ramp(t, LE("R6") + 0.6, LE("R6") + 1.6);
  return {
    cam: camSeq(t, [
      [a, { x: 540, y: 1080, z: 0.92 }],
      [L("B6") - 0.3, { x: 700, y: 1150, z: 1.25 }],
      [L("R6") - 0.15, { x: 330, y: 1220, z: 1.35 }],
      [LE("R6") + 0.05, { x: 480, y: 1150, z: 1.05 }],
    ], 0.6),
    at: { nuru: NURU_TOP, rashid: RASHID_TOP },
    world: stallWorld({
      t, table: true,
      tableTop: <g>{give && <><TeaGlass x={880} y={1552} s={0.75} fill={0.8} steam={1} frame={t * FPS} /><Bun x={800} y={1550} s={0.6} /></>}{push > 0 && <Biscuit x={720 + push * 60} y={1538} s={0.55} />}</g>,
      nuru: { face: wink ? "sly" : "smile", gaze: wink ? -1 : 1, pose: give && t < L("R6") ? OFFER_R : POSES.down },
      people: BENCH(t, {
        rFace: t < L("R6") ? "smile" : t < LE("R6") ? "angry" : wink && push < 0.1 ? "shock" : "sheepish", rGaze: 1,
        rPose: t > L("R6") && t < LE("R6") ? POSES.shrug : push > 0 && push < 1 ? POSES.pointR : POSES.down,
        sFace: give ? "shock" : "flat", sGaze: -1,
      }),
    }),
    tag: "পরদিন",
  };
};
// montage: a different snack every day, a new stamp each time
const SNACKS = [(x: number, y: number) => <Singara x={x} y={y} s={0.7} />, (x: number, y: number) => <Cake x={x} y={y} s={0.7} />, (x: number, y: number) => <Bun x={x} y={y} s={0.6} />, (x: number, y: number) => <Biscuit x={x} y={y - 10} s={0.7} />];
const montage = (t: number): Shot => {
  const i = Math.max(0, Math.min(3, Math.floor((t - (L("V4") - 0.2)) / 1.0)));
  const look = { ...CAST.sajib, top: DAY_SHIRTS[i] };
  return {
    cam: { x: 760 - i * 20, y: 1300, z: 1.45 + (i % 2) * 0.1 },
    at: {},
    world: stallWorld({
      t, table: true,
      tableTop: <g><TeaGlass x={900} y={1552} s={0.75} fill={0.8} steam={1} frame={t * FPS} />{SNACKS[i](800, 1550)}</g>,
      nuru: { face: "happy", gaze: 1, pose: OFFER_R },
      people: [{ look, x: SX, face: i % 2 ? "happy" : "sheepish", gaze: -1, seed: 30 + i }],
      dusk: i % 2,
    }),
  };
};
// night: the flap half down; scissors through the newspapers, then the clippings in the khata
const nightWork = (t: number): Shot => {
  const book = t > Wd("V5", "বাকির") - 0.3;
  if (book)
    return {
      cam: { x: 540, y: 1000, z: 1.05 + 0.05 * ramp(t, Wd("V5", "বাকির"), LE("V5") + 0.4) },
      at: {},
      world: (
        <g>
          <rect x={-400} y={-400} width={1880} height={2800} fill="#3b2a24" />
          <circle cx={540} cy={900} r={700} fill="#ffe7a0" opacity={0.2} />
          <KhataOpen x={540} y={1040} s={1.15} r={-2} page="ads" ads={Math.floor(ramp(t, Wd("V5", "বাকির"), LE("V5")) * 5) + 1} />
        </g>
      ),
    };
  const cut = Math.floor(ramp(t, L("V5") + 0.8, L("V5") + 2.8) * 4);
  return {
    cam: { x: 520, y: 1050, z: 1.35 },
    at: {},
    world: stallWorld({
      t, night: 1, flap: 0.3, noKettle: true, glasses: 0,
      nuru: { face: "flat", gaze: 0, pose: { l: [-80, -210], le: [-150, -200], r: [90, -220], re: [150, -200] } },
      onCounter: (
        <g>
          <Newspaper x={500} y={1120} s={0.45} r={-4} cut={cut} />
          <Scissors x={640} y={1150} s={0.7} r={-30} open={Math.abs(Math.sin(t * 11))} />
          <Newspaper x={300} y={1130} s={0.3} r={8} cut={4} />
        </g>
      ),
      bench: false,
    }),
  };
};

// SCENE 4: the rainy night
const SB = 420; // the bench in the rain
const rainBench = (t: number): Shot => {
  const a = LE("V5") + 0.55;
  const mx = walkX(t, LE("S4") + 0.1, L("B7") - 0.25, 1250, 700);
  const dad = t > Wd("S4", "আব্বা") - 0.2;
  return {
    cam: camSeq(t, [
      [a, { x: 540, y: 1150, z: 0.95 }],
      [L("S4") - 0.2, { x: 480, y: 1300, z: 1.35 }],
      [LE("S4") + 0.1, { x: 560, y: 1250, z: 1.15 }],
      [L("S5") - 0.1, { x: 500, y: 1300, z: 1.4 }],
    ], 0.8),
    at: { sajib: top(SB, FRONT, CS), nuru: top(mx, FRONT, CS) },
    world: (
      <g>
        {stallWorld({ t, night: 1, flap: 0.55, noKettle: true, glasses: 0, nuru: { hide: true }, bench: false })}
        {C(t, { look: CAST.sajib, x: SB, s: CS, y: FRONT, seed: 30, face: t < L("S5") ? "sad" : "shock", gaze: t < L("B7") ? 0 : 1, pose: HOLD, who: "sajib", tilt: t < L("B7") ? 6 : 0,
          front: <FileFolder x={0} y={-250} s={0.75} wet /> })}
        {t > LE("S4") && C(t, { look: CAST.nuru, x: mx, y: FRONT + bob(t, LE("S4") + 0.1, L("B7") - 0.25), s: CS, seed: 1, face: t < L("B7") ? "sad" : "smile", gaze: -1, pose: POSES.down, who: "nuru" })}
        <Bench x={200} y={1600} w={680} />
        {dad && t < LE("S4") + 0.4 && (
          <g transform={`translate(780 820) scale(${pop(t, Wd("S4", "আব্বা") - 0.2, 12)})`}>
            {[[0, 0, 170], [-130, 40, 110], [130, 40, 110], [-60, -110, 110], [70, -110, 110]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#fffdf6" stroke={INK} strokeWidth={7} />)}
            {[[0, 0, 165], [-130, 40, 104], [130, 40, 104], [-60, -110, 104], [70, -110, 104]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#fffdf6" />)}
            <circle cx={-260} cy={230} r={26} fill="#fffdf6" stroke={INK} strokeWidth={6} /><circle cx={-310} cy={290} r={16} fill="#fffdf6" stroke={INK} strokeWidth={5} />
            <Avatar id="dadThink" x={-70} y={-10} r={95} look={CAST.father} face="sad" bg="#e8f2d8" />
            <g transform="translate(120 40)">
              <rect x={-80} y={-20} width={160} height={90} fill="#7fc95a" stroke={INK} strokeWidth={5} />
              {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-66 + i * 26} 60 v-50`} stroke="#3f8a2a" strokeWidth={5} />)}
              <path d="M40 -20 V-110" stroke="#7a4a2a" strokeWidth={8} />
              <rect x={-10} y={-150} width={110} height={56} rx={6} fill="#fffdf6" stroke={INK} strokeWidth={5} />
              <text x={45} y={-110} {...txt(30, "#d8323c")}>বিক্রি</text>
            </g>
          </g>
        )}
      </g>
    ),
    tag: "৪৭তম দিন, রাত",
    rain: 1,
  };
};
// 1990: young Nuru with a file, three years of closed doors, then the kettle
const flashback = (t: number): Shot => {
  const yrs = t > Wd("B8", "তিন") - 0.15;
  const kettle = t > Wd("B8", "তারপর") - 0.15;
  if (kettle)
    return {
      cam: { x: 540, y: 1100, z: 1.2 },
      at: {},
      world: (
        <g>
          <OldDhaka />
          {C(t, { look: CAST.nuruYoung, x: 540, y: 1800, s: 1.3, seed: 1, face: "happy", gaze: 0, pose: { l: [-70, -240], le: [-150, -220], r: [70, -240], re: [150, -220] } })}
          <Kettle x={540} y={1800 - 150 * 1.3} s={0.85} shine />
        </g>
      ),
      sepia: true,
    };
  if (yrs) {
    const y = ["১৯৯০", "১৯৯১", "১৯৯২", "১৯৯৩"][Math.min(3, Math.floor(ramp(t, Wd("B8", "তিন"), Wd("B8", "তারপর") - 0.3) * 4))];
    return {
      cam: { x: 540, y: 1100, z: 1.05 },
      at: {},
      world: (
        <g>
          <OldDhaka />
          {C(t, { look: CAST.nuruYoung, x: walkX(t, Wd("B8", "তিন"), Wd("B8", "তারপর"), 250, 820), y: 1820 + bob(t, Wd("B8", "তিন"), Wd("B8", "তারপর")), s: 1.15, seed: 1, face: "sad", gaze: 1, tilt: 6, pose: { l: [-112, -170], r: [80, -230], re: [140, -200] }, front: <FileFolder x={80} y={-200} s={0.5} /> })}
          <Calendar x={540} y={700} s={1.2} year={y} />
        </g>
      ),
      sepia: true,
    };
  }
  return {
    cam: lerpCam({ x: 540, y: 1150, z: 1.0 }, { x: 540, y: 1250, z: 1.15 }, ramp(t, L("B8"), Wd("B8", "তিন"))),
    at: {},
    world: (
      <g>
        <OldDhaka />
        {C(t, { look: CAST.nuruYoung, x: walkX(t, L("B8") - 0.4, L("B8") + 1.5, 120, 380), y: 1820, s: 1.2, seed: 1, face: "happy", gaze: 1, pose: { l: [-112, -170], r: [80, -230], re: [140, -200] }, front: <FileFolder x={80} y={-200} s={0.5} /> })}
      </g>
    ),
    tag: "১৯৯০",
    sepia: true,
  };
};
// back on the bench: "আমি হারি নাই, রাস্তা বদলাইছি… কিন্তু তুই এখনই রাস্তা বদলাইস না।"
const benchTalk = (t: number): Shot => {
  const point = t > Wd("B8", "কিন্তু") - 0.1;
  return {
    cam: camSeq(t, [[Wd("B8", "আমি") - 0.15, { x: 560, y: 1250, z: 1.2 }], [Wd("B8", "কিন্তু") - 0.1, { x: 540, y: 1280, z: 1.45 }]], 0.8),
    at: { nuru: top(700, FRONT, CS), sajib: top(SB, FRONT, CS) },
    world: (
      <g>
        {stallWorld({ t, night: 1, flap: 0.55, noKettle: true, glasses: 0, nuru: { hide: true }, bench: false })}
        {C(t, { look: CAST.sajib, x: SB, s: CS, y: FRONT, seed: 30, face: point ? "sad" : "flat", gaze: 1, pose: HOLD, front: <FileFolder x={0} y={-250} s={0.75} wet /> })}
        {C(t, { look: CAST.nuru, x: 700, y: FRONT, s: CS, seed: 1, face: point ? "talk" : "smile", gaze: -1, pose: point ? POSES.pointL : { l: [-190, -320], le: [-150, -250], r: [112, -170] }, who: "nuru" })}
        <Bench x={200} y={1600} w={680} />
      </g>
    ),
    rain: 1,
  };
};
// the khata, opened: job ads, one circled in red
const khataGift = (t: number): Shot => ({
  cam: { x: 540, y: 1000, z: 1.05 },
  at: {},
  world: (
    <g>
      <rect x={-400} y={-400} width={1880} height={2800} fill="#2c3260" />
      <circle cx={540} cy={900} r={700} fill="#ffe7a0" opacity={0.16} />
      <KhataOpen x={540} y={1040} s={1.15} r={2} page="ads" ads={6} circle={ramp(t, L("B9") + 0.1, L("B9") + 1.0)} />
      {[[-20, 0], [1080, 300]].map(([hx, hy], i) => <circle key={i} cx={hx} cy={1300 + hy * 0} r={0} />)}
    </g>
  ),
  rain: 0.6,
});

// SCENE 5: a month later
const monthLater = (t: number): Shot => {
  const a = LE("B9") + 0.55;
  const sx = walkX(t, a + 0.4, L("S6") - 0.3, 1250, SX - 40);
  const laughing = t > L("R7") - 0.2 && t < L("S7");
  return {
    cam: camSeq(t, [
      [a, { x: 540, y: 1080, z: 0.92 }],
      [L("R7") - 0.2, { x: 360, y: 1150, z: 1.15 }],
      [L("S7") - 0.2, { x: 680, y: 1100, z: 1.2 }],
    ], 0.6),
    at: { rashid: RASHID_TOP, sajib: top(sx, FRONT, CS), nuru: NURU_TOP },
    world: stallWorld({
      t,
      nuru: { face: laughing ? "happy" : "smile", gaze: 1, tilt: laughing ? Math.sin(t * 9) * 4 : 0 },
      people: [
        { look: CAST.rashid, x: RX, face: laughing ? "happy" : "smile", gaze: 1, who: "rashid", seed: 40, tilt: laughing ? Math.sin(t * 10) * 6 : 0, pose: laughing ? POSES.chest : POSES.down },
        { look: CAST.roni, x: OX, s: 0.95, face: laughing ? "happy" : "smile", gaze: 1, who: "roni", seed: 41, tilt: laughing ? Math.sin(t * 9 + 1) * 6 : 0 },
        { look: CAST.sajibNew, x: sx, y: FRONT + bob(t, a + 0.4, L("S6") - 0.3), face: t > L("S7") ? "smile" : "happy", gaze: -1, who: "sajib", seed: 30, pose: t < L("S7") ? HOLD : POSES.down, front: t < L("S7") ? <Sweets x={0} y={-240} s={0.9} /> : undefined },
      ],
    }),
    tag: "এক মাস পর",
  };
};
const salary = (t: number): Shot => ({
  cam: { x: 540, y: 960, z: 1 },
  at: {},
  world: (
    <g>
      <Sunburst a="#f5a93a" b="#ffc65c" frame={t * FPS} cy={1300} />
      {C(t, { look: CAST.sajibNew, x: 540, y: 2100, s: 1.9, seed: 30, face: "happy", gaze: 0, pose: POSES.raise, who: "sajib" })}
      <Sweets x={540 - 168 * 1.9} y={2100 - 440 * 1.9} s={1.1} />
      {[0, 1, 2, 3].map((i) => <Sparkle key={i} x={200 + i * 230} y={760 - (i % 2) * 90} s={1.3 * pop(t, L("S6") + 0.1 + i * 0.08, 9)} />)}
    </g>
  ),
});
// his page in the khata: empty
const emptyPage = (t: number): Shot => ({
  cam: { x: 540 + 140 * ramp(t, LE("S7") + 0.3, LE("S7") + 1.4), y: 1000, z: 1.05 + 0.3 * ramp(t, LE("S7") + 0.3, LE("S7") + 1.4) },
  at: {},
  world: (
    <g>
      <rect x={-400} y={-400} width={1880} height={2800} fill="#c8954f" />
      <KhataOpen x={540} y={1040} s={1.15} page="sajib" />
    </g>
  ),
});
// two glasses, on purpose this time; then side by side on the bench
const together = (t: number): Shot => {
  const sit = t > Wd("B11", "এতদিন") - 0.15;
  const hand = { x: NX - 160 * NS, y: BEHIND - 330 * NS };
  if (!sit)
    return {
      cam: camSeq(t, [[L("S8") - 0.5, { x: 500, y: 1060, z: 1.3 }], [L("B11") - 0.1, { x: 470, y: 1000, z: 1.55 }]], 0.6),
      at: { sajib: SAJIB_TOP, nuru: NURU_TOP },
      world: stallWorld({
        t, glasses: 0,
        nuru: { face: t < L("B11") ? "smile" : "happy", gaze: t < L("B11") ? 1 : 0, pose: POUR },
        onCounter: <g><TeaGlass x={268} y={1140} s={0.9} fill={ramp(t, L("S8") - 0.1, L("S8") + 0.5) * 0.8} steam={1} frame={t * FPS} /><TeaGlass x={330} y={1140} s={0.9} fill={ramp(t, L("S8") + 0.6, L("S8") + 1.1) * 0.8} steam={1} frame={t * FPS} /><PourKettle hx={hand.x} hy={hand.y} on={t < L("S8") + 1.15} gx={t < L("S8") + 0.55 ? 268 : 330} /></g>,
        people: [{ look: CAST.sajibNew, x: SX, face: "sly", gaze: -1, who: "sajib", seed: 30 }],
      }),
    };
  const s0 = Wd("B11", "এতদিন") - 0.15;
  const dunk = ramp(t, LE("B11") + 0.3, LE("B11") + 0.9);
  return {
    cam: lerpCam({ x: 500, y: 1300, z: 1.3 }, { x: 480, y: 1280, z: 1.1 }, ramp(t, s0, LE("B11") + 1.2)),
    at: { nuru: top(640, FRONT, CS) },
    world: stallWorld({
      t, nuru: { hide: true }, glasses: 4,
      people: [
        { look: CAST.rashid, x: 180, face: dunk > 0.6 ? "shock" : "smile", gaze: 1, seed: 40, pose: { l: [-112, -170], r: [60, -270], re: [140, -220] } },
        { look: CAST.sajibNew, x: 440, face: "happy", gaze: 1, seed: 30, pose: SIP },
        { look: CAST.nuru, x: 640, face: "happy", gaze: -1, seed: 1, who: "nuru", pose: { l: [-30, -350], le: [-140, -260], r: [112, -170] } },
      ],
      extra: (
        <g>
          <TeaGlass x={440 + 30 * CS} y={FRONT - 350 * CS + 30} s={0.7} fill={0.7} steam={1} frame={t * FPS} />
          <TeaGlass x={640 - 30 * CS} y={FRONT - 350 * CS + 30} s={0.7} fill={0.7} steam={1} frame={t * FPS} />
          <TeaGlass x={180 + 60 * CS} y={FRONT - 270 * CS + 40} s={0.7} fill={0.8} />
          {dunk < 0.7 && <Biscuit x={180 + 60 * CS} y={FRONT - 270 * CS - 20 + dunk * 40} s={0.55} r={-70} half={dunk > 0.4} />}
        </g>
      ),
    }),
  };
};
// "ক্যাফেতে বসতে টাকা লাগে। টংয়ে বসতে লাগে শুধু একটু জায়গা। আর কখনো কখনো…"
const closing = (t: number): Shot => {
  const tong = t > Wd("V6", "টংয়ে") - 0.15;
  const close = t > Wd("V6", "আর") - 0.15;
  if (!tong) return { cam: { x: 540, y: 1050, z: 1 + 0.05 * ramp(t, L("V6"), Wd("V6", "টংয়ে")) }, at: {}, world: <Cafe /> };
  return {
    cam: close ? lerpCam({ x: 440, y: 1260, z: 1.35 }, { x: 440, y: 1240, z: 1.55 }, ramp(t, Wd("V6", "আর"), LE("V6") + 1)) : { x: 540, y: 1150, z: 0.95 },
    at: {},
    world: stallWorld({
      t, dusk: 1, nuru: { hide: true }, glasses: 4,
      people: [
        { look: CAST.sajibNew, x: 340, face: "happy", gaze: 1, seed: 30, pose: SIP },
        { look: CAST.nuru, x: 540, face: "happy", gaze: -1, seed: 1, pose: { l: [-30, -350], le: [-140, -260], r: [112, -170] } },
      ],
      extra: (
        <g>
          <TeaGlass x={340 + 30 * CS} y={FRONT - 350 * CS + 30} s={0.7} fill={0.6} steam={1} frame={t * FPS} />
          <TeaGlass x={540 - 30 * CS} y={FRONT - 350 * CS + 30} s={0.7} fill={0.6} steam={1} frame={t * FPS} />
        </g>
      ),
    }),
    warm: close ? ramp(t, Wd("V6", "আর"), Wd("V6", "আর") + 1.2) : 0.3,
  };
};
// CTA: share it with the friend who is still looking
const OUT: [Look, string][] = [[CAST.nuru, "#fff1c2"], [CAST.sajibNew, "#d7f0f5"], [CAST.rashid, "#f3defa"], [CAST.roni, "#ffe2c4"]];
const cta = (t: number): Shot => {
  const a = L("V7") - 0.4;
  const spots = [[170, 900], [910, 900], [170, 1260], [910, 1260]];
  return {
    cam: { x: 540, y: 960, z: 1 },
    at: {},
    world: (
      <g>
        <Sunburst a="#f5a93a" b="#ffc65c" frame={t * FPS} cy={1100} />
        <circle cx={540} cy={1100} r={380} fill="#fff1c2" opacity={0.45} />
        <BigPhone x={540} y={1110} s={0.78} screen="off" frame={t * FPS} inner={
          <g fontFamily={HIND} fontWeight={700} textAnchor="middle">
            <rect x={-150} y={-300} width={300} height={600} fill="#f4f7fb" />
            <text x={0} y={-230} fontSize={40} fill={INK}>শেয়ার করুন</text>
            <Avatar id="ctaFriend" x={0} y={-80} r={92} look={CAST.sajib} face="sad" bg="#d7f0f5" />
            <text x={0} y={70} fontSize={40} fill={INK}>চাকরি খোঁজা বন্ধু</text>
            <rect x={-110} y={150} width={220} height={80} rx={40} fill="#1877f2" />
            <text x={0} y={203} fontSize={42} fill="#fff">পাঠান ➤</text>
          </g>} />
        {OUT.map(([look, bg], i) => <Avatar key={i} id={`nuruOut${i}`} x={spots[i][0]} y={spots[i][1] + Math.sin(t * 1.5 + i) * 10} r={105} look={look} face="happy" bg={bg} seed={i} s={pop(t, a + 0.2 + i * 0.2, 11)} />)}
      </g>
    ),
    over: <Comment t={t} />,
  };
};
const Comment: React.FC<{ t: number }> = ({ t }) => {
  const at = LE("V7") + 0.2;
  if (t < at) return null;
  const chars = Array.from("দোস্ত, এই ভিডিওটা তোর জন্য ❤️");
  const typed = chars.slice(0, Math.ceil(ramp(t, at + 0.3, at + 2.0) * chars.length)).join("");
  const sent = t > at + 2.3;
  return (
    <div style={{ position: "absolute", left: 90, top: 1650, width: 900, transform: `scale(${pop(t, at, 11)})`, display: "flex", alignItems: "center", gap: 20, background: "#fffdf6", border: `8px solid ${INK}`, borderRadius: 70, padding: "18px 26px 22px 40px", boxShadow: "0 14px 0 #0004" }}>
      <div style={{ flex: 1, fontSize: 50, fontWeight: 700, color: typed ? INK : "#8a8f9c", whiteSpace: "nowrap" }}>{typed || "কাকে পাঠাবেন? লিখুন…"}</div>
      <div style={{ width: 96, height: 96, borderRadius: 48, background: sent ? "#2fb56a" : "#1877f2", color: "#fff", fontSize: 56, display: "flex", alignItems: "center", justifyContent: "center" }}>{sent ? "✓" : "➤"}</div>
    </div>
  );
};

const SHOTS: [number, (t: number) => Shot][] = ([
  [0, hook], [LE("B1") + 0.6, quietCorner], [Wd("V1", "এটা") - 0.1, notMistake], [LE("V1") + 0.65, parliament], [LE("R3") + 0.1, biscuitDrop], [L("R4") - 0.15, biscuitAfter],
  [Wd("B4", "তা") - 0.15, biscuitAfter], [L("R5") - 0.4, askSajib], [L("V3") - 0.1, insertCert], [Wd("V3", "চার") - 0.2, insertCert], [L("B5") - 0.3, waterAndCall], [LE("S2") + 0.1, waterAndCall],
  [L("S3") - 0.05, callMother], [Wd("S3", "দুপুরে") - 0.15, callMother], [LE("S3") + 0.1, overflow], [LE("S3") + 1.45, mistakeOne], [L("V4") - 0.2, montage], [L("V5") - 0.4, nightWork],
  [Wd("V5", "বাকির") - 0.3, nightWork], [LE("V5") + 0.55, rainBench], [L("B8") - 0.4, flashback], [Wd("B8", "তিন") - 0.15, flashback], [Wd("B8", "তারপর") - 0.15, flashback],
  [Wd("B8", "আমি") - 0.15, benchTalk], [LE("B8") + 0.3, khataGift], [LE("B9") + 0.55, monthLater], [Wd("S6", "প্রথম") - 0.15, salary], [LE("S6") + 0.35, monthLater],
  [LE("S7") + 0.25, emptyPage], [L("S8") - 0.5, together], [Wd("B11", "এতদিন") - 0.15, together], [L("V6") - 0.15, closing], [Wd("V6", "টংয়ে") - 0.15, closing], [L("V7") - 0.4, cta],
] as [number, (t: number) => Shot][]).sort((a, b) => a[0] - b[0]);
const TAG_FIRST: Record<string, number> = {};
for (const [a, make] of SHOTS) {
  const tag = make(a + 0.01).tag;
  if (tag && TAG_FIRST[tag] === undefined) TAG_FIRST[tag] = a;
}

/* ---------- overlay text ---------- */
const outlined = (fill: string, stroke: number): React.CSSProperties => ({ color: fill, WebkitTextStroke: `${stroke}px ${INK}`, paintOrder: "stroke fill", textShadow: "0 10px 0 #0004" });
const COLOR: Record<string, string> = { yellow: "#ffd62e", red: "#ff4a55", white: "#fff", gold: "#ffc45a" };

const Tag: React.FC<{ text: string; s: number }> = ({ text, s }) => (
  <div style={{ position: "absolute", left: 540, top: 215, transform: `translate(-50%,-50%) rotate(-2deg) scale(${s})`, background: "#ffd53d", color: INK, fontSize: 56, fontWeight: 700, padding: "6px 30px 12px", borderRadius: 60, border: `6px solid ${INK}`, whiteSpace: "nowrap", boxShadow: "0 9px 0 #0002" }}>{text}</div>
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
const BigWords: React.FC<{ t: number }> = ({ t }) => {
  const w = timing.big.find((b) => t >= b.a && t < b.b) as { text: string; a: number; b: number; c: string; soft: boolean } | undefined;
  if (!w) return null;
  const s = pop(t, w.a, w.soft ? 14 : 9);
  const shake = w.soft ? 0 : Math.sin((t - w.a) * 55) * 12 * Math.exp(-(t - w.a) * 6);
  const two = w.text.includes("\n");
  const y = two ? 480 : 500;
  const parts = w.text.split(/(\*[^*]+\*)/);
  const fade = Math.min(1, (t - w.a) * 14) * (1 - ramp(t, w.b - 0.12, w.b));
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: y - 230, width: 1080, height: 460, background: "radial-gradient(ellipse 60% 50% at 50% 50%, #0b0f24cc 0%, #0b0f2466 55%, transparent 80%)", opacity: fade }} />
      <div style={{ position: "absolute", top: y, left: 10, width: 1060, textAlign: "center", whiteSpace: "pre-line", fontSize: two ? 100 : 120, lineHeight: 1.15, fontWeight: 700,
        transform: `translate(${shake}px, -50%) rotate(-3deg) scale(${w.soft ? interpolate(s, [0, 1], [0.85, 1]) : interpolate(s, [0, 1], [w.text.length > 14 ? 1.2 : 1.5, 1])})`,
        opacity: fade, ...outlined(COLOR[w.c], 22) }}>
        {parts.map((p, i) => (p.startsWith("*") ? <span key={i} style={outlined("#ffd62e", 22)}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>))}
      </div>
    </>
  );
};
/** the red rubber stamp "ভুল নং …" */
const Stamp: React.FC<{ t: number }> = ({ t }) => {
  const st = [...timing.stamps].reverse().find((s) => t >= s.at) as { n: string; at: number } | undefined;
  if (!st) return null;
  const hold = st.n === "৪৭" ? 1.15 : st.n === "১" ? 1.0 : 0.95;
  const age = t - st.at;
  if (age > hold) return null;
  const s = interpolate(pop(t, st.at, 9), [0, 1], [1.8, 1]);
  const y = st.n === "৪৭" ? 760 : 1480;
  return (
    <div style={{ position: "absolute", left: 540, top: y, transform: `translate(-50%,-50%) rotate(-9deg) scale(${s})`, opacity: Math.min(1, age * 20) * (1 - ramp(t, st.at + hold - 0.15, st.at + hold)) }}>
      <div style={{ border: "12px solid #d8222f", borderRadius: 26, padding: "0px 44px 14px", background: "#fff8f0e6", color: "#d8222f", fontSize: 130, fontWeight: 700, lineHeight: 1.2, whiteSpace: "nowrap", boxShadow: "0 12px 0 #0003", outline: "4px solid #d8222f", outlineOffset: -26 }}>
        ভুল নং {st.n}
      </div>
    </div>
  );
};

export const NuruVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const idx = SHOTS.length - 1 - [...SHOTS].reverse().findIndex(([a]) => t >= a);
  const [a0, make] = SHOTS[idx];
  const shot = make(t);
  const { cam } = shot;
  const line = [...LN].reverse().find((l) => l.who !== "narrator" && t >= l.a && t < l.b + 0.4 && shot.at[l.who]);
  const toScreen = (p: Anchor) => ({ x: 540 + (p.x - cam.x) * cam.z, y: 960 + DROP + (p.y - cam.y) * cam.z - 20 });
  const anchor = line ? toScreen(shot.at[line.who]) : null;
  const sinceCut = t - a0;
  const bigOn = timing.big.some((b) => t >= b.a && t < b.b);
  const lineBig = !!line && timing.big.some((b) => b.a < line.b - 0.05 && b.b > line.a + 0.05);
  const tagFrom = shot.tag ? TAG_FIRST[shot.tag] ?? a0 : a0;
  const tagIn = shot.tag && tagFrom === a0 ? pop(t, a0 + 0.05) * (1 - ramp(t, a0 + 2.4, a0 + 2.8)) : 0;
  return (
    <AbsoluteFill style={{ fontFamily: HIND, background: "#f3e3bd" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <filter id="sepia"><feColorMatrix type="matrix" values="0.39 0.77 0.19 0 0  0.35 0.69 0.17 0 0  0.27 0.53 0.13 0 0  0 0 0 1 0" /></filter>
        </defs>
        <g filter={shot.sepia ? "url(#sepia)" : undefined}>
          <g transform={`translate(540 ${960 + DROP}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>{shot.world}</g>
        </g>
        {shot.rain ? <Rain frame={frame} amount={shot.rain} /> : null}
      </svg>
      {shot.sepia ? <AbsoluteFill style={{ boxShadow: "inset 0 0 260px #3a2410aa" }} /> : null}
      {shot.warm ? <AbsoluteFill style={{ background: "radial-gradient(ellipse at 45% 50%, transparent 35%, #7a3a0a 100%)", opacity: shot.warm * 0.5 }} /> : null}
      {shot.rain ? <AbsoluteFill style={{ background: "#0a1030", opacity: 0.18 }} /> : null}
      <AbsoluteFill style={{ boxShadow: "inset 0 0 220px #1a1a3040" }} />
      {tagIn > 0 && !bigOn && <Tag text={shot.tag!} s={tagIn} />}
      {line && anchor && !lineBig && <Bubble t={t} line={line} x={anchor.x} y={Math.min(Math.max(anchor.y, 600), 1220)} />}
      {shot.over}
      <BigWords t={t} />
      <Stamp t={t} />
      {a0 > 0 && sinceCut < 0.1 && <AbsoluteFill style={{ background: "#fff", opacity: 0.5 * (1 - sinceCut / 0.1) }} />}
      <AbsoluteFill style={{ background: "#000", opacity: ramp(t, END - 0.6, END) }} />
      <Audio src={staticFile("nuru/mix.wav")} />
    </AbsoluteFill>
  );
};
