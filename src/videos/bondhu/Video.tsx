import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Char, CharProps, INK, Look, Pose, POSES, mixPose } from "../dorji/chars";
import { Heart, Phone, Sparkle, Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import {
  BedBack, BedFront, ChairBack, Corridor, DarkLane, Drip, Flask, FruitBag, Hammer, Ladder, Ledger, Monitor, NightStreet, OldBag,
  PhotoFrame, Polaroid, PrayerMat, Rickshaw, School, Seated, SepiaDefs, Shadow, ShopFront, Sign, Slate, Tasbih, TeaCup, Ward,
} from "./set";
import timing from "./timing.json";

const FPS = 60;
export const BONDHU_FRAMES = timing.total;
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
const GAP = timing.gaps as Record<string, number>; // silent holds added after these lines: [start, length]
const HOLD = (k: string) => LE(k) + (GAP[k] ?? 0);

const speaking = (t: number, who: string) => LN.some((l) => l.who === who && t >= l.a && t < l.b);
const mouthOf = (t: number, who: string) => (speaking(t, who) ? timing.env[Math.floor(t * FPS)] ?? 0 : 0);

const posed = (t: number, keys: [number, Pose][]): Pose => {
  let prev = keys[0][1];
  let cur = prev;
  let at = -1;
  for (const [k, p] of keys) if (t >= k) { prev = cur; cur = p; at = k; }
  return mixPose(prev, cur, pop(t, at, 13));
};

type Cam = { x: number; y: number; z: number };
type Anchor = { x: number; y: number };
type Shot = { cam: Cam; at: Record<string, Anchor>; world: React.ReactNode; over?: React.ReactNode; tag?: string; old?: boolean; dim?: number };

const C = (t: number, p: Omit<CharProps, "frame" | "mouth"> & { who?: string }) => <Char {...p} frame={t * FPS} mouth={p.who ? mouthOf(t, p.who) : 0} />;
const lerpCam = (a: Cam, b: Cam, k: number): Cam => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: a.z + (b.z - a.z) * k });

const skin = ["#c98b55", "#dca36c", "#b97c4a", "#e6ae78"];
export const CAST = {
  uncle: { skin: skin[1], hair: "#77737c", style: "bald", top: "#a9d8c0", outfit: "shirt", legs: "#7fb6d9", mustache: true, streaks: true },
  friend: { skin: skin[2], hair: "#6a666f", style: "short", top: "#f4f1e6", trim: "#cfc8b4", outfit: "panjabi", legs: "#f4f1e6", cap: "#fbfaf4", beard: "#8f8b94", mustache: true, streaks: true, fat: 1.05 },
  me: { skin: skin[3], hair: "#1f1c24", style: "short", top: "#4f8fd6", outfit: "shirt", legs: "#363c4c" },
  youngUncle: { skin: skin[1], hair: "#1f1c24", style: "short", top: "#e8504f", outfit: "shirt", legs: "#3d8a5f", lungi: true, mustache: true },
  youngFriend: { skin: skin[2], hair: "#1f1c24", style: "wave", top: "#f6c445", outfit: "shirt", legs: "#47506a" },
  kidUncle: { skin: skin[1], hair: "#1f1c24", style: "kid", top: "#f4f4ee", outfit: "shirt", legs: "#2c3e70", shorts: "#2c3e70", fat: 0.9 },
  kidFriend: { skin: skin[2], hair: "#1f1c24", style: "wave", top: "#f4f4ee", outfit: "shirt", legs: "#2c3e70", shorts: "#2c3e70", fat: 0.9 },
  pal1: { skin: skin[0], hair: "#26222a", style: "wave", top: "#2fb5a4", outfit: "shirt", legs: "#3b4256" },
  pal2: { skin: skin[2], hair: "#1f1c24", style: "short", top: "#f08a3c", outfit: "shirt", legs: "#41475a", mustache: true },
  pal3: { skin: skin[1], hair: "#2a2630", style: "short", top: "#9b6bd1", outfit: "shirt", legs: "#363c4c", glasses: true },
  victim: { skin: skin[1], hair: "#1f1c24", style: "wave", top: "#e9e4d6", outfit: "shirt", legs: "#41475a" },
} satisfies Record<string, Look>;

/* ---------- the ward: one fixed layout so every shot of it matches ---------- */
const FR = { x: 230, seat: 1250, floor: 1450, s: 1.12 };
const UN = { x: 640, y: 1300, s: 1.1 };
const DRIP_X = 880;
const ME_X = 1000;
const head = (x: number, y: number, s: number) => ({ x, y: y - 428 * s - 120 * s });
const UNCLE_HEAD = head(UN.x, UN.y, UN.s);
const FRIEND_HEAD = head(FR.x, FR.seat + 160 * FR.s, FR.s);
const ME_HEAD = head(ME_X, 1480, 1.25);
const FRIEND_SIT: Pose = { l: [-40, -205], le: [-120, -230], r: [58, -212], re: [128, -240] };
const FRIEND_TUG: Pose = { l: [-40, -205], le: [-120, -230], r: [170, -250], re: [120, -290] };
const UNCLE_REST: Pose = { l: [-62, -150], le: [-118, -228], r: [62, -150], re: [118, -228] };

type WardOpts = {
  dawn?: number; clock?: number; tug?: number; spin: number;
  uncle?: { face?: CharProps["face"]; gaze?: number; tilt?: number; pose?: Pose };
  friend?: { face?: CharProps["face"]; gaze?: number; tilt?: number; pose?: Pose } | "pray";
  me?: { x: number; face?: CharProps["face"]; gaze?: number; tilt?: number; pose?: Pose; bag?: boolean; walk?: number };
};

const wardWorld = (t: number, o: WardOpts) => {
  const f = t * FPS;
  const fr = o.friend === "pray" ? null : o.friend ?? {};
  const fpose = fr?.pose ?? FRIEND_SIT;
  const fy = FR.seat + 160 * FR.s;
  const hand = { x: FR.x + fpose.l[0] * FR.s, y: fy + fpose.l[1] * FR.s };
  const un = o.uncle ?? {};
  const upose = un.pose ?? UNCLE_REST;
  const ivTo: [number, number] = [UN.x + upose.r[0] * UN.s, UN.y + upose.r[1] * UN.s];
  const bob = o.me?.walk ? Math.abs(Math.sin(t * 9)) * 14 * o.me.walk : 0;
  return (
    <g>
      <Ward frame={f} dawn={o.dawn} clock={o.clock} />
      <PhotoFrame x={395} y={648} s={0.4} id="sill" small={<KidsPhoto />}><YoungPhoto /></PhotoFrame>
      <Monitor x={930} y={640} frame={f} s={0.85} />
      <Drip x={DRIP_X} to={ivTo} frame={f} />
      <BedBack x={UN.x} />
      {C(t, { look: CAST.uncle, x: UN.x, y: UN.y, s: UN.s, who: "uncle", seed: 2, gaze: un.gaze ?? 0, face: un.face ?? "flat", tilt: un.tilt ?? 0, pose: upose })}
      <BedFront x={UN.x} tug={o.tug} />
      {o.friend === "pray" ? (
        <g>
          <ChairBack x={FR.x - 60} y={FR.seat} s={FR.s} />
          <Tasbih x={FR.x - 60 + 118 * FR.s} y={FR.seat - 40} s={0.9} spin={0} />
          <PrayerMat x={FR.x + 60} y={1430} s={0.95} />
          <Seated id="pray" seat={1390} floor={1470} p={{ look: CAST.friend, x: FR.x + 60, y: 0, s: FR.s, frame: f, seed: 3, gaze: 0.5, face: "sleepy", tilt: -4,
            pose: { l: [-58, -330], le: [-130, -250], r: [58, -330], re: [130, -250] } }} />
        </g>
      ) : (
        <g>
          <ChairBack x={FR.x} y={FR.seat} s={FR.s} />
          <Flask x={FR.x - 95} y={1470} s={0.9} />
          <OldBag x={FR.x + 120} y={1475} s={0.85} />
          <Seated id="friend" seat={FR.seat} floor={FR.floor} p={{ look: CAST.friend, x: FR.x, y: 0, s: FR.s, frame: f, seed: 3, gaze: fr!.gaze ?? 0.4, face: fr!.face ?? "sleepy", tilt: fr!.tilt ?? 0, pose: fpose }} />
          <Tasbih x={hand.x} y={hand.y - 6} s={0.9} spin={o.spin} />
        </g>
      )}
      {o.me && (
        <g transform={`translate(0 ${-bob})`}>
          {C(t, { look: CAST.me, x: o.me.x, y: 1480, s: 1.25, who: "me", seed: 5, gaze: o.me.gaze ?? -1, face: o.me.face ?? "flat", tilt: o.me.tilt ?? 0, pose: o.me.pose ?? POSES.down })}
          {o.me.bag && <FruitBag x={o.me.x + (o.me.pose ?? POSES.down).r[0] * 1.25} y={1480 + (o.me.pose ?? POSES.down).r[1] * 1.25 + 30} s={1} />}
        </g>
      )}
    </g>
  );
};

/* ---------- photos used in the frame on the windowsill (and the last shot) ---------- */
const YoungPhoto: React.FC = () => (
  <g>
    <rect x={-150} y={-110} width={300} height={220} fill="#e7c08a" />
    <g transform="translate(0 -70) scale(0.42)"><Sign x={0} y={0} /></g>
    <Char look={CAST.youngUncle} x={-55} y={190} s={0.42} frame={0} seed={1} face="happy" pose={{ l: [-112, -170], r: [60, -330], re: [140, -260] }} />
    <Char look={CAST.youngFriend} x={55} y={190} s={0.42} frame={0} seed={2} face="happy" pose={{ l: [-60, -330], le: [-140, -260], r: [112, -170] }} />
  </g>
);
const KidsPhoto: React.FC = () => (
  <g>
    <rect x={-60} y={-50} width={120} height={100} fill="#f1d9a4" />
    <Char look={CAST.kidUncle} x={-24} y={70} s={0.17} frame={0} seed={1} face="happy" />
    <Char look={CAST.kidFriend} x={24} y={70} s={0.17} frame={0} seed={2} face="happy" />
    <g transform="translate(0 30) scale(0.18)"><Slate x={0} y={0} /></g>
  </g>
);

