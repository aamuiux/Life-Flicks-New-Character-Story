// The flat in "মায়ের চোখের ভাষা": living room, night room, and the bigger props. Wall/floor line at y = 1330.
import React from "react";
import { INK } from "../dorji/chars";
import { HIND } from "../dorji/font";
import { Clock, Time, Wall, Window } from "../babama/set";
import { Biscuit, CHOKH, Note500 } from "./chars";

const J = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type XY = { x: number; y: number; s?: number };
const at = ({ x, y, s = 1 }: XY) => `translate(${x} ${y}) scale(${s})`;
export const WALL: [string, string, string] = ["#a9d3f5", "#86b9e6", "#bcdef8"];

/** family photo: two stiff smiles, and Ma's eyes telling them to smile */
const Photo: React.FC<XY> = (p) => (
  <g transform={at(p)} {...J}>
    <rect x={-130} y={-100} width={260} height={200} rx={8} fill="#c98a4a" strokeWidth={8} /><rect x={-108} y={-78} width={216} height={156} fill="#fff1cf" strokeWidth={6} />
    <path d="M-100 78 V50 Q-66 26 -32 50 V78Z" fill="#8fd8b6" strokeWidth={5} /><path d="M32 78 V48 Q66 24 100 48 V78Z" fill="#d23a78" strokeWidth={5} /><path d="M-26 78 V66 Q0 48 26 66 V78Z" fill="#ff7f5c" strokeWidth={5} />
    <circle cx={-66} cy={0} r={32} fill={CHOKH.baba.skin} strokeWidth={5} /><path d="M-98 -6 Q-66 -62 -34 -6 Q-66 -24 -98 -6Z" fill="#2a2630" strokeWidth={5} /><path d="M-80 12 Q-66 4 -52 12" strokeWidth={8} fill="none" />
    <circle cx={0} cy={30} r={25} fill={CHOKH.mitu.skin} strokeWidth={5} /><path d="M-25 26 Q0 -16 25 26 Q0 12 -25 26Z" fill="#241d26" strokeWidth={5} /><circle cy={-2} r={10} fill="#241d26" strokeWidth={4} />
    <circle cx={66} cy={0} r={32} fill={CHOKH.ma.skin} strokeWidth={5} /><path d="M32 30 Q28 -50 66 -48 Q104 -50 100 30 Q94 -20 66 -22 Q38 -20 32 30Z" fill="#d23a78" strokeWidth={5} />
    <path d="M-76 -2 h.1 M-56 -2 h.1 M-9 30 h.1 M9 30 h.1" strokeWidth={8} />
    {[54, 78].map((x) => <g key={x}><circle cx={x} cy={0} r={11} fill="#fff" strokeWidth={4} /><circle cx={x - 3} cy={2} r={4} fill={INK} stroke="none" /></g>)}
    <path d="M58 20 q8 6 16 0 M-8 42 q8 5 16 0" strokeWidth={4} fill="none" />
  </g>
);

export const Room: React.FC<{ time?: Time; h?: number; m?: number; bare?: boolean; plain?: boolean }> = ({ time = "day", h = 5, m = 0, bare, plain }) => (
  <g>
    <Wall fill={WALL[0]} low={WALL[1]} dots={WALL[2]} floor={["#f3dfc0", "#d9bf97"]} />
    {!plain && <Window x={740} y={560} time={time} curtain="#ff9a6b" />}
    {!bare && !plain && <><Photo x={230} y={740} s={1.1} /><Clock x={530} y={640} s={1.05} h={h} m={m} /></>}
    {time === "evening" && <rect x={-400} y={-500} width={1880} height={3000} fill="#ff8a3c" opacity={0.1} />}
  </g>
);

