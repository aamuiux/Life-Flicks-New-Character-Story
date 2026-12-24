// Places and bigger props of "বাবার অদ্ভুত পাঁচ মিনিট". Wall/floor line at y = 1330.
import React from "react";
import { INK } from "../dorji/chars";
import { HIND } from "../dorji/font";
import { Clock, Time, Wall, Window } from "../babama/set";
import { Room } from "../chokh/set";

const J = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type XY = { x: number; y: number; s?: number };
const at = ({ x, y, s = 1 }: XY) => `translate(${x} ${y}) scale(${s})`;
const T: React.FC<{ x?: number; y: number; size: number; fill?: string; children: React.ReactNode }> = ({ x = 0, y, size, fill = INK, children }) => <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight={700} fill={fill} stroke="none" fontFamily={HIND}>{children}</text>;

/** the family's room; its wall clock (h, m) tells the story */
export const CLOCK = { x: 800, y: 790 };
export const Home: React.FC<{ time?: Time; h: number; m?: number }> = ({ time = "day", h, m = 0 }) => (
  <g><Room plain time={time} /><Window x={80} y={600} w={250} h={290} time={time} curtain="#ff9a6b" /><Clock {...CLOCK} s={1.3} h={h} m={m} /></g>
);
export const Stool: React.FC<XY & { h?: number }> = ({ h = 210, ...p }) => (
  <g transform={at(p)} {...J}><path d={`M-90 0 L-66 ${-h} M90 0 L66 ${-h}`} strokeWidth={34} /><path d={`M-90 0 L-66 ${-h} M90 0 L66 ${-h}`} stroke="#c98a4a" strokeWidth={18} /><path d={`M-78 ${-h * 0.4} H78`} strokeWidth={24} /><path d={`M-78 ${-h * 0.4} H78`} stroke="#a8683a" strokeWidth={10} /><rect x={-116} y={-h - 26} width={232} height={36} rx={12} fill="#e0a468" strokeWidth={8} /></g>
);

