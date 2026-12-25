// Characters and props of "বাবার অদ্ভুত পাঁচ মিনিট". মিতু, মা and বাবা are the same family; new: decorator, bride, her father, groom.
import React from "react";
import { INK, Look, P } from "../dorji/chars";
import { HIND } from "../dorji/font";
import { Garment } from "../chokh/set";
import { HUMKI } from "../humki/chars";

const J = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type At = { at?: P; s?: number; r?: number };
const tf = ({ at = [0, 0], s = 1, r = 0 }: At) => `translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`;
const Tx: React.FC<{ x?: number; y: number; size: number; fill?: string; anchor?: "middle" | "start"; children: React.ReactNode }> = ({ x = 0, y, size, fill = INK, anchor = "middle", children }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={700} fill={fill} stroke="none" fontFamily={HIND}>{children}</text>
);

export const MINUTE = {
  mitu: HUMKI.mitu,
  mituParty: { ...HUMKI.mitu, top: "#7a4fd0" },
  ma: HUMKI.ma,
  maParty: { ...HUMKI.ma, top: "#ff8a3c", saree: { cloth: "#2458b8", border: "#ffd34d" } },
  baba: HUMKI.baba,
  babaParty: { ...HUMKI.baba, top: "#fff0c9", trim: "#e02f3c", outfit: "panjabi", legs: "#ffffff", lungi: false, sleeve: 0.9 },
  /** on the ladder all day, surprised by nothing */
  deko: { skin: "#a86c43", hair: "#1f1b22", style: "short", top: "#f6f4ec", outfit: "sando", legs: "#3f8f5a", lungi: true, fat: 0.86, sleeve: 0, towel: "#e8434f" },
  konerBaba: { skin: "#cf9a66", hair: "#dcd8d0", style: "balding", top: "#8f2f45", trim: "#ffd34d", outfit: "panjabi", legs: "#fff", mustache: true, fat: 1.2, sleeve: 0.9 },
  /** before the parlour work is done */
  koneMask: { skin: "#e8b88a", hair: "#241d26", style: "none", top: "#4fc3c7", trim: "#fff", outfit: "panjabi", legs: "#ff9ac0", fat: 0.88, sleeve: 0.7 },
  kone: { skin: "#e8b88a", hair: "#241d26", style: "bald", top: "#c21f36", outfit: "shirt", legs: "#8d1f2c", fat: 0.92, sleeve: 0.5, saree: { cloth: "#e02339", border: "#ffd34d" } },
  rickshaw: { skin: "#9c6640", hair: "#2a2028", style: "short", top: "#8fbf7a", outfit: "shirt", legs: "#7a4a8c", lungi: true, fat: 0.86, sleeve: 0.45, band: "#e8434f", mustache: true },
  bor: { skin: "#dba878", hair: "#2a2028", style: "short", top: "#f6f4ec", outfit: "sando", legs: "#c8452f", lungi: true, fat: 0.94, sleeve: 0 },
} satisfies Record<string, Look>;

