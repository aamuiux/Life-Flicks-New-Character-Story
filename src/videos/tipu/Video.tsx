// "টিপুর অদ্ভুত রিচার্জ": Tipu at the corner flexiload shop finishes every recharge before the number is said.
// Three quick customers (a wife's number, a caller tune, a lover at night), then one old man who only wants to see his son.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Char, CharProps, INK, Look, Pose, POSES } from "../dorji/chars";
import { Sparkle, Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import { Avatar } from "../bondhu/Video";
import { Note } from "../muri/set";
import { BEHIND, BigPhone, ButtonPhone, Counter, Khata, Noodles, Paper, Screen, ShopBack, STREET } from "./set";
import timing from "./timing.json";

const FPS = 60;
export const TIPU_FRAMES = timing.total;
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
type Shot = { cam: Cam; at: Record<string, Anchor>; world: React.ReactNode; over?: React.ReactNode; tag?: string; dim?: number; blur?: number; warm?: number };
const lerpCam = (a: Cam, b: Cam, k: number): Cam => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: a.z + (b.z - a.z) * k });
const camSeq = (t: number, keys: [number, Cam][], d = 0.55) => {
  let cam = keys[0][1];
  for (let i = 1; i < keys.length; i++) cam = lerpCam(cam, keys[i][1], ramp(t, keys[i][0], keys[i][0] + d));
  return cam;
};
const top = (x: number, y: number, s: number): Anchor => ({ x, y: y - 560 * s });

/* ---------- cast: all new designs ---------- */
export const CAST = {
  tipu: { skin: "#dca36c", hair: "#1f1c24", style: "wave", top: "#17a3a0", outfit: "shirt", legs: "#2c3e70" },
  chacha: { skin: "#c98b55", hair: "#e9e5dc", style: "bald", top: "#ece5d2", trim: "#b9ad8c", outfit: "panjabi", legs: "#4d5f9e", lungi: true, glasses: true, mustache: true, beard: "#f1eee8", cap: "#fbfaf4", streaks: true },
  helal: { skin: "#b97c4a", hair: "#26222a", style: "short", top: "#f08a3c", outfit: "shirt", legs: "#4a4f63", mustache: true, fat: 1.25 },
  roni: { skin: "#e6ae78", hair: "#1f1c24", style: "short", top: "#6d7fe0", outfit: "shirt", legs: "#363c4c", fat: 0.9 },
  sakib: { skin: "#c98b55", hair: "#2a2630", style: "kid", top: "#e8504f", outfit: "shirt", legs: "#363c4c", fat: 0.9 },
  khala: { skin: "#c98b55", hair: "#2a2630", style: "short", top: "#d8434f", outfit: "shirt", legs: "#8e3a86", fat: 1.12, sleeve: 0.45, saree: { cloth: "#8e3a86", border: "#f2b63c" } },
  khalu: { skin: "#b97c4a", hair: "#8d8993", style: "short", top: "#4f8fd6", outfit: "shirt", legs: "#47506a", mustache: true },
  premik: { skin: "#e6ae78", hair: "#3a241a", style: "wave", top: "#c22f5e", outfit: "shirt", legs: "#2b2f45", fat: 0.92 },
  son: { skin: "#b97c4a", hair: "#1f1c24", style: "short", top: "#ff8a1f", outfit: "shirt", legs: "#4a4f63", mustache: true },
  c1: { skin: "#dca36c", hair: "#26222a", style: "short", top: "#7a62d6", outfit: "shirt", legs: "#3b4050" },
  c2: { skin: "#b97c4a", hair: "#1f1c24", style: "long", top: "#e85d8a", outfit: "frock", legs: "#e85d8a" },
  c3: { skin: "#e6ae78", hair: "#2a2630", style: "wave", top: "#3bb273", outfit: "panjabi", legs: "#f2ede0" },
} satisfies Record<string, Look>;

const TX = 640; // Tipu behind the counter
const TS = 1.1;
const HX = 290; // the customer in front
const HS = 1.15;
const TIPU_TOP = top(TX, BEHIND, TS);
const CUST_TOP = top(HX, STREET, HS);
const HOLD_UP: Pose = { l: [-30, -300], le: [-120, -250], r: [30, -300], re: [120, -250] }; // a phone held at chest height
const SHOW: Pose = { l: [-112, -170], r: [150, -330], re: [140, -250] }; // holding something out to the right
const OFFER: Pose = { l: [-150, -330], le: [-140, -250], r: [112, -170] }; // holding something out to the left
const handR = (x: number, y: number, s: number, p: Pose) => ({ x: x + p.r[0] * s, y: y + p.r[1] * s });
const handL = (x: number, y: number, s: number, p: Pose) => ({ x: x + p.l[0] * s, y: y + p.l[1] * s });

/** the son on the video call, inside the phone's own coordinates (screen −150..150, −300..300) */
const SonCall: React.FC<{ t: number; face?: CharProps["face"]; pose?: Pose; food?: boolean; tilt?: number }> = ({ t, face = "smile", pose = POSES.down, food, tilt = 0 }) => (
  <g>
    <rect x={-150} y={-300} width={300} height={600} fill="#a9d8f2" />
    {/* the construction site behind him */}
    <path d="M-150 120 V-120 H-60 V120 M-150 0 H-60 M-150 -60 H-60" stroke="#e8a33f" strokeWidth={10} fill="none" />
    <path d="M60 -260 V200 M60 -230 H160 M120 -230 V-150" stroke="#f6d34a" strokeWidth={9} fill="none" />
    <rect x={-150} y={200} width={300} height={100} fill="#b8a98e" />
    {C(t, { look: CAST.son, x: 0, y: 360, s: 0.75, seed: 9, face, who: "son", pose, tilt })}
    <g transform={`translate(0 ${360 - 428 * 0.75}) scale(0.75) rotate(${tilt})`}>
      <path d="M-112 -20 C-112 -150 112 -150 112 -20 Z" fill="#f6d34a" stroke={INK} strokeWidth={7} />
      <path d="M-130 -22 H130" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <path d="M-130 -22 H130" stroke="#f6d34a" strokeWidth={6} strokeLinecap="round" />
      <path d="M0 -130 V-30" stroke="#d9b62a" strokeWidth={10} />
    </g>
    {food && <Noodles x={70} y={200} s={0.6} frame={t * FPS} />}
  </g>
);

