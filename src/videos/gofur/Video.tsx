// "গফুর মিয়ার অদ্ভুত এক টাকা": a thief enters a locked shop every night and takes a single taka.
// Told by পলাশ, the shop boy. All timing comes from story/gofur_ek_taka/build.py (timing.json).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Char, CharProps, INK, Look, Pose, POSES } from "../dorji/chars";
import { Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import { Avatar } from "../bondhu/Video";
import { Bench, TeaGlass } from "../nuru/set";
import { Biscuit, Coin, GOFUR, Keys, NightCloth, Tape } from "./chars";
import {
  BEHIND, Bodna, Bus, CashBox, Floor, Foot, FRONT, Graveyard, Mist, NightRoad, Outdoors, Padlock, PinchHand, PRINTS, ShopBack, ShopCounter, Shutters, Sky, TapeLine, Tree, WhiteFigure,
} from "./set";
import timing from "./timing.json";

const FPS = 60;
export const GOFUR_FRAMES = timing.total;
const DROP = 120;
const END = timing.total / FPS;
const M = timing.mark;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ramp = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const pop = (t: number, at: number, damping = 11) => (t < at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: { damping, stiffness: 190, mass: 0.7 } }));

type Line = { k: string; who: string; a: number; b: number; words: (string | number)[][] };
const LN = timing.lines as Line[];
const LK: Record<string, Line> = Object.fromEntries(LN.map((l) => [l.k, l]));
const L = (k: string) => LK[k].a;
const LE = (k: string) => LK[k].b;
const mouthOf = (t: number, who: string) => (LN.some((l) => l.who === who && t >= l.a && t < l.b) ? timing.env[Math.floor(t * FPS)] ?? 0 : 0);

type Cam = { x: number; y: number; z: number };
type Shot = { cam: Cam; at?: Record<string, { x: number; y: number }>; world: React.ReactNode; over?: React.ReactNode; tag?: string; moon?: boolean };
const camSeq = (t: number, keys: [number, Cam][], d = 0.55): Cam => {
  let c = keys[0][1];
  for (const [at, k] of keys.slice(1)) { const q = ramp(t, at, at + d); c = { x: c.x + (k.x - c.x) * q, y: c.y + (k.y - c.y) * q, z: c.z + (k.z - c.z) * q }; }
  return c;
};
const MID: Cam = { x: 540, y: 960, z: 1 };

/* ---------- cast ---------- */
export const KASHEM: Look = { skin: "#c98b55", hair: "#e9e5dc", style: "bald", top: "#c6dcd2", outfit: "panjabi", legs: "#4d5f9e", lungi: true, glasses: true, mustache: true, beard: "#f1eee8", cap: "#fbfaf4", streaks: true };
const KHALA: Look = { skin: "#c98b55", hair: "#2a2630", style: "short", top: "#d8434f", outfit: "shirt", legs: "#8e3a86", fat: 1.12, sleeve: 0.45, saree: { cloth: "#8e3a86", border: "#f2b63c" } };
type Who = keyof typeof GOFUR | "kashem" | "khala";
const LOOK: Record<Who, Look> = { ...GOFUR, kashem: KASHEM, khala: KHALA };
const SEED: Record<Who, number> = { gofur: 1, gofurNight: 1, palash: 2, haru: 3, kashem: 4, khala: 5 };
/** a character; `talk` names the voice that moves the mouth */
const A = (t: number, who: Who, p: Omit<CharProps, "frame" | "mouth" | "look"> & { talk?: string }) => {
  const { talk, front, ...rest } = p;
  const keys = who === "gofur" || who === "gofurNight";
  return <Char {...rest} look={LOOK[who]} seed={SEED[who]} frame={t * FPS} mouth={talk ? mouthOf(t, talk) : 0} front={keys ? <>{front}<Keys /></> : front} />;
};
const bob = (t: number, on: boolean) => (on ? -Math.abs(Math.sin(t * 9)) * 14 : 0);

const PALM_OUT: Pose = { l: [-168, -290], le: [-140, -210], r: [112, -170] };
const COUNT: Pose = { l: [-44, -228], le: [-132, -220], r: [44, -262], re: [136, -228] };
const EAT: Pose = { l: [-112, -170], r: [46, -356], re: [142, -246] };
const SIP: Pose = { l: [-112, -170], r: [30, -340], re: [140, -250] };
const MEASURE: Pose = { l: [-150, -250], le: [-150, -212], r: [150, -250], re: [150, -212] };
const HUDDLE: Pose = { l: [-40, -300], le: [-126, -240], r: [40, -300], re: [126, -240] };

const GX = 420, GS = 1.05, CS = 1.0;
const headTop = (x: number, y: number, s: number) => ({ x, y: y - 570 * s });

/** the shop front: every daytime scene there uses this layout */
const shop = (t: number, o: { sky?: Sky; gofur?: { face?: CharProps["face"]; gaze?: number; pose?: Pose; tilt?: number; front?: React.ReactNode } | null; wipe?: number; open?: number; on?: React.ReactNode; front?: React.ReactNode; bench?: React.ReactNode }) => (
  <g>
    <ShopBack sky={o.sky ?? "day"} wipe={o.wipe} />
    {o.gofur !== null && A(t, "gofur", { x: GX, y: BEHIND, s: GS, face: "smile", pose: POSES.down, talk: "gofur", ...o.gofur })}
    <ShopCounter open={o.open} night={o.sky === "night"} />
    {o.on}
    {o.bench}
    <Bench x={800} y={1590} w={330} />
    {o.front}
  </g>
);

/* ---------- shots ---------- */

