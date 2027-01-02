// The cast of "কিসের লাইন": reporter রুবিনা, the people in the queue, the broker, the first man, the old shoe-mender.
// Everybody is the shared Char rig plus a kit; the feet are drawn here, because the whole story hangs on sandals.
import React from "react";
import { Char, CharProps, INK, Look, P, Pose } from "../dorji/chars";
import { HIND } from "../dorji/font";

export const J = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export type At = { at?: P; s?: number; r?: number };
export const tf = ({ at = [0, 0], s = 1, r = 0 }: At) => `translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`;
export const Tx: React.FC<{ x?: number; y: number; size: number; fill?: string; children: React.ReactNode }> = ({ x = 0, y, size, fill = INK, children }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight={700} fill={fill} stroke="none" fontFamily={HIND}>{children}</text>
);
const SK = ["#c98b55", "#dca36c", "#b97c4a", "#e6ae78"];

export const LINE = {
  rubina: { skin: SK[3], hair: "#1f1c24", style: "bald", top: "#1f2a5a", outfit: "shirt", legs: "#fff", saree: { cloth: "#e0304e", border: "#ffd34a" }, fat: 0.96 },
  bag: { skin: SK[2], hair: "#26222a", style: "balding", top: "#f2913a", trim: "#7a3315", outfit: "panjabi", legs: "#4d8a6a", lungi: true, mustache: true, fat: 1.16 },
  khala: { skin: SK[1], hair: "#6d6870", style: "bald", top: "#f0a83c", outfit: "shirt", legs: "#fff", saree: { cloth: "#2f9e63", border: "#ffe08a" }, fat: 1.2 },
  suit: { skin: SK[1], hair: "#1f1c24", style: "wave", top: "#f4f6fb", outfit: "shirt", legs: "#2c3350" },
  broker: { skin: SK[0], hair: "#1f1c24", style: "wave", top: "#8a4fd0", outfit: "shirt", legs: "#3b4050", mustache: true, sleeve: 0.5, fat: 1.08 },
  bor: { skin: SK[2], hair: "#1f1c24", style: "short", top: "#fff3d8", trim: "#d8a02c", outfit: "panjabi", legs: "#f4efe2", mustache: true },
  kone: { skin: SK[3], hair: "#1f1c24", style: "bald", top: "#c61f3a", outfit: "shirt", legs: "#fff", saree: { cloth: "#d4213d", border: "#ffcf3a" } },
  first: { skin: SK[1], hair: "#2a2630", style: "short", top: "#ffcb2e", outfit: "shirt", legs: "#5a6b8c", sleeve: 0.45, fat: 0.94 },
  chacha: { skin: SK[0], hair: "#f1eee8", style: "balding", top: "#fff", outfit: "sando", legs: "#3f74b8", lungi: true, glasses: true, mustache: true, beard: "#f1eee8", fat: 0.86 },
} satisfies Record<string, Look>;

/** people who only fill the queue */
export const CROWD: Look[] = [
  { skin: SK[1], hair: "#26222a", style: "short", top: "#4f8fd6", outfit: "shirt", legs: "#363c4c", sleeve: 0.5 },
  { skin: SK[3], hair: "#1f1c24", style: "bald", top: "#f0a83c", outfit: "shirt", legs: "#fff", saree: { cloth: "#8a5ad0", border: "#ffe08a" } },
  { skin: SK[2], hair: "#1f1c24", style: "wave", top: "#3bb273", trim: "#e9fff0", outfit: "panjabi", legs: "#f2ede0", mustache: true },
  { skin: SK[0], hair: "#8d8993", style: "balding", top: "#eef0e8", outfit: "sando", legs: "#c9573a", lungi: true, mustache: true },
  { skin: SK[1], hair: "#1f1c24", style: "bald", top: "#1f2a5a", outfit: "shirt", legs: "#fff", saree: { cloth: "#ff8a5c", border: "#fff0c0" } },
  { skin: SK[3], hair: "#2a2630", style: "bald", top: "#e85a6a", outfit: "shirt", legs: "#42465a", glasses: true, sleeve: 0.5, fat: 1.14 },
  { skin: SK[2], hair: "#26222a", style: "short", top: "#1fa8a0", trim: "#ffe08a", outfit: "panjabi", legs: "#3f4458" },
  { skin: SK[0], hair: "#1f1c24", style: "curly", top: "#ffd34a", outfit: "shirt", legs: "#3a6a58", sleeve: 0.45, fat: 0.9 },
];