/* ---------- the shop: one layout for every shop shot ---------- */
type Person = { look: Look; x: number; y?: number; s?: number; face?: CharProps["face"]; gaze?: number; pose?: Pose; who?: string; tilt?: number; seed?: number; front?: React.ReactNode };
type ShopOpts = {
  t: number; night?: number; shutter?: number; clock?: [number, number];
  tipu?: { face?: CharProps["face"]; gaze?: number; pose?: Pose; hide?: boolean; screen?: Screen | "none"; inner?: React.ReactNode; battery?: number; phoneS?: number; digits?: string };
  front?: Person[];
  extra?: React.ReactNode; // drawn after the front people
  behindCounter?: React.ReactNode;
};
const shopWorld = (o: ShopOpts) => {
  const f = o.t * FPS;
  const tp = o.tipu ?? {};
  const pose = tp.pose ?? HOLD_UP;
  const mid = { x: TX + ((pose.l[0] + pose.r[0]) / 2) * TS, y: BEHIND + ((pose.l[1] + pose.r[1]) / 2) * TS };
  return (
    <g>
      <ShopBack frame={f} night={o.night} shutter={o.shutter} clock={o.clock} />
      {o.behindCounter}
      {!tp.hide && (
        <g>
          {C(o.t, { look: CAST.tipu, x: TX, y: BEHIND, s: TS, seed: 1, face: tp.face ?? "smile", gaze: tp.gaze ?? -1, pose, who: "tipu" })}
          {tp.screen !== "none" && <BigPhone x={mid.x} y={mid.y + 5} s={tp.phoneS ?? 0.3} screen={(tp.screen as Screen) ?? "keypad"} frame={f} inner={tp.inner} battery={tp.battery} digits={tp.digits} />}
        </g>
      )}
      <Counter night={o.night} />
      {(o.front ?? []).map((p, i) => <g key={i}>{C(o.t, { look: p.look, x: p.x, y: p.y ?? STREET, s: p.s ?? HS, seed: p.seed ?? 20 + i, face: p.face ?? "smile", gaze: p.gaze ?? 1, pose: p.pose ?? POSES.down, who: p.who, tilt: p.tilt, front: p.front })}</g>)}
      {o.extra}
    </g>
  );
};
const walkX = (t: number, a: number, b: number, x0: number, x1: number) => interpolate(ramp(t, a, b), [0, 1], [x0, x1]);
const bob = (t: number, a: number, b: number) => (t > a && t < b ? -Math.abs(Math.sin(t * 9)) * 14 : 0);

/* ---------- shots ---------- */
const blurOf = (b: number) => (b > 0.5 ? "url(#soft)" : b > 0.1 ? "url(#softer)" : undefined);

// HOOK: the title from frame 0; a phone whose recharge is done before the number ends
const hook = (t: number): Shot => ({
  cam: { x: 540, y: 1000, z: interpolate(t, [0, LE("title")], [1.0, 1.1], clamp) },
  at: {},
  world: shopWorld({ t, tipu: { face: "flat", screen: "none" } }),
  blur: 1,
  dim: 0.45,
  over: <HookTitle t={t} />,
});
const HookTitle: React.FC<{ t: number }> = ({ t }) => {
  const out = ramp(t, LE("title") + 0.05, LE("title") + 0.35);
  if (out >= 1) return null;
  const enter = interpolate(pop(t, 0, 10), [0, 1], [1.25, 1]);
  const wO = Wd("title", "অদ্ভুত"), wD = Wd("title", "শেষ");
  const stick = t < wO ? 0.9 : interpolate(pop(t, wO, 8), [0, 1], [1.45, 1]);
  const done = t >= wD;
  const digits = "০১৭১২৩৪৫৬৭৮".slice(0, Math.floor(ramp(t, 0.2, wD - 0.1) * 11));
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${-out * 900}px) scale(${enter})`, opacity: 1 - out, transformOrigin: "540px 900px" }}>
      <div style={{ position: "absolute", top: 330, width: 1080, textAlign: "center", fontSize: 130, fontWeight: 700, ...outlined("#fff", 22) }}>টিপুর</div>
      <div style={{ position: "absolute", left: 540, top: 640, transform: `translate(-50%,-50%) rotate(-5deg) scale(${stick})` }}>
        <div style={{ background: "#e02f3c", border: `10px solid ${INK}`, borderRadius: 34, padding: "4px 56px 22px", fontSize: 140, fontWeight: 700, color: "#fff", lineHeight: 1.15, boxShadow: "0 14px 0 #0006" }}>অদ্ভুত</div>
        {t >= wO && (
          <svg width={620} height={300} viewBox="-310 -150 620 300" style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%,-50%) scale(${pop(t, wO + 0.05, 9)})`, overflow: "visible" }}>
            <path d="M270 -70 l58 -20 M276 0 l62 4 M268 66 l52 22 M-270 -70 l-58 -20 M-276 0 l-62 4 M-268 66 l-52 22" stroke="#ffd62e" strokeWidth={14} strokeLinecap="round" />
          </svg>
        )}
      </div>
      <div style={{ position: "absolute", top: 790, width: 1080, textAlign: "center", fontSize: 190, fontWeight: 700, lineHeight: 1, transform: "rotate(-3deg)", ...outlined("#ffd62e", 28) }}>রিচার্জ!</div>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
        <BigPhone x={540} y={1440} s={0.82 * (done ? 1 + 0.08 * Math.exp(-(t - wD) * 6) : 1)} r={-4} screen={done ? "done" : "keypad"} frame={t * FPS} digits={digits} />
        {done && [0, 1, 2].map((i) => <Sparkle key={i} x={300 + i * 240} y={1180 - (i % 2) * 60} s={1.2 * pop(t, wD + i * 0.06, 9)} />)}
      </svg>
    </div>
  );
};