// HOOK: thug, thug, DUNG on the lock (the title lands one word per hit), then the voice starts inside:
// a dark hand passes over the 500s and lifts one coin
const HITS = timing.hits;
const punch = (t: number) => HITS.reduce((k, h, i) => (t >= h ? k + [0.6, 0.8, 1.5][i] * Math.exp(-(t - h) * 9) : k), 0);
const hook = (t: number): Shot => {
  const v = t - (L("P1") - 0.1); // seconds since the cut inside
  const k = punch(t);
  if (v < 0)
    return {
      cam: { x: 370 + Math.sin(t * 95) * 9 * k, y: 1010 + Math.cos(t * 80) * 9 * k, z: 1.6 + 0.16 * HITS.filter((h) => t >= h).length + 0.1 * k },
      world: <g><ShopBack sky="night" /><Shutters night /><Padlock x={370} y={1080} s={1.5} r={Math.sin(t * 34) * 13 * k} /></g>,
      over: <><AbsoluteFill style={{ background: "radial-gradient(circle at 50% 62%, transparent 25%, #000 95%)", opacity: 0.75 }} /><AbsoluteFill style={{ background: "#d5202e", opacity: t >= HITS[2] ? 0.4 * Math.exp(-(t - HITS[2]) * 7) : 0 }} /><HookTitle t={t} /></>,
    };
  const down = ramp(v, 0.3, 1.5), up = ramp(v, 1.95, 2.85);
  const hy = 560 + down * 710 - up * 330;
  return {
    cam: { x: 540, y: 980, z: 1.02 + 0.04 * ramp(v, 0, 3) },
    world: (
      <g>
        <rect x={-500} y={-500} width={2080} height={3200} fill="#1a2048" />
        <path d="M540 200 L-100 2100 H1180Z" fill="#fff3c4" opacity={0.1} />
        <rect x={-500} y={1590} width={2080} height={1000} fill="#3a2a2c" /><path d="M-500 1590 H1580" stroke={INK} strokeWidth={7} />
        <CashBox x={540} y={1340} s={1.12} lid={ramp(v, 0, 0.35, 0.3, 1)} coins={v > 1.95 ? 2 : 3} />
        {v > 1.95 && <Coin at={[822, hy + 20]} r={56} />}
        <PinchHand x={790} y={hy} s={0.95} skin="#2c2a4c" sleeve="#211f3d" line="#0f0e20" />
      </g>
    ),
    over: <HookTitle t={t} />,
  };
};
const HookTitle: React.FC<{ t: number }> = ({ t }) => {
  const out = ramp(t, LE("P1") + 0.1, LE("P1") + 0.35);
  if (out >= 1) return null;
  const land = (i: number, from: number) => ({ opacity: t >= HITS[i] ? 1 : 0, s: interpolate(pop(t, HITS[i] - 0.06, 11), [0, 1], [from, 1]) });
  const a = land(0, 1.35), b = land(1, 1.6), c = land(2, 1.7);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 900, transform: `translateY(${-out * 760}px)` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 860, background: "linear-gradient(#000b, #0007 70%, transparent)" }} />
      <div style={{ position: "absolute", top: 150, width: 1080, textAlign: "center", fontSize: 124, fontWeight: 700, lineHeight: 1.2, opacity: a.opacity, transform: `scale(${a.s})`, ...outlined("#fff", 20) }}>গফুর মিয়ার</div>
      <div style={{ position: "absolute", left: 540, top: 420, opacity: b.opacity, transform: `translate(-50%,-50%) rotate(-5deg) scale(${b.s})` }}>
        <div style={{ background: "#e02f3c", border: `10px solid ${INK}`, borderRadius: 34, padding: "4px 56px 22px", fontSize: 126, fontWeight: 700, color: "#fff", lineHeight: 1.15, boxShadow: "0 14px 0 #0006" }}>অদ্ভুত</div>
      </div>
      <div style={{ position: "absolute", top: 525, width: 1080, textAlign: "center", fontSize: 178, fontWeight: 700, lineHeight: 1.15, opacity: c.opacity, transform: `rotate(-3deg) scale(${c.s})`, whiteSpace: "nowrap", ...outlined("#ffd62e", 26) }}>এক টাকা!</div>
    </div>
  );
};

// P2: Palash introduces himself, then the customer who never gets her change
const intro = (t: number): Shot => ({
  cam: camSeq(t, [[0, { x: 700, y: 1290, z: 1.4 }], [L("P2") + 1.1, { x: 520, y: 1130, z: 1.02 }]], 0.8),
  world: shop(t, {
    gofur: { face: "sly", gaze: 1, pose: COUNT, front: <Coin at={[44, -282]} /> }, open: 1,
    front: A(t, "palash", { x: 720, y: FRONT, s: 0.98, face: "happy", talk: "palash", pose: EAT, front: <Biscuit at={[52, -330]} /> }),
  }),
});
const noChange = (t: number): Shot => {
  const no = t > L("G1") - 0.12;
  if (no)
    return {
      cam: { ...MID, z: 1 + 0.05 * ramp(t, L("G1"), LE("G1") + 0.5) },
      world: <g><Sunburst a="#e2553f" b="#ef7350" frame={t * FPS} cy={1250} />{A(t, "gofur", { x: 540, y: 2130, s: 2.0, face: "angry", talk: "gofur", pose: { l: [-160, -330], le: [-150, -240], r: [160, -330], re: [150, -240] }, tilt: Math.sin(t * 14) * 5 })}</g>,
    };
  return {
    cam: camSeq(t, [[0, { x: 480, y: 1130, z: 1.15 }], [M.kipta + 0.9, { x: 500, y: 1080, z: 1.4 }]], 1.0),
    world: shop(t, {
      gofur: { face: "sly", gaze: t > M.kipta + 1.2 ? -1 : 1, pose: POSES.chest },
      front: A(t, "khala", { x: 690, y: FRONT, s: 0.98, face: "flat", gaze: -1, pose: PALM_OUT }),
    }),
  };
};

// P3: Kashem Chacha's corner; on his last day his palm was out too (the clue, disguised as one more customer)
const kashemCorner = (t: number): Shot => {
  const last = t > M.sesh - 0.1 && t < M.sesh + 1.05;
  if (last)
    return {
      cam: { x: 520, y: 1100, z: 1.3 },
      world: shop(t, {
        gofur: { face: "flat", gaze: -1, pose: POSES.chest },
        front: A(t, "kashem", { x: 700, y: FRONT, s: 0.98, face: "smile", gaze: -1, pose: PALM_OUT }),
      }),
    };
  const gone = t >= M.sesh + 1.05;
  return {
    cam: gone ? { x: 880, y: 1370, z: 1.5 + 0.1 * ramp(t, M.sesh + 1, LE("P3") + 0.8) } : camSeq(t, [[0, { x: 800, y: 1250, z: 1.2 }], [L("P3"), { x: 860, y: 1290, z: 1.4 }]], 1.2),
    world: shop(t, {
      sky: gone ? "dawn" : "day",
      gofur: { face: "smile", gaze: 1 },
      bench: !gone && A(t, "kashem", { x: 950, y: FRONT, s: 0.98, face: "happy", gaze: -1, pose: SIP, front: <TeaGlass x={30} y={-322} s={0.7} fill={0.7} steam={1} frame={t * FPS} /> }),
      front: gone ? <g><TeaGlass x={900} y={1590} s={0.8} fill={0} /><path d="M1040 1780 L1010 1420 Q1004 1370 960 1380" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M1040 1780 L1010 1420 Q1004 1370 960 1380" fill="none" stroke="#a8683a" strokeWidth={14} strokeLinecap="round" /></g> : null,
    }),
  };
};