/** crumpled clothes: a shirt or a pair of trousers */
export const Garment: React.FC<{ c: string; pants?: boolean }> = ({ c, pants }) => (
  <g {...J} strokeWidth={6}>{pants
    ? <><path d="M-46 -72 H46 L60 76 H12 L0 -14 L-12 76 H-60Z" fill={c} /><path d="M-47 -54 H47 M0 -54 V-16" fill="none" strokeWidth={5} /></>
    : <><path d="M-34 -68 L-92 -36 L-74 6 L-48 -8 V72 H48 V-8 L74 6 L92 -36 L34 -68 Q0 -38 -34 -68Z" fill={c} /><path d="M0 -50 V70 M-30 26 q12 14 24 4" fill="none" strokeWidth={4} opacity={0.6} /></>}</g>
);

/** steel almirah; `burst` 0..1 pushes the doors open with the clothes inside */
export const Almirah: React.FC<XY & { burst: number }> = ({ burst, ...p }) => (
  <g transform={at(p)} {...J}>
    <rect x={-230} y={-880} width={460} height={860} rx={14} fill="#4d7f74" strokeWidth={10} /><path d="M-180 -20 V20 M180 -20 V20" strokeWidth={40} />
    <rect x={-200} y={-840} width={400} height={780} fill="#23323a" strokeWidth={7} />
    {[["#ff7ba8", -120, -170], ["#ffd34d", 20, -140], ["#6d7fe0", 110, -200], ["#68b95a", -70, -300], ["#f0633a", 70, -330], ["#fff", -130, -420], ["#2fb5a4", 10, -450], ["#e8434f", 120, -480], ["#ffb62e", -60, -570], ["#9b6bd1", 80, -600]].map(([c, x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${[-24, 18, 40, -12, 30, -38, 8, 26, -18, 14][i]}) scale(1.25)`}><Garment c={c as string} pants={i % 3 === 1} /></g>)}
    {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 230} 0) scale(${d * (1 - burst * 0.82)} 1)`}><path d={`M0 -860 L-230 ${-860 + burst * 40} V${-40 - burst * 40} L0 -40Z`} fill="#6aa598" strokeWidth={9} /><path d="M-190 -760 H-50 V-480 H-190Z M-190 -400 H-50 V-120 H-190Z" fill="none" strokeWidth={5} opacity={0.5} /><circle cx={-206} cy={-440} r={13} fill="#ffd34d" strokeWidth={5} /></g>)}
  </g>
);

export const Cup: React.FC<XY & { steam?: number }> = ({ steam, ...p }) => (
  <g transform={at(p)} {...J}>
    <ellipse cy={30} rx={62} ry={14} fill="#fff" strokeWidth={6} /><path d="M38 -16 q34 -2 24 22 q-8 14 -32 10" fill="none" strokeWidth={12} /><path d="M38 -16 q34 -2 24 22 q-8 14 -32 10" fill="none" stroke="#fff" strokeWidth={4} />
    <path d="M-42 -30 H42 Q40 26 16 30 H-16 Q-40 26 -42 -30Z" fill="#fff" strokeWidth={7} /><path d="M-40 -12 H40" stroke="#e8434f" strokeWidth={6} /><ellipse cy={-30} rx={42} ry={11} fill="#b5682f" strokeWidth={6} />
    {steam !== undefined && [-14, 14].map((x, i) => <path key={x} d={`M${x} ${-52 + Math.sin(steam * 5 + i) * 4} q-14 -18 0 -34 q14 -16 0 -32`} stroke="#fff" strokeWidth={8} fill="none" />)}
  </g>
);

/** low tea table */
export const LowTable: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g {...J}><path d={`M${x - w / 2 + 40} ${y + 30} V${y + 150} M${x + w / 2 - 40} ${y + 30} V${y + 150}`} strokeWidth={36} /><path d={`M${x - w / 2 + 40} ${y + 30} V${y + 150} M${x + w / 2 - 40} ${y + 30} V${y + 150}`} stroke="#8a4f2c" strokeWidth={22} /><rect x={x - w / 2} y={y} width={w} height={40} rx={12} fill="#b87040" strokeWidth={8} /></g>
);