/* ---------- feet ---------- */
/** ok; torn = strap hanging; string = tied with jute; pin = held by a safety pin; bare = no sandal at all */
export type Shoe = "ok" | "torn" | "string" | "pin" | "bare";
const FootSole: React.FC<{ x: number; d: 1 | -1; skin: string; shoe: Shoe; c: string }> = ({ x, d, skin, shoe, c }) => (
  <g transform={`translate(${x} -6) scale(${d} 1)`} {...J}>
    {shoe !== "bare" && <path d="M-32 2 Q-36 18 -18 18 H24 Q42 18 38 0Z" fill="#4a3226" strokeWidth={6} />}
    <path d="M-24 -18 Q-34 8 -20 9 H24 Q38 8 30 -6 Q22 -20 6 -22Z" fill={skin} strokeWidth={6} />
    {[-15, -4, 7, 18].map((q) => <path key={q} d={`M${q} 8 v-7`} strokeWidth={4} />)}
    {shoe === "ok" && <path d="M-24 -4 Q-4 -18 4 4 Q12 -16 30 -2" stroke={c} strokeWidth={9} fill="none" />}
    {shoe === "torn" && <path d="M-24 -4 Q-4 -18 4 4 M32 0 q16 -18 26 -4 q4 8 -4 12" stroke={c} strokeWidth={9} fill="none" />}
    {shoe === "string" && <><path d="M-24 -4 Q-4 -18 4 4 Q12 -16 30 -2" stroke={c} strokeWidth={8} fill="none" /><path d="M-32 6 L34 -10 M-32 -10 L36 8 M0 -14 l-16 -16 M2 -14 l18 -16" stroke="#f3dfae" strokeWidth={6} /></>}
    {shoe === "pin" && <><path d="M-24 -4 Q-4 -18 4 4 Q12 -16 30 -2" stroke={c} strokeWidth={9} fill="none" /><path d="M8 -16 h30 q8 6 0 12 h-26" stroke="#dfe6f2" strokeWidth={6} fill="none" /></>}
  </g>
);

export type PP = Omit<CharProps, "look" | "frame"> & { frame?: number; /** left and right sandal */ shoes?: [Shoe, Shoe]; strap?: string; /** this hand points, with a finger */ point?: "l" | "r" };
export const POINT: Record<"l" | "r", Pose> = { l: { l: [-206, -352], le: [-142, -286], r: [112, -170] }, r: { l: [-112, -170], r: [206, -352], re: [142, -286] } };
/** a Char on bare feet with our sandals on top */
export const Person: React.FC<PP & { look: Look }> = ({ look, frame = 30, shoes = ["ok", "ok"], strap = "#c9442e", point, ...p }) => {
  const ps = p.pose ?? (point ? POINT[point] : undefined), h = point && ps ? ps[point] : null, d = point === "l" ? -1 : 1, hx = h ? h[0] + d * 85 * ((look.fat ?? 1) - 1) : 0;
  const finger = h && <g transform={`translate(${hx} ${h[1]}) scale(${d} 1) rotate(-24)`}><path d="M6 0 H58" stroke={INK} strokeWidth={31} strokeLinecap="round" /><path d="M0 0 H58" stroke={look.skin} strokeWidth={18} strokeLinecap="round" /><path d="M-4 -12 q14 12 0 26" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
  const s = p.s ?? 1.4, st = p.stride ?? 0, lf = p.lift ?? 0;
  return (
    <g>
      <Char {...p} pose={ps} front={finger ? <>{p.front}{finger}</> : p.front} s={s} look={{ ...look, barefoot: look.skin }} frame={frame} />
      <g transform={`translate(${p.x} ${p.y}) scale(${s})`}>{([-34, 34] as const).map((lx, i) => (
        <g key={lx} transform={lf && lx > 0 ? `translate(${lf * 16} ${lf * -46}) rotate(${lf * -16} ${lx} -150)` : st ? `rotate(${lx < 0 ? st : -st} ${lx} -150)` : undefined}><FootSole x={lx} d={lx < 0 ? -1 : 1} skin={look.skin} shoe={shoes[i]} c={strap} /></g>
      ))}</g>
    </g>
  );
};