/* ---------- hands: the friend's hand comes to rest on the uncle's ---------- */
/** a hand seen from above, palm down, fingers pointing along +x */
const HandTop: React.FC<{ x: number; y: number; r: number; skin: string; s?: number; thumb?: 1 | -1 }> = ({ x, y, r, skin, s = 1, thumb = -1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
    <path d={`M-40 ${thumb * 50} Q20 ${thumb * 120} 60 ${thumb * 112}`} fill="none" stroke={INK} strokeWidth={56} strokeLinecap="round" />
    <path d={`M-40 ${thumb * 50} Q20 ${thumb * 120} 60 ${thumb * 112}`} fill="none" stroke={skin} strokeWidth={40} strokeLinecap="round" />
    {[-54, -18, 18, 54].map((fy, i) => {
      const len = [100, 122, 116, 92][thumb === -1 ? i : 3 - i];
      return (
        <g key={fy}>
          <path d={`M10 ${fy} H${10 + len}`} stroke={INK} strokeWidth={50} strokeLinecap="round" />
          <path d={`M10 ${fy} H${10 + len}`} stroke={skin} strokeWidth={36} strokeLinecap="round" />
          <path d={`M${len - 4} ${fy - 9} q8 9 0 18`} fill="none" stroke="#8a5a3a" strokeWidth={4} />
        </g>
      );
    })}
    <rect x={-120} y={-86} width={150} height={172} rx={60} fill={skin} />
    <path d="M-120 -80 Q-20 -96 26 -76 L30 76 Q-20 96 -120 80" fill="none" />
    {[-54, -18, 18, 54].map((fy) => <path key={fy} d={`M8 ${fy - 10} q10 10 0 20`} fill="none" stroke="#8a5a3a" strokeWidth={4} />)}
    <path d="M-80 -30 q20 8 40 0 M-84 10 q20 8 40 0" fill="none" stroke="#8a5a3a" strokeWidth={4} />
  </g>
);
const Hands: React.FC<{ t: number; k: number; warm?: number }> = ({ t, k, warm = 0 }) => {
  const off = { x: (1 - k) * -340, y: (1 - k) * -460 };
  return (
    <g>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#7fb6d9" />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-300 ${300 + i * 330} Q540 ${220 + i * 330 + Math.sin(i) * 60} 1380 ${330 + i * 330}`} stroke="#6aa2c8" strokeWidth={24} fill="none" />)}
      {warm > 0 && <circle cx={540} cy={1000} r={760} fill="#ffd98a" opacity={0.28 * warm} />}
      {/* the uncle: gown sleeve from the right, hand resting palm down, a cannula taped on it */}
      <path d="M1450 1420 L700 1140" stroke={INK} strokeWidth={210} strokeLinecap="round" />
      <path d="M1450 1420 L700 1140" stroke={CAST.uncle.top} strokeWidth={194} strokeLinecap="round" />
      <path d="M730 1150 L620 1110" stroke={INK} strokeWidth={150} strokeLinecap="round" />
      <path d="M730 1150 L620 1110" stroke={CAST.uncle.skin} strokeWidth={134} strokeLinecap="round" />
      <HandTop x={560} y={1090} r={200} skin={CAST.uncle.skin} s={1.05} thumb={1} />
      <path d="M640 1095 C760 1020 900 900 1400 760" stroke="#e6f1f5" strokeWidth={12} fill="none" />
      <path d="M640 1095 C760 1020 900 900 1400 760" stroke={INK} strokeWidth={3} fill="none" opacity={0.45} />
      <rect x={600} y={1060} width={96} height={60} rx={10} fill="#f6f6f1" stroke={INK} strokeWidth={5} transform="rotate(20 648 1090)" />
      {/* the friend: white sleeve from the top left, hand settling over his friend's hand */}
      <g transform={`translate(${off.x} ${off.y})`}>
        <path d="M-250 380 L380 930" stroke={INK} strokeWidth={220} strokeLinecap="round" />
        <path d="M-250 380 L380 930" stroke={CAST.friend.top} strokeWidth={204} strokeLinecap="round" />
        <path d="M330 890 L430 975" stroke={INK} strokeWidth={156} strokeLinecap="round" />
        <path d="M330 890 L430 975" stroke={CAST.friend.skin} strokeWidth={140} strokeLinecap="round" />
        <Tasbih x={330} y={930} s={1.7} spin={0} />
        <HandTop x={500} y={1030} r={38} skin={CAST.friend.skin} s={1.05} thumb={-1} />
      </g>
      {k > 0.95 && warm > 0 && [0, 1].map((i) => {
        const q = ((t * 0.5 + i / 2) % 1);
        return <Heart key={i} x={540 + (i - 0.5) * 150} y={820 - q * 180} s={1.3} o={(1 - q) * 0.85 * warm} />;
      })}
    </g>
  );
};

/* ---------- round avatars of people, and memory orbs (small sepia circles of past moments) ---------- */
const avatarInner = (look: Look, face: CharProps["face"], r: number, seed: number, bg: string, id: string) => {
  const s = r / 150;
  return (
    <g>
      <clipPath id={id}><circle r={r} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-r} y={-r} width={r * 2} height={r * 2} fill={bg} />
        <Char look={look} x={0} y={r * 0.12 + 428 * s} s={s} frame={0} seed={seed} face={face} />
      </g>
      <circle r={r} fill="none" stroke={INK} strokeWidth={Math.max(5, r * 0.07)} />
    </g>
  );
};
export const Avatar: React.FC<{ x: number; y: number; r: number; look: Look; face?: CharProps["face"]; s?: number; seed?: number; bg?: string; id: string }> = ({ x, y, r, look, face = "happy", s = 1, seed = 0, bg = "#fff6dc", id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={r + 10} fill="#fffdf6" />
    {avatarInner(look, face, r, seed, bg, id)}
  </g>
);
const AvatarHtml: React.FC<{ size: number; look: Look; face?: CharProps["face"]; bg?: string; id: string }> = ({ size, look, face = "happy", bg = "#cfe6f7", id }) => (
  <svg width={size} height={size} viewBox="-130 -130 260 260" style={{ display: "block", margin: "0 auto" }}>{avatarInner(look, face, 122, 1, bg, id)}</svg>
);

type Memory = "kids" | "young" | "tea" | "nights";
const memoryView = (m: Memory, r: number) => {
  if (m === "kids") return <g transform={`scale(${(r * 2.15) / 100})`}><KidsPhoto /></g>;
  if (m === "young") return <g transform={`scale(${(r * 2.1) / 220})`}><YoungPhoto /></g>;
  if (m === "tea") return (
    <g transform={`scale(${r / 150})`}>
      <rect x={-160} y={-160} width={320} height={320} fill="#3b4060" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-150 + i * 24} ${-150 + (i * 37) % 120} l-10 34`} stroke="#cfe6ff" strokeWidth={4} opacity={0.7} />)}
      <TeaCup x={-45} y={60} s={1.5} steam={1} />
      <TeaCup x={50} y={60} s={1.5} steam={1} />
      <Heart x={0} y={-70} s={2} />
    </g>
  );
  return (
    <g transform={`scale(${r / 150})`}>
      <rect x={-160} y={-160} width={320} height={320} fill="#bcd6d2" />
      <Flask x={-55} y={110} s={1.1} />
      <OldBag x={55} y={115} s={0.9} />
      <text x={0} y={-50} fontSize={80} textAnchor="middle">🌙🌙🌙</text>
    </g>
  );
};
const Orbs: React.FC<{ t: number; list: { m: Memory; x: number; y: number; r: number; at: number }[]; out?: number }> = ({ t, list, out = 999 }) => (
  <g>
    {list.map((o, i) => {
      const s = pop(t, o.at, 12) * (1 - ramp(t, out - 0.3, out));
      if (s <= 0) return null;
      const fy = Math.sin(t * 1.3 + i * 1.7) * 10;
      return (
        <g key={i} transform={`translate(${o.x} ${o.y + fy}) scale(${s})`}>
          <circle r={o.r + 26} fill="#fff6cf" opacity={0.35} />
          <circle r={o.r + 10} fill="#fffdf6" stroke={INK} strokeWidth={7} />
          <clipPath id={`orb${i}-${o.m}`}><circle r={o.r} /></clipPath>
          <g clipPath={`url(#orb${i}-${o.m})`} filter="url(#sepia)">
            <rect x={-o.r} y={-o.r} width={o.r * 2} height={o.r * 2} fill="#f3e6c8" />
            {memoryView(o.m, o.r)}
          </g>
        </g>
      );
    })}
  </g>
);

/* ---------- shots ---------- */

const blurWorld = (b: number, node: React.ReactNode) => <g filter={b > 0.5 ? "url(#soft)" : b > 0.1 ? "url(#softer)" : undefined}>{node}</g>;

// HOOK: the title IS the hook. It is on screen, full size, from frame 0 over the blurred ward;
// each word kicks as the voice says it ("অদ্ভুত" stamps in its red sticker, "স্বীকৃতি!" slams), then it flies off
const hook = (t: number): Shot => {
  const push = ramp(t, L("ans"), LE("ans"));
  const creep = interpolate(t, [0, L("ans")], [1.12, 1.24], clamp);
  const jolt = [Wd("q", "অদ্ভুত"), Wd("q", "স্বীকৃতি")].reduce((acc, a) => acc + (t > a && t < a + 0.3 ? Math.sin((t - a) * 90) * 16 * (1 - (t - a) / 0.3) : 0), 0);
  const base = lerpCam({ x: 560, y: 1000, z: creep }, { x: FR.x + 80, y: FRIEND_HEAD.y + 220, z: 1.75 }, push);
  const cam = { ...base, x: base.x + jolt };
  return {
    cam,
    at: {},
    world: blurWorld(1 - ramp(t, L("ans"), L("ans") + 0.6), wardWorld(t, { spin: t * 1.3, uncle: { face: "sleepy" }, friend: { gaze: 0.5 } })),
    dim: 0.5 * (1 - push),
    over: (
      <>
        <HookTitle t={t} />
        {t >= L("ans") && (
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
            <Orbs t={t} list={[
              { m: "kids", x: 205, y: 830, r: 135, at: L("ans") + 0.1 },
              { m: "young", x: 875, y: 830, r: 135, at: L("ans") + 0.4 },
              { m: "tea", x: 205, y: 1560, r: 125, at: Wd("ans", "ভুলতে") },
              { m: "nights", x: 875, y: 1560, r: 125, at: Wd("ans", "ভুলতে") + 0.25 },
            ]} />
          </svg>
        )}
      </>
    ),
  };
};

