// Places and bigger props of "মায়ের অদ্ভুত হুমকি". Wall/floor line at y = 1330.
import React from "react";
import { INK } from "../dorji/chars";
import { HIND } from "../dorji/font";
import { Time, Window } from "../babama/set";
import { Room } from "../chokh/set";
import { Garment } from "../chokh/set";
import { Alna, HUMKI, LoneSandal } from "./chars";
import { Umbrella } from "../idris/chars";

const J = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type XY = { x: number; y: number; s?: number };
const at = ({ x, y, s = 1 }: XY) => `translate(${x} ${y}) scale(${s})`;

/** the hall: almirah on the left, window on the right; `crack` 0..1 breaks the glass */
export const Hall: React.FC<{ time?: Time; crack?: number; alna?: boolean }> = ({ time = "day", crack = 0, alna = true }) => (
  <g>
    <Room bare time={time} />
    {crack > 0 && <Crack x={890} y={730} k={crack} />}
    {alna && <Alna at={[200, 1420]} s={1.42} />}
  </g>
);
export const Crack: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (
  <g transform={`translate(${x} ${y})`} {...J}>
    <clipPath id="crk"><rect x={-150} y={-170} width={300} height={340} /></clipPath>
    <g clipPath="url(#crk)">{Array.from({ length: 11 }, (_, i) => { const a = i * 0.571, r = 240 * k, m = r * 0.5; return <path key={i} d={`M0 0 L${Math.cos(a + 0.2) * m} ${Math.sin(a + 0.2) * m} L${Math.cos(a) * r} ${Math.sin(a) * r}`} stroke="#fff" strokeWidth={9} fill="none" />; })}
      {k > 0.5 && <path d="M-34 -30 L10 -52 L44 -10 L28 34 L-22 40 L-48 6Z" fill="#fff" strokeWidth={6} />}</g>
  </g>
);

/** chest of drawers, foot at (x, y); the top drawer slides out with `open`; `inside` is drawn in the drawer (0,0 = middle of its back edge) */
export const Chest: React.FC<XY & { open: number; inside?: React.ReactNode }> = ({ open, inside, ...p }) => {
  const d = open * 100;
  return (
    <g transform={at(p)} {...J}>
      <path d="M-200 0 V-30 M200 0 V-30" strokeWidth={36} /><rect x={-240} y={-460} width={480} height={440} rx={12} fill="#a5653a" strokeWidth={9} /><rect x={-262} y={-484} width={524} height={38} rx={10} fill="#c98a55" strokeWidth={9} />
      {[0, 1].map((i) => <g key={i}><rect x={-212} y={-300 + i * 136} width={424} height={118} rx={8} fill="#c98a55" strokeWidth={7} /><circle cy={-241 + i * 136} r={15} fill="#ffd34d" strokeWidth={6} /></g>)}
      <rect x={-212} y={-434} width={424} height={118} rx={8} fill="#3d2417" strokeWidth={7} />
      <path d={`M-206 -420 H206 L${206 + d * 0.3} ${-420 + d} H${-206 - d * 0.3}Z`} fill="#6b4128" strokeWidth={7} />
      {open > 0.1 && <g transform={`translate(0 ${-420 + d * 0.5})`}>{inside}</g>}
      <rect x={-212 - d * 0.3} y={-434 + d} width={424 + d * 0.6} height={118 + d * 0.14} rx={8} fill="#dba063" strokeWidth={8} /><circle cy={-374 + d * 1.07} r={17} fill="#ffd34d" strokeWidth={6} />
    </g>
  );
};