/* ---------- things they carry ---------- */
/** one loose sandal, 120 long; torn: the strap has come out of its hole */
export const Sandal: React.FC<At & { torn?: boolean; c?: string }> = ({ torn = true, c = "#c9442e", ...p }) => (
  <g transform={tf(p)} {...J}>
    <path d="M-62 4 Q-66 -22 -36 -24 Q0 -18 30 -24 Q66 -26 64 2 Q62 26 28 22 Q0 16 -34 24 Q-60 26 -62 4Z" fill="#6b4630" strokeWidth={8} /><path d="M-46 2 Q-46 -10 -30 -10 Q0 -6 28 -10 Q48 -10 48 2" stroke="#a87850" strokeWidth={7} fill="none" />
    <path d="M40 0 Q14 -34 -14 -26" stroke={INK} strokeWidth={21} fill="none" /><path d="M40 0 Q14 -34 -14 -26" stroke={c} strokeWidth={10} fill="none" />
    {torn ? <><path d="M40 0 Q36 34 8 52 q-12 8 -18 -2" strokeWidth={21} fill="none" /><path d="M40 0 Q36 34 8 52 q-12 8 -18 -2" stroke={c} strokeWidth={10} fill="none" /></> : <><path d="M40 0 Q14 34 -14 26" strokeWidth={21} fill="none" /><path d="M40 0 Q14 34 -14 26" stroke={c} strokeWidth={10} fill="none" /></>}
  </g>
);
export const Mic: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}><path d="M0 84 V10" strokeWidth={30} /><path d="M0 84 V10" stroke="#4b4f63" strokeWidth={17} /><path d="M-30 -6 H30 V40 H-30Z" fill="#ffd034" strokeWidth={7} /><path d="M-13 28 V6 L13 17Z" fill="#e0304e" strokeWidth={4} /><ellipse cy={-32} rx={27} ry={32} fill="#3a3d4e" strokeWidth={7} /><path d="M-18 -42 H18 M-22 -28 H22 M-8 -56 V-8 M9 -56 V-8" stroke="#8d93aa" strokeWidth={4} /></g>
);
export const FishBag: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M30 10 Q34 -50 56 -76 L36 -108 Q66 -112 74 -88 Q96 -104 112 -80 L82 -66 Q72 -30 62 12Z" fill="#8fc7e6" strokeWidth={7} /><path d="M50 -34 q8 6 16 0 M46 -12 q8 6 18 0" strokeWidth={4} fill="none" />
    <path d="M-36 8 q-12 -50 -30 -56 M-36 8 q0 -44 14 -62 M-30 8 q16 -36 34 -40" stroke="#3f9a4a" strokeWidth={13} fill="none" />
    <path d="M-40 4 Q-30 -56 0 -56 Q30 -56 40 4" strokeWidth={9} fill="none" /><path d="M-78 0 H78 L66 128 H-66Z" fill="#e6c68a" strokeWidth={8} /><path d="M-72 40 H72 M-69 76 H69" stroke="#c9573a" strokeWidth={11} /></g>
);
export const Sack: React.FC<At> = (p) => <g transform={tf(p)} {...J}><path d="M-84 -10 Q-40 -30 0 -12 Q44 -30 84 -8 L74 120 Q0 140 -74 120Z" fill="#d9b779" strokeWidth={8} /><path d="M-84 -10 Q-40 16 0 2 Q44 16 84 -8" fill="#8a6a3c" strokeWidth={7} /><path d="M-50 40 H50 M-48 66 H50 M-46 92 H46 M-30 26 V110 M0 26 V114 M30 26 V110" stroke="#b08a4c" strokeWidth={4} /></g>;
export const Case: React.FC<At> = (p) => <g transform={tf(p)} {...J}><path d="M-34 0 V-30 H34 V0" fill="none" strokeWidth={22} /><path d="M-34 0 V-30 H34 V0" fill="none" stroke="#39415c" strokeWidth={9} /><rect x={-100} y={0} width={200} height={136} rx={18} fill="#2f8fc9" strokeWidth={8} /><path d="M-60 0 V136 M60 0 V136" stroke="#1f6694" strokeWidth={14} /><circle cy={68} r={32} fill="#fff" strokeWidth={6} /><path d="M-32 68 H32 M0 36 Q-22 68 0 100 Q22 68 0 36" stroke="#e0304e" strokeWidth={5} fill="none" /></g>;
export const Potla: React.FC<At> = (p) => <g transform={tf(p)} {...J}><path d="M-8 -66 Q-46 -104 -52 -70 Q-46 -52 -8 -56 M8 -66 Q48 -104 54 -70 Q46 -52 8 -56" fill="#f3e3c0" strokeWidth={7} /><path d="M0 -62 C66 -58 100 -8 84 46 Q60 84 0 84 Q-60 84 -84 46 C-100 -8 -66 -58 0 -62Z" fill="#f3e3c0" strokeWidth={8} /><path d="M-30 -44 Q-44 0 -40 44 M26 -44 Q44 0 40 44" stroke="#c9ad7a" strokeWidth={6} fill="none" /><path d="M-70 10 H70 M-64 46 H64" stroke="#d8574a" strokeWidth={7} opacity={0.8} /></g>;
/** the mender's wooden box with brush, needle and thread */
export const MuchiBox: React.FC<At> = (p) => <g transform={tf(p)} {...J}><path d="M-60 -40 V-96 H60 V-40" fill="none" strokeWidth={18} /><path d="M-60 -40 V-96 H60 V-40" fill="none" stroke="#a8683a" strokeWidth={7} /><path d="M-110 -40 H110 V60 H-110Z" fill="#c98a4c" strokeWidth={8} /><path d="M-110 -6 H110 M-40 -6 V60 M40 -6 V60" strokeWidth={6} /><path d="M-94 -40 V-66 H-34 V-40Z" fill="#6b4630" strokeWidth={6} /><path d="M-84 -70 v-12 M-70 -70 v-12 M-56 -70 v-12 M-44 -70 v-12" stroke="#f3dfae" strokeWidth={7} /><path d="M70 -50 m-26 0 a26 22 0 1 0 52 0 a26 22 0 1 0 -52 0" fill="#e0304e" strokeWidth={6} /><path d="M48 -56 H92 M48 -44 H92" stroke="#ff8a9a" strokeWidth={5} /></g>;