const HookTitle: React.FC<{ t: number }> = ({ t }) => {
  const out = ramp(t, L("ans") - 0.1, L("ans") + 0.35);
  if (out >= 1) return null;
  const enter = interpolate(pop(t, 0, 10), [0, 1], [1.25, 1]);
  const beat = t > 0.5 ? Math.exp(-(((t - 0.5) % 1.05) * 9)) : 0;
  const kick = (at: number, amt: number) => (t < at ? 0 : Math.exp(-(t - at) * 7) * amt);
  const said = (at: number) => (t >= at ? 1 : 0.85);
  const wA = Wd("q", "বন্ধুকে"), wO = Wd("q", "অদ্ভুত"), wS = Wd("q", "স্বীকৃতি");
  const shake = (at: number) => (t > at && t < at + 0.35 ? Math.sin((t - at) * 70) * 10 * (1 - (t - at) / 0.35) : 0);
  const stick = t < wO ? 0.88 : interpolate(pop(t, wO, 8), [0, 1], [1.45, 1]);
  const slam = t < wS ? 0.9 : interpolate(pop(t, wS, 8), [0, 1], [1.6, 1]);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${-out * 900}px) scale(${enter * (1 + 0.035 * beat)})`, opacity: 1 - out, transformOrigin: "540px 900px" }}>
      <div style={{ position: "absolute", top: 380, width: 1080, textAlign: "center", fontSize: 104, fontWeight: 700, opacity: said(wA), transform: `scale(${1 + kick(wA, 0.08)})`, ...outlined("#ffffff", 20) }}>বন্ধুকে দেওয়া এক</div>
      <div style={{ position: "absolute", left: 540, top: 690, transform: `translate(-50%,-50%) translateX(${shake(wO)}px) rotate(-5deg) scale(${stick})` }}>
        <div style={{ background: "#e02f3c", border: `10px solid ${INK}`, borderRadius: 34, padding: "4px 56px 22px", fontSize: 140, fontWeight: 700, color: "#fff", lineHeight: 1.15, boxShadow: "0 14px 0 #0006", opacity: t < wO ? 0.9 : 1 }}>অদ্ভুত</div>
        {t >= wO && (
          <svg width={620} height={300} viewBox="-310 -150 620 300" style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%,-50%) scale(${pop(t, wO + 0.05, 9)})`, overflow: "visible" }}>
            <path d="M270 -70 l58 -20 M276 0 l62 4 M268 66 l52 22 M-270 -70 l-58 -20 M-276 0 l-62 4 M-268 66 l-52 22" stroke="#ffd62e" strokeWidth={14} strokeLinecap="round" />
          </svg>
        )}
      </div>
      <div style={{ position: "absolute", top: 850, width: 1080, textAlign: "center", fontSize: 230, fontWeight: 700, lineHeight: 1, transform: `translateX(${shake(wS)}px) rotate(-3deg) scale(${slam})`, opacity: t < wS ? 0.85 : 1, ...outlined("#ffd62e", 30) }}>স্বীকৃতি!</div>
      {/* the two friends, side by side, under the title */}
      {[{ x: 330, look: CAST.uncle, id: "hookU", at: 0.1 }, { x: 750, look: CAST.friend, id: "hookF", at: 0.25 }].map((p) => (
        <div key={p.id} style={{ position: "absolute", left: p.x, top: 1430, transform: `translate(-50%,-50%) scale(${t < p.at ? 0.9 : interpolate(pop(t, p.at, 10), [0, 1], [0.9, 1])}) rotate(${p.x < 540 ? -4 : 4}deg)` }}>
          <AvatarHtml size={300} look={p.look} id={p.id} bg="#fff4d6" />
        </div>
      ))}
      <div style={{ position: "absolute", left: 540, top: 1430, transform: `translate(-50%,-50%) scale(${1 + 0.15 * beat})`, fontSize: 110 }}>🤝</div>
    </div>
  );
};

// SCENE 1: the third night. I walk in with fruit; the quiet man by the bed; the flask and the bag under his chair
const arrive = (t: number): Shot => {
  const walk = ramp(t, L("went"), L("went") + 2.4);
  const meX = interpolate(walk, [0, 1], [1320, ME_X]);
  const atFriend = t >= L("saw");
  const nights = t >= L("nights");
  const tug = ramp(t, Wd("saw", "চুপচাপ"), Wd("saw", "চুপচাপ") + 0.5) * (1 - ramp(t, LE("saw") - 0.1, LE("saw") + 0.4));
  const wide: Cam = { x: 600, y: 980, z: ramp(t, L("went"), LE("went"), 1.0, 1.06) };
  const onFriend: Cam = { x: FR.x + 140, y: 1080, z: ramp(t, L("saw"), LE("saw"), 1.45, 1.55) };
  const onFlask: Cam = { x: FR.x + 20, y: 1360, z: ramp(t, L("nights"), LE("nights"), 1.9, 2.1) };
  const cam = nights ? lerpCam(onFriend, onFlask, ramp(t, L("nights"), Wd("nights", "তিন") + 0.1)) : atFriend ? lerpCam(wide, onFriend, ramp(t, L("saw") - 0.2, L("saw") + 0.6)) : wide;
  const clockSpin = ramp(t, Wd("nights", "তিন"), Wd("nights", "তিন") + 1.6) * 3;
  return {
    cam,
    at: {},
    world: wardWorld(t, {
      spin: t * 1.3, tug, clock: clockSpin,
      uncle: { face: "sleepy" },
      friend: { gaze: tug > 0.1 ? 1 : 0.4, face: tug > 0.1 ? "smile" : "flat", pose: tug > 0.05 ? FRIEND_TUG : FRIEND_SIT },
      me: { x: meX, bag: true, walk: walk > 0 && walk < 1 ? 1 : 0, face: atFriend ? "flat" : "smile", gaze: -1, pose: { l: [-112, -170], r: [112, -250], re: [150, -230] } },
    }),
    over: nights ? <ClockBadge t={t} spin={clockSpin} at={Wd("nights", "তিন")} /> : null,
    tag: "হাসপাতালে তৃতীয় রাত",
  };
};

const ClockBadge: React.FC<{ t: number; spin: number; at: number }> = ({ t, spin, at }) => {
  const s = pop(t, at, 10);
  return (
    <svg width={300} height={300} viewBox="-150 -150 300 300" style={{ position: "absolute", left: 700, top: 620, transform: `scale(${s})` }}>
      <circle r={120} fill="#fffdf6" stroke={INK} strokeWidth={10} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -100 V-84" stroke={INK} strokeWidth={7} transform={`rotate(${i * 30})`} />)}
      <path d="M0 0 V-58" stroke={INK} strokeWidth={14} strokeLinecap="round" transform={`rotate(${spin * 30 + 60})`} />
      <path d="M0 0 V-92" stroke="#e02f3c" strokeWidth={8} strokeLinecap="round" transform={`rotate(${spin * 360 + 120})`} />
      <circle r={10} fill={INK} />
      <text x={0} y={60} fontSize={44} fontWeight={700} textAnchor="middle" fill={INK} fontFamily={HIND}>🌙×{Math.min(3, Math.floor(spin + 0.05))}</text>
    </svg>
  );
};

// SCENE 2: "is he your brother?" — "no… a friend"
const talk = (t: number): Shot => {
  const smile = t >= L("smile");
  const answer = t >= L("friend");
  const cam: Cam = answer
    ? { x: 470, y: 1000, z: ramp(t, L("friend"), LE("friend"), 1.32, 1.42) }
    : smile ? { x: 520, y: 1000, z: ramp(t, L("smile"), LE("smile"), 1.2, 1.3) }
      : { x: 800, y: 980, z: ramp(t, L("ask0"), LE("ask"), 1.18, 1.3) };
  const glance = t >= Wd("ask", "ভাই") && t < LE("ask") + 0.8;
  return {
    cam,
    at: { me: ME_HEAD, uncle: UNCLE_HEAD },
    world: wardWorld(t, {
      spin: glance ? 0.4 * t : t * 1.3,
      uncle: { face: smile ? "happy" : "flat", gaze: smile ? -1 : 1, tilt: smile ? -6 : 3 },
      friend: { gaze: glance ? 1 : 0.4, face: answer ? "smile" : "flat", tilt: answer ? 4 : 0 },
      me: { x: ME_X, gaze: -1, tilt: -6, face: "smile", pose: POSES.down },
    }),
    tag: "হাসপাতালে তৃতীয় রাত",
  };
};

// FLASHBACK 1a: two half-pant schoolboys, one slate
const school = (t: number): Shot => {
  const f = t * FPS;
  const k = t - L("pants");
  const doodle = ramp(t, L("pants") + 0.2, LE("pants"));
  return {
    cam: { x: 540, y: 1060, z: ramp(t, L("pants"), LE("pants") + 0.3, 1.25, 1.38) },
    at: {},
    world: (
      <g>
        <School frame={f} />
        <rect x={160} y={1200} width={760} height={40} rx={10} fill="#a86a38" stroke={INK} strokeWidth={7} />
        <path d="M220 1240 V1420 M860 1240 V1420" stroke={INK} strokeWidth={22} strokeLinecap="round" />
        <Seated id="kid1" seat={1205} floor={1420} p={{ look: CAST.kidUncle, x: 380, y: 0, s: 0.95, frame: f, seed: 11, gaze: 1, face: "happy", pose: { l: [-40, -210], r: [150, -230], re: [100, -260] } }} />
        <Seated id="kid2" seat={1205} floor={1420} p={{ look: CAST.kidFriend, x: 700, y: 0, s: 0.95, frame: f, seed: 12, gaze: Math.sin(k * 2) > 0 ? -1 : -0.3, face: "happy", tilt: Math.sin(k * 3) * 3,
          pose: { l: [-150, -230], le: [-100, -260], r: [40, -210] } }} />
        <Slate x={540} y={1000} s={1.05} r={-3} doodle={doodle} />
        {[0, 1].map((i) => <Sparkle key={i} x={540 + (i ? 150 : -150)} y={880 - (i % 2) * 30} s={0.5 + 0.2 * Math.sin(t * 8 + i)} c="#fff" />)}
      </g>
    ),
    tag: "ছোটবেলা",
    old: true,
  };
};

// FLASHBACK 1b: the same two, grown up, hanging their shop's signboard
const signboard = (t: number): Shot => {
  const f = t * FPS;
  const up = ramp(t, L("partner"), L("partner") + 0.8);
  const hit = Math.max(0, Math.sin((t - L("partner")) * 11));
  return {
    cam: { x: 540, y: 820, z: ramp(t, L("partner"), LE("partner") + 0.4, 1.0, 1.1) },
    at: {},
    world: (
      <g>
        <ShopFront frame={f} sign={<Sign x={540} y={interpolate(up, [0, 1], [560, 470])} r={interpolate(up, [0, 1], [-8, 0])} />} />
        <Ladder x={930} y={1330} h={760} />
        {C(t, { look: CAST.youngFriend, x: 940, y: 940, s: 0.95, seed: 13, gaze: -1, face: "happy", pose: { l: [-150, -460], le: [-120, -360], r: [112, -170] } })}
        <Hammer x={940 - 150 * 0.95} y={940 - 460 * 0.95 + hit * 10} r={-60 - hit * 40} s={1.0} />
        {C(t, { look: CAST.youngUncle, x: 380, y: 1480, s: 1.25, seed: 14, gaze: 1, face: "happy", pose: { l: [-112, -170], r: [172, -388], re: [150, -270] }, tilt: -8 })}
      </g>
    ),
    tag: "দোকানের প্রথম দিন",
    old: true,
  };
};