// SCENE 1: the number isn't even said and it's done
const shopDay = (t: number): Shot => {
  const hx = walkX(t, LE("title") + 0.3, L("h1") - 0.1, -250, HX);
  const kp1 = t > L("h1") + 0.6 && t < L("done") - 0.15;
  const dn1 = t >= L("done") - 0.15 && t < L("h2") + 0.6;
  const kp2 = t > L("bhabi") + 0.4 && t < Wd("bhabi", "দুইজনেরটা") - 0.2;
  const dn2 = t >= Wd("bhabi", "দুইজনেরটা") - 0.2;
  const screen: Screen = kp1 || kp2 ? "keypad" : dn1 || dn2 ? "done" : "keypad";
  const showing = dn1 || dn2;
  const tFace: CharProps["face"] = t < L("done") ? "flat" : t < L("mukh") ? "smile" : t < L("h3") ? "sly" : t < L("bhabi") ? "shock" : "happy";
  const hFace: CharProps["face"] = t < L("h2") ? "smile" : t < L("mukh") ? "shock" : t < LE("h3") ? "sheepish" : t < Wd("bhabi", "দুইজনেরটা") ? "flat" : "happy";
  const hPose = t < L("done") + 0.2 ? SHOW : t < L("mukh") ? POSES.shrug : t < LE("h3") ? POSES.chest : POSES.down;
  return {
    cam: camSeq(t, [
      [0, { x: 540, y: 1000, z: 0.92 }],
      [L("h1") - 0.4, { x: 330, y: 1150, z: 1.4 }],
      [L("done") - 0.15, { x: 600, y: 960, z: 1.45 }],
      [L("h2") - 0.1, { x: 330, y: 1150, z: 1.45 }],
      [L("mukh") - 0.1, { x: 470, y: 1130, z: 1.2 }],
      [L("h3") - 0.1, { x: 330, y: 1150, z: 1.45 }],
      [L("bhabi") - 0.1, { x: 600, y: 960, z: 1.4 }],
      [Wd("bhabi", "দুইজনেরটা") - 0.2, { x: 480, y: 1140, z: 1.15 }],
    ]),
    at: { helal: CUST_TOP, tipu: TIPU_TOP },
    world: shopWorld({
      t,
      tipu: { face: tFace, gaze: showing ? -1 : 0, pose: showing ? OFFER : HOLD_UP, screen: showing ? "none" : screen, digits: "০১৭" },
      front: [{ look: CAST.helal, x: hx, y: STREET + bob(t, LE("title") + 0.3, L("h1") - 0.1), face: hFace, pose: hPose, who: "helal", gaze: 1 }],
      extra: (
        <g>
          {t < L("done") + 0.2 && hx > HX - 20 && (() => { const h = handR(hx, STREET, HS, SHOW); return <Note x={h.x + 10} y={h.y - 30} r={-12} s={0.8} />; })()}
          {showing && <BigPhone x={TX - 150 * TS} y={BEHIND - 372 * TS} s={0.42} screen={screen} frame={t * FPS} />}
        </g>
      ),
    }),
  };
};