// G2: dawn. The key is at his waist, the lock is fine, and one taka is missing
const missing = (t: number): Shot => {
  const shock = t > M.tobu - 0.12;
  if (shock)
    return {
      cam: { ...MID, z: 1 + 0.05 * ramp(t, M.tobu, LE("G2") + 0.3) },
      world: <g><Sunburst a="#2f5fa8" b="#3f77c4" frame={t * FPS} cy={1250} />{A(t, "gofur", { x: 540, y: 2130, s: 2.0, face: "shock", talk: "gofur", pose: POSES.headHold, tilt: Math.sin(t * 16) * 3 })}</g>,
    };
  return {
    cam: { x: 470, y: 1060, z: 1.45 + 0.1 * ramp(t, LE("P3") + 0.45, L("G2") + 0.4) },
    world: shop(t, {
      sky: "dawn", open: 1,
      gofur: { face: t < L("G2") - 0.1 ? "flat" : "shock", gaze: t < L("G2") ? 1 : 0, pose: t < L("G2") - 0.1 ? COUNT : POSES.shrug },
    }),
    tag: "ভোর",
  };
};
// "চাবি আমার কোমরে, তালাও ঠিক": the two facts the whole mystery stands on
const keyAndLock = (t: number): Shot => {
  if (t > M.tala - 0.08)
    return { cam: { x: 370, y: 1010, z: 1.75 + 0.1 * ramp(t, M.tala, M.tobu) }, world: <g><ShopBack sky="dawn" /><Shutters /><Padlock x={370} y={1080} s={1.5} r={Math.sin((t - M.tala) * 24) * 10 * Math.exp(-(t - M.tala) * 3)} /></g> };
  return {
    cam: { x: 540, y: 1000, z: 1.02 + 0.06 * ramp(t, L("G2"), M.tala) },
    world: <g><Sunburst a="#ffcf94" b="#ffdcae" frame={t * FPS} cy={1100} />{A(t, "gofur", { x: 540, y: 1700, s: 2.5, face: "shock", talk: "gofur", pose: { l: [-112, -170], r: [92, -196], re: [168, -240] } })}<circle cx={655} cy={1300} r={190} fill="none" stroke="#e02f3c" strokeWidth={14} pathLength={100} strokeDasharray={`${100 * ramp(t, L("G2") + 0.25, L("G2") + 0.8)} 200`} strokeLinecap="round" /></g>,
  };
};
const notes500 = (t: number): Shot => ({
  cam: camSeq(t, [[0, { x: 400, y: 1130, z: 1.5 }], [M.chor500 - 0.1, { x: 540, y: 1090, z: 1.1 }]], 0.7),
  world: (
    <g>
      <rect x={-500} y={-500} width={2080} height={3200} fill="#ffd9a8" />
      <rect x={-500} y={1480} width={2080} height={1200} fill="#d8a45c" /><path d="M-500 1480 H1580" stroke={INK} strokeWidth={7} />
      <CashBox x={540} y={1230} s={1.05} coins={3} slot />
    </g>
  ),
});
const salaryCut = (t: number): Shot => ({
  cam: { x: 560, y: 1130, z: 1.16 },
  at: { gofur: headTop(GX, BEHIND, GS) },
  world: shop(t, {
    sky: "dawn", open: 1,
    gofur: { face: "angry", gaze: 1, pose: POSES.pointR },
    front: A(t, "palash", { x: 770, y: FRONT, s: 0.96, face: "shock", gaze: -1, pose: EAT, tilt: Math.sin(t * 20) * 2, front: <Biscuit at={[46, -368]} /> }),
  }),
});

