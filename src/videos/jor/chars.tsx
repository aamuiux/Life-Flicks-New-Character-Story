// Characters and props of "বাবার একশো তিন জ্বর". New: তুলি, the thermometer, the bolster with a fever. Family looks come from the earlier videos.
import React from "react";
import { INK, Look, P } from "../dorji/chars";
import { HIND } from "../dorji/font";
import { CHOKH } from "../chokh/chars";
import { HUMKI } from "../humki/chars";

const J = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export type At = { at?: P; s?: number; r?: number };
const tf = ({ at = [0, 0], s = 1, r = 0 }: At) => `translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`;
const Tx: React.FC<{ x?: number; y: number; size: number; fill?: string; children: React.ReactNode }> = ({ x = 0, y, size, fill = INK, children }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight={700} fill={fill} stroke="none" fontFamily={HIND}>{children}</text>
);
/** ink line with a colour inside */
const Rod: React.FC<{ d: string; c: string; w: number }> = ({ d, c, w }) => <><path d={d} fill="none" strokeWidth={w + 12} /><path d={d} fill="none" stroke={c} strokeWidth={w} /></>;

export const JOR = {
  /** narrator: the little clerk who writes the will. Not মিতু: two ponytails with yellow bows, straight fringe, dotted frock */
  tuli: { skin: "#e6ae78", hair: "#2a1d1a", style: "girl", top: "#1fb8a6", outfit: "frock", legs: "#e6ae78", fat: 1.02, sleeve: 0.36 },
  ma: CHOKH.ma,
  baba: HUMKI.baba,
  ronirMa: CHOKH.ronirMa,
} satisfies Record<string, Look>;

/** dotted frock with a white collar and a yellow sash; fringe and bows */
export const TuliKit: React.FC = () => (
  <g {...J}>
    {[[-34, -262], [30, -274], [-52, -222], [6, -236], [50, -226], [-40, -134], [4, -146], [46, -130], [-62, -112], [22, -112], [66, -104]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={8} fill="#fff" stroke="none" />)}
    <path d="M-76 -196 Q0 -182 76 -196 L79 -166 Q0 -152 -79 -166Z" fill="#ffd034" strokeWidth={6} />
    <path d="M-86 -100 Q0 -88 86 -100" stroke="#fff" strokeWidth={12} fill="none" />
    <path d="M-6 -326 Q-34 -342 -60 -322 Q-58 -290 -26 -286 Q-6 -294 0 -312 Q6 -294 26 -286 Q58 -290 60 -322 Q34 -342 6 -326Z" fill="#fff" strokeWidth={6} />
    <g transform="translate(0 -428)">
      <path d="M-104 -8 C-116 -132 116 -132 104 -8 Q94 -40 80 -54 Q40 -48 0 -50 Q-40 -48 -80 -54 Q-94 -40 -104 -8Z" fill="#2a1d1a" strokeWidth={7} />
      <path d="M-26 -92 Q-38 -76 -38 -60 M24 -92 Q38 -76 38 -60" stroke="#5a443c" strokeWidth={6} fill="none" />
      {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 121} 6) rotate(${d * 24}) scale(0.86)`}><path d="M0 0 L-40 -28 Q-52 0 -40 26Z M0 0 L40 -28 Q52 0 40 26Z" fill="#ffd034" strokeWidth={6} /><circle r={12} fill="#f0a020" strokeWidth={5} /></g>)}
      <ellipse cx={-64} cy={32} rx={15} ry={9} fill="#f0787a" opacity={0.5} stroke="none" /><ellipse cx={64} cy={32} rx={15} ry={9} fill="#f0787a" opacity={0.5} stroke="none" />
    </g>
  </g>
);

/** a wet strip on the forehead; same units as a Char's head */
export const Potti: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}><path d="M-64 -24 Q0 -40 64 -24 L66 14 Q0 0 -66 14Z" fill="#f4fbff" strokeWidth={6} /><path d="M-52 -4 Q0 -18 52 -4" stroke="#9fd0ea" strokeWidth={5} fill="none" /><path d="M58 24 q-11 17 0 23 q11 -6 0 -23Z" fill="#6cc4f0" strokeWidth={4} /></g>
);
/** red nose and shivers */
export const SickKit: React.FC<{ potti?: boolean }> = ({ potti = true }) => (
  <g transform="translate(0 -428)" {...J}><ellipse cx={0} cy={20} rx={15} ry={12} fill="#f0605f" strokeWidth={5} />{potti && <Potti at={[0, -62]} s={0.98} />}</g>
);

/** Ma's shawl, on her shoulders in the heat: the clue nobody mentions */
export const Shawl: React.FC = () => (
  <g {...J}>
    {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`}>
      <path d="M14 -296 Q52 -338 78 -330 Q126 -306 140 -226 L146 -150 Q104 -122 56 -140 Q40 -220 14 -296Z" fill="#4d9e8d" strokeWidth={7} />
      <path d="M22 -290 Q50 -216 64 -144" stroke="#f6e2a8" strokeWidth={12} fill="none" /><path d="M96 -290 Q112 -226 112 -160" stroke="#3b8172" strokeWidth={6} fill="none" />
      <path d="M62 -138 v18 M82 -133 v18 M102 -132 v18 M122 -136 v18 M140 -146 v18" strokeWidth={5} />
    </g>)}
  </g>
);