// SCENE 2b: "a friend AND a business partner?"
const doubt = (t: number): Shot => {
  const cam: Cam = t >= L("said") ? { x: 560, y: 1000, z: ramp(t, L("said"), LE("said"), 1.3, 1.36) } : { x: 800, y: 980, z: ramp(t, L("surp0"), LE("spoil"), 1.22, 1.36) };
  return {
    cam,
    at: { me: ME_HEAD, uncle: UNCLE_HEAD },
    world: wardWorld(t, {
      spin: t * 1.3,
      uncle: { face: t >= L("said") ? "smile" : "flat", gaze: 1, tilt: t >= L("said") ? -4 : 0 },
      friend: { gaze: 0.4, face: "smile" },
      me: { x: ME_X, gaze: -1, face: t >= Wd("spoil", "নষ্ট") ? "sad" : "shock", tilt: -4, pose: t >= L("spoil") ? POSES.shrug : POSES.down },
    }),
    tag: "হাসপাতালে তৃতীয় রাত",
  };
};

// FLASHBACK 2a: profit and loss, and plenty of fights
const fights = (t: number): Shot => {
  const f = t * FPS;
  const fight = t >= Wd("fights", "ঝগড়াও");
  const leave = ramp(t, Wd("fights", "ঝগড়াও") + 0.7, LE("fights") + 0.2);
  return {
    cam: { x: 540, y: 1000, z: ramp(t, L("fights"), LE("fights"), 1.15, 1.25) },
    at: {},
    world: (
      <g>
        <ShopFront frame={f} sign={<Sign x={540} y={470} />} />
        <rect x={200} y={1150} width={680} height={180} rx={10} fill="#a86a38" stroke={INK} strokeWidth={7} />
        <Ledger x={540} y={1120} s={1.0} r={fight ? 8 : 0} />
        {C(t, { look: CAST.youngUncle, x: interpolate(leave, [0, 1], [330, 1300]), y: 1480, s: 1.25, seed: 14, gaze: leave > 0 ? 1 : 1, face: fight ? "angry" : "flat", tilt: leave > 0 ? 6 : 0,
          pose: posed(t, [[L("fights"), POSES.down], [Wd("fights", "ঝগড়াও"), POSES.pointR], [Wd("fights", "ঝগড়াও") + 0.7, POSES.down]]) })}
        {C(t, { look: CAST.youngFriend, x: 760, y: 1480, s: 1.25, seed: 13, gaze: -1, face: fight ? "angry" : "flat", pose: fight ? POSES.shrug : POSES.hips })}
        {fight && [[330, 860], [760, 860]].map(([x, y], i) => <text key={i} x={x + 90} y={y - Math.sin(t * 12 + i) * 8} fontSize={80} textAnchor="middle">💢</text>)}
      </g>
    ),
    tag: "লাভ-লোকসান, ঝগড়া",
    old: true,
  };
};

// FLASHBACK 2b: the same night, in the rain, he comes back with two cups of tea
const tea = (t: number): Shot => {
  const f = t * FPS;
  const come = ramp(t, L("never"), L("never") + 1.6);
  const give = ramp(t, Wd("never", "একটা") - 0.2, Wd("never", "একটা") + 0.4);
  return {
    cam: { x: 600, y: 1000, z: ramp(t, L("never"), LE("never"), 1.18, 1.32) },
    at: {},
    world: (
      <g>
        <ShopFront frame={f} night rain sign={<Sign x={540} y={470} />} />
        <rect x={200} y={1150} width={680} height={180} rx={10} fill="#7a5232" stroke={INK} strokeWidth={7} />
        <Ledger x={700} y={1120} s={0.9} />
        {C(t, { look: CAST.youngFriend, x: 760, y: 1480, s: 1.25, seed: 13, gaze: give > 0.3 ? -1 : 0, face: give > 0.5 ? "happy" : "sad", pose: give > 0.5 ? { l: [-170, -270], le: [-130, -220], r: [112, -170] } : POSES.down })}
        {C(t, { look: CAST.youngUncle, x: interpolate(come, [0, 1], [-200, 380]), y: 1480, s: 1.25, seed: 14, gaze: 1, face: give > 0.3 ? "happy" : "sheepish", pose: { l: [-112, -170], r: [interpolate(give, [0, 1], [110, 190]), -280], re: [150, -240] } })}
        <TeaCup x={interpolate(come, [0, 1], [-200, 380]) + interpolate(give, [0, 1], [110, 190]) * 1.25} y={1480 - 280 * 1.25 - 10} s={0.8} frame={f} />
        <TeaCup x={interpolate(come, [0, 1], [-200, 380]) - 112 * 1.25} y={1480 - 170 * 1.25 - 10} s={0.8} frame={f} />
        {give > 0.9 && [0, 1].map((i) => {
          const q = ((t - Wd("never", "একটা")) * 0.7 + i / 2) % 1;
          return <Heart key={i} x={560 + i * 60} y={800 - q * 120} s={1} o={1 - q} />;
        })}
      </g>
    ),
    tag: "সেই রাতেই",
    old: true,
  };
};

// SCENE 3: the belief. Slow push into the uncle's face; everything else goes dark
const belief = (t: number): Shot => {
  const cam: Cam = { x: UN.x - 20, y: UNCLE_HEAD.y + 140, z: ramp(t, L("soft"), LE("hashr"), 1.5, 2.3) };
  return {
    cam,
    at: { uncle: UNCLE_HEAD },
    world: wardWorld(t, { spin: t * 1.3, uncle: { face: t < L("hashr") ? "sleepy" : "sad", gaze: -0.4, tilt: -3 }, friend: {} }),
    dim: ramp(t, L("soft"), L("belief") + 1, 0, 0.35),
    tag: "হাসপাতালে তৃতীয় রাত",
  };
};

// the beads stop at "intercede"
const beads = (t: number): Shot => {
  const stop = Wd("plead", "সুপারিশ");
  const spin = t < stop ? t * 1.3 : stop * 1.3;
  return {
    cam: { x: FR.x + 60, y: FR.seat - 60, z: ramp(t, L("plead"), LE("plead"), 2.1, 2.3) },
    at: {},
    world: wardWorld(t, { spin, uncle: { face: "sad" }, friend: { gaze: t > stop ? 0 : 0.6, face: t > stop ? "sad" : "sleepy", tilt: t > stop ? 5 : 0 } }),
    dim: 0.35,
    tag: "হাসপাতালে তৃতীয় রাত",
  };
};

const prayerWords = (t: number): Shot => {
  const cam: Cam = { x: 470, y: 900, z: ramp(t, L("dua"), LE("dua"), 1.5, 1.62) };
  const stop = Wd("plead", "সুপারিশ") * 1.3;
  return {
    cam,
    at: { uncle: UNCLE_HEAD },
    world: wardWorld(t, { spin: stop, uncle: { face: t > Wd("dua", "ওকেও") ? "smile" : "sad", gaze: -1, tilt: t > Wd("dua", "ওকেও") ? -7 : -3 }, friend: { gaze: 1, face: "sad", tilt: 6 } }),
    dim: 0.35,
    tag: "হাসপাতালে তৃতীয় রাত",
  };
};

// silence: his hand comes to rest on his friend's hand
const handsShot = (t: number): Shot => ({
  cam: { x: 540, y: 960, z: ramp(t, LE("dua"), HOLD("dua"), 1.0, 1.08) },
  at: {},
  world: (
    <g>
      <Hands t={t} k={ramp(t, LE("dua"), LE("dua") + 0.9)} />
      <Orbs t={t} list={[
        { m: "kids", x: 250, y: 500, r: 140, at: LE("dua") + 0.5 },
        { m: "young", x: 830, y: 560, r: 140, at: LE("dua") + 0.9 },
        { m: "tea", x: 300, y: 1390, r: 130, at: LE("dua") + 1.3 },
      ]} />
    </g>
  ),
  dim: 0.25,
});

// SCENE 4: alone in the corridor; through the glass the friend is still with him
const corridor = (t: number): Shot => {
  const f = t * FPS;
  const inside = (
    <g transform="translate(-40 160) scale(0.4)">
      {wardWorld(t, { spin: t * 1.3, uncle: { face: "sleepy" }, friend: { gaze: 0.8, tilt: 6 } })}
    </g>
  );
  return {
    cam: { x: 560, y: 980, z: ramp(t, L("amazed"), LE("such"), 1.0, 1.12) },
    at: {},
    world: (
      <g>
        <Corridor frame={f} trolley={ramp(t, L("hall"), LE("hall"))} inside={inside} />
        {C(t, { look: CAST.me, x: 790, y: 1560, s: 1.3, seed: 5, gaze: -0.8, face: t < Wd("amazed", "অবাক") + 0.4 ? "shock" : "sad", tilt: 7, pose: POSES.down })}
        <ThoughtGlimpses t={t} />
      </g>
    ),
    tag: "হাসপাতালের করিডোর",
  };
};

/** what he keeps seeing while he stands there: the two of them as boys, as young shopkeepers, and the two old hands */
const ThoughtGlimpses: React.FC<{ t: number }> = ({ t }) => {
  const at = [L("hall") + 0.3, L("hall") + (LE("hall") - L("hall")) * 0.55, L("such")];
  const end = LE("such") + 0.4;
  if (t < at[0] - 0.4 || t > end) return null;
  const grow = pop(t, at[0], 12) * (1 - ramp(t, end - 0.3, end));
  const k = t >= at[2] ? 2 : t >= at[1] ? 1 : 0;
  const fadeIn = ramp(t, at[k], at[k] + 0.35);
  const c = { x: 430, y: 740, r: 215 };
  const view = (i: number) => i === 0 ? <g filter="url(#sepia)"><g transform="scale(1.42)"><YoungPhoto /></g></g>
    : i === 1 ? <g filter="url(#sepia)"><g transform="scale(3.6)"><KidsPhoto /></g></g>
      : <g transform="translate(-248 -460) scale(0.46)"><Hands t={t} k={1} warm={1} /></g>;
  return (
    <g opacity={grow}>
      {[[730, 905, 16], [695, 870, 24], [655, 830, 32]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r * pop(t, at[0] - 0.3 + i * 0.1, 12)} fill="#fffdf6" stroke={INK} strokeWidth={6} />
      ))}
      <g transform={`translate(${c.x} ${c.y}) scale(${grow})`}>
        <circle r={c.r + 14} fill="#fffdf6" stroke={INK} strokeWidth={8} />
        <clipPath id="thought"><circle r={c.r} /></clipPath>
        <g clipPath="url(#thought)">
          <rect x={-c.r} y={-c.r} width={c.r * 2} height={c.r * 2} fill="#f3e6c8" />
          {k > 0 && <g opacity={1 - fadeIn}>{view(k - 1)}</g>}
          <g opacity={k === 0 ? 1 : fadeIn}>{view(k)}</g>
        </g>
      </g>
    </g>
  );
};