// SCENE 2: khala: fifty taka in, three left; the caller tune her husband enjoys
const Balance = () => (
  <g fontFamily={HIND} fontWeight={700} textAnchor="middle">
    <rect x={-150} y={-300} width={300} height={600} fill="#fde3e3" />
    <text y={-90} fontSize={46} fill={INK}>ব্যালেন্স</text>
    <text y={60} fontSize={130} fill="#d8323c">৳৩</text>
  </g>
);
const Tune: React.FC<{ t: number }> = ({ t }) => (
  <g fontFamily={HIND} fontWeight={700} textAnchor="middle">
    <rect x={-150} y={-300} width={300} height={600} fill="#2b2f6e" />
    {[0, 1, 2].map((i) => <text key={i} x={-85 + i * 85} y={-70 + Math.sin(t * 6 + i * 2) * 30} fontSize={90} fill="#ffd62e">{i === 1 ? "♫" : "♪"}</text>)}
    <text y={110} fontSize={80} fill="#fff">−৳৩০</text>
    <text y={180} fontSize={40} fill="#bcd3ee">প্রতি মাসে</text>
  </g>
);
const khalaShop = (t: number): Shot => {
  if (t >= L("k3") - 0.1)  // the punch: she pictures her husband swaying to the tune she pays for
    return {
      cam: { x: 540, y: 960, z: 1 },
      at: {},
      world: (
        <g>
          <Sunburst a="#e85d8a" b="#f07fa4" frame={t * FPS} cy={1150} />
          <g transform={`rotate(${Math.sin(t * 5) * 7} 820 860)`}>
            <Avatar id="khaluTune" x={820} y={860} r={165} look={CAST.khalu} face="happy" bg="#fff1c2" />
          </g>
          {[0, 1, 2].map((i) => <text key={i} x={630 + i * 40 - (i === 2 ? 0 : 0)} y={900 - i * 70 + Math.sin(t * 6 + i) * 18} fontSize={80} fill="#fff" stroke={INK} strokeWidth={4}>{i === 1 ? "♫" : "♪"}</text>)}
          {C(t, { look: CAST.khala, x: 420, y: 1830, s: 1.55, seed: 60, face: "angry", gaze: 1, tilt: -5, pose: POSES.hips, who: "khala" })}
        </g>
      ),
    };
  const a = LE("bhabi") + 1.2;
  const kx = walkX(t, a, L("k1") - 0.1, -260, HX);
  const k2 = t >= L("k2") - 0.1;
  const h = handR(kx, STREET, HS, SHOW);
  const show = t >= L("t1") - 0.3;
  return {
    cam: camSeq(t, [
      [a, { x: 540, y: 1020, z: 0.92 }],
      [L("k1") - 0.3, { x: 320, y: 1130, z: 1.45 }],
      [L("t1") - 0.1, { x: 460, y: 1010, z: 1.42 }],
      [L("k2") - 0.1, { x: 320, y: 1140, z: 1.55 }],
      [L("t2") - 0.1, { x: 470, y: 1010, z: 1.3 }],
    ]),
    at: { khala: top(kx, STREET, HS), tipu: TIPU_TOP },
    world: shopWorld({
      t, clock: [12, 30],
      tipu: { face: t < L("t1") - 0.3 ? "shock" : t < L("t2") ? "flat" : "sly", gaze: -1, pose: show ? OFFER : POSES.down, screen: "none" },
      front: [{ look: CAST.khala, x: kx, y: STREET + bob(t, a, L("k1") - 0.1), face: k2 ? "shock" : "angry", gaze: 1, pose: k2 ? POSES.shrug : SHOW, who: "khala", seed: 60 }],
      extra: (
        <g>
          {!k2 && <ButtonPhone x={h.x + 10} y={h.y - 40} s={0.55} r={10} wave={0} />}
          {show && <BigPhone x={TX - 150 * TS} y={BEHIND - 372 * TS} s={0.42} screen="off" frame={t * FPS} inner={t < Wd("t1", "আপনার") + 0.5 ? <Balance /> : <Tune t={t} />} />}
        </g>
      ),
    }),
  };
};

// SCENE 3: midnight, the shutter half down; two college boys, heads low
const nightShop = (t: number): Shot => {
  const a = LE("k3") + 0.9;
  const rx = walkX(t, L("r1") - 1.6, L("r1") - 0.2, -260, 240);
  const sx = walkX(t, L("r1") - 1.3, L("r1") + 0.1, -420, 440);
  const crouch = t < L("r1") ? 8 : 0;
  return {
    cam: camSeq(t, [
      [a, { x: 540, y: 1020, z: 0.92 }],
      [L("r1") - 0.1, { x: 340, y: 1150, z: 1.3 }],
      [L("raat") - 0.1, { x: 600, y: 980, z: 1.4 }],
      [L("r2") - 0.1, { x: 340, y: 1150, z: 1.4 }],
    ]),
    at: { roni: top(rx, STREET, 1.0), tipu: TIPU_TOP },
    world: shopWorld({
      t, night: 1, shutter: 0.42, clock: [11, 45],
      tipu: { face: t < L("raat") ? "sleepy" : t < L("r2") ? "sly" : "smile", gaze: -1, screen: "none", pose: t < L("r1") ? { l: [-60, -250], le: [-130, -220], r: [60, -250], re: [130, -220] } : POSES.down },
      front: [
        { look: CAST.sakib, x: sx, s: 1.0, face: t > L("r2") ? "sly" : "sheepish", gaze: 1, tilt: crouch, seed: 31 },
        { look: CAST.roni, x: rx, s: 1.0, face: t > L("r2") ? "sheepish" : "flat", gaze: 1, tilt: crouch, who: "roni", seed: 30, pose: t > L("r1") && t < LE("r1") ? SHOW : POSES.down },
      ],
    }),
    tag: "রাত ১১:৪৫",
  };
};
// the book: "সাজেশনের বাকি", and inside, ten taka, ten taka, ten taka…
const khataNight = (t: number): Shot => {
  const a = LE("r2") + 0.3;
  const open = ramp(t, a + 0.5, a + 0.9);
  return {
    cam: { x: 540, y: 1000, z: 1 + 0.06 * ramp(t, a, a + 2) },
    at: {},
    world: (
      <g>
        <rect x={-400} y={-400} width={1880} height={2800} fill="#3b3f6e" />
        <circle cx={540} cy={700} r={700} fill="#ffe7a0" opacity={0.18} />
        <rect x={-400} y={1250} width={1880} height={1200} fill="#8a5a33" />
        <Khata x={open < 0.5 ? 350 : 540} y={1000} s={1.15} r={-3} open={open} page="suggest" rows={Math.floor(ramp(t, a + 0.9, a + 1.8) * 16)} />
      </g>
    ),
  };
};