/** looking straight down into the drawer: spools, a comb, buttons, and the place where the scissors should be */
export const DrawerTop: React.FC<{ missing?: boolean; children?: React.ReactNode }> = ({ missing, children }) => (
  <g {...J}>
    <rect x={-400} y={-500} width={1880} height={3000} fill="#dba063" stroke="none" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-400 ${-100 + i * 260} H1480`} stroke="#cf9253" strokeWidth={12} />)}
    <rect x={50} y={430} width={980} height={1060} rx={40} fill="#a5653a" strokeWidth={13} /><rect x={104} y={484} width={872} height={952} rx={22} fill="#7a4c2f" strokeWidth={10} />
    {[["#e8434f", 230, 640], ["#3b8fd0", 350, 600], ["#ffd34d", 240, 780]].map(([c, x, y]) => <g key={c} transform={`translate(${x} ${y})`}><rect x={-40} y={-46} width={80} height={92} rx={8} fill="#f3e3c4" strokeWidth={7} /><rect x={-34} y={-28} width={68} height={56} fill={c as string} strokeWidth={6} /><path d="M-34 -10 H34 M-34 8 H34" strokeWidth={3} /></g>)}
    {[["#68b95a", 850, 1300], ["#ff7ba8", 780, 1360], ["#fff", 900, 1385]].map(([c, x, y]) => <g key={c}><circle cx={x as number} cy={y as number} r={32} fill={c as string} strokeWidth={7} /><path d={`M${(x as number) - 8} ${y} h.1 M${(x as number) + 8} ${y} h.1`} strokeWidth={9} /></g>)}
    <g transform="translate(250 1300) rotate(-18)"><rect x={-110} y={-30} width={220} height={34} rx={10} fill="#8fd8b6" strokeWidth={7} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-92 + i * 23} 4 V46`} strokeWidth={8} />)}</g>
    {missing && <g transform="translate(560 990) rotate(-90) scale(2.1)" fill="none" stroke="#f0d2a8" strokeWidth={7} strokeDasharray="16 13"><ellipse cx={-42} cy={-110} rx={38} ry={42} /><ellipse cx={42} cy={-110} rx={38} ry={42} /><path d="M-24 -70 L-12 -20 L-10 120 L0 134 L10 120 L12 -20 L24 -70" /></g>}
    {children}
  </g>
);

export const Hand: React.FC<{ point?: boolean; skin?: string; sleeve?: string; bangles?: boolean }> = ({ point, skin = HUMKI.ma.skin, sleeve, bangles }) => (
  <g stroke={INK} strokeWidth={11} strokeLinejoin="round"><path d="M-900 -62 H30 V62 H-900Z" fill={skin} />{sleeve && <path d="M-900 -86 H-260 V86 H-900Z" fill={sleeve} />}
    {(point ? [-46] : [-46, -4, 38]).map((y, i) => <rect key={y} x={70} y={y - 22} width={point ? 200 : 96 + (i === 1 ? 16 : 0)} height={42} rx={21} fill={skin} />)}
    <path d="M10 -70 Q110 -86 120 -40 V44 Q110 82 10 70Z" fill={skin} />{point && [-2, 32].map((y) => <path key={y} d={`M84 ${y} h34`} strokeWidth={8} strokeLinecap="round" />)}
    {!point && <rect x={36} y={-104} width={104} height={44} rx={22} fill={skin} transform="rotate(-24 36 -82)" />}
    {bangles && [-90, -130].map((x) => <g key={x}><path d={`M${x} -66 V66`} strokeWidth={34} /><path d={`M${x} -66 V66`} stroke="#ffd34d" strokeWidth={17} /></g>)}</g>
);

/** Ma's shadow, one finger up */
export const MaShadow: React.FC<XY & { o?: number; c?: string }> = ({ o = 0.5, c = "#17102e", ...p }) => (
  <g transform={at(p)} fill={c} stroke={c} strokeLinecap="round" strokeLinejoin="round" opacity={o}>
    <path d="M-92 -20 L-84 -200 L-96 -318 Q0 -350 96 -318 L84 -200 L92 -20Z" strokeWidth={8} /><path d="M-118 -372 C-164 -604 164 -604 118 -372 Q0 -300 -118 -372Z" strokeWidth={8} />
    <path d="M-80 -300 Q-190 -250 -72 -196" strokeWidth={46} fill="none" /><path d="M80 -300 Q196 -300 178 -430" strokeWidth={46} fill="none" /><path d="M178 -450 V-540" strokeWidth={26} />
  </g>
);