// SCENE 5a: what I used to think friends were — three snapshots
const SNAPS: [string, string, (t: number) => React.ReactNode][] = [
  ["ঘোরা", "#9ad6f0", (t) => (
    <g>
      <rect x={-200} y={60} width={400} height={140} fill="#c9b18a" />
      <circle cx={130} cy={-120} r={40} fill="#ffe46b" />
      {C(t, { look: CAST.me, x: -110, y: 260, s: 0.5, seed: 21, face: "happy", pose: POSES.raise })}
      {C(t, { look: CAST.pal1, x: 0, y: 260, s: 0.5, seed: 22, face: "happy", pose: POSES.hips })}
      {C(t, { look: CAST.pal2, x: 110, y: 260, s: 0.5, seed: 23, face: "happy", pose: POSES.shrug })}
    </g>
  )],
  ["আড্ডা আর চা", "#f6c98a", (t) => (
    <g>
      <rect x={-200} y={80} width={400} height={120} fill="#8a5a2f" />
      {C(t, { look: CAST.me, x: -80, y: 260, s: 0.5, seed: 24, face: "happy", gaze: 1, pose: { l: [-112, -170], r: [80, -300], re: [140, -240] } })}
      {C(t, { look: CAST.pal3, x: 90, y: 260, s: 0.5, seed: 25, face: "happy", gaze: -1, pose: { l: [-80, -300], le: [-140, -240], r: [112, -170] } })}
      <TeaCup x={-40} y={110} s={0.4} frame={t * FPS} />
      <TeaCup x={50} y={110} s={0.4} frame={t * FPS} />
    </g>
  )],
  ["গোপন কথা", "#d7c4f0", (t) => (
    <g>
      {C(t, { look: CAST.pal1, x: -60, y: 270, s: 0.55, seed: 26, face: "sly", gaze: 1, tilt: 10, pose: { l: [-112, -170], r: [70, -420], re: [130, -300] } })}
      {C(t, { look: CAST.me, x: 90, y: 270, s: 0.55, seed: 27, face: "shock", gaze: -1, tilt: -4 })}
      <text x={10} y={-110} fontSize={50} textAnchor="middle">🤫</text>
    </g>
  )],
];
const memories = (t: number): Shot => {
  const f = t * FPS;
  const at = [L("thought") + 0.15, L("thought") + 1.0, L("thought") + 1.85];
  return {
    cam: { x: 540, y: 960, z: ramp(t, L("thought"), LE("thought"), 1.0, 1.05) },
    at: {},
    world: (
      <g>
        <Sunburst a="#f3dcb2" b="#f7e5c2" frame={f} />
        {SNAPS.map(([label, bg, draw], i) => {
          const s = pop(t, at[i] - 0.1, 12);
          if (s <= 0) return null;
          const pos = [[300, 640, -7], [770, 900, 6], [360, 1260, -3]][i];
          return <Polaroid key={i} id={`snap${i}`} x={pos[0]} y={pos[1]} r={pos[2]} s={0.95 * s} bg={bg} label={label}>{draw(t)}</Polaroid>;
        })}
      </g>
    ),
  };
};

// SCENE 5b: but a real friend is the one you never doubt — the two hands again
const realFriend = (t: number): Shot => {
  const a = L("real"), d = (LE("real") - L("real")) / 4;
  return {
    cam: { x: 540, y: 960, z: ramp(t, L("real"), LE("eyes"), 1.04, 1.14) },
    at: {},
    world: (
      <g>
        <Hands t={t} k={1} warm={ramp(t, L("real"), L("real") + 1)} />
        <Orbs t={t} list={[
          { m: "nights", x: 250, y: 500, r: 140, at: a + 0.2 },
          { m: "tea", x: 830, y: 540, r: 140, at: a + d },
          { m: "kids", x: 290, y: 1390, r: 130, at: a + d * 2 },
          { m: "young", x: 820, y: 1420, r: 130, at: a + d * 3 },
        ]} />
      </g>
    ),
  };
};

// SCENE 5c: going home in a rickshaw, phone in hand
const meOnRickshaw = (t: number, o: { face: CharProps["face"]; gaze?: number; phone?: boolean; tilt?: number }) => {
  const f = t * FPS;
  const bump = Math.sin(t * 14) * 3;
  return (
    <g>
      <NightStreet frame={f} />
      <g transform={`translate(0 ${bump})`}>
        <Rickshaw x={420} y={1620} s={1.1} frame={f} />
        <Seated id="riding" seat={1620 - 400 * 1.1} floor={1620 - 200 * 1.1} p={{ look: CAST.me, x: 420, y: 0, s: 1.1, frame: f, seed: 5, face: o.face, gaze: o.gaze ?? 0.6, tilt: o.tilt ?? 6,
          pose: o.phone ? { l: [-40, -230], le: [-120, -230], r: [60, -280], re: [130, -240] } : { l: [-40, -205], r: [40, -205] } }} />
        {o.phone && <Phone x={420 + 70 * 1.1} y={1620 - 400 * 1.1 + 160 * 1.1 - 290 * 1.1} r={-10} s={0.75} />}
      </g>
    </g>
  );
};

const rickshaw = (t: number): Shot => {
  const are = t >= L("are") && t < LE("are") + 0.3;
  return {
    cam: { x: 560, y: 1080, z: ramp(t, L("are"), LE("year"), 1.05, 1.14) },
    at: {},
    world: meOnRickshaw(t, { face: are ? "happy" : t >= L("year") ? "sad" : "smile", phone: t >= L("mine"), gaze: t >= L("mine") ? 1 : 0.6 }),
    over: t >= L("mine") ? <PhoneScreen t={t} /> : null,
    tag: "ফেরার পথে",
  };
};

const CONTACTS = ["রনি দোস্ত", "শুভ (স্কুল)", "মামুন ভাই", "আম্মু", "তানভীর"];
const PhoneScreen: React.FC<{ t: number }> = ({ t }) => {
  const s = pop(t, L("mine"), 12);
  const chat = t >= L("year");
  const pick = Math.min(2, Math.floor((t - L("mine")) / ((LE("mine") - L("mine")) / 3)));
  return (
    <div style={{ position: "absolute", left: 600, top: 600, width: 430, height: 700, transform: `scale(${s}) rotate(3deg)`, background: "#20232e", border: `9px solid ${INK}`, borderRadius: 56, padding: 22, boxShadow: "0 18px 0 #0005" }}>
      <div style={{ background: "#f4f6fb", borderRadius: 34, height: "100%", overflow: "hidden", padding: "24px 22px" }}>
        {!chat ? (
          <>
            <div style={{ fontSize: 34, fontWeight: 700, color: "#5b6170", marginBottom: 14 }}>কন্ট্যাক্টস</div>
            {CONTACTS.map((c, i) => (
              <div key={c} style={{ display: "flex", alignItems: "center", justifyContent: "flex-start", width: "100%", boxSizing: "border-box", textAlign: "left", gap: 14, fontSize: 40, fontWeight: 600, color: INK, padding: "8px 12px", borderRadius: 18, marginBottom: 8, background: [0, 1, 4][pick] === i ? "#ffd62e" : "#fff" }}>
                <AvatarHtml size={62} look={[CAST.pal1, CAST.pal2, CAST.pal3, CAST.uncle, CAST.victim][i]} id={`contact${i}`} bg="#e6ecf5" /><span style={{ flex: 1, textAlign: "left" }}>{c}</span>
              </div>
            ))}
          </>
        ) : (
          <>
            <div style={{ fontSize: 38, fontWeight: 700, color: INK, borderBottom: "3px solid #d8dbe4", paddingBottom: 12 }}>রনি দোস্ত</div>
            <div style={{ margin: "18px 0 4px" }}><AvatarHtml size={200} look={CAST.pal1} id="ronnyChat" /></div>
            <div style={{ fontSize: 26, color: "#8a8f9c", textAlign: "center", margin: "6px 0 12px", fontWeight: 600 }}>৮ মাস আগে</div>
            <div style={{ background: "#fff", border: "3px solid #d8dbe4", borderRadius: 26, padding: "10px 20px 14px", fontSize: 38, fontWeight: 600, color: INK, width: "fit-content", transform: `scale(${pop(t, L("year") + 0.2)})`, transformOrigin: "0 0" }}>ঈদ মোবারক দোস্ত 🌙</div>
            <div style={{ background: "#d7f5c7", borderRadius: 26, padding: "10px 20px 14px", fontSize: 38, fontWeight: 600, color: INK, width: "fit-content", marginLeft: "auto", marginTop: 14, transform: `scale(${pop(t, L("year") + 0.6)})`, transformOrigin: "100% 0" }}>তোকেও দোস্ত 🤍</div>
          </>
        )}
      </div>
    </div>
  );
};