/* ---------- kits, in the Char's own units ---------- */
const Lashes: React.FC<{ face?: string }> = ({ face }) => { const big = face === "shock" || face === "glare", x = big ? 62 : 50, y = big ? -448 : -439; return face === "happy" || face === "sleepy" ? null : <g {...J} strokeWidth={6} fill="none">{[-1, 1].map((d) => <path key={d} d={`M${d * x} ${big ? y : -431} l${d * 12} -6`} />)}</g>; };
const Ear: React.FC<{ c?: string }> = ({ c = "#ffd034" }) => <>{[-1, 1].map((d) => <circle key={d} cx={d * 88} cy={-386} r={11} fill={c} stroke={INK} strokeWidth={5} />)}</>;
type K = PP & { l?: P; r2?: P };
/** the rig pushes wide people's hands outwards; props must follow */
const out = (h: P, look: Look): P => [h[0] + Math.sign(h[0]) * 85 * ((look.fat ?? 1) - 1), h[1]];
const withProp = (look: Look, hand: P, el: React.ReactNode) => <g transform={`translate(${out(hand, look).join(" ")})`}>{el}</g>;
const Hand: React.FC<{ at: P; c: string; w?: number }> = ({ at, c, w = 23 }) => <circle cx={at[0]} cy={at[1]} r={w} fill={c} stroke={INK} strokeWidth={7} />;