/* ---------- outside ---------- */
export const Outdoor: React.FC<{ evening?: boolean; tree?: number; children?: React.ReactNode }> = ({ evening, tree = 0, children }) => (
  <g>
    <rect x={-400} y={-500} width={1880} height={3000} fill={evening ? "#4b3f8f" : "#9adcf7"} />
    {evening ? [[120, 300], [420, 200], [700, 330], [960, 220], [250, 520]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={7} fill="#fff3c0" />) : [[330, 640], [860, 520]].map(([x, y]) => <path key={x} d={`M${x - 110} ${y} q10 -60 70 -50 q40 -60 90 -10 q60 -10 60 60Z`} fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />)}
    <path d="M-400 1080 Q-100 900 250 1040 T900 1010 T1480 1040 V1500 H-400Z" fill={evening ? "#3b6b5a" : "#7cc46a"} stroke={INK} strokeWidth={7} />
    {children}
    <rect x={-400} y={1330} width={1880} height={1200} fill={evening ? "#8a7a6a" : "#e6cf9c"} stroke={INK} strokeWidth={7} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-300 + i * 160} ${1420 + (i % 3) * 190} q26 -16 52 0`} stroke={evening ? "#75665a" : "#cdb37c"} strokeWidth={9} fill="none" strokeLinecap="round" />)}
    {tree > 0 && <Tree x={130} y={1400} s={1.2} lean={tree - 1} />}
  </g>
);
export const Tree: React.FC<XY & { lean?: number }> = ({ lean = 0, ...p }) => (
  <g transform={at(p)} {...J}><path d="M-30 0 Q-10 -200 -26 -380 H26 Q14 -200 34 0Z" fill="#8a5a36" strokeWidth={8} /><g transform={`rotate(${-lean * 14} 0 -380)`}>{[[-120, -430, 100], [110, -440, 104], [0, -540, 122], [0, -420, 110]].map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r * (1 - lean * 0.18)} fill={lean > 0.6 ? "#7fae62" : "#4fa352"} strokeWidth={8} />)}{[[-120, -430], [110, -440], [0, -540]].map(([x, y]) => <path key={x} d={`M${x - 30} ${y} q30 -30 60 0`} stroke="#8fd07f" strokeWidth={9} fill="none" />)}</g></g>
);
/** wedding gate with lights */
export const WeddingGate: React.FC<XY & { t: number }> = ({ t, ...p }) => (
  <g transform={at(p)} {...J}>
    <path d="M-330 0 V-520 Q0 -800 330 -520 V0 H230 V-460 Q0 -650 -230 -460 V0Z" fill="#e8434f" strokeWidth={9} /><path d="M-230 0 V-460 Q0 -650 230 -460 V0Z" fill="#ffcf5a" strokeWidth={7} />
    {Array.from({ length: 17 }, (_, i) => { const a = Math.PI * (i / 16), on = Math.floor(t * 4 + i) % 2; return <circle key={i} cx={-Math.cos(a) * 280} cy={-480 - Math.sin(a) * 200} r={15} fill={on ? "#fff3a0" : ["#68b95a", "#ff7ba8", "#4aa3d8"][i % 3]} strokeWidth={5} />; })}
    <rect x={-180} y={-440} width={360} height={110} rx={16} fill="#fff" strokeWidth={8} /><text y={-362} textAnchor="middle" fontSize={76} fontWeight={700} fontFamily={HIND} fill="#e02f3c" stroke="none">শুভ বিবাহ</text>
    {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 280} -250)`}>{["#ff7ba8", "#fff", "#ffb62e", "#ff7ba8", "#fff"].map((c, i) => <circle key={i} cx={(i % 2 ? 1 : -1) * 16} cy={i * 42} r={27} fill={c} strokeWidth={6} />)}</g>)}
  </g>
);
export const Note10: React.FC<XY & { r?: number }> = ({ r = 0, ...p }) => (
  <g transform={`${at(p)} rotate(${r})`} {...J}><rect x={-78} y={-38} width={156} height={76} rx={6} fill="#f4b7c6" strokeWidth={6} /><rect x={-66} y={-26} width={132} height={52} rx={4} fill="none" stroke="#b8506e" strokeWidth={4} /><text y={18} textAnchor="middle" fontSize={50} fontWeight={700} fill="#8f2446" stroke="none" fontFamily={HIND}>১০</text></g>
);