// SCENE 4: later the same night, someone tiptoes in with a rose
const Rose: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 40 L0 -30" stroke="#2f8a4a" strokeWidth={10} strokeLinecap="round" />
    <path d="M0 8 q28 -8 34 -26 q-30 -4 -34 26Z" fill="#3bb273" stroke={INK} strokeWidth={4} />
    <circle cy={-42} r={24} fill="#e8333f" stroke={INK} strokeWidth={5} />
    <path d="M-10 -44 q10 -14 20 0 q-10 14 -16 4" fill="none" stroke={INK} strokeWidth={4} />
  </g>
);
const lover = (t: number): Shot => {
  if (t >= L("haha") - 0.15)  // the twist: no answer, only a long laugh
    return {
      cam: { x: 540, y: 960, z: 1 + 0.05 * ramp(t, L("haha"), LE("haha")) },
      at: {},
      world: (
        <g>
          <Sunburst a="#4b3f9e" b="#6353c4" frame={t * FPS} cy={1150} />
          {C(t, { look: CAST.tipu, x: 600, y: 2090 + bob(t, L("haha"), LE("haha")), s: 2.3, seed: 1, face: "happy", gaze: -1, tilt: Math.sin(t * 9) * 5, pose: POSES.chest, who: "tipu" })}
          <Avatar id="premikShock" x={190} y={800} r={135} look={CAST.premik} face="shock" bg="#ffe2e2" />
        </g>
      ),
    };
  const a = LE("r2") + 2.4;
  const px = walkX(t, a, L("p1") - 0.1, -260, HX);
  const early = t < L("p1");
  const asked = t >= L("p2") - 0.1;
  const done = t >= L("ldone") - 0.15;
  const h = handR(px, STREET, HS, SHOW);
  return {
    cam: camSeq(t, [
      [a, { x: 540, y: 1020, z: 0.92 }],
      [L("p1") - 0.3, { x: 320, y: 1140, z: 1.45 }],
      [L("ldone") - 0.15, { x: 600, y: 960, z: 1.45 }],
      [L("p2") - 0.1, { x: 320, y: 1140, z: 1.5 }],
      [L("p2b") - 0.1, { x: 340, y: 1100, z: 1.75 }],
    ], 0.4),
    at: { premik: top(px, STREET, HS), tipu: TIPU_TOP },
    world: shopWorld({
      t, night: 1, shutter: 0.42, clock: [12, 5],
      tipu: { face: done ? (asked ? "sly" : "smile") : "sleepy", gaze: -1, pose: done ? OFFER : POSES.down, screen: "none" },
      front: [{ look: CAST.premik, x: px, y: STREET + bob(t, a, L("p1") - 0.1) * 0.5, face: asked ? "shock" : "sheepish", gaze: early ? (Math.sin(t * 7) > 0 ? 1 : -1) : 1, tilt: asked ? 0 : 7, pose: asked ? POSES.shrug : SHOW, who: "premik", seed: 62 }],
      extra: (
        <g>
          {!asked && <Rose x={h.x + 6} y={h.y - 20} />}
          {done && <BigPhone x={TX - 150 * TS} y={BEHIND - 372 * TS} s={0.42} screen="done" frame={t * FPS} />}
        </g>
      ),
    }),
  };
};

// SCENE 3: everyone comes with money; only one comes asking for something else
const QUEUE: Person[] = [
  { look: CAST.c1, x: 180, s: 1.0, pose: SHOW, face: "smile" },
  { look: CAST.c2, x: 420, s: 0.95, pose: SHOW, face: "happy" },
  { look: CAST.c3, x: 860, s: 1.0, pose: OFFER, face: "smile", gaze: -1 },
];
const arrive = (t: number): Shot => {
  const a = L("one") - 1.0;
  const only = Wd("one", "শুধু") - 0.2;
  const cx = walkX(t, only, L("c1") - 0.3, -260, HX);
  const crowd = t < only;
  return {
    cam: camSeq(t, [[a, { x: 540, y: 1030, z: 0.92 }], [only, { x: 330, y: 1130, z: 1.25 }]], 0.8),
    at: {},
    world: shopWorld({
      t, clock: [1, 30],
      tipu: { face: crowd ? "talk" : "flat", gaze: crowd ? 0 : -1, screen: crowd ? "keypad" : "none", pose: crowd ? HOLD_UP : POSES.down },
      front: crowd ? QUEUE : [{ look: CAST.chacha, x: cx, y: STREET + bob(t, only, L("c1") - 0.3) * 0.5, face: "flat", gaze: 1, pose: { l: [-112, -170], r: [70, -230], re: [120, -200] }, seed: 40 }],
      extra: crowd
        ? QUEUE.map((p, i) => { const h = p.pose === OFFER ? handL(p.x, STREET, p.s ?? 1, OFFER) : handR(p.x, STREET, p.s ?? 1, SHOW); return <Note key={i} x={h.x} y={h.y - 30} r={-10 + i * 10} s={0.7 * pop(t, a + 0.2 + i * 0.25, 12)} />; })
        : <Paper x={cx + 70 * HS} y={STREET - 230 * HS} s={0.18} r={-10} open={0} />,
    }),
  };
};

// "ছেলেটারে একটু দেখা যায়?": the paper, the number, the button phone that only carries a voice
const ask = (t: number): Shot => {
  const paperHand = handR(HX, STREET, HS, SHOW);
  const zoomPaper = t > L("c1b") - 0.4 && t < L("c1c") - 0.1;
  const phoneUp = t > Wd("c1c", "আমার") - 0.3;
  const pose: Pose = phoneUp ? { l: [-112, -170], r: [96, -400], re: [150, -290] } : SHOW;
  return {
    cam: camSeq(t, [
      [L("c1") - 0.4, { x: 320, y: 1140, z: 1.45 }],
      [Wd("c1", "আজকে") - 0.2, { x: 480, y: 1050, z: 1.3 }],
      [L("c1b") - 0.4, { x: paperHand.x + 20, y: paperHand.y - 60, z: 2.4 }],
      [L("c1c") - 0.1, { x: 320, y: 1120, z: 1.6 }],
    ], zoomPaper ? 0.35 : 0.55),
    at: { chacha: CUST_TOP },
    world: shopWorld({
      t, clock: [1, 35],
      tipu: { face: t < L("c1b") ? "flat" : "sad", gaze: -1, screen: "none", pose: POSES.down },
      front: [{ look: CAST.chacha, x: HX, face: t < L("c1c") ? "sad" : "sad", gaze: 1, pose, who: "chacha", seed: 40, tilt: -3 }],
      extra: (
        <g>
          {!phoneUp && <Paper x={paperHand.x + 20} y={paperHand.y - 10} s={0.5} r={-6} open={ramp(t, L("c1b") - 0.35, L("c1b") + 0.05)} />}
          {phoneUp && <ButtonPhone x={HX + 96 * HS + 10} y={STREET - 410 * HS} s={0.55} r={10} wave={ramp(t, Wd("c1c", "খালি") - 0.2, Wd("c1c", "খালি") + 0.3)} />}
        </g>
      ),
    }),
  };
};