// SCENE 5d: everyone is busy with their own life — three lives in three panels, then they come together
const PANELS: [string, string, (t: number) => React.ReactNode][] = [
  ["অফিসে", "#dfe6f0", (t) => (
    <g>
      <rect x={-540} y={60} width={1080} height={200} fill="#a86a38" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={140 + (i % 2) * 20} y={-10 - i * 34} width={160} height={30} fill="#f6f1e2" stroke={INK} strokeWidth={4} />)}
      {[0, 1, 2].map((i) => <rect key={i} x={-330 + i * 16} y={10 - i * 34} width={150} height={30} fill="#fff8e0" stroke={INK} strokeWidth={4} />)}
      {C(t, { look: CAST.pal1, x: 0, y: 330, s: 0.7, seed: 31, face: "sad", gaze: 0.5, pose: POSES.headHold })}
    </g>
  )],
  ["সংসারে", "#f6d9d9", (t) => (
    <g>
      {C(t, { look: CAST.pal2, x: -60 + Math.sin(t * 2) * 30, y: 330, s: 0.7, seed: 32, face: "sleepy", gaze: 0, pose: POSES.hold })}
      <g transform={`translate(${-60 + Math.sin(t * 2) * 30} ${330 - 230 * 0.7})`}>
        <ellipse cx={0} cy={0} rx={70} ry={44} fill="#ffe9c8" stroke={INK} strokeWidth={5} />
        <circle cx={-44} cy={-10} r={32} fill="#e6ae78" stroke={INK} strokeWidth={5} />
      </g>
      <text x={240} y={-20} fontSize={60}>🍼</text>
    </g>
  )],
  ["বিদেশে", "#cfe6f7", (t) => (
    <g>
      <text x={-300 + ((t * 40) % 120)} y={40} fontSize={130} textAnchor="middle">✈️</text>
      {C(t, { look: CAST.pal3, x: 60, y: 330, s: 0.7, seed: 33, face: "flat", gaze: -0.5, pose: { l: [-112, -170], r: [150, -200], re: [140, -240] } })}
      <rect x={210} y={150} width={100} height={130} rx={14} fill="#c0392b" stroke={INK} strokeWidth={5} />
    </g>
  )],
];
const lives = (t: number): Shot => {
  const f = t * FPS;
  const merge = 0;
  return {
    cam: { x: 540, y: 960, z: 1.0 + 0.04 * ramp(t, L("busy"), L("apart")) },
    at: {},
    world: (
      <g>
        <Sunburst a={merge > 0.5 ? "#f0a03c" : "#2a2440"} b={merge > 0.5 ? "#f6b95a" : "#3a3160"} frame={f} cy={1000} />
        {PANELS.map(([label, bg, draw], i) => {
          const s = pop(t, L("busy") + i * 0.35, 12);
          if (s <= 0) return null;
          const cy = 430 + i * 395;
          const y = interpolate(merge, [0, 1], [cy, 1000]);
          const sc = s * interpolate(merge, [0, 1], [1, 0.25]);
          return (
            <g key={i} transform={`translate(540 ${y}) scale(${sc})`} opacity={1 - ramp(t, Wd("last", "শেষ") + 0.3, Wd("last", "শেষ") + 0.6)}>
              <clipPath id={`panel${i}`}><rect x={-500} y={-195} width={1000} height={390} rx={24} /></clipPath>
              <g clipPath={`url(#panel${i})`}>
                <rect x={-500} y={-195} width={1000} height={390} fill={bg} />
                {draw(t)}
              </g>
              <rect x={-500} y={-195} width={1000} height={390} rx={24} fill="none" stroke={INK} strokeWidth={8} />
              <text x={-470} y={-140} fontSize={44} fontWeight={700} fill={INK} fontFamily={HIND}>{label}</text>
            </g>
          );
        })}
        {merge > 0.6 && (
          <g transform={`translate(540 1000) scale(${pop(t, Wd("last", "শেষ") + 0.4, 8) * 9})`}>
            <Heart x={0} y={0} s={1} />
          </g>
        )}
      </g>
    ),
    tag: "আমাদের বন্ধুরা",
  };
};

const FRIENDS: [Look, CharProps["face"], string][] = [[CAST.me, "smile", "#cfe6f7"], [CAST.pal1, "happy", "#f6d9d9"], [CAST.pal2, "smile", "#dff3d8"], [CAST.pal3, "happy", "#efe2fb"]];
const web = (t: number): Shot => {
  const f = t * FPS;
  const apart = ramp(t, L("apart"), LE("apart"));
  const tie = ramp(t, L("part") + 0.3, LE("part"));
  const last = ramp(t, Wd("last", "শেষ") - 0.2, Wd("last", "শেষ") + 0.5);
  const corners = [[250, 660], [830, 660], [250, 1250], [830, 1250]];
  const pos = (i: number) => {
    const [cx, cy] = corners[i];
    const near = [[470, 900], [610, 900], [470, 1030], [610, 1030]][i];
    return [near[0] + (cx - near[0]) * apart, near[1] + (cy - near[1]) * apart];
  };
  return {
    cam: { x: 540, y: 960, z: 1.0 },
    at: {},
    world: (
      <g>
        <Sunburst a={last > 0.5 ? "#f0a03c" : "#2a2440"} b={last > 0.5 ? "#f6b95a" : "#3a3160"} frame={f} cy={960} />
        {tie > 0 && FRIENDS.map((_, i) => {
          const [x, y] = pos(i);
          return (
            <g key={i}>
              <path d={`M${x} ${y} L540 960`} stroke="#ffd98a" strokeWidth={26} strokeLinecap="round" pathLength={1} strokeDasharray={`${tie} 1`} opacity={0.25} />
              <path d={`M${x} ${y} L540 960`} stroke="#ffe9a8" strokeWidth={9 + 5 * last} strokeLinecap="round" pathLength={1} strokeDasharray={`${tie} 1`} />
            </g>
          );
        })}
        {last > 0 && <g transform={`translate(540 960) scale(${pop(t, Wd("last", "শেষ"), 8) * 5.5 * (1 + 0.05 * Math.sin(t * 8))})`}><Heart x={0} y={0} s={1} /></g>}
        {FRIENDS.map(([look, face, bg], i) => {
          const [x, y] = pos(i);
          return <Avatar key={i} id={`web${i}`} x={x} y={y + Math.sin(t * 1.4 + i) * 8} r={125} look={look} face={last > 0.5 ? "happy" : apart > 0.5 && tie < 0.5 ? "flat" : face} bg={bg} s={pop(t, L("apart") - 0.2 + i * 0.12, 12)} />;
        })}
      </g>
    ),
  };
};

// SCENE 5e: the message I never send
const DRAFT = "দোস্ত, অনেকদিন…";
const unsent = (t: number): Shot => {
  const typed = ramp(t, L("unsaid") + 0.3, LE("unsaid"));
  const erased = ramp(t, L("here"), L("here") + 1.0);
  const n = Math.round(DRAFT.length * typed * (1 - erased));
  const away = ramp(t, Wd("here", "তাই") - 0.2, Wd("here", "তাই") + 0.4);
  return {
    cam: { x: 560, y: 1080, z: 1.12 },
    at: {},
    world: meOnRickshaw(t, { face: erased > 0.5 ? "sad" : "smile", phone: away < 0.5, gaze: away > 0.5 ? -0.4 : 1, tilt: away > 0.5 ? 2 : 6 }),
    over: (
      <div style={{ position: "absolute", left: 600, top: 600, width: 430, height: 700, transform: `translateY(${away * 1400}px) rotate(3deg)`, background: "#20232e", border: `9px solid ${INK}`, borderRadius: 56, padding: 22 }}>
        <div style={{ background: "#f4f6fb", borderRadius: 34, height: "100%", padding: "24px 22px", position: "relative" }}>
          <div style={{ fontSize: 38, fontWeight: 700, color: INK, borderBottom: "3px solid #d8dbe4", paddingBottom: 12 }}>রনি দোস্ত</div>
          <div style={{ marginTop: 50 }}><AvatarHtml size={290} look={CAST.pal1} face={erased > 0.5 ? "smile" : "happy"} id="ronnyDraft" /></div>
          <div style={{ textAlign: "center", fontSize: 30, color: "#8a8f9c", fontWeight: 600, marginTop: 10 }}>শেষ কথা: ৮ মাস আগে</div>
          <div style={{ position: "absolute", left: 20, right: 20, bottom: 24, background: "#fff", border: "4px solid #c9cdd8", borderRadius: 30, padding: "12px 20px", fontSize: 38, fontWeight: 600, color: INK, minHeight: 60 }}>
            {Array.from(DRAFT).slice(0, n).join("")}
            <span style={{ opacity: Math.floor(t * 3) % 2 ? 1 : 0, color: "#4f8fd6" }}>|</span>
          </div>
        </div>
      </div>
    ),
    tag: "ফেরার পথে",
  };
};

// SCENE 6: one true thing — the people who pull you toward the dark
const warning = (t: number): Shot => {
  const f = t * FPS;
  const pull = ramp(t, Wd("hell", "হাত") - 0.2, Wd("hell", "টেনে") + 0.4) * (1 - ramp(t, L("heaven") - 0.2, L("heaven") + 0.6));
  const turn = t >= Wd("hell", "অভাব");
  const gone = ramp(t, L("heaven"), L("heaven") + 1.2);
  const vx = 690 - pull * 150 + ramp(t, L("heaven"), L("heaven") + 0.8) * 60;
  return {
    cam: { x: 520, y: 1000, z: ramp(t, L("truth"), HOLD("heaven"), 1.06, 0.98) },
    at: {},
    world: (
      <g>
        <DarkLane frame={f} flicker={t >= LE("heaven") - 0.4 ? 1 : 0.2} />
        {t >= L("hell") - 0.3 && gone < 1 && (
          <g>
            <Shadow x={360 - pull * 60} y={1480} s={1.2} reach={pull} o={(1 - gone) * pop(t, L("hell") - 0.3, 14)} />
            <Shadow x={200 - pull * 30} y={1500} s={1.25} reach={0.3 + pull * 0.4} o={(1 - gone) * pop(t, L("hell"), 14)} />
            <Shadow x={60} y={1470} s={1.15} reach={0.2} o={(1 - gone) * pop(t, L("hell") + 0.3, 14) * (turn ? 1 : 0.85)} />
          </g>
        )}
        {t < L("heaven") + 0.6 && C(t, { look: CAST.victim, x: vx, y: 1480, s: 1.25, seed: 41, gaze: pull > 0.2 ? -1 : 0, face: pull > 0.3 ? "shock" : turn ? "sad" : "flat", tilt: -pull * 10,
          pose: { l: [interpolate(pull, [0, 1], [-112, -220]), interpolate(pull, [0, 1], [-170, -300])], le: [-160, -250], r: [112, -170] } })}
        {gone > 0 && gone < 1 && [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-40 + i * 80} cy={1100 - gone * 300 - i * 30} r={60 + gone * 60} fill="#2a2a3e" opacity={(1 - gone) * 0.6} />)}
        {t > L("heaven") + 0.8 && (
          <g opacity={ramp(t, L("heaven") + 0.8, L("heaven") + 1.6) * (0.75 + 0.25 * Math.sin(t * 4))} fill="none" stroke="#ffe9a8" strokeWidth={7} strokeDasharray="22 16" strokeLinecap="round">
            <circle cx={600} cy={1480 - 430 * 1.25} r={100} />
            <path d={`M${600 - 100} ${1480 - 330 * 1.25} Q600 ${1480 - 360 * 1.25} ${600 + 100} ${1480 - 330 * 1.25} L${600 + 112} ${1480 - 150 * 1.25} L${600 - 112} ${1480 - 150 * 1.25}Z`} />
            <path d={`M${600 - 45} ${1480 - 150 * 1.25} V1480 M${600 + 45} ${1480 - 150 * 1.25} V1480`} />
          </g>
        )}
      </g>
    ),
    over: t > Wd("heaven", "কতজন") - 0.1 ? (
      <div style={{ position: "absolute", left: 590, top: 1000, transform: `translate(-50%,-50%) scale(${pop(t, Wd("heaven", "কতজন") - 0.1, 8) * (1 + 0.05 * Math.sin(t * 5))})`, fontSize: 300, fontWeight: 700, lineHeight: 1, textShadow: "0 0 60px #ffd98a", ...outlined("#ffd62e", 22) }}>?</div>
    ) : null,
    tag: "একটা সত্যি কথা",
  };
};