export const Rubina: React.FC<K> = ({ pose, shoes = ["ok", "ok"], front, ...p }) => {
  const q = pose ?? { l: [-112, -170] as P, r: [62, -296] as P, re: [150, -214] as P };
  return <Person {...p} look={LINE.rubina} pose={q} shoes={shoes} strap="#1f2a5a" front={<g>
    <Lashes face={p.face} /><Ear /><path d="M-34 -328 L-8 -232 L18 -328" stroke="#3f8fd0" strokeWidth={8} fill="none" /><g {...J}><rect x={-38} y={-236} width={60} height={42} rx={7} fill="#fff" strokeWidth={6} /><path d="M-26 -214 h36" stroke="#e0304e" strokeWidth={9} /></g>
    {withProp(LINE.rubina, q.r, <Mic at={[0, -24]} />)}<Hand at={out(q.r, LINE.rubina)} c={LINE.rubina.skin} />{front}</g>} />;
};
export const BagMan: React.FC<K & { finger?: boolean }> = ({ pose, front, finger = true, ...p }) => {
  const q = pose ?? { ...POINT.r, l: [-118, -170] as P };
  return <Person {...p} point={finger ? "r" : undefined} look={LINE.bag} pose={q} front={<g>{withProp(LINE.bag, q.l, <FishBag at={[-8, 34]} s={0.92} />)}<Hand at={out(q.l, LINE.bag)} c={LINE.bag.skin} />{front}</g>} />;
};
export const Khala: React.FC<K & { sack?: boolean }> = ({ pose, sack = true, front, ...p }) => {
  const q = pose ?? { l: [-62, -196] as P, le: [-140, -220] as P, r: [62, -196] as P, re: [140, -220] as P };
  return <Person {...p} look={LINE.khala} pose={q} strap="#8a5a2c" front={<g><Ear c="#fff" /><g {...J} strokeWidth={5} fill="none"><path d="M-74 -398 q-8 10 -6 20 M74 -398 q8 10 6 20" /></g>{sack && <><Sack at={[0, -190]} s={1.05} /><Hand at={out(q.l, LINE.khala)} c={LINE.khala.skin} /><Hand at={out(q.r, LINE.khala)} c={LINE.khala.skin} /></>}{front}</g>} />;
};
export const SuitMan: React.FC<K & { bag?: boolean }> = ({ pose, bag = true, front, ...p }) => {
  const q = pose ?? { l: [-112, -170] as P, r: [122, -168] as P };
  return <Person {...p} look={LINE.suit} pose={q} strap="#2c3350" front={<g {...J}>
    <path d="M-12 -318 H12 L8 -294 L20 -196 L0 -172 L-20 -196 L-8 -294Z" fill="#e0304e" strokeWidth={6} /><path d="M-13 -262 L12 -246 M-16 -226 L15 -208" stroke="#ffd034" strokeWidth={7} />
    <g transform="translate(0 -430)"><path d="M-78 -18 H-8 Q-10 24 -42 24 Q-76 22 -78 -18Z M8 -18 H78 Q76 22 42 24 Q10 24 8 -18Z" fill="#22202c" strokeWidth={7} /><path d="M-8 -14 H8 M-78 -14 L-100 -8 M78 -14 L100 -8" strokeWidth={8} /><path d="M-62 -6 l16 18 M24 -6 l16 18" stroke="#8fa3c9" strokeWidth={6} /></g>
    {bag && withProp(LINE.suit, q.r, <Case at={[14, 30]} s={0.86} />)}<Hand at={out(q.r, LINE.suit)} c={LINE.suit.skin} />{front}</g>} />;
};
export const Broker: React.FC<K> = ({ pose, front, ...p }) => {
  const q = pose ?? { l: [-150, -300] as P, le: [-140, -210] as P, r: [66, -270] as P, re: [150, -220] as P };
  return <Person {...p} look={LINE.broker} pose={q} face={p.face ?? "sly"} front={<g {...J}>
    {[[-46, -270], [40, -276], [-50, -206], [34, -196]].map(([x, y]) => <path key={x + y} d={`M${x} ${y - 15} l9 10 l13 3 l-9 10 l2 13 l-13 -6 l-13 6 l2 -13 l-9 -10 l13 -3Z`} fill="#ffd34a" strokeWidth={4} />)}
    <g transform={`translate(${out(q.l, LINE.broker).join(" ")})`}>{[-44, -14, 16, 46].map((a, i) => <g key={a} transform={`rotate(${a})`}><path d="M-19 -6 V-96 H19 V-6Z" fill={["#ffe98a", "#fff", "#ffe98a", "#fff"][i]} strokeWidth={6} /><path d="M-9 -78 H9 M-9 -62 H9" stroke="#e0304e" strokeWidth={6} /></g>)}<circle r={23} fill={LINE.broker.skin} strokeWidth={7} /></g>
    <path d="M-34 -328 Q0 -256 34 -328" stroke="#ffd034" strokeWidth={10} fill="none" />
    <g transform={`translate(${out(q.r, LINE.broker).join(" ")})`}><path d="M-24 -44 H24 L18 6 H-18Z" fill="#fff" strokeWidth={6} /><path d="M24 -36 q22 4 16 22 q-6 10 -20 8" strokeWidth={7} fill="none" /><path d="M-20 -32 H20" stroke="#b8642c" strokeWidth={10} /></g><Hand at={out(q.r, LINE.broker)} c={LINE.broker.skin} w={21} />{front}</g>} />;
};
const Garland: React.FC<{ c: string }> = ({ c }) => <g {...J}><path d="M-52 -322 Q-62 -214 0 -184 Q62 -214 52 -322" strokeWidth={9} fill="none" />{[[-54, -300], [-54, -270], [-46, -240], [-30, -212], [0, -192], [30, -212], [46, -240], [54, -270], [54, -300]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={17} fill={i % 2 ? "#fff" : c} strokeWidth={5} />)}</g>;
export const Bor: React.FC<K> = ({ pose, front, ...p }) => <Person {...p} look={LINE.bor} pose={pose ?? { l: [-112, -170], r: [112, -170] }} strap="#d8a02c" front={<g {...J}>
  <Garland c="#ff8a2c" /><g transform="translate(0 -428)"><path d="M-112 -28 C-136 -96 -70 -152 0 -148 C70 -152 136 -96 112 -28 Q60 -62 0 -62 Q-60 -62 -112 -28Z" fill="#ffcf3a" strokeWidth={8} /><path d="M-106 -50 Q-20 -84 84 -116 M-84 -96 Q0 -104 108 -60 M-46 -132 Q40 -130 100 -84" stroke="#d8932c" strokeWidth={7} fill="none" /><path d="M0 -84 l16 -20 l-16 -44 l-16 44Z" fill="#e0304e" strokeWidth={6} /><path d="M0 -148 q-22 -40 6 -56 q20 22 -6 56Z" fill="#fff" strokeWidth={6} /></g>{front}</g>} />;