// Tipu, who never stops, stops. Then his own phone: he dials the number on the paper
const dial = (t: number): Shot => {
  const a = LE("c1c") + 0.3;
  const close = t > a + 1.3;
  const digits = "+৬০১২৩৪৫৬৭৮৯".slice(0, Math.floor(ramp(t, a + 1.5, a + 2.6) * 12));
  if (!close)
    return {
      cam: lerpCam({ x: 620, y: 970, z: 1.45 }, { x: 620, y: 950, z: 1.7 }, ramp(t, a, a + 1.3)),
      at: {},
      world: shopWorld({ t, clock: [1, 40], tipu: { face: "sad", gaze: -1, screen: "keypad", pose: HOLD_UP }, front: [{ look: CAST.chacha, x: HX, face: "sad", gaze: 1, seed: 40 }] }),
    };
  return {
    cam: { x: 540, y: 1000, z: 1 },
    at: {},
    world: (
      <g>
        <rect x={-400} y={-400} width={1880} height={2800} fill="#f3e3bd" />
        <circle cx={540} cy={1000} r={600} fill="#fff6dc" />
        {[-1, 1].map((d) => <circle key={d} cx={540 + d * 290} cy={1150} r={70} fill={CAST.tipu.skin} stroke={INK} strokeWidth={7} />)}
        <BigPhone x={540} y={1000} s={1.35} screen={t < a + 2.8 ? "keypad" : "ring"} frame={t * FPS} digits={digits} battery={85} />
      </g>
    ),
  };
};

// the video call: "আব্বা?"; his finger on his son's face; "ক্যামেরা খারাপ"
const call = (t: number): Shot => {
  const shoulder = t > L("c2") - 1.6 && t < L("s2") - 0.2;
  const touch = ramp(t, L("c2") - 0.9, L("c2") - 0.3);
  if (!shoulder)
    return {
      cam: { x: 540, y: 1000, z: 1 + 0.05 * ramp(t, L("s1") - 0.4, L("s1") + 3) },
      at: { son: { x: 540, y: 600 } },
      world: (
        <g>
          <rect x={-400} y={-400} width={1880} height={2800} fill="#f3e3bd" />
          <circle cx={540} cy={1000} r={600} fill="#fff6dc" />
          {[-1, 1].map((d) => <circle key={d} cx={540 + d * 290} cy={1200} r={70} fill={CAST.tipu.skin} stroke={INK} strokeWidth={7} />)}
          <BigPhone x={540} y={1050} s={1.5} screen="call" frame={t * FPS} battery={84} inner={<SonCall t={t} face={t < L("s2") ? "flat" : "smile"} tilt={t > L("s2") ? -6 : 0} />} />
        </g>
      ),
    };
  const reach: Pose = { l: [-112, -170], r: [70 + 210 * touch, -260 - 230 * touch], re: [160, -300] };
  return {
    cam: { x: 520, y: 1040, z: 1.05 },
    at: {},
    world: (
      <g>
        <ShopBack frame={t * FPS} clock={[1, 45]} />
        <rect x={-400} y={-400} width={1880} height={2800} fill="#f3e3bd" opacity={0.55} />
        <BigPhone x={760} y={960} s={0.85} screen="call" frame={t * FPS} battery={82} inner={<SonCall t={t} face="flat" />} />
        {[-1, 1].map((d) => <circle key={d} cx={760 + d * 160} cy={1080} r={50} fill={CAST.tipu.skin} stroke={INK} strokeWidth={7} />)}
        {C(t, { look: CAST.chacha, x: 330, y: 1820, s: 1.35, seed: 40, face: "sad", gaze: 1, tilt: -6, pose: reach, who: "chacha" })}
        {t > L("c2") && <path d={`M${330 + 40 * 1.35} ${1820 - 410 * 1.35 + ramp(t, L("c2"), L("c2") + 1.5) * 50} q-12 20 0 32 q12 -12 0 -32Z`} fill="#bfe6ff" stroke={INK} strokeWidth={4} />}
      </g>
    ),
  };
};

// Tipu holds the phone out across the counter and stays; the queue grows, and goes quiet
const twenty = (t: number): Shot => {
  const a = LE("s2") + 0.3;
  const hx = walkX(t, a + 0.6, a + 1.4, 1250, 760);
  const angry = t > a + 1.5 && t < a + 2.7;
  const rx = walkX(t, a + 1.1, a + 1.9, 1350, 960);
  const mins = 45 + ramp(t, L("twenty"), LE("twenty")) * 20;
  const battery = interpolate(t, [a, LE("twenty")], [80, 40], clamp);
  const ph = handL(TX, BEHIND, TS, OFFER);
  return {
    cam: camSeq(t, [
      [a, { x: 440, y: 1040, z: 1.45 }],
      [a + 0.8, { x: 600, y: 1050, z: 0.92 }],
      [Wd("twenty", "যে") - 0.2, { x: 520, y: 1000, z: 1.4 }],
      [Wd("twenty", "সে") - 0.2, { x: 600, y: 860, z: 1.6 }],
    ], 0.7),
    at: {},
    world: shopWorld({
      t, clock: [Math.floor(1 + mins / 60), mins % 60],
      tipu: { face: "smile", gaze: Math.sin(t * 0.8) > 0.6 ? 1 : -1, pose: OFFER, screen: "none" },
      front: [
        { look: CAST.chacha, x: HX, face: "happy", gaze: 1, seed: 40, tilt: 4 },
        { look: CAST.helal, x: hx, face: angry ? "angry" : t > a + 2.7 ? "sad" : "flat", gaze: -1, pose: angry ? POSES.pointL : POSES.down, seed: 41 },
        { look: CAST.roni, x: rx, s: 1.0, face: t > a + 2.7 ? "sad" : "flat", gaze: -1, seed: 42 },
      ],
      extra: (
        <g>
          <BigPhone x={ph.x} y={ph.y - 40} s={0.42} screen="call" frame={t * FPS} battery={battery} inner={<SonCall t={t} face="happy" />} />
          {angry && <text x={hx - 40} y={STREET - 640 * HS} fontSize={90} textAnchor="middle">💢</text>}
        </g>
      ),
    }),
  };
};