// P5: three days, three empty coin slots; then Haru Master walks in
const threeDays = (t: number): Shot => ({
  cam: MID,
  world: (
    <g>
      <Sunburst a="#f0a63a" b="#f8bd58" frame={t * FPS} cy={1100} />
      {[0, 1, 2].map((i) => {
        const s = pop(t, L("P5") - 0.1 + i * 0.42, 10), x = 210 + i * 330, y = 1000 + (i % 2) * 60;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${(i - 1) * 5}) scale(${s})`}>
            <rect x={-140} y={-210} width={280} height={420} rx={24} fill="#fffaf0" stroke={INK} strokeWidth={9} />
            <path d="M-140 -186 Q-140 -210 -116 -210 H116 Q140 -210 140 -186 V-110 H-140Z" fill="#d8433f" stroke={INK} strokeWidth={9} />
            <text x={0} y={-134} fontSize={58} fontWeight={700} fill="#fff" textAnchor="middle" fontFamily={HIND}>{["১ম", "২য়", "৩য়"][i]} দিন</text>
            <circle cx={0} cy={36} r={86} fill="none" stroke="#a97a1c" strokeWidth={9} strokeDasharray="20 14" />
            <text x={0} y={62} fontSize={76} fontWeight={700} fill="#d8323c" textAnchor="middle" fontFamily={HIND}>−১৳</text>
          </g>
        );
      })}
      {A(t, "palash", { x: 540, y: 2060, s: 1.25, face: "sad", gaze: 0, pose: POSES.shrug })}
    </g>
  ),
});
const haruComes = (t: number): Shot => {
  const k = ramp(t, M.aslen - 0.25, M.aslen + 0.85), x = 1300 - 560 * k;
  return {
    cam: { x: 600, y: 1180, z: 1.15 },
    world: shop(t, {
      gofur: { face: "flat", gaze: 1 },
      front: <g>{A(t, "palash", { x: 250, y: FRONT, s: 0.92, face: "shock", gaze: 1, pose: HUDDLE })}{A(t, "haru", { x, y: FRONT + bob(t, k < 1), s: 1.04, face: "flat", gaze: -1, pose: MEASURE, front: <Tape a={[-154, -250]} b={[154, -250]} /> })}</g>,
    }),
  };
};
// "ডিগ্রি ছাড়া বিজ্ঞানী": he proudly shows an empty certificate; Palash cannot hold his laugh, and Haru notices
const noDegree = (t: number): Shot => {
  const laugh = t > M.hashi - 0.25;
  return {
    cam: { ...MID, z: 1 + 0.05 * ramp(t, M.digri, LE("P5") + 0.4) },
    world: (
      <g>
        <Sunburst a="#b8457c" b="#cb5c91" frame={t * FPS} cy={1250} />
        {A(t, "haru", {
          x: 645, y: 2130, s: 1.72, face: laugh ? "angry" : "sly", gaze: laugh ? -1 : 0, tilt: laugh ? -5 : 3, pose: { l: [-104, -190], le: [-150, -150], r: [146, -236], re: [168, -170] },
          front: (
            <g transform={`translate(146 -262) rotate(6) scale(${pop(t, M.digri + 0.05, 9)})`}>
              <rect x={-84} y={-66} width={168} height={128} rx={6} fill="#b9772a" stroke={INK} strokeWidth={6} /><rect x={-68} y={-50} width={136} height={96} fill="#fffaf0" stroke={INK} strokeWidth={4} />
              <path d="M-34 -30 H34" stroke="#b9a98a" strokeWidth={5} strokeLinecap="round" />
              <text x={0} y={34} fontSize={62} fontWeight={700} fill="#d8323c" textAnchor="middle" fontFamily={HIND}>০</text>
            </g>
          ),
        })}
        {A(t, "palash", { x: 215, y: 2060 + (laugh ? -Math.abs(Math.sin(t * 17)) * 16 : 0), s: 1.2, face: "happy", gaze: 1, talk: "palash", pose: laugh ? HUDDLE : POSES.down, tilt: laugh ? Math.sin(t * 17) * 5 : 0 })}
      </g>
    ),
  };
};
const haruSays = (t: number): Shot => {
  const w = ramp(t, M.maap - 0.1, M.maap + 0.5);
  return {
    cam: { ...MID, z: 1 + 0.05 * ramp(t, L("H1"), LE("H1")) },
    world: (
      <g>
        <Sunburst a="#3c8f8a" b="#4fa8a2" frame={t * FPS} cy={1250} />
        {A(t, "haru", { x: 540, y: 2130, s: 2.0, face: t < M.maap ? "angry" : "sly", talk: "haru", pose: t < M.maap - 0.1 ? POSES.pointR : { l: [-60 - 100 * w, -260], le: [-150, -212], r: [60 + 100 * w, -260], re: [150, -212] }, front: t < M.maap - 0.1 ? undefined : <Tape a={[-60 - 104 * w, -260]} b={[60 + 104 * w, -260]} /> })}
      </g>
    ),
  };
};

// P6: flour on the floor at night; at dawn bare footprints to the door, and a coin the thief dropped
const flourNight = (t: number): Shot => {
  const a = LE("H1") + 0.35, k = ramp(t, a, M.bhore - 0.2);
  const hx = 330 + Math.sin(t * 3.2) * 90;
  return {
    cam: { x: 540, y: 1180, z: 1.02 },
    world: (
      <g>
        <Floor night flour={k} />
        <circle cx={860} cy={1250} r={420} fill="#ffd97a" opacity={0.16} />
        {A(t, "palash", { x: 850, y: 1660, s: 0.95, face: "sheepish", gaze: -1, pose: { l: [-150, -300], le: [-140, -220], r: [112, -170] }, front: <g transform="translate(-150 -290)"><path d="M-26 0 H26 L20 70 H-20Z" fill="#ffe08a" stroke={INK} strokeWidth={6} /><rect x={-30} y={-14} width={60} height={16} rx={5} fill="#5a5f70" stroke={INK} strokeWidth={5} /><path d="M-8 60 Q0 16 8 60Z" fill="#ff7a2f" /><path d="M-20 -14 Q0 -46 20 -14" fill="none" stroke={INK} strokeWidth={5} /></g> })}
        {A(t, "haru", { x: hx, y: 1690, s: 1.02, face: "flat", gaze: 1, pose: { l: [-60, -230], le: [-140, -210], r: [120, -230 + Math.sin(t * 19) * 14], re: [140, -200] }, front: <g transform="translate(-40 -230)"><path d="M-54 56 Q-66 -30 -36 -60 H36 Q66 -30 54 56Z" fill="#e3cfa0" stroke={INK} strokeWidth={6} /><path d="M-36 -60 Q0 -80 36 -60 Q0 -44 -36 -60Z" fill="#fff" stroke={INK} strokeWidth={4} /></g> })}
        {Array.from({ length: 14 }, (_, i) => { const q = (t * 1.6 + i / 14) % 1; return <circle key={i} cx={hx + 122 + ((i * 37) % 80) - 40} cy={1450 + q * 260} r={5 + (i % 3) * 3} fill="#fff" opacity={1 - q * 0.7} />; })}
      </g>
    ),
  };
};
const prints = (t: number): Shot => {
  const n = Math.min(PRINTS.length, Math.max(0, Math.ceil((t - M.bhore - 0.12) / 0.16)));
  return {
    cam: camSeq(t, [[0, { x: 520, y: 1330, z: 1.1 }], [LE("P6") - 0.5, { x: 590, y: 1190, z: 1.75 }]], 0.9),
    world: <Floor flour={1} prints={n} coin />,
  };
};

// P7: Palash's foot is measured; two hours of questioning
const measureFoot = (t: number): Shot => {
  const w = ramp(t, L("P7") - 0.1, L("P7") + 1.1);
  return {
    cam: { x: 590, y: 1190, z: 1.32 },
    world: (
      <g>
        <rect x={-500} y={-500} width={2080} height={3200} fill="#8fcfc0" />
        <rect x={-500} y={1420} width={2080} height={1200} fill="#d9b67c" /><path d="M-500 1420 H1580" stroke={INK} strokeWidth={7} />
        <Foot x={300} y={1420} s={1.35} skin={GOFUR.palash.skin} cloth={GOFUR.palash.legs} />
        <TapeLine x={284} y={1450} w={600 * w} />
        <PinchHand x={300 + 600 * w} y={1450} s={0.8} r={24} skin={GOFUR.haru.skin} sleeve={GOFUR.haru.top} />
      </g>
    ),
  };
};
const interrogation = (t: number): Shot => {
  const k = t - M.jera, sw = Math.sin(t * 3) * 1.6;
  return {
    cam: { x: 500, y: 1180, z: 1.16 + 0.05 * ramp(t, M.jera, LE("P7") + 0.4) },
    world: (
      <g>
        <rect x={-500} y={-500} width={2080} height={3200} fill="#1c2030" />
        <rect x={-500} y={1640} width={2080} height={1000} fill="#2a2a38" />
        <g transform={`rotate(${sw} 620 100)`}><path d="M620 -400 V470" stroke={INK} strokeWidth={10} /><path d="M620 520 L240 1800 H1000Z" fill="#ffe9a0" opacity={0.22} /><path d="M540 540 Q550 460 620 460 Q690 460 700 540Z" fill="#c9593f" stroke={INK} strokeWidth={7} /><circle cx={620} cy={545} r={26} fill="#fff6b8" stroke={INK} strokeWidth={5} /></g>
        <g transform="translate(200 700)"><circle r={120} fill="#fffaf0" stroke={INK} strokeWidth={10} />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -100 V-84" stroke={INK} strokeWidth={7} />)}<path transform={`rotate(${k * 480})`} d="M0 10 V-86" stroke={INK} strokeWidth={8} strokeLinecap="round" /><path transform={`rotate(${60 + k * 40})`} d="M0 10 V-56" stroke="#d8323c" strokeWidth={11} strokeLinecap="round" /></g>
        {A(t, "palash", { x: 640, y: 1800, s: 1.12, face: "sad", gaze: -1, pose: HUDDLE, tilt: 5 })}
        {[0, 1].map((i) => <path key={i} transform={`translate(${560 + i * 160} ${1130 + ((t * 260 + i * 120) % 240)})`} d="M0 -20 Q17 5 0 14 Q-17 5 0 -20Z" fill="#7fd4ff" stroke={INK} strokeWidth={4} />)}
        {A(t, "haru", { x: 270, y: 1830, s: 1.2, face: "angry", gaze: 1, pose: { l: [-66, -200], le: [-158, -232], r: [172, -350 + Math.sin(t * 15) * 14], re: [150, -250] }, tilt: 4 })}
      </g>
    ),
  };
};

// P8: nobody dares to measure the owner; his feet are muddy
const whoDares = (t: number): Shot => ({
  cam: camSeq(t, [[0, { x: 560, y: 1160, z: 1.1 }], [L("P8") + 0.7, { x: 480, y: 1080, z: 1.25 }]], 0.8),
  world: shop(t, {
    gofur: { face: "angry", gaze: 1, pose: POSES.hips },
    front: <g>{A(t, "haru", { x: 700, y: FRONT, s: 1.02, face: "sheepish", gaze: t < L("P8") + 0.9 ? -1 : 1, pose: { l: [-100, -250 + 60 * ramp(t, L("P8") + 0.6, L("P8") + 1.2)], le: [-140, -210], r: [90, -170], re: [130, -200] }, front: <path d={`M-100 ${-250 + 60 * ramp(t, L("P8") + 0.6, L("P8") + 1.2)} Q0 -60 90 -170`} fill="none" stroke="#ffd23c" strokeWidth={16} /> })}{A(t, "palash", { x: 940, y: FRONT + 20, s: 0.94, face: "shock", gaze: -1, pose: HUDDLE })}</g>,
  }),
});
const muddyFeet = (t: number): Shot => {
  if (t > L("G4") - 0.15)
    return {
      cam: { x: 560, y: 1180, z: 1.12 },
      at: { gofur: headTop(500, FRONT, 1.12) },
      world: <g><Outdoors sky="dawn" /><Tree x={930} y={1510} s={1} />{A(t, "gofur", { x: 500, y: FRONT, s: 1.12, face: "sheepish", gaze: -1, talk: "gofur", pose: POSES.shrug })}<path d="M390 1772 Q400 1738 500 1748 Q610 1736 622 1772 Q500 1790 390 1772Z" fill="#6b4527" stroke={INK} strokeWidth={5} /><Bodna x={760} y={1720} s={0.8} /></g>,
    };
  const k = ramp(t, M.othocho, LE("P8") + 0.4);
  return {
    cam: { x: 610, y: 1170, z: 1.22 },
    world: (
      <g>
        <rect x={-500} y={-500} width={2080} height={3200} fill="#ffd9a8" />
        <rect x={-500} y={1420} width={2080} height={1200} fill="#c29c62" /><path d="M-500 1420 H1580" stroke={INK} strokeWidth={7} />
        <Foot x={360} y={1420} s={1.35} skin={GOFUR.gofur.skin} cloth={GOFUR.gofur.legs} mud={1 - 0.25 * k} />
        <path d="M200 1440 Q500 1404 980 1440 Q1060 1490 900 1520 Q500 1550 220 1516 Q120 1480 200 1440Z" fill="#6b4527" stroke={INK} strokeWidth={7} />
        <path d={`M730 850 Q690 1000 ${700 + Math.sin(t * 30) * 5} 1310`} stroke={INK} strokeWidth={44} fill="none" /><path d={`M730 850 Q690 1000 ${700 + Math.sin(t * 30) * 5} 1310`} stroke="#8fd6f5" strokeWidth={30} fill="none" />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={640 + i * 44} cy={1300 - Math.abs(Math.sin(t * 9 + i)) * 60} r={13} fill="#8fd6f5" stroke={INK} strokeWidth={5} />)}
        <Bodna x={930} y={900} s={1.4} r={-24} />
      </g>
    ),
  };
};

// P9: two in the morning; something white walks towards the graveyard
const peek = (t: number, brave: boolean): Shot => {
  const hide = ramp(t, M.koiya, M.koiya + 0.55);
  return {
    cam: brave ? { x: 560, y: 1240, z: 1.32 } : camSeq(t, [[0, { x: 500, y: 1150, z: 1.0 }], [L("P9") - 0.2, { x: 560, y: 1220, z: 1.25 }]], 1),
    world: (
      <g>
        <Outdoors sky="night" moon={[900, 420]} />
        <Tree x={850} y={1510} s={0.9} night />
        {A(t, "haru", { x: brave ? 740 - 455 * hide : 760, y: 1780 + bob(t, hide > 0 && hide < 1), s: 1.04, face: brave ? (hide > 0.1 ? "sheepish" : "angry") : "flat", gaze: 1, pose: brave && hide < 0.1 ? { l: [-66, -200], le: [-158, -232], r: [100, -420], re: [160, -300] } : HUDDLE })}
        {A(t, "palash", { x: 440, y: 1790, s: 1.0, face: "shock", gaze: 1, pose: HUDDLE, tilt: Math.sin(t * 34) * 2 })}
        <Tree x={-10} y={1960} s={1.2} night />
      </g>
    ),
    tag: "রাত ২টা", moon: true,
  };
};
const ghostWalk = (t: number): Shot => {
  const k = (t - M.sada) / (M.master - M.sada);
  return {
    cam: { x: 540, y: 1100, z: 1.05 + 0.08 * k },
    world: <g><NightRoad /><WhiteFigure x={540 + 14 * Math.sin(t)} y={1700 - 210 * k} s={0.95 - 0.27 * k} t={t} /><Mist t={t} /></g>,
    moon: true,
  };
};

// P10: the grave, three coins, a hand with one more; then the face
const grave = (t: number): Shot => ({
  cam: camSeq(t, [[0, { x: 600, y: 1080, z: 1.0 }], [L("P10") - 0.2, { x: 560, y: 1240, z: 1.35 }]], 1.4),
  world: <g><Graveyard coins={3} /><Mist t={t} /></g>,
  moon: true,
});
const coinsClose = (t: number): Shot => {
  const k = ramp(t, M.rakh - 0.2, M.rakh + 0.6);
  return {
    cam: { x: 400, y: 1395, z: 2.35 + 0.15 * ramp(t, M.mathar, M.gofur) },
    world: (
      <g>
        <Graveyard coins={3} />
        {[0, 1, 2].map((i) => { const at = M.mathar + 0.35 + i * 0.3, r = ramp(t, at, at + 0.35); return r > 0 && r < 1 ? <circle key={i} cx={262 + i * 68} cy={1432 + i * 10} r={30 + r * 34} fill="none" stroke="#fff3c4" strokeWidth={7} opacity={1 - r} /> : null; })}
        {k > 0 && <g><Coin at={[466, 1130 + 322 * k]} r={28} /><PinchHand x={452} y={1118 + 322 * k} s={0.42} r={8} skin={GOFUR.gofur.skin} sleeve="#1d1b38" /></g>}
      </g>
    ),
    moon: true,
  };
};
const graveMan = (t: number, zoom: number, face: CharProps["face"] = "sleepy") => (
  <g>
    <Graveyard coins={4} />
    {A(t, "gofurNight", { x: 680, y: 1790, s: 1.12 * zoom, face, talk: "gofur", tilt: -7 + Math.sin(t * 1.3) * 2, pose: { l: [-150, -230], le: [-140, -190], r: [112, -170] }, front: <NightCloth /> })}
    <Mist t={t} />
  </g>
);
const reveal = (t: number): Shot => ({
  cam: { x: 660, y: 1290, z: 1.75 + 0.12 * ramp(t, M.gofur, L("G5")) },
  world: graveMan(t, 1), moon: true,
});
// G5: "নেও কাশেম ভাই, তোমার খুচরা।" and the palm he once left empty
const sleepTalk = (t: number): Shot => {
  const mem = pop(t, M.sedin - 0.1, 14);
  return {
    cam: camSeq(t, [[0, { x: 600, y: 1200, z: 1.2 }], [M.sedin - 0.25, { x: 610, y: 1130, z: 1.06 }]], 1.0),
    world: (
      <g>
        {graveMan(t, 1)}
        {mem > 0 && (
          <g transform={`translate(330 1000) scale(${mem})`}>
            <circle r={226} fill="#fff3c4" opacity={0.25} /><clipPath id="memOrb"><circle r={200} /></clipPath>
            <g clipPath="url(#memOrb)">
              <rect x={-210} y={-210} width={420} height={420} fill="#e8cf9c" />
              {A(t, "kashem", { x: 30, y: 330, s: 0.86, face: "smile", gaze: -1, pose: PALM_OUT })}
              <rect x={-210} y={-210} width={420} height={420} fill="#b9772a" opacity={0.22} />
            </g>
            <circle r={200} fill="none" stroke="#fff3c4" strokeWidth={12} />
          </g>
        )}
      </g>
    ),
    moon: true,
  };
};

// P11: the morning after
const quiet = (t: number): Shot => ({
  cam: { x: 560, y: 1150, z: 1.12 + 0.08 * ramp(t, L("P11") - 0.4, M.tarpor) },
  world: shop(t, {
    gofur: { face: "sad", gaze: 0, pose: POSES.down, tilt: 7 },
    front: <g>{A(t, "haru", { x: 700, y: FRONT, s: 1.02, face: "sad", gaze: -1, pose: POSES.down })}{A(t, "palash", { x: 935, y: FRONT + 20, s: 0.94, face: "sad", gaze: -1, pose: POSES.down })}</g>,
  }),
});
const wipeBoard = (t: number): Shot => {
  const w = ramp(t, M.tarpor + 0.35, M.tarpor + 1.7);
  const hx = 120 + 205 * w, hy = 690 + Math.sin(t * 18) * 30;
  return {
    cam: { x: 330, y: 800, z: 1.8 },
    world: shop(t, {
      gofur: { face: "smile", gaze: -1, pose: { l: [(hx - GX) / GS + 17, (hy - BEHIND) / GS], le: [-200, -430], r: [112, -170] }, front: <g transform={`translate(${(hx - GX) / GS} ${(hy - BEHIND) / GS})`}><path d="M-50 -34 Q0 -54 48 -30 L54 36 Q0 56 -52 34Z" fill="#f4e3c0" stroke={INK} strokeWidth={6} /><path d="M-34 -10 H34 M-34 12 H34" stroke="#d8434f" strokeWidth={5} /></g> },
      wipe: w,
    }),
  };
};
const myThree = (t: number): Shot => {
  const no = t > M.ferot - 0.2;
  return {
    cam: camSeq(t, [[0, { x: 580, y: 1140, z: 1.2 }], [M.ferot - 0.2, { x: 480, y: 1050, z: 1.45 }]], 0.5),
    world: shop(t, {
      wipe: 1,
      gofur: { face: no ? "sly" : "smile", gaze: no ? -1 : 1, pose: no ? COUNT : POSES.down },
      front: A(t, "palash", { x: 710, y: FRONT, s: 0.97, face: no ? "flat" : "happy", gaze: no ? 0 : -1, pose: PALM_OUT }),
    }),
  };
};

// P12: he leaves with the key; the cash is short again
const busLeaves = (t: number): Shot => {
  const a = L("P12") - 0.45, x = 480 + 60 * (t - a) + 900 * ramp(t, M.porodin - 0.9, M.porodin + 0.5);
  return {
    cam: { x: 540, y: 1240, z: 1.25 },
    world: (
      <g>
        <Outdoors sky="day" /><Tree x={940 - (t - a) * 60} y={1510} s={0.95} /><Tree x={80 - (t - a) * 60} y={1510} s={0.8} />
        <rect x={-500} y={1590} width={2080} height={300} fill="#6a6f80" stroke={INK} strokeWidth={6} /><path d="M-500 1740 H1580" stroke="#fff" strokeWidth={12} strokeDasharray="90 70" />
        <Bus x={x} y={1690} t={t}>{A(t, "gofur", { x: -40, y: 0, s: 0.92, face: "happy", gaze: 1, pose: { l: [-112, -170], r: [96, -400], re: [140, -290] }, front: <g transform="translate(52 -214)"><Keys /></g> })}</Bus>
      </g>
    ),
  };
};
const countAgain = (t: number): Shot => {
  const kom = t > M.kom - 0.08;
  if (kom)
    return {
      cam: { ...MID, z: 1 + 0.06 * ramp(t, M.kom, LE("P12") + 0.8) },
      world: (
        <g>
          <Sunburst a="#6b3fa0" b="#7f52b8" frame={t * FPS} cy={1250} />
          {A(t, "palash", { x: 540, y: 2080, s: 1.95, face: "shock", talk: "palash", pose: POSES.headHold, tilt: Math.sin(t * 24) * 2 })}
          <g transform={`translate(${800 + (t - M.kom) * 60} ${1350 + 900 * Math.max(0, t - M.kom - 0.15) ** 2}) rotate(${(t - M.kom) * 260}) scale(2)`}><Biscuit at={[0, 0]} /></g>
        </g>
      ),
    };
  return {
    cam: { x: 520, y: 1080, z: 1.3 + 0.12 * ramp(t, M.porodin, M.kom) },
    world: shop(t, {
      sky: "dawn", wipe: 1, open: 1, gofur: null,
      on: null,
      front: null,
      bench: <g>
        <clipPath id="behindCounter"><rect x={-500} y={-500} width={2080} height={1640} /></clipPath>
        <g clipPath="url(#behindCounter)">{A(t, "palash", { x: 440, y: 1430, s: 1.02, face: "flat", gaze: 1, talk: "palash", pose: COUNT, front: <Coin at={[44, -282]} /> })}</g>
      </g>,
    }),
  };
};

// P13: one more coin on the grave. Who?
const lastGrave = (t: number): Shot => {
  const shine = pop(t, M.aij - 0.35, 8);
  return {
    cam: camSeq(t, [[0, { x: 420, y: 1360, z: 1.7 }], [M.aij, { x: 450, y: 1395, z: 2.05 }]], 1.2),
    world: (
      <g>
        <Graveyard coins={4} />
        {shine > 0 && <g><circle cx={534} cy={1458} r={70} fill="#fff3a0" opacity={0.35 + 0.15 * Math.sin(t * 7)} /><g transform={`translate(534 1458) scale(${shine})`}><Coin at={[0, 0]} r={30} /></g>{[[-58, -52], [60, -44], [8, -84]].map(([x, y], i) => <path key={i} transform={`translate(${534 + x} ${1458 + y}) scale(${0.7 + 0.4 * Math.sin(t * 6 + i * 2)})`} d="M0 -22 Q3 -3 22 0 Q3 3 0 22 Q-3 3 -22 0 Q-3 -3 0 -22Z" fill="#fff36b" stroke={INK} strokeWidth={3} />)}</g>}
        <Mist t={t} />
      </g>
    ),
    moon: true,
  };
};
const whoCard = (t: number): Shot => {
  if (t > END - 0.45) return { cam: { x: 370, y: 1010, z: 1.75 }, world: <g><ShopBack sky="night" /><Shutters night /><Padlock x={370} y={1080} s={1.5} r={Math.sin(t * 30) * 5} /></g> }; // back to the lock: the loop
  const a = LE("P13") + 0.1;
  const row: [Who, string, number, number][] = [["palash", "#fde9c8", 290, 810], ["haru", "#d9ecf7", 790, 810], ["gofur", "#e4f1d8", 290, 1210]];
  return {
    cam: MID,
    world: (
      <g>
        <Sunburst a="#262b5c" b="#30366f" frame={t * FPS} cy={1180} />
        {row.map(([w, bg, x, y], i) => <Avatar key={w} id={`who${w}`} x={x} y={y + Math.sin(t * 2 + i) * 8} r={165} look={LOOK[w]} face={(["sheepish", "flat", "sly"] as const)[i]} bg={bg} seed={i} s={pop(t, a + i * 0.12, 11)} />)}
        <g transform={`translate(790 ${1210 + Math.sin(t * 2 + 3) * 8}) scale(${pop(t, a + 0.42, 9)})`}>
          <circle r={176} fill="#10132e" stroke="#ffd62e" strokeWidth={11} strokeDasharray="30 18" />
          <path d="M-96 118 Q-100 20 -44 -6 Q-84 -110 0 -118 Q84 -110 44 -6 Q100 20 96 118 Q0 160 -96 118Z" fill="#3a3f78" />
          <text y={62} fontSize={190} fontWeight={700} fontFamily={HIND} fill="#ffd62e" textAnchor="middle">?</text>
        </g>
      </g>
    ),
    over: (
      <>
        <div style={{ position: "absolute", top: 330, width: 1080, textAlign: "center", fontSize: 190, fontWeight: 700, lineHeight: 1.2, transform: `rotate(-3deg) scale(${pop(t, a, 9)})`, ...outlined("#ffd62e", 28) }}>কে নিল?</div>
        <div style={{ position: "absolute", top: 1590, left: 540, transform: `translateX(-50%) scale(${pop(t, a + 0.7, 10)})`, background: "#e02f3c", color: "#fff", border: `9px solid ${INK}`, borderRadius: 70, padding: "8px 54px 20px", fontSize: 76, fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 12px 0 #0006" }}>কমেন্টে বলেন</div>
      </>
    ),
  };
};

const SHOTS: [number, (t: number) => Shot][] = [
  [0, hook], [LE("P1") + 0.25, intro], [M.kipta - 0.1, noChange], [L("G1") - 0.12, noChange], [LE("G1") + 0.42, kashemCorner], [M.sesh - 0.1, kashemCorner], [M.sesh + 1.05, kashemCorner],
  [LE("P3") + 0.45, missing], [L("G2") - 0.05, keyAndLock], [M.tala - 0.08, keyAndLock], [M.tobu - 0.12, missing], [LE("G2") + 0.3, notes500], [LE("P4") + 0.18, salaryCut], [LE("G3") + 0.65, threeDays], [M.aslen - 0.25, haruComes], [M.digri - 0.08, noDegree], [L("H1") - 0.12, haruSays],
  [LE("H1") + 0.35, flourNight], [M.bhore - 0.1, prints], [LE("P6") + 0.6, measureFoot], [M.jera - 0.08, interrogation], [LE("P7") + 0.4, whoDares], [M.othocho - 0.08, muddyFeet], [L("G4") - 0.15, muddyFeet],
  [LE("G4") + 0.55, (t: number) => peek(t, false)], [M.sada - 0.08, ghostWalk], [M.master - 0.06, (t: number) => peek(t, true)], [LE("P9") + 0.6, grave], [M.mathar - 0.08, coinsClose], [M.gofur - 0.08, reveal],
  [L("G5") - 0.4, sleepTalk], [LE("G5") + 1.0, quiet], [M.tarpor - 0.08, wipeBoard], [M.amar3 - 0.08, myThree], [LE("P11") + 0.65, busLeaves], [M.porodin - 0.08, countAgain], [M.kom - 0.08, countAgain],
  [LE("P12") + 0.6, lastGrave], [LE("P13") + 0.1, whoCard],
];

/* ---------- overlay text ---------- */
function outlined(fill: string, stroke: number): React.CSSProperties {
  return { color: fill, WebkitTextStroke: `${stroke}px ${INK}`, paintOrder: "stroke fill", textShadow: "0 10px 0 #0004" };
}
const Bubble: React.FC<{ t: number; line: Line; x: number; y: number }> = ({ t, line, x, y }) => {
  const left = Math.min(Math.max(x, 330), 750);
  return (
    <div style={{ position: "absolute", left, top: y, transform: `translate(-50%,-100%) scale(${0.6 + 0.4 * pop(t, line.a, 12)})`, transformOrigin: "50% 100%" }}>
      <div style={{ background: "#fff", border: `7px solid ${INK}`, borderRadius: 44, padding: "12px 34px 18px", fontSize: 62, lineHeight: 1.25, fontWeight: 700, color: INK, textAlign: "center", width: "max-content", maxWidth: 680 }}>{line.words.map((w) => w[0]).join(" ")}</div>
      <svg width={60} height={46} style={{ position: "absolute", left: `calc(50% + ${x - left}px - 30px)`, top: "calc(100% - 8px)" }}><path d="M4 3 L30 40 L56 3" fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" /></svg>
    </div>
  );
};
const BigWords: React.FC<{ t: number }> = ({ t }) => {
  const w = timing.big.find((b) => t >= b.a && t < b.b);
  if (!w) return null;
  const s = pop(t, w.a - 0.03, w.soft ? 14 : 9);
  const shake = w.soft ? 0 : Math.sin((t - w.a) * 55) * 12 * Math.exp(-(t - w.a) * 6);
  const two = w.text.includes("\n");
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 250, width: 1080, height: 460, background: "radial-gradient(ellipse 60% 50% at 50% 50%, #0b0f24bb 0%, #0b0f2455 55%, transparent 80%)" }} />
      <div style={{ position: "absolute", top: 480, left: 10, width: 1060, textAlign: "center", whiteSpace: "pre-line", fontSize: two ? 112 : 138, lineHeight: 1.18, fontWeight: 700, transform: `translate(${shake}px, -50%) rotate(-3deg) scale(${interpolate(s, [0, 1], [w.soft ? 0.88 : 1.3, 1])})`, ...outlined("#fff", 24) }}>
        {w.text.split(/(\*[^*]+\*)/).map((p, i) => <span key={i} style={p.startsWith("*") ? outlined("#ffd62e", 24) : undefined}>{p.replace(/\*/g, "")}</span>)}
      </div>
    </>
  );
};

export const GofurVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const idx = SHOTS.reduce((best, [a], i) => (t >= a ? i : best), 0);
  const [a0, make] = SHOTS[idx];
  const shot = make(t);
  const { cam } = shot;
  const line = LN.find((l) => l.words.length > 0 && t >= l.a && t < l.b + 0.4 && shot.at?.[l.who]);
  const p = line && shot.at![line.who];
  const tagS = shot.tag ? pop(t, a0 + 0.05) * (1 - ramp(t, a0 + 2.2, a0 + 2.5)) : 0;
  const firstTag = shot.tag && SHOTS.findIndex(([a, m]) => m(a + 0.01).tag === shot.tag) === idx;
  return (
    <AbsoluteFill style={{ fontFamily: HIND, background: "#1a2048" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540 ${960 + DROP}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>{shot.world}</g>
      </svg>
      {shot.moon && <AbsoluteFill style={{ background: "#0c1440", opacity: 0.08 }} />}
      <AbsoluteFill style={{ boxShadow: `inset 0 0 ${shot.moon ? 260 : 220}px ${shot.moon ? "#05081e99" : "#1a1a3040"}` }} />
      {firstTag && tagS > 0 && <div style={{ position: "absolute", left: 540, top: 250, transform: `translate(-50%,-50%) rotate(-2deg) scale(${tagS})`, background: "#ffd53d", color: INK, fontSize: 60, fontWeight: 700, padding: "6px 34px 12px", borderRadius: 60, border: `6px solid ${INK}`, whiteSpace: "nowrap", boxShadow: "0 9px 0 #0002" }}>{shot.tag}</div>}
      {line && p && <Bubble t={t} line={line} x={540 + (p.x - cam.x) * cam.z} y={Math.min(Math.max(960 + DROP + (p.y - cam.y) * cam.z - 20, 480), 1220)} />}
      {shot.over}
      <BigWords t={t} />
      {a0 > 0 && t - a0 < 0.08 && !shot.moon && <AbsoluteFill style={{ background: "#fff", opacity: 0.35 * (1 - (t - a0) / 0.08) }} />}
      <Audio src={staticFile("gofur/mix.wav")} />
    </AbsoluteFill>
  );
};