/** a head full of shampoo; the same kit is used on বাবা (hook) and the groom (last shot) */
/** `neat`: no loose bubbles around the head */
export const Foam: React.FC<{ neat?: boolean }> = ({ neat }) => (
  <g transform="translate(0 -428)" {...J} fill="#fff" strokeWidth={6}>
    {[[104, -74, 30], [84, -104, 28], [-92, -36, 26], [-78, -74, 32], [82, -72, 32], [96, -34, 24], [-40, -106, 36], [44, -106, 36], [0, -132, 40], [-6, -84, 34], [-50, -66, 26], [46, -66, 26]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}
    <path d="M-60 -78 Q-40 -104 0 -100 Q42 -104 62 -78 Q60 -56 36 -58 Q0 -70 -34 -56 Q-58 -56 -60 -78Z" stroke="none" />
    <path d="M-52 -112 q14 -16 28 -6 M10 -142 q14 -12 26 0 M58 -88 q12 -10 22 2" fill="none" stroke="#b9dcef" />
    <path d="M-104 -10 q-16 22 -2 40 q16 -14 2 -40Z" />
    {!neat && [[-138, -96, 13], [130, -120, 16], [150, -64, 9], [-126, -140, 8]].map(([x, y, r], i) => <g key={i}><circle cx={x} cy={y} r={r} fill="#d8f1fc" strokeWidth={5} /><path d={`M${x - r * 0.4} ${y - r * 0.2} q2 -5 6 -5`} fill="none" stroke="#fff" strokeWidth={4} /></g>)}
  </g>
);
/** phone at the ear, held by the hand at `at` */
export const EarPhone: React.FC<At> = (p) => <g transform={tf(p)} {...J}><rect x={-24} y={-52} width={48} height={104} rx={11} fill="#2b2833" strokeWidth={6} /><circle cy={-34} r={6} fill="#7fd4ff" strokeWidth={3} /></g>;
/** hand over the phone */
export const Fist: React.FC<{ at: P; skin: string }> = ({ at, skin }) => <circle cx={at[0]} cy={at[1]} r={23} fill={skin} stroke={INK} strokeWidth={7} />;
/** face pack, a towel round the hair, one slice of cucumber that will not stay on; draws its own eyes */
export const FacePack: React.FC<{ mouth?: number }> = ({ mouth = 1 }) => (
  <g transform="translate(0 -428)" {...J}>
    <path d="M-88 -30 C-84 -70 84 -70 88 -30 C92 40 56 88 0 88 C-56 88 -92 40 -88 -30Z" fill="#f3f7ea" strokeWidth={5} />
    {[-40, 40].map((x) => <g key={x}><circle cx={x} cy={-6} r={29} fill={MINUTE.koneMask.skin} strokeWidth={4} /><circle cx={x} cy={-6} r={22} fill="#fff" strokeWidth={6} /><circle cx={x} cy={-6} r={8} fill={INK} stroke="none" /></g>)}
    <ellipse cy={51} rx={20 + mouth * 5} ry={10 + mouth * 15} fill="#6d1f26" strokeWidth={6} />{mouth > 0.5 && <ellipse cy={64} rx={13} ry={6} fill="#f0767c" stroke="none" />}
    <path d="M-104 -22 C-134 -120 -70 -168 4 -160 C84 -168 134 -110 104 -22 C70 -66 -70 -66 -104 -22Z" fill="#ff9ac0" strokeWidth={7} /><path d="M-78 -56 C-60 -120 10 -138 76 -112 M-40 -66 C-14 -106 40 -112 92 -72" fill="none" stroke="#e0669a" strokeWidth={6} /><path d="M70 -132 q46 -30 62 4 q-10 34 -50 30Z" fill="#ff9ac0" strokeWidth={6} />
    <g transform="translate(-84 36) rotate(24)"><circle r={24} fill="#8ed16f" strokeWidth={6} /><circle r={16} fill="#dff5c8" stroke="none" />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a}) translate(0 -9)`} rx={2.4} ry={4} fill="#8fb870" stroke="none" />)}</g>
  </g>
);
export const KoneKit: React.FC = () => (
  <g {...J}>
    <path d="M-50 -322 Q0 -236 50 -322" stroke={INK} strokeWidth={21} fill="none" /><path d="M-50 -322 Q0 -236 50 -322" stroke="#ffd34d" strokeWidth={11} fill="none" />{[-26, 0, 26].map((x) => <circle key={x} cx={x} cy={-272 - Math.abs(x) * 0.42} r={9} fill="#ffd34d" strokeWidth={4} />)}
    <path d="M0 -518 V-484" stroke={INK} strokeWidth={10} /><path d="M0 -518 V-484" stroke="#ffd34d" strokeWidth={5} /><circle cy={-478} r={11} fill="#ffd34d" strokeWidth={5} />
    {[-94, 94].map((x) => <path key={x} d={`M${x} -398 l-12 26 h24Z`} fill="#ffd34d" strokeWidth={4} />)}
    <path d="M-16 -379 Q0 -388 16 -379 Q0 -368 -16 -379Z" fill="#c21f36" stroke="none" />
  </g>
);
/** garden of white strands and a gold button chain for her father */
export const KonerBabaKit: React.FC = () => <g {...J}>{[-68, 68].map((x) => <ellipse key={x} cx={x} cy={-394} rx={17} ry={11} fill="#ef6f6f" opacity={0.45} stroke="none" />)}<path d="M44 -262 h40 v32 q-20 12 -40 0Z" fill="#7a2439" strokeWidth={5} /><path d="M50 -262 q14 -30 28 0" fill="#ffd34d" strokeWidth={4} /></g>;

/* ---------- things ---------- */
/** open board, seen from above; `flat` lays it on a table */
export const Ludo: React.FC<At & { flat?: boolean }> = ({ flat, ...p }) => {
  const C = ["#e8434f", "#3f9be0", "#ffd034", "#45b35c"];
  return (
    <g transform={tf(p)} {...J}><g transform={flat ? "scale(1 0.42)" : undefined}>
      <rect x={-100} y={-100} width={200} height={200} rx={10} fill="#fffdf5" strokeWidth={8} />
      {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => <g key={i} transform={`translate(${a * 60} ${b * 60})`}><rect x={-34} y={-34} width={68} height={68} rx={6} fill={C[i]} strokeWidth={5} /><rect x={-21} y={-21} width={42} height={42} rx={8} fill="#fff" strokeWidth={4} />{[[-9, -9], [9, -9], [-9, 9], [9, 9]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={6} fill={C[i]} stroke="none" />)}</g>)}
      {[0, 1, 2, 3].map((i) => <g key={i} transform={`rotate(${i * 90})`}><rect x={-7} y={-94} width={14} height={66} fill={C[(i + 1) % 4]} stroke="none" /><path d="M-7 -96 V-26 M7 -96 V-26 M-22 -80 H22 M-22 -62 H22 M-22 -44 H22" strokeWidth={3} /></g>)}
      <rect x={-22} y={-22} width={44} height={44} fill="#fff" strokeWidth={4} />{C.map((c, i) => <path key={c} transform={`rotate(${i * 90 + 90})`} d="M0 0 L-20 -20 H20Z" fill={c} strokeWidth={3} />)}
      <path d="M0 -100 V100" stroke={INK} strokeWidth={3} opacity={0.35} strokeDasharray="6 7" />
    </g></g>
  );
};
export const Dice: React.FC<At> = (p) => <g transform={tf(p)} {...J}><rect x={-20} y={-20} width={40} height={40} rx={9} fill="#fff" strokeWidth={6} />{[-9, 9].map((x) => [-10, 0, 10].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={3.6} fill={INK} stroke="none" />))}</g>;
export const Goti: React.FC<At & { c: string }> = ({ c, ...p }) => <g transform={tf(p)} {...J}><path d="M-13 0 Q-10 -20 -5 -24 H5 Q10 -20 13 0 Q0 7 -13 0Z" fill={c} strokeWidth={5} /><circle cy={-31} r={10} fill={c} strokeWidth={5} /></g>;

/** wall clock whose minute hand has gone soft and long; `melt` 0..1 */
export const RubberClock: React.FC<At & { melt?: number }> = ({ melt = 1, ...p }) => {
  const d = `M0 0 Q30 -34 ${40 + 30 * melt} -20 T${60 + 90 * melt} ${-6 + 30 * melt} T${66 + 128 * melt} ${10 + 118 * melt}`;
  return (
    <g transform={tf(p)} {...J}>
      <circle r={92} fill="#e8434f" strokeWidth={9} /><circle r={72} fill="#fff" strokeWidth={6} />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -62 V-52" strokeWidth={7} />)}
      <path d="M0 6 L-22 -26" strokeWidth={13} /><path d={d} stroke={INK} strokeWidth={25} fill="none" /><path d={d} stroke="#ffd034" strokeWidth={12} fill="none" /><circle r={11} fill={INK} stroke="none" />
    </g>
  );
};
/** hook clock: the marked slice is "five minutes"; the hand carries it round to a whole hour. `m` = minute the hand points at (5..60) */
export const MarkedClock: React.FC<At & { m: number; glow?: number }> = ({ m, glow = 0, ...p }) => {
  const a = (Math.min(m, 59.99) * 6 * Math.PI) / 180, R = 72, full = m >= 59.9;
  return (
    <g transform={tf(p)} {...J}>
      <circle r={96} fill="#e8434f" strokeWidth={8} /><circle r={R + 4} fill="#fff" strokeWidth={5} />
      {full ? <circle r={R} fill="#ffd034" stroke="none" /> : <path d={`M0 0 V${-R} A${R} ${R} 0 ${m > 30 ? 1 : 0} 1 ${Math.sin(a) * R} ${-Math.cos(a) * R}Z`} fill="#ffd034" strokeWidth={3 + 2 * glow} />}
      {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -64 V-54" strokeWidth={i % 3 ? 5 : 8} />)}
      <path transform={`rotate(${m / 2})`} d="M0 6 V-34" strokeWidth={11} /><g transform={`rotate(${m * 6})`}><path d="M0 12 V-56" strokeWidth={12} /><path d="M0 8 V-54" stroke="#e02f3c" strokeWidth={5} /></g><circle r={8} fill={INK} stroke="none" />
    </g>
  );
};
/** মিতু's book of five minutes */
export const Namta: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <rect x={-140} y={-124} width={280} height={248} rx={12} fill="#6a4fc4" strokeWidth={8} /><rect x={-118} y={-112} width={250} height={224} rx={6} fill="#fffdf5" strokeWidth={5} />{[-84, -42, 0, 42, 84].map((y) => <path key={y} d={`M-134 ${y} h26`} stroke="#d9dee6" strokeWidth={8} />)}
    <Tx x={8} y={-74} size={27} fill="#d8222f">পাঁচ মিনিটের নামতা</Tx><path d="M-100 -58 H114" stroke="#9cc4e8" strokeWidth={4} />
    {[["বাবা", "১ ঘণ্টা"], ["মা", "গল্প চলছে"], ["মিতু", "স্কুল ছুটি"]].map(([a, b], i) => <g key={a}><Tx x={-98} y={-16 + i * 48} size={32} anchor="start">{a}</Tx><Tx x={-20} y={-16 + i * 48} size={32} fill="#6a5f55">=</Tx><Tx x={2} y={-16 + i * 48} size={26} fill="#2458b8" anchor="start">{b}</Tx></g>)}
  </g>
);
export const Spoon: React.FC<At> = (p) => <g transform={tf(p)} {...J}><path d="M0 26 V120" stroke={INK} strokeWidth={19} /><path d="M0 26 V120" stroke="#cfd6e2" strokeWidth={8} /><ellipse rx={19} ry={28} fill="#e6ebf2" strokeWidth={6} /><path d="M-7 -10 q-4 10 1 20" stroke="#fff" strokeWidth={5} fill="none" /></g>;
/** all that was left at the last wedding */
/** `k` 0..1 brings the three spoons in */
export const OnePotato: React.FC<At & { k?: number }> = ({ k = 1, ...p }) => (
  <g transform={tf(p)} {...J}>
    <ellipse rx={104} ry={84} fill="#fff" strokeWidth={8} /><ellipse rx={74} ry={57} fill="#eef3f6" strokeWidth={4} />
    <path d="M-40 6 Q-44 -30 -6 -32 Q38 -34 42 2 Q42 32 2 32 Q-36 32 -40 6Z" fill="#e2a83e" strokeWidth={7} /><path d="M-22 -10 q10 -10 24 -10" stroke="#ffe09a" strokeWidth={7} fill="none" />{[[14, 10], [-14, 14], [22, -8]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={3.5} fill="#a8701c" stroke="none" />)}
    {k > 0 && <><Spoon at={[-92 - (1 - k) * 260, 26 + (1 - k) * 90]} r={62} s={0.9} /><Spoon at={[88 + (1 - k) * 260, 32 + (1 - k) * 100]} r={-58} s={0.9} /><Spoon at={[4, -62 - (1 - k) * 330]} r={186} s={0.9} /></>}
  </g>
);
/** a hill of sarees, foot at (0,0); `arm` = the hand that comes out of it */
export const SareeHill: React.FC<At & { arm?: boolean }> = ({ arm, ...p }) => {
  const C = ["#e8434f", "#2fb5a4", "#ffb62e", "#9b6bd1", "#ff7ba8", "#3f9be0", "#68b95a", "#f0633a"], rows = [5, 4, 4, 3, 2, 1];
  let k = 0;
  return (
    <g transform={tf(p)} {...J}>
      {rows.map((n, r) => Array.from({ length: n }, (_, i) => { const c = C[(k++ * 3) % 8], x = (i - (n - 1) / 2) * 62 + (r % 2 ? 8 : -6), y = -20 - r * 34; return <g key={`${r}${i}`} transform={`translate(${x} ${y}) rotate(${((k * 37) % 17) - 8})`}><path d="M-46 -16 Q0 -28 46 -16 Q54 4 44 18 Q0 28 -44 18 Q-54 2 -46 -16Z" fill={c} strokeWidth={6} /><path d="M-40 7 Q0 16 42 7" stroke="#ffe27a" strokeWidth={6} fill="none" /></g>; }))}
      {arm && <g><path d="M56 -96 Q104 -118 104 -176" stroke={INK} strokeWidth={34} fill="none" /><path d="M56 -96 Q104 -118 104 -176" stroke={MINUTE.baba.skin} strokeWidth={20} fill="none" />{[-16, 0, 16].map((a) => <g key={a} transform={`translate(104 -182) rotate(${a * 1.6})`}><path d="M0 0 V-30" stroke={INK} strokeWidth={18} /><path d="M0 0 V-30" stroke={MINUTE.baba.skin} strokeWidth={8} /></g>)}<circle cx={104} cy={-182} r={20} fill={MINUTE.baba.skin} strokeWidth={6} /><circle cx={104} cy={-180} r={14} fill={MINUTE.baba.skin} stroke="none" /></g>}
    </g>
  );
};
/** pajama with the string half swallowed, and the pen that goes after it */
export const Pajama: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <g transform="scale(1.5)"><Garment c="#ffffff" pants /></g>
    <path d="M-10 -94 q-34 -30 -52 0 q-10 26 -34 18" stroke={INK} strokeWidth={12} fill="none" /><path d="M-10 -94 q-34 -30 -52 0 q-10 26 -34 18" stroke="#e8434f" strokeWidth={5} fill="none" />
    <g transform="translate(26 -94) rotate(68)"><rect x={-9} y={-96} width={18} height={82} rx={5} fill="#3f9be0" strokeWidth={5} /><path d="M-9 -14 H9 L0 10Z" fill="#ffd34d" strokeWidth={5} /><path d="M0 -96 q-12 -26 14 -34" stroke="#e8434f" strokeWidth={6} fill="none" /></g>
  </g>
);
/** the present: old dusty box, or freshly wrapped */
export const GiftBox: React.FC<At & { dusty?: boolean }> = ({ dusty, ...p }) => (
  <g transform={tf(p)} {...J}>
    <rect x={-80} y={-60} width={160} height={120} rx={8} fill={dusty ? "#b9a98e" : "#ff5f93"} strokeWidth={7} />
    {dusty
      ? <><rect x={-54} y={-36} width={108} height={72} rx={6} fill="#efe6d0" strokeWidth={5} /><path d="M-24 -14 H18 Q18 20 -3 20 Q-24 20 -24 -14Z M18 -8 q18 0 12 14 q-6 8 -14 6" fill="#fff" strokeWidth={5} /><path d="M-80 -60 L-44 -60 Q-60 -40 -80 -30Z M80 60 H50 Q60 44 80 36Z" stroke="#fff" strokeWidth={3} fill="none" /><path d="M-88 -52 Q-98 -78 -68 -80 Q-54 -100 -30 -86 Q-6 -104 14 -86 Q40 -100 54 -82 Q92 -84 88 -52 Q66 -40 46 -52 Q24 -36 2 -52 Q-22 -38 -44 -52 Q-66 -40 -88 -52Z" fill="#e9e2d3" strokeWidth={5} />{[[-58, -116, 7], [10, -122, 9], [66, -112, 6]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#e9e2d3" strokeWidth={4} />)}</>
      : <><path d="M-80 0 H80 M0 -60 V60" stroke={INK} strokeWidth={26} /><path d="M-76 0 H76 M0 -56 V56" stroke="#ffe27a" strokeWidth={14} /><path d="M0 -58 Q-54 -110 -58 -66 Q-54 -46 0 -58 Q54 -110 58 -66 Q54 -46 0 -58Z" fill="#ffe27a" strokeWidth={6} /></>}
  </g>
);
/** cups in their open box */
export const CupSet: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M-84 -20 L-104 -52 H104 L84 -20Z" fill="#3f9be0" strokeWidth={6} />{[-48, 0, 48].map((x) => <g key={x}><path d={`M${x + 14} -44 q18 -2 12 16 q-5 8 -14 6`} fill="none" strokeWidth={6} /><path d={`M${x - 21} -58 H${x + 19} Q${x + 18} -18 ${x} -14 Q${x - 20} -18 ${x - 21} -58Z`} fill="#fff" strokeWidth={6} /><path d={`M${x - 18} -44 H${x + 16}`} stroke="#e8434f" strokeWidth={6} /></g>)}
    <rect x={-84} y={-22} width={168} height={76} rx={8} fill="#3f9be0" strokeWidth={7} /><path d="M-84 -2 L-52 -22 M84 40 l-34 14" stroke="#fff" strokeWidth={5} />
  </g>
);
export const LetterHo: React.FC<At> = (p) => <g transform={tf(p)} {...J}><text textAnchor="middle" y={36} fontSize={124} fontWeight={700} fontFamily={HIND} fill="#ff4f7b" stroke={INK} strokeWidth={14} paintOrder="stroke">হ</text></g>;
/** wedding gate, foot at (0,0), 620 wide. `done` puts the missing letter in and covers the bamboo */
export const Gate: React.FC<At & { done?: boolean }> = ({ done, ...p }) => (
  <g transform={tf(p)} {...J}>
    {[-1, 1].map((d) => <g key={d}>{[0, 60].map((x) => <g key={x}><path d={`M${d * (240 + x)} 0 V-560`} strokeWidth={26} /><path d={`M${d * (240 + x)} 0 V-560`} stroke="#d2a94f" strokeWidth={14} />{[-90, -210, -330, -450].map((y) => <path key={y} d={`M${d * (240 + x) - 8} ${y} h16`} strokeWidth={5} />)}</g>)}
      {[-60, -240].map((y) => <path key={y} d={`M${d * 232} ${y} L${d * 308} ${y - 150}`} strokeWidth={13} />)}</g>)}
    {(done ? [-1, 1] : [-1]).map((d) => <g key={d}><path d={`M${d * 216} -560 H${d * 324} V-16 q${-d * 14} 14 ${-d * 27} 0 q${-d * 14} 14 ${-d * 27} 0 q${-d * 14} 14 ${-d * 27} 0 q${-d * 14} 14 ${-d * 27} 0Z`} fill="#e02f5c" strokeWidth={8} /><path d={`M${d * 243} -540 V-20 M${d * 270} -540 V-20 M${d * 297} -540 V-20`} stroke="#ffd34d" strokeWidth={6} /></g>)}
    <path d="M-346 -720 H346 V-540 H-346Z" fill="#fff3cf" strokeWidth={9} /><path d="M-346 -720 H346" stroke="#ffd34d" strokeWidth={15} />
    <path d={`M-346 -540 ${Array.from({ length: done ? 8 : 4 }, () => "q43 56 86.5 0").join(" ")}`} fill="#ffb62e" strokeWidth={7} />
    <text x={-176} y={-590} textAnchor="middle" fontSize={124} fontWeight={700} fontFamily={HIND} fill="#ff4f7b" stroke={INK} strokeWidth={13} paintOrder="stroke">শুভ</text>
    <text x={98} y={-590} textAnchor="middle" fontSize={124} fontWeight={700} fontFamily={HIND} fill="#ff4f7b" stroke={INK} strokeWidth={13} paintOrder="stroke">{done ? "বিবাহ" : "বিবা"}</text>
    {!done && <rect x={222} y={-692} width={92} height={118} rx={12} fill="none" stroke="#c9a45a" strokeWidth={6} strokeDasharray="13 12" />}
  </g>
);
/** the couple's seat: flowers behind, gold sofa; seat edge at y = 0 */
export const Stage: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M-390 130 V-330 Q-390 -430 -290 -430 H290 Q390 -430 390 -330 V130Z" fill="#ffd9e6" strokeWidth={9} />{[-260, -130, 0, 130, 260].map((x) => <path key={x} d={`M${x} -424 V120`} stroke="#f7b6cd" strokeWidth={10} />)}
    {Array.from({ length: 15 }, (_, i) => { const a = Math.PI + (i / 14) * Math.PI; return <g key={i} transform={`translate(${Math.cos(a) * 385} ${-250 + Math.sin(a) * 180})`}><circle r={31} fill={["#ff4f7b", "#ffd034", "#fff"][i % 3]} strokeWidth={6} /><circle r={11} fill={i % 3 === 1 ? "#f0633a" : "#ffd034"} strokeWidth={4} /></g>; })}
    <path d="M-330 40 V-130 Q-330 -190 -270 -186 Q-150 -210 0 -240 Q150 -210 270 -186 Q330 -190 330 -130 V40Z" fill="#c21f36" strokeWidth={9} /><path d="M-300 20 V-120 Q-296 -160 -262 -158 Q-130 -178 0 -206 Q130 -178 262 -158 Q296 -160 300 -120 V20" fill="none" stroke="#ffd34d" strokeWidth={11} />
    <rect x={-340} y={-16} width={680} height={72} rx={24} fill="#e0364c" strokeWidth={9} />{[-1, 1].map((d) => <g key={d}><rect x={d * 352 - 34} y={-92} width={68} height={176} rx={30} fill="#ffd34d" strokeWidth={9} /><path d={`M${d * 340} 84 V120`} strokeWidth={24} /></g>)}
  </g>
);
export const Pagri: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}><path d="M0 -92 V-66" strokeWidth={9} /><path d="M-78 24 C-96 -70 96 -70 78 24 Q0 -4 -78 24Z" fill="#e02f3c" strokeWidth={7} /><path d="M-66 -14 Q0 -44 70 0 M-40 -42 Q20 -52 66 -24" stroke="#ffd34d" strokeWidth={8} fill="none" /><path d="M0 -44 Q-20 -84 8 -98 Q26 -76 10 -46Z" fill="#fff" strokeWidth={6} /><circle cy={-26} r={13} fill="#ffd34d" strokeWidth={5} /><path d="M58 14 Q96 40 74 96 L50 88 Q64 48 40 12Z" fill="#e02f3c" strokeWidth={6} /></g>
);