// "কত দিমু বাবা?"
const pay = (t: number): Shot => {
  const h = handR(HX, STREET, HS, SHOW);
  return {
    cam: camSeq(t, [[L("c6") - 0.6, { x: 540, y: 1040, z: 1.05 }], [L("c6") - 0.2, { x: 320, y: 1140, z: 1.45 }]]),
    at: { chacha: CUST_TOP },
    world: shopWorld({
      t, clock: [2, 10],
      tipu: { face: "smile", gaze: -1, pose: POSES.down, screen: "none" },
      front: [{ look: CAST.chacha, x: HX, face: "smile", gaze: 1, pose: SHOW, who: "chacha", seed: 40 }],
      extra: <Note x={h.x + 10} y={h.y - 30} r={-12} s={0.9} />,
    }),
  };
};

// "এই একটা কলে আমার নিজের ব্যালেন্স বাড়ে"
const balance = (t: number): Shot => ({
  cam: camSeq(t, [[L("bal") - 0.2, { x: 490, y: 1030, z: 1.35 }], [Wd("bal", "এই") - 0.3, { x: 460, y: 1140, z: 1.15 }]], 1.2),
  at: { tipu: TIPU_TOP },
  world: shopWorld({
    t, clock: [2, 10],
    tipu: { face: "smile", gaze: -1, pose: OFFER, screen: "none" },
    extra: <BigPhone x={TX - 150 * TS} y={BEHIND - 372 * TS} s={0.42} screen="call" frame={t * FPS} inner={<SonCall t={t} face="smile" />} />,
    front: [{ look: CAST.chacha, x: HX, face: "happy", gaze: 1, seed: 40, pose: POSES.chest }],
  }),
});
// chacha's face, held still, with one tear
const final = (t: number): Shot => {
  const a = LE("bal") + 0.6;
  const ft = Math.min(t, a + 0.9); // freeze
  return {
    cam: { x: 300, y: 1050, z: 1.9 + 0.08 * ramp(t, a, L("cta")) },
    at: {},
    world: shopWorld({ t: ft, clock: [2, 12], tipu: { face: "smile", gaze: -1, pose: OFFER, screen: "none" }, front: [{ look: CAST.chacha, x: HX, face: "happy", gaze: 1, seed: 40, tilt: -5 }],
      extra: <g><BigPhone x={TX - 150 * TS} y={BEHIND - 372 * TS} s={0.42} screen="call" frame={ft * FPS} inner={<SonCall t={ft} face="happy" />} /><path d={`M${HX + 40 * HS} ${STREET - 405 * HS + ramp(ft, a, a + 0.9) * 40} q-12 20 0 32 q12 -12 0 -32Z`} fill="#bfe6ff" stroke={INK} strokeWidth={4} /></g> }),
    warm: ramp(t, a + 0.6, a + 1.3),
  };
};

// CTA: a phone ringing a parent, everyone from the story around it; a comment being typed
const OUT: [Look, string][] = [[CAST.chacha, "#fff1c2"], [CAST.tipu, "#d7f0f5"], [CAST.son, "#ffe2c4"], [CAST.khala, "#f3defa"], [CAST.helal, "#fde0e0"], [CAST.premik, "#ffe0ea"]];
const cta = (t: number): Shot => {
  const a = L("cta") - 0.4;
  const spots = [[170, 860], [910, 860], [170, 1120], [910, 1120], [170, 1380], [910, 1380]];
  return {
    cam: { x: 540, y: 960, z: 1 },
    at: {},
    world: (
      <g>
        <Sunburst a="#ffb347" b="#ffc76b" frame={t * FPS} cy={1120} />
        <circle cx={540} cy={1120} r={400} fill="#fff1c2" opacity={0.4} />
        <BigPhone x={540} y={1130} s={0.78 * (1 + 0.03 * Math.sin(t * 8))} screen="off" frame={t * FPS} inner={
          <g>
            <rect x={-150} y={-300} width={300} height={600} fill="#1f2a44" />
            <circle cx={0} cy={-90} r={110 + 14 * Math.abs(Math.sin(t * 4))} fill="#2fb56a" opacity={0.25} />
            <Avatar id="ctaDad" x={0} y={-90} r={92} look={CAST.chacha} face="happy" bg="#fff1c2" />
            <text x={0} y={70} fontSize={52} fill="#fff" fontFamily={HIND} fontWeight={700} textAnchor="middle">আব্বা</text>
            <text x={0} y={118} fontSize={30} fill="#bcd3ee" fontFamily={HIND} textAnchor="middle">ভিডিও কল…</text>
            <circle cx={-70} cy={220} r={40} fill="#e8333f" /><circle cx={70} cy={220 - 6 * Math.abs(Math.sin(t * 6))} r={40} fill="#2fb56a" />
            <text x={70} y={236 - 6 * Math.abs(Math.sin(t * 6))} fontSize={40} textAnchor="middle">📹</text>
          </g>} />
        {OUT.map(([look, bg], i) => <Avatar key={i} id={`tipuOut${i}`} x={spots[i][0]} y={spots[i][1] + Math.sin(t * 1.5 + i) * 10} r={95} look={look} face="happy" bg={bg} seed={i} s={pop(t, a + 0.2 + i * 0.18, 11)} />)}
      </g>
    ),
    over: <Comment t={t} />,
  };
};
const Comment: React.FC<{ t: number }> = ({ t }) => {
  const at = LE("cta") + 0.2;
  if (t < at) return null;
  const chars = Array.from("আজকেই আম্মা-আব্বাকে কল দিমু ❤️");
  const typed = chars.slice(0, Math.ceil(ramp(t, at + 0.3, at + 2.0) * chars.length)).join("");
  const sent = t > at + 2.3;
  return (
    <div style={{ position: "absolute", left: 90, top: 1650, width: 900, transform: `scale(${pop(t, at, 11)})`, display: "flex", alignItems: "center", gap: 20, background: "#fffdf6", border: `8px solid ${INK}`, borderRadius: 70, padding: "18px 26px 22px 40px", boxShadow: "0 14px 0 #0004" }}>
      <div style={{ flex: 1, fontSize: 50, fontWeight: 700, color: typed ? INK : "#8a8f9c", whiteSpace: "nowrap" }}>{typed || "কাকে কল দিবেন? লিখুন…"}</div>
      <div style={{ width: 96, height: 96, borderRadius: 48, background: sent ? "#2fb56a" : "#1877f2", color: "#fff", fontSize: 56, display: "flex", alignItems: "center", justifyContent: "center" }}>{sent ? "✓" : "➤"}</div>
    </div>
  );
};