export const Kone: React.FC<K> = ({ pose, front, ...p }) => <Person {...p} look={LINE.kone} pose={pose ?? { l: [-46, -222], le: [-130, -220], r: [46, -222], re: [130, -220] }} shoes={p.shoes ?? ["ok", "string"]} strap="#ffcf3a" front={<g {...J}>
  <Lashes face={p.face} /><Ear /><Garland c="#ffd34a" /><Hand at={[-46, -222]} c={LINE.kone.skin} /><Hand at={[46, -222]} c={LINE.kone.skin} /><path d="M0 -518 V-484" stroke="#ffcf3a" strokeWidth={8} /><circle cx={0} cy={-474} r={13} fill="#ffcf3a" strokeWidth={5} /><circle cx={0} cy={-474} r={4} fill="#e0304e" stroke="none" />{front}</g>} />;
export const First: React.FC<K & { mended?: boolean }> = ({ pose, mended, front, ...p }) => {
  const q = pose ?? { l: [-112, -170] as P, r: [118, -262] as P, re: [146, -200] as P };
  return <Person {...p} look={LINE.first} pose={q} shoes={p.shoes ?? (mended ? ["ok", "ok"] : ["ok", "bare"])} front={<g {...J}>
    <path d="M-62 -276 h40 v42 h-40Z" fill="#f0b21c" strokeWidth={5} /><path d="M-62 -428 m6 22 q12 8 24 2 M62 -428 m-30 24 q12 6 24 -2" stroke="#a86f45" strokeWidth={5} fill="none" />
    {[[-38, -352], [-18, -344], [4, -341], [24, -345], [42, -354], [-28, -334], [14, -331]].map(([x, y]) => <path key={x} d={`M${x} ${y} v6`} stroke="#6a4a30" strokeWidth={4} />)}
    {!mended && <>{withProp(LINE.first, q.r, <Sandal at={[10, -20]} s={0.92} r={-64} />)}<Hand at={out(q.r, LINE.first)} c={LINE.first.skin} /></>}{front}</g>} />;
};
export const Chacha: React.FC<K & { potla?: boolean }> = ({ pose, potla = true, front, ...p }) => {
  const q = pose ?? { l: [-112, -170] as P, r: [84, -330] as P, re: [150, -240] as P };
  return <Person {...p} look={LINE.chacha} pose={q} strap="#6b4630" front={<g>{potla && <><Potla at={[128, -396]} s={0.84} r={10} /><Hand at={out(q.r, LINE.chacha)} c={LINE.chacha.skin} /></>}{front}</g>} />;
};