/** the bank: a knot in the corner of her aanchal, one green corner sticking out */
export const Knot: React.FC<XY & { r?: number }> = ({ r = 0, ...p }) => (
  <g transform={`${at(p)} rotate(${r})`} {...J}>
    <Note500 at={[10, 128]} s={0.9} r={78} /><Note500 at={[-34, 118]} s={0.8} r={112} />
    <path d="M-150 -420 L150 -420 L62 -20 H-62Z" fill="#d23a78" strokeWidth={10} /><path d="M118 -420 L44 -20" stroke="#ffd34d" strokeWidth={20} />
    <path d="M-62 44 L-120 170 L-30 130 L10 190 L46 126 L128 156 L66 40Z" fill="#d23a78" strokeWidth={10} /><path d="M-104 148 L-32 108 L10 164 L44 104 L108 134" stroke="#ffd34d" strokeWidth={14} fill="none" />
    <path d="M-86 -30 Q0 -70 86 -30 Q112 14 82 54 Q0 88 -82 54 Q-112 14 -86 -30Z" fill="#e2508c" strokeWidth={10} /><path d="M-60 -20 Q0 20 66 42 M-70 24 Q-20 44 10 62" strokeWidth={7} fill="none" opacity={0.6} />
  </g>
);

/** the sums: two of the three are wrong */
export const Sums: React.FC<XY & { marks?: number; r?: number; bare?: boolean }> = ({ marks = 0, r = 0, bare, ...p }) => (
  <g transform={`${at(p)} rotate(${r})`} {...J}>
    <path d="M-290 -210 Q-150 -240 0 -205 Q150 -240 290 -210 V210 Q150 182 0 215 Q-150 182 -290 210Z" fill="#fffdf5" strokeWidth={10} /><path d="M0 -205 V215" strokeWidth={6} />
    {[-1, 1].map((d) => [0, 1, 2, 3, 4].map((i) => <path key={`${d}${i}`} d={`M${d * 26} ${-130 + i * 76} H${d * 264}`} stroke="#b7d5ee" strokeWidth={4} />))}
    {!bare && ["৭×৮ = ৫৪", "৯×৬ = ৫৪", "১২×৪ = ৪৬"].map((x, i) => <text key={x} x={-274} y={-94 + i * 100} fontSize={56} fontWeight={600} fill="#2b4a9c" stroke="none" fontFamily={HIND}>{x}</text>)}
    {[0, 1, 2].map((i) => marks > i && <path key={i} transform={`translate(${64} ${-112 + i * 100})`} d={i === 1 ? "M-26 0 L-6 22 L34 -30" : "M-22 -24 L26 24 M26 -24 L-22 24"} stroke={i === 1 ? "#2f9e4f" : "#e02b3a"} strokeWidth={14} fill="none" />)}
  </g>
);

export const Lamp: React.FC<XY & { on: boolean }> = ({ on, ...p }) => (
  <g transform={at(p)} {...J}>
    {on && <path d="M-150 -240 L-420 40 H140 L10 -270Z" fill="#ffe89a" opacity={0.33} stroke="none" />}
    <path d="M40 -10 L70 -190 L-40 -300" strokeWidth={26} fill="none" /><path d="M40 -10 L70 -190 L-40 -300" stroke="#e8434f" strokeWidth={13} fill="none" /><ellipse cx={40} cy={-6} rx={80} ry={22} fill="#e8434f" strokeWidth={8} />
    <path d="M-20 -340 L30 -270 L-10 -210 L-160 -250Z" fill="#e8434f" strokeWidth={9} /><ellipse cx={-84} cy={-236} rx={80} ry={22} transform="rotate(16 -84 -236)" fill={on ? "#fff6b0" : "#59606d"} strokeWidth={7} />
  </g>
);