// FINAL: dawn. He prays on the mat by the bed; the uncle watches, at peace. Then the photo on the sill
const dawn = (t: number): Shot => {
  const toPhoto = ramp(t, L("mention") - 0.3, L("mention") + 1.4);
  const toSmall = ramp(t, L("talk"), L("talk") + 1.6);
  const room: Cam = { x: 520, y: 1000, z: ramp(t, L("door"), LE("have"), 1.05, 1.15) };
  const photo: Cam = { x: 370, y: 630, z: 4.8 };
  const small: Cam = { x: 395 + 140 * 0.4, y: 648 + 96 * 0.4, z: 9.5 };
  const cam = toSmall > 0 ? lerpCam(photo, small, toSmall) : lerpCam(room, photo, toPhoto);
  return {
    cam,
    at: {},
    world: wardWorld(t, { dawn: ramp(t, L("door"), L("door") + 2.5, 0.4, 1), spin: 0, uncle: { face: "smile", gaze: -1, tilt: -6 }, friend: "pray" }),
    tag: toPhoto > 0.5 ? undefined : "ভোর",
  };
};


const mention = (t: number): Shot => {
  const f = t * FPS;
  const join = ramp(t, L("talk"), Wd("talk", "কথা"));
  const talk = pop(t, Wd("talk", "কথা"), 9);
  const x = 270 + join * 20;
  return {
    cam: { x: 540, y: 960, z: ramp(t, L("mention"), L("miss"), 1.0, 1.05) },
    at: {},
    world: (
      <g>
        <Sunburst a="#2f8f9d" b="#3aa3b0" frame={f} cy={960} />
        <path d={`M${x} 960 Q540 800 ${1080 - x} 960`} stroke="#ffd62e" strokeWidth={16} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${join} 1`} />
        <Avatar id="mentionMe" x={x} y={960} r={175} look={CAST.me} face="happy" bg="#cfe6f7" seed={1} s={pop(t, L("mention") + 0.05, 11)} />
        <Avatar id="mentionPal" x={1080 - x} y={960} r={175} look={CAST.pal1} face={join > 0.5 ? "happy" : "smile"} bg="#dff3d8" seed={2} s={pop(t, L("mention") + 0.3, 11)} />
        {talk > 0 && <text x={540} y={850} fontSize={150} textAnchor="middle" transform={`translate(540 850) scale(${talk}) rotate(${Math.sin(t * 20) * 8}) translate(-540 -850)`}>📞</text>}
      </g>
    ),
  };
};

const OUTRO: [Look, CharProps["face"], string][] = [
  [CAST.uncle, "happy", "#cfe6f7"], [CAST.friend, "smile", "#dff3d8"], [CAST.kidUncle, "happy", "#fff1c2"],
  [CAST.kidFriend, "happy", "#fde0e0"], [CAST.youngUncle, "happy", "#efe2fb"], [CAST.youngFriend, "happy", "#d7f0f5"],
];
const outro = (t: number): Shot => {
  const f = t * FPS;
  const spots = [[150, 870], [930, 870], [150, 1140], [930, 1140], [150, 1410], [930, 1410]]; // below the follow buttons
  return {
    cam: { x: 540, y: 960, z: 1.0 },
    at: {},
    world: (
      <g>
        <Sunburst a="#ffb347" b="#ffc76b" frame={f} cy={960} />
        <circle cx={540} cy={960} r={520} fill="#fff1c2" opacity={0.35} />
        {OUTRO.map(([look, face, bg], i) => (
          <Avatar key={i} id={`outro${i}`} x={spots[i][0]} y={spots[i][1] + Math.sin(t * 1.5 + i) * 10} r={105} look={look} face={face} bg={bg} seed={i} s={pop(t, L("miss") + 0.1 + i * 0.22, 11)} />
        ))}
        <g transform={`translate(540 1310) scale(${0.95 * pop(t, L("miss") + 0.5, 12)})`}>
          <PhotoFrame x={0} y={0} s={1} id="outroFrame" small={<KidsPhoto />}><YoungPhoto /></PhotoFrame>
        </g>
      </g>
    ),
  };
};

/* ---------- short sunburst beats: one face, one word, nothing else on screen ---------- */
const BURST = {
  friend: { a: Wd("friend", "বন্ধু") - 0.05, b: L("pants") },
  partner: { a: Wd("partner", "বিজনেস") - 0.05, b: L("surp0") },
  spoil: { a: Wd("spoil", "সম্পর্কটাই") - 0.05, b: L("said") },
  are: { a: L("are") - 0.05, b: L("mine") },
  year: { a: Wd("year", "বছরে") - 0.05, b: L("busy") },
};
const burstCam = (t: number, a: number, x: number, y: number): Cam => ({ x, y, z: 1.0 + 0.08 * ramp(t, a, a + 1.6) });

const friendBurst = (t: number): Shot => ({
  cam: burstCam(t, BURST.friend.a, 540, 1000),
  at: { uncle: head(540, 1380, 1.3) },
  world: (
    <g>
      <Sunburst a="#ffc93c" b="#ffd966" frame={t * FPS} cy={880} />
      {C(t, { look: CAST.uncle, x: 540, y: 1380, s: 1.3, who: "uncle", seed: 2, gaze: 0, face: "happy", tilt: -5, pose: UNCLE_REST })}
      <BedFront x={540} />
      {[0, 1, 2].map((i) => <Sparkle key={i} x={260 + i * 280} y={620 - (i % 2) * 60} s={0.8 + 0.3 * Math.sin(t * 7 + i)} />)}
    </g>
  ),
});

const partnerBurst = (t: number): Shot => ({
  cam: burstCam(t, BURST.partner.a, 540, 960),
  at: {},
  world: (
    <g>
      <Sunburst a="#f08a3c" b="#f5a25c" frame={t * FPS} cy={900} />
      <Sign x={540} y={560} s={1.05} />
      {C(t, { look: CAST.youngUncle, x: 380, y: 1500, s: 1.3, seed: 14, gaze: 1, face: "happy", pose: { l: [-112, -170], r: [60, -330], re: [140, -260] } })}
      {C(t, { look: CAST.youngFriend, x: 700, y: 1500, s: 1.3, seed: 13, gaze: -1, face: "happy", pose: { l: [-60, -330], le: [-140, -260], r: [112, -170] } })}
    </g>
  ),
  old: true,
});

const spoilBurst = (t: number): Shot => ({
  cam: burstCam(t, BURST.spoil.a, 540, 1000),
  at: { me: head(540, 1560, 1.45) },
  world: (
    <g>
      <Sunburst a="#e0505a" b="#ea6b72" frame={t * FPS} cy={900} />
      {C(t, { look: CAST.me, x: 540, y: 1560, s: 1.45, who: "me", seed: 5, gaze: 0, face: "shock", tilt: -4, pose: POSES.shrug })}
    </g>
  ),
});

const areBurst = (t: number): Shot => ({
  cam: burstCam(t, BURST.are.a, 540, 1000),
  at: {},
  world: (
    <g>
      <Sunburst a="#ffc93c" b="#ffe07a" frame={t * FPS} cy={900} />
      {C(t, { look: CAST.me, x: 540, y: 1560, s: 1.45, seed: 5, gaze: 0.3, face: "happy", tilt: -6, pose: { l: [-112, -170], r: [150, -440], re: [150, -300] } })}
      <text x={540 + 150 * 1.45 + 40} y={1560 - 440 * 1.45 - 40} fontSize={110} textAnchor="middle">💡</text>
    </g>
  ),
});

const yearBurst = (t: number): Shot => ({
  cam: burstCam(t, BURST.year.a, 540, 1000),
  at: {},
  world: (
    <g>
      <Sunburst a="#3d6fb5" b="#4f82c8" frame={t * FPS} cy={900} />
      {C(t, { look: CAST.me, x: 270, y: 1600, s: 1.25, seed: 5, gaze: 1, face: "sad", tilt: 6, pose: { l: [-112, -170], r: [70, -280], re: [140, -240] } })}
    </g>
  ),
  over: <PhoneScreen t={t} />,
});

const SHOTS: [number, (t: number) => Shot][] = [
  [0, hook], [L("went"), arrive], [L("ask0"), talk], [BURST.friend.a, friendBurst], [L("pants"), school], [L("partner"), signboard], [BURST.partner.a, partnerBurst],
  [L("surp0"), doubt], [BURST.spoil.a, spoilBurst], [L("fights"), fights], [L("never"), tea], [L("soft"), belief], [L("plead"), beads], [L("dua"), prayerWords],
  [LE("dua") + 0.15, handsShot], [L("amazed"), corridor], [L("thought"), memories], [L("real"), realFriend], [BURST.are.a, areBurst], [BURST.are.b, rickshaw],
  [BURST.year.a, yearBurst], [L("busy"), lives], [L("apart"), web], [L("unsaid"), unsent], [L("truth"), warning], [L("door"), dawn], [L("mention"), mention], [L("miss"), outro],
];
SHOTS.sort((p, q) => p[0] - q[0]);

/* ---------- on-screen text ---------- */
// when each label is first used; it is shown only then
const TAG_FIRST: Record<string, number> = {};
for (let j = 0; j < SHOTS.length; j++) {
  const [aj, mj] = SHOTS[j];
  const tg = mj(aj + 0.01).tag;
  if (tg && TAG_FIRST[tg] === undefined) TAG_FIRST[tg] = aj;
}

const Tag: React.FC<{ text: string; x: number; y: number; s: number; bg: string; color?: string; size?: number; rot?: number }> = ({ text, x, y, s, bg, color = INK, size = 52, rot = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, background: bg, color, fontSize: size, fontWeight: 700, padding: "6px 30px 12px", borderRadius: 60, border: `6px solid ${INK}`, whiteSpace: "nowrap", boxShadow: "0 9px 0 #0002" }}>
    {text}
  </div>
);

const Bubble: React.FC<{ t: number; line: Line; x: number; y: number }> = ({ t, line, x, y }) => {
  const s = pop(t, line.a, 12);
  const left = Math.min(Math.max(x, 330), 750);
  return (
    <div style={{ position: "absolute", left, top: y, transform: `translate(-50%,-100%) scale(${0.6 + 0.4 * s})`, transformOrigin: "50% 100%" }}>
      <div style={{ background: "#fff", border: `7px solid ${INK}`, borderRadius: 44, padding: "12px 34px 18px", fontSize: 56, lineHeight: 1.25, fontWeight: 700, color: INK, textAlign: "center", width: "max-content", maxWidth: 640 }}>
        {line.words.map((w, i) => (
          <span key={i} style={{ opacity: t >= Number(w[1]) ? 1 : 0.15, color: t >= Number(w[1]) && t < Number(w[2]) ? "#d8323c" : INK }}>{w[0]} </span>
        ))}
      </div>
      <svg width={60} height={46} style={{ position: "absolute", left: `calc(50% + ${x - left}px - 30px)`, top: "calc(100% - 8px)" }}>
        <path d="M4 3 L30 40 L56 3" fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

const outlined = (fill: string, stroke: number): React.CSSProperties => ({ color: fill, WebkitTextStroke: `${stroke}px ${INK}`, paintOrder: "stroke fill", textShadow: "0 10px 0 #0004" });
const COLOR: Record<string, string> = { yellow: "#ffd62e", red: "#ff4a55", white: "#fff", gold: "#ffc45a" };

/** big words; *word* is drawn in yellow. soft ones fade in slowly instead of slamming in */
const BigWords: React.FC<{ t: number; y?: number }> = ({ t, y }) => {
  const w = timing.big.find((b) => t >= b.a && t < b.b);
  if (!w) return null;
  const soft = w.soft;
  const s = pop(t, w.a, soft ? 14 : 9);
  const shake = soft ? 0 : Math.sin((t - w.a) * 55) * 12 * Math.exp(-(t - w.a) * 6);
  const two = w.text.includes("\n");
  const fill = COLOR[w.c];
  const parts = w.text.split(/(\*[^*]+\*|_[^_]+_)/);
  const first = w.a < 0;
  const beat = first && t > 0.5 ? Math.exp(-(((t - 0.5) % 1.05) * 9)) : 0;
  return (
    <div style={{ position: "absolute", top: y ?? (w as { y?: number }).y ?? (two ? 500 : 520), left: 10, width: 1060, textAlign: "center", whiteSpace: "pre-line", fontSize: first ? 128 : two ? 104 : 124, lineHeight: first ? 1.08 : 1.15, fontWeight: 700, transform: `translate(${shake}px, -50%) rotate(-3deg) scale(${(soft ? interpolate(s, [0, 1], [0.85, 1]) : interpolate(s, [0, 1], [w.text.length > 14 ? 1.2 : 1.55, 1])) * (1 + 0.05 * beat)})`, opacity: Math.min(1, (t - w.a) * 14) * (1 - ramp(t, w.b - 0.12, w.b)), ...outlined(fill, 22) }}>
      {parts.map((p, i) => (p.startsWith("*") ? <span key={i} style={outlined("#ffd62e", 22)}>{p.slice(1, -1)}</span> : p.startsWith("_") ? <span key={i} style={outlined("#ff4a55", 22)}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>))}
    </div>
  );
};

/** bottom karaoke caption: three words at a time, the spoken word in yellow. used for the narrator, and for anyone whose face is not on screen */
const Caption: React.FC<{ t: number; anchored: (who: string) => boolean }> = ({ t, anchored }) => {
  const line = LN.find((l) => (l.who === "narrator" || !anchored(l.who)) && t >= l.a - 0.05 && t < l.b + 0.15);
  if (!line) return null;
  const idx = Math.max(0, line.words.findIndex((w) => t < Number(w[2])));
  const start = Math.floor(idx / 3) * 3;
  const group = line.words.slice(start, start + 3);
  const quote = line.who !== "narrator";
  return (
    <div style={{ position: "absolute", top: 1290, left: 60, width: 960, textAlign: "center", fontSize: 84, fontWeight: 700, transform: `scale(${0.88 + 0.12 * pop(t, Number(group[0][1]))})` }}>
      {quote && <span style={outlined("#fff", 15)}>“</span>}
      {group.map((w, i) => <span key={i} style={outlined(start + i === idx ? "#ffd62e" : "#fff", 15)}>{w[0]} </span>)}
    </div>
  );
};

const EndCard: React.FC<{ t: number }> = ({ t }) => {
  const at = L("mention") + 0.35;
  if (t < at || t >= L("miss")) return null;
  const text = "@রনি দোস্ত, তোকে মনে পড়ে 🤍";
  const chars = Array.from(text);
  const typed = chars.slice(0, Math.ceil(ramp(t, at + 0.2, at + 2.2) * chars.length)).join("");
  const sent = t > Wd("talk", "আপনাদের");
  return (
    <div style={{ position: "absolute", left: 90, top: 1300, width: 900, transform: `scale(${pop(t, at, 11)})`, display: "flex", alignItems: "center", gap: 20, background: "#fffdf6", border: `8px solid ${INK}`, borderRadius: 70, padding: "20px 26px 24px 40px", boxShadow: "0 14px 0 #0004" }}>
      <div style={{ flex: 1, fontSize: 54, fontWeight: 700, color: typed.length ? INK : "#8a8f9c", whiteSpace: "nowrap" }}>{typed || "কমেন্ট লিখুন…"}</div>
      <div style={{ width: 100, height: 100, borderRadius: 50, background: sent ? "#2fb56a" : "#1877f2", color: "#fff", fontSize: 58, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${sent ? pop(t, Wd("talk", "আপনাদের"), 8) : 1})` }}>{sent ? "✓" : "➤"}</div>
    </div>
  );
};