/* ---------- the flood ---------- */
const COL: [string, string][] = [["#4aa3d8", "#ffd34d"], ["#e8434f", "#fff"], ["#68b95a", "#ffd34d"], ["#9b6bd1", "#ffd34d"], ["#ffb62e", "#e8434f"], ["#ff7ba8", "#6a4fc4"], ["#2fb5a4", "#fff"]];
const Legs: React.FC<{ w: number; y: number; walk: number }> = ({ w, y, walk }) => <>{[-w, w].map((x, i) => <path key={x} transform={`rotate(${(i ? 1 : -1) * walk} ${x} ${y})`} d={`M${x} ${y} V-4 h18`} strokeWidth={10} fill="none" />)}</>;
const Peep: React.FC<{ x: number; y: number }> = ({ x, y }) => <>{[-15, 15].map((d) => <g key={d}><circle cx={x + d} cy={y} r={14} fill="#fff" strokeWidth={5} /><circle cx={x + d + 4} cy={y} r={5} fill={INK} stroke="none" /></g>)}</>;
/** any lost thing on two small legs (soles at 0,0), facing right */
export const Lost: React.FC<XY & { i: number; walk: number; flip?: boolean; r?: number }> = ({ i, walk, flip, r = 0, x, y, s = 1 }) => {
  const k = i % 9, c = COL[i % 7];
  if (![1, 3, 5, 7, 8].includes(k)) return <LoneSandal at={[x, y]} s={s * 1.15} c={c[0]} strap={c[1]} walk={walk} flip={flip} r={r} />;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`} {...J}>
      {k === 1 && <><Legs w={12} y={-40} walk={walk} /><Umbrella at={[0, -330]} s={0.95} /><Peep x={14} y={-150} /></>}
      {k === 3 && <><Legs w={18} y={-40} walk={walk} /><circle cy={-80} r={52} fill="#d6362f" strokeWidth={7} /><path d="M-26 -124 Q8 -80 -26 -36" stroke="#fff" strokeWidth={6} strokeDasharray="9 8" fill="none" /><Peep x={20} y={-90} /></>}
      {k === 5 && <><Legs w={36} y={-50} walk={walk} /><path d="M-8 -70 h16" strokeWidth={10} />{[-46, 46].map((q) => <g key={q}><circle cx={q} cy={-74} r={38} fill="#e4f6ff" strokeWidth={11} /><circle cx={q + 8} cy={-72} r={10} fill={INK} stroke="none" /></g>)}</>}
      {k === 7 && <><Legs w={22} y={-40} walk={walk} /><circle cy={-86} r={58} fill="#ffd34d" strokeWidth={8} /><circle cy={-86} r={42} fill="#fff" strokeWidth={5} /><path d="M0 -86 V-114 M0 -86 L18 -78" strokeWidth={7} /><circle cx={-36} cy={-148} r={16} fill="#e8434f" strokeWidth={6} /><circle cx={36} cy={-148} r={16} fill="#e8434f" strokeWidth={6} /></>}
      {k === 8 && <><Legs w={26} y={-40} walk={walk} /><path d="M-78 -50 Q0 -140 78 -50Z" fill="#c9ced8" strokeWidth={8} /><circle cy={-104} r={15} fill="#e8434f" strokeWidth={6} /><Peep x={26} y={-66} /></>}
    </g>
  );
};
/** n things running through; `amt` 0..1 how far the crowd has come from the starting edge */
export const Flood: React.FC<{ t: number; n: number; from: number; to: number; y0: number; y1: number; s?: number; speed?: number; amt?: number; seed?: number }> = ({ t, n, from, to, y0, y1, s = 1, speed = 0.4, amt = 1, seed = 0 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const lane = i / n, u = (((i * 0.618 + seed) % 1) + t * speed * (0.85 + ((i * 7) % 5) * 0.07)) % 1;
    if (u > amt) return null;
    return <Lost key={i} i={i + seed} x={from + (to - from) * u} y={y0 + (y1 - y0) * lane - Math.abs(Math.sin(t * 13 + i * 1.7)) * 34} s={s * (0.8 + lane * 0.4)} walk={Math.sin(t * 22 + i) * 26} flip={to < from} />;
  })}</g>
);
/** the sandal mountain; top at (0, -h) */
export const Pile: React.FC<XY & { k?: number }> = ({ k = 1, ...p }) => (
  <g transform={at(p)}>
    <path d="M-520 40 Q-330 -230 -110 -330 Q0 -372 110 -330 Q330 -230 520 40Z" fill="#8a6a52" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 43 }, (_, i) => { const row = [0, 3, 8, 15, 24, 34, 43].findIndex((e) => i < e) - 1, st = [0, 3, 8, 15, 24, 34][row], n = [3, 5, 7, 9, 10, 9][row], w = 110 + row * 88, q = (i - st + 0.5) / n; return i / 43 < k && <LoneSandal key={i} at={[-w + q * w * 2, -262 + row * 58]} r={Math.sin(i * 5.1) * 15} s={1.12} c={COL[(i * 3) % 7][0]} strap={COL[(i * 3) % 7][1]} plain />; })}
  </g>
);
export const Leaf: React.FC<XY & { r?: number; c?: string }> = ({ r = 0, c = "#c98a3a", ...p }) => <g transform={`${at(p)} rotate(${r})`} {...J}><path d="M-44 0 Q-10 -36 44 0 Q-10 36 -44 0Z" fill={c} strokeWidth={6} /><path d="M-58 0 H30" strokeWidth={5} /></g>;
export const Note: React.FC<XY & { c?: string; r?: number; two?: boolean }> = ({ c = "#ffd62e", r = 0, two, ...p }) => (
  <g transform={`${at(p)} rotate(${r})`} {...J}>{[INK, c].map((k, i) => <path key={k} d={two ? "M-22 40 V-40 L40 -56 V24" : "M10 40 V-50 Q40 -40 36 -8"} stroke={k} strokeWidth={i ? 11 : 25} fill="none" />)}<ellipse cx={two ? -36 : -6} cy={42} rx={24} ry={18} fill={c} strokeWidth={7} />{two && <ellipse cx={26} cy={26} rx={24} ry={18} fill={c} strokeWidth={7} />}</g>
);
export { Garment, Window };