const SHOTS: [number, (t: number) => Shot][] = ([
  [0, hook], [LE("title") + 0.15, shopDay], [LE("bhabi") + 1.2, khalaShop], [L("k3") - 0.1, khalaShop], [LE("k3") + 0.9, nightShop], [LE("r2") + 0.3, khataNight],
  [LE("r2") + 2.4, lover], [L("haha") - 0.15, lover], [L("one") - 1.0, arrive], [L("c1") - 0.4, ask], [LE("c1c") + 0.3, dial], [L("s1") - 0.4, call], [LE("s2") + 0.3, twenty],
  [L("c6") - 0.6, pay], [L("bal") - 0.2, balance], [LE("bal") + 0.6, final], [L("cta") - 0.4, cta],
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
  const w = timing.big.find((b) => t >= b.a && t < b.b) as { text: string; a: number; b: number; c: string; soft: boolean } | undefined;
  if (!w) return null;
  const s = pop(t, w.a, w.soft ? 14 : 9);
  const shake = w.soft ? 0 : Math.sin((t - w.a) * 55) * 12 * Math.exp(-(t - w.a) * 6);
  const two = w.text.includes("\n");
  const parts = w.text.split(/(\*[^*]+\*)/);
  const fade = Math.min(1, (t - w.a) * 14) * (1 - ramp(t, w.b - 0.12, w.b));
  return (
    <>
    <div style={{ position: "absolute", left: 0, top: (y ?? (two ? 480 : 500)) - 230, width: 1080, height: 460, background: "radial-gradient(ellipse 60% 50% at 50% 50%, #0b0f24cc 0%, #0b0f2466 55%, transparent 80%)", opacity: fade }} />
    <div style={{ position: "absolute", top: y ?? (two ? 480 : 500), left: 10, width: 1060, textAlign: "center", whiteSpace: "pre-line", fontSize: two ? 100 : 116, lineHeight: 1.15, fontWeight: 700,
      transform: `translate(${shake}px, -50%) rotate(-3deg) scale(${w.soft ? interpolate(s, [0, 1], [0.85, 1]) : interpolate(s, [0, 1], [w.text.length > 14 ? 1.2 : 1.5, 1])})`,
      opacity: Math.min(1, (t - w.a) * 14) * (1 - ramp(t, w.b - 0.12, w.b)), ...outlined(COLOR[w.c], 22) }}>
      {parts.map((p, i) => (p.startsWith("*") ? <span key={i} style={outlined("#ffd62e", 22)}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>))}
    </div>
    </>
  );
};

export const TipuVideo: React.FC = () => {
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
          <filter id="soft"><feGaussianBlur stdDeviation="14" /></filter>
          <filter id="softer"><feGaussianBlur stdDeviation="6" /></filter>
        </defs>
        <g filter={shot.blur ? blurOf(shot.blur) : undefined}>
          <g transform={`translate(540 ${960 + DROP}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>{shot.world}</g>
        </g>
      </svg>
      {shot.dim ? <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 30%, #05081a 100%)", opacity: shot.dim * 2 }} /> : null}
      {shot.warm ? <AbsoluteFill style={{ background: "radial-gradient(ellipse at 40% 45%, transparent 35%, #7a3a0a 100%)", opacity: shot.warm * 0.55 }} /> : null}
      <AbsoluteFill style={{ boxShadow: "inset 0 0 220px #1a1a3040" }} />
      {tagIn > 0 && !bigOn && <Tag text={shot.tag!} s={tagIn} />}
      {line && anchor && !lineBig && <Bubble t={t} line={line} x={anchor.x} y={Math.min(Math.max(anchor.y, 600), 1220)} />}
      {shot.over}
      <BigWords t={t} />
      {a0 > 0 && sinceCut < 0.1 && <AbsoluteFill style={{ background: "#fff", opacity: 0.5 * (1 - sinceCut / 0.1) }} />}
      <AbsoluteFill style={{ background: "#000", opacity: ramp(t, END - 0.6, END) }} />
      <Audio src={staticFile("tipu/mix.wav")} />
    </AbsoluteFill>
  );
};