/** glass thermometer, 440 long, bulb at the left; the line stops at `v` */
export const Thermo: React.FC<At & { v?: 103 | 98; plate?: boolean }> = ({ v = 103, plate = true, ...p }) => {
  const x = v === 103 ? 112 : -8;
  return (
    <g transform={tf(p)} {...J}>
      <path d="M-206 0 Q-206 -17 -186 -17 H-150 Q-136 -34 -116 -34 H190 Q214 -34 214 0 Q214 34 190 34 H-116 Q-136 34 -150 17 H-186 Q-206 17 -206 0Z" fill="#f3fbff" strokeWidth={9} />
      <path d="M-188 0 H-158" stroke="#e02b3a" strokeWidth={17} /><path d={`M-158 3 H${x}`} stroke="#e02b3a" strokeWidth={11} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-104 + i * 24} -25 v${i % 5 === 2 ? 20 : 12}`} strokeWidth={4} />)}
      <path d="M-104 22 H176" stroke="#c4dcea" strokeWidth={7} />
      <path d={`M${x} -40 l-15 -22 h30Z`} fill="#ffd034" strokeWidth={6} />
      {plate && <g transform={`translate(${x} -112)`}><rect x={-94} y={-52} width={188} height={98} rx={22} fill={v === 103 ? "#e02b3a" : "#2f9e63"} strokeWidth={8} /><Tx y={24} size={76} fill="#fff">{v === 103 ? "১০৩" : "৯৮"}</Tx></g>}
    </g>
  );
};
/** the same thermometer, small enough to hold or tuck under an arm */
export const MiniThermo: React.FC<At> = (p) => <g transform={tf(p)} {...J}><path d="M-60 0 H60" strokeWidth={26} /><path d="M-60 0 H60" stroke="#f3fbff" strokeWidth={15} /><path d="M-60 0 H26" stroke="#e02b3a" strokeWidth={7} /></g>;

/** the bolster, upright, 300 high from its foot at `at`. No face: the wet strip is the joke */
export const Bolster: React.FC<At & { potti?: boolean; thermo?: boolean }> = ({ potti = true, thermo = true, ...p }) => (
  <g transform={tf(p)} {...J}>
    <path d="M-74 -20 Q-92 -160 -74 -292 Q0 -326 74 -292 Q92 -160 74 -20 Q0 14 -74 -20Z" fill="#fff" strokeWidth={8} />
    <path d="M-83 -86 Q0 -60 83 -86 L84 -122 Q0 -96 -84 -122Z" fill="#ff8fb3" strokeWidth={5} /><path d="M-52 -34 v-10 M0 -26 v-10 M52 -34 v-10" stroke="#f0a83c" strokeWidth={9} />
    <path d="M-74 -292 Q0 -258 74 -292" strokeWidth={6} fill="none" /><path d="M-20 -306 Q-40 -350 -10 -344 Q0 -362 12 -344 Q42 -350 20 -306Z" fill="#ff8fb3" strokeWidth={6} />
    {[[-46, -168], [44, -160], [0, -146]].map(([x, y]) => <path key={x} d={`M${x} ${y - 13} l11 13 l-11 13 l-11 -13Z`} fill="#7fd0e8" strokeWidth={4} />)}
    {potti && <Potti at={[0, -232]} s={1.12} />}
    {thermo && <MiniThermo at={[78, -112]} s={0.9} r={-32} />}
  </g>
);

/** the will: an exercise book with drawings instead of words */
export const Will: React.FC<At & { title?: boolean }> = ({ title = true, ...p }) => (
  <g transform={tf(p)} {...J}>
    <path d="M-104 -136 H104 V136 H-104Z" fill="#fffdf2" strokeWidth={8} /><path d="M-104 -136 h26 V136 h-26Z" fill="#e8434f" strokeWidth={6} />
    {title && <Tx x={14} y={-76} size={58} fill="#c61f2c">উইল</Tx>}
    <path d="M-58 -54 H88" strokeWidth={5} />
    {[0, 1, 2].map((i) => <path key={i} d={`M8 ${-14 + i * 54} H${84 - i * 12}`} stroke="#9cc4e8" strokeWidth={7} />)}
    <g transform="translate(-34 -14)"><path d="M-22 4 Q0 -32 22 4Z" fill="#59606d" strokeWidth={5} /><path d="M0 2 V18 q7 6 9 -2" strokeWidth={5} fill="none" /></g>
    <rect x={-46} y={24} width={24} height={40} rx={5} fill="#3a3540" strokeWidth={4} /><path d="M-38 36 h8 M-38 46 h8" stroke="#ffd034" strokeWidth={5} />
    <path d="M-58 104 V84 H-36 L-10 96 V108 H-58Z" fill="#2b2833" strokeWidth={5} />
  </g>
);

/** umbrella that lets seven rays through */
export const HoleUmbrella: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    {[[-88, 6], [-34, -28], [30, -20], [84, 10]].map(([x, y], i) => <path key={x} d={`M${x - 11} ${y} L${x - 34 + i * 3} 156 H${x + 22 + i * 3} L${x + 11} ${y}Z`} fill="#ffe14a" opacity={0.75} stroke="none" />)}
    <Rod d="M0 -84 V128 q0 26 24 26 q22 0 22 -22" c="#b0763f" w={10} />
    <path d="M-150 32 Q-134 -96 0 -104 Q134 -96 150 32 Q112 8 76 32 Q38 8 0 32 Q-38 8 -76 32 Q-112 8 -150 32Z" fill="#4a5568" strokeWidth={8} />
    <path d="M-76 32 Q-62 -60 0 -104 Q62 -60 76 32" strokeWidth={5} fill="none" />
    {[[-108, -8, 15], [-52, -48, 12], [-28, -6, 16], [26, -58, 11], [34, -4, 15], [98, -20, 16], [-86, -44, 9]].map(([x, y, q]) => <circle key={`${x}${y}`} cx={x} cy={y} r={q} fill="#fff3a0" strokeWidth={5} />)}
  </g>
);

export const Taka1000: React.FC<At> = (p) => <g transform={tf(p)} {...J}><rect x={-70} y={-34} width={140} height={68} rx={6} fill="#d9b6e8" strokeWidth={6} /><Tx y={14} size={42} fill="#5b2f7a">১০০০</Tx></g>;
/** Baba's black shoe with his savings in it */
export const CashShoe: React.FC<At & { cash?: boolean }> = ({ cash = true, ...p }) => (
  <g transform={tf(p)} {...J}>
    {cash && <><Taka1000 at={[-62, -92]} r={-74} /><Taka1000 at={[-28, -84]} r={-58} s={0.95} /></>}
    <path d="M-112 40 V-44 Q-70 -26 -14 -48 Q10 -10 70 0 Q124 10 124 40Z" fill="#2b2833" strokeWidth={8} /><path d="M-120 36 H128 V58 H-120Z" fill="#6b4630" strokeWidth={7} /><path d="M-4 -28 l22 -14 M14 -12 l22 -14 M34 0 l20 -14" stroke="#fff" strokeWidth={6} /><path d="M70 14 q22 2 30 12" stroke="#7a7788" strokeWidth={8} fill="none" />
  </g>
);

export const Orange: React.FC<At> = (p) => <g transform={tf(p)} {...J}><circle r={34} fill="#ff9a2e" strokeWidth={6} /><path d="M-18 -14 q8 -12 20 -12" stroke="#ffd08a" strokeWidth={7} fill="none" /><path d="M0 -34 q16 -20 32 -8 q-10 16 -32 8Z" fill="#59a84f" strokeWidth={5} /></g>;
export const Peel: React.FC<At> = (p) => <g transform={tf(p)} {...J}><path d="M-40 10 Q-46 -22 -22 -24 Q-14 -4 0 -4 Q12 -4 18 -26 Q44 -24 42 8 Q20 26 0 22 Q-22 26 -40 10Z" fill="#ff9a2e" strokeWidth={6} /><path d="M-26 6 Q0 18 28 4" stroke="#fff0d0" strokeWidth={8} fill="none" /></g>;
/** what the patient gets: peels on a plate, one orange left out of reach */
export const PeelPlate: React.FC<At> = (p) => <g transform={tf(p)} {...J}><ellipse cy={26} rx={140} ry={28} fill="#fff" strokeWidth={8} /><Peel at={[-76, 0]} /><Peel at={[72, 2]} r={12} /><Peel at={[0, 10]} r={-6} /><Peel at={[-34, -30]} r={20} /><Peel at={[38, -32]} r={-14} /></g>;

export const Khichuri: React.FC<At & { empty?: boolean }> = ({ empty, ...p }) => (
  <g transform={tf(p)} {...J}>
    <ellipse rx={118} ry={28} fill="#fff" strokeWidth={8} /><ellipse cy={-3} rx={84} ry={15} fill="#e6eef4" strokeWidth={4} />
    {empty ? <><path d="M-40 -4 h.1 M22 2 h.1 M44 -6 h.1" stroke="#e6a92c" strokeWidth={11} /><path d="M-10 2 q26 -10 40 0" stroke="#f3d484" strokeWidth={6} fill="none" /></> : <><path d="M-88 -4 Q-72 -80 0 -92 Q72 -80 88 -4 Q0 22 -88 -4Z" fill="#f3bf3c" strokeWidth={7} /><path d="M-46 -30 h.1 M-14 -62 h.1 M26 -34 h.1 M48 -54 h.1 M-30 -8 h.1 M10 -8 h.1" stroke="#c9852a" strokeWidth={11} /><path d="M0 -92 q-8 -22 6 -34 M0 -92 q16 -14 30 -10" stroke="#3f9a4a" strokeWidth={8} fill="none" /></>}
  </g>
);

export const BrokenJug: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M-150 40 Q-120 6 -40 18 Q30 -4 104 20 Q160 30 140 58 Q40 82 -80 68 Q-156 66 -150 40Z" fill="#a8dff5" strokeWidth={6} />
    <path d="M-62 40 L-74 -44 L-44 -20 L-24 -70 L0 -30 L26 -56 L44 -14 L62 -36 L54 40 Q0 56 -62 40Z" fill="#dff4fb" strokeWidth={7} /><path d="M58 -22 q44 6 34 46 q-10 16 -36 8" strokeWidth={14} fill="none" /><path d="M58 -22 q44 6 34 46 q-10 16 -36 8" stroke="#dff4fb" strokeWidth={5} fill="none" />
    <path d="M-128 -8 l30 -26 l8 34Z M104 -40 l34 -14 l-6 36Z M-96 46 l26 -10 l2 22Z" fill="#dff4fb" strokeWidth={6} />
  </g>
);

export const Soup: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M-74 -34 H74 Q66 34 26 40 H-26 Q-66 34 -74 -34Z" fill="#fff" strokeWidth={8} /><path d="M-70 -8 Q0 6 70 -8" stroke="#3b8fd0" strokeWidth={8} fill="none" /><ellipse cy={-34} rx={74} ry={18} fill="#f2a03c" strokeWidth={7} /><path d="M-30 -36 h.1 M14 -32 h.1 M36 -38 h.1" stroke="#4f9f45" strokeWidth={10} />
    {[-22, 20].map((x) => <path key={x} d={`M${x} -66 q-16 -18 0 -34 q14 -16 0 -32`} stroke="#fff" strokeWidth={9} fill="none" />)}
  </g>
);
export const Ruti: React.FC<At> = (p) => <g transform={tf(p)} {...J}><path d="M-66 -10 Q-58 -52 0 -44 Q56 -54 68 -8 Q76 34 32 40 Q8 62 -20 42 Q-76 40 -66 -10Z" fill="#f0cf94" strokeWidth={7} /><path d="M-30 -14 h.1 M14 -22 h.1 M30 10 h.1 M-14 18 h.1" stroke="#8a5420" strokeWidth={17} /></g>;
/** three quilts at once; `y` is the top edge */
export const Kathas: React.FC<{ y: number; x?: number; w?: number; h?: number }> = ({ y, x = 540, w = 860, h = 420 }) => {
  const layer = (i: number, c: string, t: string) => { const e = w / 2 - 34 + i * 17, a = y + i * 84; return <g key={i}><path d={`M${x - e} ${a + 46} Q${x} ${a - 46} ${x + e} ${a + 46} L${x + e + 40} ${y + h} H${x - e - 40}Z`} fill={c} strokeWidth={10} /><path d={`M${x - e} ${a + 74} Q${x} ${a - 18} ${x + e} ${a + 74}`} stroke={t} strokeWidth={16} fill="none" /></g>; };
  return <g {...J}>{layer(0, "#4d8fd6", "#cfe6ff")}{layer(1, "#ffb62e", "#fff0c0")}{layer(2, "#e8616f", "#ffd45e")}{h > 300 && Array.from({ length: 6 }, (_, i) => <path key={i} transform={`translate(${x - w / 2 + 90 + i * ((w - 180) / 5)} ${y + h - 90 + (i % 2) * 34})`} d="M0 -24 L20 0 L0 24 L-20 0Z" fill={i % 2 ? "#ffd45e" : "#fff"} strokeWidth={5} />)}</g>;
};