const FollowCard: React.FC<{ t: number }> = ({ t }) => {
  const f = Wd("follow", "ফলো"), sub = Wd("follow", "সাবস্ক্রাইব");
  if (t < f - 0.05) return null;
  const btn = (at: number, bg: string, label: string, pressed: boolean) => (
    <div style={{ display: "inline-block", margin: "0 18px", transform: `scale(${pop(t, at, 9) * (pressed ? 0.94 : 1)})`, background: pressed ? "#8a8f9c" : bg, color: "#fff", border: `7px solid ${INK}`, borderRadius: 60, padding: "12px 46px 20px", fontSize: 64, fontWeight: 700, boxShadow: pressed ? "0 4px 0 #0005" : "0 12px 0 #0005" }}>{pressed ? "✓ " : ""}{label}</div>
  );
  const tapF = t > f + 0.45, tapS = t > sub + 0.45;
  const hand = t < sub ? { x: 330, at: f } : { x: 760, at: sub };
  const k = ramp(t, hand.at + 0.1, hand.at + 0.4);
  return (
    <div style={{ position: "absolute", left: 0, top: 770, width: 1080, textAlign: "center" }}>
      {btn(f, "#1877f2", "ফলো", tapF)}
      {btn(sub, "#e02f3c", "সাবস্ক্রাইব", tapS)}
      <div style={{ position: "absolute", left: hand.x, top: 120 + (1 - k) * 160, fontSize: 110, opacity: Math.min(1, k * 2), transform: "rotate(-15deg)" }}>👆</div>
    </div>
  );
};

export const BondhuVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const idx = SHOTS.length - 1 - [...SHOTS].reverse().findIndex(([a]) => t >= a);
  const [a0, make] = SHOTS[idx];
  const shot = make(t);
  const { cam } = shot;
  const anchored = (who: string) => !!shot.at[who];
  const line = LN.find((l) => l.who !== "narrator" && t >= l.a && t < l.b + 0.4 && shot.at[l.who]);
  const toScreen = (p: Anchor) => ({ x: 540 + (p.x - cam.x) * cam.z, y: 960 + DROP + (p.y - cam.y) * cam.z - 20 });
  const anchor = line ? toScreen(shot.at[line.who]) : null;
  const sinceCut = t - a0;
  const bigOn = timing.big.some((b) => t >= b.a && t < b.b);
  const tagFrom = shot.tag ? TAG_FIRST[shot.tag] ?? a0 : a0;
  const tagIn = shot.tag ? pop(t, Math.max(tagFrom, 0.05)) * (1 - ramp(t, tagFrom + 2.4, tagFrom + 2.8)) : 0;
  // a key line said by someone on screen: its big words stand right by the speaker instead of a bubble
  const lineBig = !!line && timing.big.some((b) => b.a < line.b + 0.4 && b.b > line.a);
  const merged = bigOn && lineBig && !!anchor;
  return (
    <AbsoluteFill style={{ fontFamily: HIND, background: "#bcd6d2" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <SepiaDefs />
        <g filter={shot.old ? "url(#sepia)" : undefined}>
          <g transform={`translate(540 ${960 + DROP}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>{shot.world}</g>
        </g>
      </svg>
      {shot.dim ? <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 30%, #05081a 100%)", opacity: shot.dim * 2 }} /> : null}
      {shot.old && <AbsoluteFill style={{ boxShadow: "inset 0 0 260px #5a3a10a0", border: "26px solid #f3e6c8", outline: "4px solid #8a6a40", outlineOffset: -30 }} />}
      <AbsoluteFill style={{ boxShadow: "inset 0 0 220px #1a1a3040" }} />
      {shot.tag && tagIn > 0 && !bigOn && <Tag key={shot.tag} text={shot.tag} x={540} y={300} s={tagIn} bg={shot.old ? "#f3e6c8" : "#ffd53d"} size={56} rot={-2} />}
      {line && anchor && !lineBig && <Bubble t={t} line={line} x={anchor.x} y={Math.min(Math.max(anchor.y, 700), 1220)} />}
      {shot.over}
      <BigWords t={t} y={merged && anchor ? Math.max(Math.min(anchor.y - 170, 560), 300) : undefined} />
      <EndCard t={t} />
      <FollowCard t={t} />
      {a0 > 0 && sinceCut < 0.1 && <AbsoluteFill style={{ background: "#fff", opacity: 0.6 * (1 - sinceCut / 0.1) }} />}
      <AbsoluteFill style={{ background: "#000", opacity: ramp(t, END - 0.6, END) }} />
      <Audio src={staticFile("bondhu/mix.wav")} />
    </AbsoluteFill>
  );
};