/** Ma at the desk at night; `front` is drawn on the desk */
export const NightRoom: React.FC<{ on: boolean; ma: React.ReactNode; desk: React.ReactNode }> = ({ on, ma, desk }) => (
  <g>
    <Wall fill="#3b4a8c" low="#33407c" dots="#46559a" floor={["#4a3f6b", "#3c3359"]} />
    {on && <><circle cx={650} cy={900} r={560} fill="#5d5296" /><circle cx={650} cy={930} r={390} fill="#8a679a" /></>}
    <Window x={90} y={420} w={270} h={320} time="night" curtain="#7a5bb0" />
    {ma}
    <g {...J}><path d="M330 1200 V1640 M990 1200 V1640" strokeWidth={50} /><path d="M330 1200 V1640 M990 1200 V1640" stroke="#8a4f2c" strokeWidth={34} /><rect x={300} y={1230} width={720} height={150} fill="#8a4f2c" strokeWidth={9} /><rect x={270} y={1180} width={780} height={56} rx={10} fill="#b87040" strokeWidth={10} /></g>
    {desk}
    <Lamp x={900} y={1185} s={0.95} on={on} />
  </g>
);

/** quilt he hides under */
export const Quilt: React.FC<{ y: number; c?: string; trim?: string; flowers?: boolean }> = ({ y, c = "#e8616f", trim = "#ffd45e", flowers }) => (
  <g {...J}><path d={`M-200 ${y + 40} Q150 ${y - 60} 420 ${y} Q720 ${y + 60} 1300 ${y + 10} V${y + 900} H-200Z`} fill={c} strokeWidth={10} /><path d={`M-200 ${y + 84} Q150 ${y - 16} 420 ${y + 44} Q720 ${y + 104} 1300 ${y + 54}`} stroke={trim} strokeWidth={22} fill="none" />{Array.from({ length: 14 }, (_, i) => flowers ? <Flower key={i} x={-60 + (i % 7) * 190 + (i > 6 ? 90 : 0)} y={y + 180 + (i > 6 ? 130 : 0)} s={0.8} c={i % 2 ? "#ffb3c7" : "#fff"} /> : <path key={i} transform={`translate(${-60 + (i % 7) * 190 + (i > 6 ? 90 : 0)} ${y + 180 + (i > 6 ? 130 : 0)})`} d="M0 -30 L26 0 L0 30 L-26 0Z" fill={i % 2 ? "#ffd45e" : "#fff"} strokeWidth={5} />)}</g>
);

export const Flower: React.FC<XY & { c: string; r?: number }> = ({ c, r = 0, ...p }) => (
  <g transform={`${at(p)} rotate(${r})`} {...J}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 26} cy={Math.sin((a * Math.PI) / 180) * 26} r={20} fill={c} strokeWidth={5} />)}<circle r={14} fill="#ffd34d" strokeWidth={5} /></g>
);

/** a trap with the biscuit as bait; k 0 = set, 1 = snapped */
export const Trap: React.FC<XY & { k: number }> = ({ k, ...p }) => (
  <g transform={at(p)} {...J}>
    <path d="M-270 40 L-210 -50 H210 L270 40 V86 H-270Z" fill="#c98a4a" strokeWidth={10} /><path d="M-270 40 H270" strokeWidth={7} />
    <Biscuit at={[-40, -40]} s={2.3} />
    <g transform={`translate(170 -30) scale(${1 - 2 * k} 1)`}><path d="M0 0 L40 -190 H210 L190 0" fill="none" stroke={INK} strokeWidth={30} transform={k > 0.5 ? "skewX(0)" : undefined} /><path d="M0 0 L40 -190 H210 L190 0" fill="none" stroke="#d9dee6" strokeWidth={14} /></g>
    <circle cx={170} cy={-30} r={26} fill="#8d98a5" strokeWidth={8} />
  </g>
);