export const Bath: React.FC = () => (
  <g>
    <rect x={-400} y={-500} width={1880} height={3000} fill="#a6dcf0" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-400 + i * 170} -500 V1400`} stroke="#8fcce3" strokeWidth={7} />)}{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M-400 ${-400 + i * 160} H1480`} stroke="#8fcce3" strokeWidth={7} />)}
    <rect x={-400} y={1400} width={1880} height={1100} fill="#6fb6cf" stroke={INK} strokeWidth={8} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-400 ${1500 + i * 130} H1480`} stroke="#5fa5bf" strokeWidth={7} />)}
    <g {...J}>
      <path d="M1000 1200 H930 V1250" strokeWidth={42} fill="none" /><path d="M1000 1200 H930 V1250" stroke="#cfd6e2" strokeWidth={26} fill="none" /><path d="M960 1160 h50" strokeWidth={24} />
      <path d="M880 1480 H1060 L1040 1680 H900Z" fill="#e8434f" strokeWidth={9} /><ellipse cx={970} cy={1480} rx={90} ry={22} fill="#7fd4ff" strokeWidth={8} /><path d="M890 1480 Q970 1380 1050 1480" fill="none" strokeWidth={8} />
    </g>
  </g>
);

/** locked school gate, foot at (x, y) */
export const School: React.FC<XY> = (p) => (
  <g transform={at(p)} {...J}>
    <rect x={-420} y={-620} width={840} height={560} fill="#ffe2a0" strokeWidth={9} /><path d="M-460 -620 L0 -790 L460 -620Z" fill="#c0563b" strokeWidth={9} />
    {[-300, 300].map((x) => <rect key={x} x={x - 60} y={-460} width={120} height={150} fill="#8fd6f5" strokeWidth={8} />)}
    <rect x={-270} y={-600} width={540} height={96} rx={10} fill="#2f7d55" strokeWidth={8} /><T y={-532} size={62} fill="#fff">প্রাথমিক বিদ্যালয়</T>
    {[-1, 1].map((d) => <rect key={d} x={d * 330 - 40} y={-420} width={80} height={420} fill="#c98a55" strokeWidth={9} />)}
    {Array.from({ length: 9 }, (_, i) => <g key={i}><path d={`M${-256 + i * 64} 0 V-370`} strokeWidth={24} /><path d={`M${-256 + i * 64} 0 V-370`} stroke="#4f86c6" strokeWidth={10} /></g>)}
    {[-60, -310].map((y) => <g key={y}><path d={`M-290 ${y} H290`} strokeWidth={30} /><path d={`M-290 ${y} H290`} stroke="#4f86c6" strokeWidth={15} /></g>)}
    <path d="M-30 -200 V-232 Q0 -272 30 -232 V-200" fill="none" strokeWidth={24} /><path d="M-30 -200 V-232 Q0 -272 30 -232 V-200" fill="none" stroke="#cfd6e2" strokeWidth={10} /><rect x={-56} y={-208} width={112} height={96} rx={12} fill="#ffd034" strokeWidth={9} /><circle cy={-168} r={12} fill={INK} stroke="none" /><path d="M0 -168 V-142" strokeWidth={10} />
  </g>
);

export const Chair: React.FC<XY & { up?: boolean; c?: string }> = ({ up, c = "#e8434f", ...p }) => (
  <g transform={`${at(p)}${up ? " translate(0 -180) scale(1 -1)" : ""}`} {...J}><path d="M-56 0 V-96 M56 0 V-96 M-40 -110 V-20 M40 -110 V-20" strokeWidth={17} /><rect x={-60} y={-236} width={120} height={120} rx={18} fill={c} strokeWidth={8} /><rect x={-70} y={-116} width={140} height={30} rx={12} fill={c} strokeWidth={8} /></g>
);
/** wedding hall; `lit` 0..1 */
export const WedHall: React.FC<{ lit?: number; t?: number; fill?: string; gy?: number }> = ({ lit = 1, t = 0, gy = 300, fill = "#f7e2b0" }) => (
  <g>
    <Wall fill={fill} low="#edcf92" floor={["#d98f5e", "#c47d4e"]} />
    <g {...J} transform={`translate(0 ${gy - 300})`}><path d={`M-400 300 ${Array.from({ length: 10 }, () => "q94 150 188 0").join(" ")}`} fill="none" strokeWidth={9} />
      {Array.from({ length: 40 }, (_, i) => { const u = i / 4, q = u % 1, x = -400 + u * 188, y = 300 + 300 * q * (1 - q); return <circle key={i} cx={x} cy={y + 16} r={17} fill={lit > 0.5 && Math.floor(t * 4 + i) % 3 ? "#fff3a0" : ["#ff7ba8", "#68b95a", "#ffb62e"][i % 3]} strokeWidth={5} />; })}</g>
  </g>
);

/** tonight's invitation, 620 wide */
export const Invite: React.FC<XY & { r?: number }> = ({ r = 0, ...p }) => (
  <g transform={`${at(p)} rotate(${r})`} {...J}>
    <rect x={-310} y={-400} width={620} height={800} rx={26} fill="#c21f36" strokeWidth={12} /><rect x={-276} y={-366} width={552} height={732} rx={16} fill="#fff3d6" stroke="#ffd34d" strokeWidth={14} />
    {[-1, 1].map((a) => [-1, 1].map((b) => <g key={`${a}${b}`} transform={`translate(${a * 236} ${b * 326})`}><circle r={44} fill="#ff7ba8" strokeWidth={7} /><circle r={16} fill="#ffd34d" strokeWidth={5} /></g>))}
    <T y={-190} size={104} fill="#c21f36">দাওয়াত</T><path d="M-170 -130 H170" stroke="#ffd34d" strokeWidth={10} /><T y={0} size={112}>আজ রাত</T><T y={190} size={190} fill="#c21f36">৮টা</T><T y={290} size={52} fill="#8a6a4a">ঠিক সময়ে আসবেন</T>
  </g>
);
export const Battery: React.FC<XY & { r?: number }> = ({ r = 0, ...p }) => <g transform={`${at(p)} rotate(${r})`} {...J}><rect x={-14} y={-72} width={28} height={16} rx={4} fill="#cfd6e2" strokeWidth={6} /><rect x={-28} y={-58} width={56} height={116} rx={9} fill="#2f9e4f" strokeWidth={7} /><path d="M-28 -24 H28" stroke="#ffd34d" strokeWidth={18} /><path d="M-10 26 h20" stroke="#fff" strokeWidth={7} /></g>;
export const Pot: React.FC<XY> = (p) => <g transform={at(p)} {...J}><path d="M-170 -150 C-210 40 -100 60 0 60 C100 60 210 40 170 -150Z" fill="#aeb6c4" strokeWidth={10} /><ellipse cy={-152} rx={184} ry={46} fill="#d9dee6" strokeWidth={10} /><ellipse cy={-150} rx={146} ry={30} fill="#6b7382" strokeWidth={6} /><path d="M-130 -70 Q-124 0 -80 28" stroke="#eef1f5" strokeWidth={13} fill="none" /></g>;
export const Plate: React.FC<XY & { food?: boolean }> = ({ food, ...p }) => <g transform={at(p)} {...J}><ellipse rx={112} ry={30} fill="#fff" strokeWidth={8} /><ellipse rx={78} ry={17} fill="#e8eef2" strokeWidth={4} />{food && <><path d="M-64 -2 Q-50 -62 0 -66 Q50 -62 64 -2 Q0 16 -64 -2Z" fill="#fffdf5" strokeWidth={7} /><ellipse cx={26} cy={-14} rx={26} ry={12} fill="#e2a83e" strokeWidth={5} /></>}</g>;

/** the road seen from the front of the rickshaw; everything slides away behind it */
export const Road: React.FC<{ t: number; go?: number }> = ({ t, go = 1 }) => (
  <g>
    <rect x={-400} y={-500} width={1880} height={3000} fill="#8fd6f5" />
    {[[120, 470, 1], [820, 560, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + Math.sin(t * 0.3 + i) * 30} ${y}) scale(${s})`} d="M-110 0 q10 -60 70 -50 q40 -60 90 -10 q60 -10 60 60Z" fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />)}
    <path d="M-400 1130 Q100 1010 540 1100 T1480 1080 V2500 H-400Z" fill="#7cc46a" stroke={INK} strokeWidth={7} />
    <path d="M430 1110 H650 L1700 2500 H-620Z" fill="#c9bfae" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 6 }, (_, i) => { const q = ((1 - ((t * 0.45 * go) % 1)) + i / 6) % 1, k = q * q; return <path key={i} d={`M${540 - 8 - 26 * k} ${1130 + k * 1200} h${16 + 52 * k} l${10 * k} ${20 + 110 * k} h${-(16 + 72 * k)}Z`} fill="#fff7dc" />; })}
    {Array.from({ length: 8 }, (_, i) => { const q = ((1 - ((t * 0.3 * go) % 1)) + i / 8) % 1, k = 0.12 + q * q * 1.25, d = i % 2 ? 1 : -1; return { q, el: <g key={i} transform={`translate(${540 + d * (170 + 900 * q * q)} ${1110 + 560 * q * q}) scale(${k})`} {...J}><path d="M-26 0 L-20 -240 H20 L26 0Z" fill="#8a5a36" strokeWidth={9} />{[[-90, -300, 100], [90, -310, 100], [0, -400, 120]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#4fa352" strokeWidth={9} />)}</g> }; }).sort((a, b) => a.q - b.q).map((x) => x.el)}
  </g>
);

/** the sun at eight in the evening: definitely a relative */
export const SunBaba: React.FC<XY & { t: number; k?: number }> = ({ t, k = 1, ...p }) => (
  <g transform={at(p)} {...J}>
    <g transform={`rotate(${t * 14})`}>{Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${(i * 360) / 14})`} d={`M-34 -212 L0 ${-300 - (i % 2) * 34} L34 -212Z`} fill={i % 2 ? "#ffb62e" : "#ff8a3c"} strokeWidth={9} />)}</g>
    <circle r={205} fill="#ffd62e" strokeWidth={11} /><path d="M-150 -70 Q-120 -140 -50 -160" stroke="#fff3a0" strokeWidth={18} fill="none" />
    <g transform="translate(0 4) scale(1.85)">
      <path d="M-66 -46 Q-44 -70 -20 -54" strokeWidth={10} fill="none" /><path d="M22 -34 L62 -28" strokeWidth={10} /><circle cx={-40} cy={-6} r={11} fill={INK} stroke="none" /><circle cx={40} cy={-6} r={11} fill={INK} stroke="none" /><path d="M20 -16 h40" strokeWidth={8} />
      <path d="M-22 60 Q4 72 26 50" fill="none" strokeWidth={7} />
      <g transform={`translate(0 ${30 - 10 * (1 - k)}) scale(${k}) translate(0 -30)`}><path d="M0 24 C14 14 40 16 54 40 C36 38 22 46 0 36 C-22 46 -36 38 -54 40 C-40 16 -14 14 0 24Z" fill="#2a2630" strokeWidth={4} /></g>
    </g>
    <g transform={`translate(222 40) rotate(8) scale(${1.5 * k})`}><rect x={-24} y={-52} width={48} height={104} rx={11} fill="#2b2833" strokeWidth={6} /><circle cy={-34} r={6} fill="#7fd4ff" strokeWidth={3} /></g>
  </g>
);
