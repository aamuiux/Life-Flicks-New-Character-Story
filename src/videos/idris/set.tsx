// Sets and props for "ইদ্রিস পিয়নের অদ্ভুত কাক": the brick house, Idris's yard, the school, the two stages, the night village,
// আম্মা's tin house (yard and room), the bed, the bicycle, the calendar.
import React from "react";
import { INK } from "../dorji/chars";
import { Outdoors, Sky, Tree } from "../gofur/set";
import { txt } from "../nuru/set";
import { Crow, Pillow, Sandals, Umbrella } from "./chars";

const S = 7;
const BIG = { x: -500, width: 2080 };
const J = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/* ---------- bricks: the same red brick on the father-in-law's house and on the school ---------- */
const BW = 64, BH = 38;
export const BrickDefs: React.FC = () => (
  <defs>
    <pattern id="brk" width={BW} height={BH * 2} patternUnits="userSpaceOnUse">
      <rect width={BW} height={BH * 2} fill="#e3b79c" />
      {[[2, 2], [2 - BW / 2, BH + 2], [2 + BW / 2, BH + 2]].map(([x, y], i) => <rect key={i} x={x} y={y} width={BW - 5} height={BH - 5} rx={4} fill={i ? "#c9583a" : "#cf6140"} />)}
    </pattern>
    <pattern id="tin" width={40} height={40} patternUnits="userSpaceOnUse"><rect width={40} height={40} fill="#b9cbd6" /><rect width={15} height={40} fill="#9fb4c2" /><rect x={15} width={5} height={40} fill="#e4eef3" /></pattern>
  </defs>
);
/** a brick wall whose right edge steps like a wall under construction; k 0..1 = how much of the width stands */
export const BrickWall: React.FC<{ x: number; y: number; w: number; h: number; k?: number; night?: boolean }> = ({ x, y, w, h, k = 1, night }) => {
  const rows = Math.round(h / BH);
  const end = (i: number) => (k >= 1 ? w : Math.min(w, Math.max(0, w * k * 1.25 - (i / rows) * w * 0.4 + ((i * 7) % 3) * 24 - 20))); // i = 0 is the bottom row
  let d = `M${x} ${y + h}`;
  for (let i = 0; i < rows; i++) d += ` H${x + end(i)} V${y + h - (i + 1) * BH}`;
  d += ` H${x}Z`;
  return <g><path d={d} fill="url(#brk)" stroke={INK} strokeWidth={S} strokeLinejoin="round" />{night && <path d={d} fill="#141a3c" opacity={0.45} />}</g>;
};

/* ---------- কদম আলী's pucca house ---------- */
/** bricks 0..1: how much of the front wall is still there (the crows take it down at the end) */
export const Pucca: React.FC<{ sky?: Sky; bricks?: number; frame: number; watcher?: boolean }> = ({ sky = "day", bricks = 1, frame, watcher = true }) => (
  <g>
    <Outdoors sky={sky} />
    <Tree x={1010} y={1510} s={1.05} />
    {watcher && <Crow x={905} y={860} s={0.62} flip frame={frame} seed={3} tilt={Math.sin(frame / 50) * 14} />}
    {bricks < 1 && <g><rect x={20} y={640} width={800} height={860} fill="#f3e3c4" stroke={INK} strokeWidth={S} /><rect x={500} y={1120} width={230} height={150} rx={8} fill="#a8703f" stroke={INK} strokeWidth={6} /><rect x={470} y={1230} width={290} height={60} rx={8} fill="#fff" stroke={INK} strokeWidth={6} /><path d="M480 1290 V1496 M750 1290 V1496" {...J} strokeWidth={16} /></g>}
    <BrickWall x={20} y={626} w={800} h={874} k={bricks} />
    <g>
      <rect x={90} y={880} width={250} height={620} fill="#2f8f7a" stroke={INK} strokeWidth={9} /><path d="M215 884 V1496" stroke={INK} strokeWidth={6} />
      {[118, 238].map((x) => <g key={x}><rect x={x} y={930} width={76} height={200} fill="#4fb39c" stroke={INK} strokeWidth={5} /><rect x={x} y={1180} width={76} height={260} fill="#4fb39c" stroke={INK} strokeWidth={5} /></g>)}
    </g>
    {bricks >= 1 && <g><rect x={480} y={900} width={240} height={250} fill="#5a4a4c" stroke={INK} strokeWidth={9} />{[540, 600, 660].map((x) => <path key={x} d={`M${x} 900 V1150`} stroke="#c9d1da" strokeWidth={9} />)}<rect x={462} y={1146} width={276} height={24} rx={6} fill="#f3e3c4" stroke={INK} strokeWidth={6} /></g>}
    <rect x={-20} y={540} width={880} height={96} rx={8} fill="#f3e3c4" stroke={INK} strokeWidth={S} />
    <path d="M-10 610 H850" stroke="#d8c19a" strokeWidth={9} />
    <rect x={-60} y={1490} width={930} height={50} rx={8} fill="#cfc2ad" stroke={INK} strokeWidth={S} />
  </g>
);

/* ---------- ইদ্রিস's yard: the umbrella hangs in the window all along ---------- */
export const WINDOW = { x: 500, y: 900 };
export const IdrisYard: React.FC<{ sky?: Sky; rain?: boolean; lit?: boolean; sway?: number }> = ({ sky = "day", rain, lit, sway = 0 }) => (
  <g>
    <Outdoors sky={sky} />
    {rain && <rect {...BIG} y={-500} height={1640} fill="#5f7590" opacity={0.85} />}
    {rain && <g fill="#46586f">{[-60, 220, 520, 820, 1100].map((x, i) => <ellipse key={x} cx={x} cy={160 + (i % 2) * 50} rx={230} ry={90} />)}</g>}
    <Tree x={1000} y={1510} s={1.05} />
    <rect x={30} y={690} width={770} height={810} fill="#dcb183" stroke={INK} strokeWidth={S} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M34 ${770 + i * 82} H796`} stroke="#c99a69" strokeWidth={6} />)}
    {[30, 772].map((x) => <rect key={x} x={x} y={690} width={28} height={810} fill="#a8703f" stroke={INK} strokeWidth={5} />)}
    <rect x={90} y={930} width={210} height={570} fill="#7a4f33" stroke={INK} strokeWidth={8} /><path d="M160 934 V1496 M230 934 V1496" stroke={INK} strokeWidth={4} opacity={0.5} />
    <rect x={WINDOW.x} y={WINDOW.y} width={210} height={300} fill={lit ? "#ffe9b0" : "#77604f"} stroke={INK} strokeWidth={9} />
    <path d={`M${WINDOW.x} ${WINDOW.y + 26} H${WINDOW.x + 210}`} stroke="#7a4f33" strokeWidth={12} />
    <Umbrella at={[WINDOW.x + 104, WINDOW.y + 26]} s={0.8} r={sway} />
    <path d={`M${WINDOW.x - 8} ${WINDOW.y - 4} l-70 24 v290 l70 -10Z M${WINDOW.x + 218} ${WINDOW.y - 4} l54 24 v290 l-54 -10Z`} fill="#3f7fa8" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
    <path d="M-40 720 L50 500 H780 L880 720Z" fill="url(#tin)" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
    <g transform="translate(900 1500)"><path d="M-14 0 V-150 H14 V0Z" fill="#5a4a4c" stroke={INK} strokeWidth={6} /><path d="M-62 -150 V-330 Q-62 -390 0 -390 Q62 -390 62 -330 V-150Z" fill="#e0313d" stroke={INK} strokeWidth={S} /><rect x={-40} y={-326} width={80} height={16} rx={6} fill={INK} /><rect x={-36} y={-286} width={72} height={52} fill="#fff" stroke={INK} strokeWidth={5} /><text x={0} y={-248} {...txt(34, INK)}>ডাক</text></g>
  </g>
);
/** the twelve, standing in two neat rows */
export const TWELVE: [number, number, number][] = Array.from({ length: 12 }, (_, i) => (i < 6 ? [110 + i * 172, 1640, 0.74] : [60 + (i - 6) * 186, 1790, 0.86]));

/* ---------- the school ---------- */
export const School: React.FC<{ k: number; inside?: React.ReactNode; window?: React.ReactNode }> = ({ k, inside, window: win }) => (
  <g>
    <Outdoors sky="day" />
    <rect x={30} y={740} width={1020} height={760} fill="#f7e6bd" stroke={INK} strokeWidth={S} />
    <rect x={560} y={860} width={400} height={230} rx={8} fill="#26433a" stroke="#a8683a" strokeWidth={16} /><rect x={550} y={850} width={420} height={250} rx={12} fill="none" stroke={INK} strokeWidth={5} />
    <text x={760} y={1010} {...txt(104, "#fff")}>অ আ ই</text>
    {inside}
    <BrickWall x={30} y={740} w={1020} h={760} k={k} />
    {k >= 1 && <g><rect x={620} y={960} width={250} height={250} fill="#f7e6bd" stroke={INK} strokeWidth={10} />{win}<path d="M745 960 V1210" stroke="#7a4f33" strokeWidth={12} /><rect x={598} y={1206} width={294} height={26} rx={6} fill="#f3e3c4" stroke={INK} strokeWidth={6} /></g>}
    <path d="M-40 760 L60 560 H1020 L1120 760Z" fill="url(#tin)" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
    <rect x={250} y={590} width={580} height={124} rx={12} fill="#2f6fb5" stroke={INK} strokeWidth={S} /><text x={540} y={676} {...txt(74, "#fff")}>গ্রামের ইশকুল</text>
  </g>
);
export const SchoolBench: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 420 }) => (
  <g stroke={INK} strokeWidth={6}><rect x={x + 30} y={y} width={24} height={110} fill="#7a4a2a" /><rect x={x + w - 54} y={y} width={24} height={110} fill="#7a4a2a" /><rect x={x} y={y - 14} width={w} height={34} rx={8} fill="#c98a4a" /></g>
);
export const Mic: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} {...J}><path d="M0 0 V-330 L-34 -372 M-50 0 H50" strokeWidth={16} fill="none" /><path d="M0 0 V-330 L-34 -372 M-50 0 H50" stroke="#9aa5b2" strokeWidth={6} fill="none" /><circle cx={-42} cy={-386} r={26} fill="#3a3a48" strokeWidth={6} /></g>
);
const HEADS = ["#8f5bd0", "#e8504f", "#2fb5a4", "#f08a3c", "#4f8fd6", "#68b95a"];
/** the audience from behind */
export const Crowd: React.FC<{ y: number; frame: number; jump?: number }> = ({ y, frame, jump = 0 }) => (
  <g {...J} strokeWidth={S}>
    {Array.from({ length: 6 }, (_, i) => {
      const x = 40 + i * 200, yy = y - Math.abs(Math.sin(frame / 7 + i)) * 26 * jump;
      return <g key={i}><path d={`M${x - 92} ${yy + 330} V${yy + 150} Q${x - 84} ${yy + 84} ${x} ${yy + 80} Q${x + 84} ${yy + 84} ${x + 92} ${yy + 150} V${yy + 330}Z`} fill={HEADS[i]} /><circle cx={x} cy={yy + 10} r={76} fill={i % 2 ? "#26222a" : "#3a2f2c"} />{i % 3 === 1 && <path d={`M${x - 78} ${yy + 4} Q${x} ${yy - 130} ${x + 78} ${yy + 4} Q${x} ${yy - 24} ${x - 78} ${yy + 4}Z`} fill="#fbfaf4" />}</g>;
    })}
  </g>
);
export const Platform: React.FC<{ y: number; cloth?: string }> = ({ y, cloth = "#e0313d" }) => (
  <g><rect x={-80} y={y} width={1240} height={44} fill="#c98a4a" stroke={INK} strokeWidth={S} /><rect x={-80} y={y + 44} width={1240} height={500} fill={cloth} stroke={INK} strokeWidth={S} />{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-40 + i * 96} ${y + 48} v480`} stroke={INK} opacity={0.22} strokeWidth={9} />)}</g>
);
export const Jatra: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <rect {...BIG} y={-500} height={3200} fill="#7a1f3a" />
    {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-60 + i * 100} -300 q34 900 0 1900`} stroke="#5e142b" strokeWidth={26} fill="none" />)}
    <path d="M540 -200 L120 1560 H960Z" fill="#fff3c4" opacity={0.2} />
    <Platform y={1540} cloth="#f0a63a" />
    <path d="M-60 330 Q240 470 540 350 T1140 330" stroke={INK} strokeWidth={6} fill="none" />
    {Array.from({ length: 13 }, (_, i) => <circle key={i} cx={-10 + i * 92} cy={396 + Math.sin(i * 1.05) * 34} r={19} fill={["#ffd23c", "#5fd08a", "#5fb6f0"][i % 3]} stroke={INK} strokeWidth={5} opacity={(Math.floor(frame / 16) + i) % 2 ? 1 : 0.5} />)}
  </g>
);

/* ---------- night village ---------- */
const Hut: React.FC<{ x: number; y: number; s: number; lit?: boolean }> = ({ x, y, s, lit }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...J} strokeWidth={S}><rect x={-150} y={-200} width={300} height={200} fill="#3c3350" /><path d="M-200 -190 L-110 -340 H110 L200 -190Z" fill="#2c2742" /><rect x={-36} y={-140} width={72} height={140} fill={lit ? "#ffd97a" : "#231f38"} /></g>
);
export const NightVillage: React.FC = () => (
  <g><Outdoors sky="night" moon={[800, 420]} /><Hut x={140} y={1420} s={1.1} lit /><Hut x={900} y={1420} s={1.25} /><Hut x={520} y={1330} s={0.7} lit /><Tree x={330} y={1500} s={0.8} night /></g>
);
export const Pot: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...J} strokeWidth={S}><path d="M-70 20 Q-84 -60 -26 -76 H26 Q84 -60 70 20 Q50 66 0 66 Q-50 66 -70 20Z" fill="#d79b3a" /><path d="M-40 -84 H40 L30 -108 H-30Z" fill="#e9b23a" /><path d="M-46 -30 Q-52 0 -40 26" stroke="#ffe08a" strokeWidth={9} fill="none" /></g>
);
export const Chair: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...J} strokeWidth={6} fill="#d8434f"><path d="M-60 0 V-240 H-30 V-110 H60 V0 H36 V-80 H-36 V0Z" /><path d="M-60 -190 H-30 M-60 -150 H-30" /></g>
);
export const Trunk: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...J} strokeWidth={S}><rect x={-120} y={-70} width={240} height={140} rx={10} fill="#3f7fa8" /><path d="M-120 -24 H120" /><circle cx={-60} cy={26} r={20} fill="#ef7fa8" strokeWidth={5} /><circle cx={60} cy={26} r={20} fill="#ef7fa8" strokeWidth={5} /><rect x={-20} y={-40} width={40} height={34} rx={5} fill="#f0c23c" strokeWidth={5} /></g>
);

/* ---------- আম্মা's tin house ---------- */
export const TinYard: React.FC<{ frame: number; things?: boolean; children?: React.ReactNode }> = ({ frame, things = true, children }) => {
  const sway = Math.sin(frame / 34) * 3;
  return (
    <g>
      <Outdoors sky="day" />
      <Tree x={1020} y={1510} s={0.95} />
      <rect x={-40} y={720} width={780} height={790} fill="url(#tin)" stroke={INK} strokeWidth={S} />
      <rect x={80} y={860} width={360} height={650} fill="#6b5347" stroke={INK} strokeWidth={9} />
      <g><rect x={84} y={1300} width={352} height={40} fill="#c98a4a" stroke={INK} strokeWidth={6} /><rect x={84} y={1270} width={352} height={36} fill="#ef7fa8" stroke={INK} strokeWidth={6} /><rect x={96} y={1340} width={22} height={166} fill="#a8703f" stroke={INK} strokeWidth={5} />{things && <Pillow at={[250, 1218]} s={1.1} />}</g>
      <path d="M440 860 l70 34 v650 l-70 -34Z" fill="#4f9a6b" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
      <rect x={560} y={960} width={130} height={170} fill="#5a4a4c" stroke={INK} strokeWidth={8} /><path d="M625 960 V1130" stroke="#c98a4a" strokeWidth={9} />
      <path d="M-100 750 L-10 540 H700 L800 750Z" fill="#8fa6b5" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${20 + i * 64} 546 L${-34 + i * 76} 744`} stroke="#6f8797" strokeWidth={7} />)}
      <rect x={40} y={1504} width={450} height={52} rx={8} fill="#cdb18a" stroke={INK} strokeWidth={S} />
      {things && <Sandals at={[200, 1516]} s={0.8} />}
      <path d="M742 900 Q900 940 1100 890" stroke={INK} strokeWidth={6} fill="none" />
      {things && <g transform={`translate(850 922) rotate(${sway})`}><path d="M-74 0 Q0 14 74 0 L70 230 Q0 244 -70 230Z" fill="#fbfaf4" stroke={INK} strokeWidth={S} strokeLinejoin="round" /><path d="M-72 160 Q0 176 72 160 M-71 190 Q0 206 71 190" stroke="#d8434f" strokeWidth={10} fill="none" /><rect x={-50} y={-16} width={14} height={34} rx={4} fill="#f0c23c" stroke={INK} strokeWidth={4} /><rect x={36} y={-16} width={14} height={34} rx={4} fill="#f0c23c" stroke={INK} strokeWidth={4} /></g>}
      {children}
    </g>
  );
};
/** a mat with rice for two */
export const RiceMat: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...J} strokeWidth={6}>
    <path d="M-300 60 L-240 -60 H240 L300 60Z" fill="#d9b35c" /><path d="M-262 30 H262 M-250 0 H250 M-240 -30 H240" stroke="#b98f3f" strokeWidth={5} />
    {[-130, 130].map((px) => <g key={px} transform={`translate(${px} 0)`}><ellipse rx={92} ry={30} fill="#dfe6ec" /><path d="M-56 -4 Q-40 -58 0 -60 Q40 -58 56 -4Z" fill="#fff" /><circle cx={30} cy={-6} r={15} fill="#f0a63a" strokeWidth={4} /><path d={`M-8 -76 q${10 + Math.sin(t * 3) * 6} -20 0 -40 M16 -76 q${-10 + Math.sin(t * 3 + 1) * 6} -20 0 -40`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.8} /></g>)}
    <g transform="translate(0 -22)"><path d="M-46 -10 Q-40 40 0 40 Q40 40 46 -10Z" fill="#c9593f" /><ellipse cy={-10} rx={46} ry={13} fill="#e8a13a" /></g>
  </g>
);
export const HandFan: React.FC<{ at: [number, number]; r?: number; s?: number }> = ({ at, r = 0, s = 1 }) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`} {...J} strokeWidth={6}><path d="M0 40 V-40" strokeWidth={16} /><path d="M0 40 V-40" stroke="#a8703f" strokeWidth={7} /><circle cy={-104} r={68} fill="#f3d58a" /><circle cy={-104} r={50} fill="none" stroke="#e0313d" strokeWidth={8} /><path d="M0 -154 V-54 M-50 -104 H50" stroke="#d8a93f" strokeWidth={5} /></g>
);
export const Lantern: React.FC<{ at: [number, number]; s?: number }> = ({ at, s = 1 }) => (
  <g transform={`translate(${at[0]} ${at[1]}) scale(${s})`} {...J} strokeWidth={6}><circle cy={60} r={190} fill="#ffe08a" opacity={0.2} stroke="none" /><path d="M-30 26 Q-44 -24 0 -26 Q44 -24 30 26" fill="none" /><rect x={-34} y={22} width={68} height={16} rx={5} fill="#5a5f70" /><path d="M-30 38 Q-46 72 -28 104 H28 Q46 72 30 38Z" fill="#fff0b0" /><path d="M-10 100 Q0 52 10 100Z" fill="#ff7a2f" stroke="none" /><rect x={-36} y={102} width={72} height={26} rx={6} fill="#5a5f70" /></g>
);
/** inside the tin room at night, a bed seen from its foot end; `head` is drawn between the pillow and the sheet */
export const TinRoomNight: React.FC<{ head?: React.ReactNode; hands?: React.ReactNode }> = ({ head, hands }) => (
  <g>
    <rect {...BIG} y={-500} height={3200} fill="url(#tin)" /><rect {...BIG} y={-500} height={3200} fill="#1b2350" opacity={0.66} />
    <path d="M-500 560 H1580" stroke="#8a6242" strokeWidth={34} /><path d="M-500 542 H1580 M-500 578 H1580" stroke={INK} strokeWidth={5} />
    <rect x={740} y={800} width={220} height={230} fill="#1a2048" stroke={INK} strokeWidth={10} /><circle cx={880} cy={880} r={36} fill="#fff3c4" /><path d="M850 800 V1030" stroke="#8a6242" strokeWidth={12} />
    <rect {...BIG} y={1560} height={1200} fill="#4a3c46" /><path d="M-500 1560 H1580" stroke={INK} strokeWidth={S} />
    <path d="M60 1240 V1010 Q370 920 680 1010 V1240Z" fill="#a8703f" stroke={INK} strokeWidth={9} />
    <path d="M100 1230 V1050 Q370 970 640 1050 V1230Z" fill="#c98a4a" stroke={INK} strokeWidth={5} />
    <Pillow at={[370, 1170]} s={2.1} />
    {head}
    <path d="M70 1330 Q370 1250 670 1330 L740 1720 H0Z" fill="#7fb0d8" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M130 1360 L80 1712 M250 1326 L220 1712 M370 1316 V1712 M490 1326 L520 1712 M610 1360 L660 1712" stroke="#fff" strokeWidth={12} opacity={0.65} />
    <path d="M70 1330 Q370 1250 670 1330 L676 1372 Q370 1292 64 1372Z" fill="#fff" stroke={INK} strokeWidth={6} />
    {hands}
    <rect x={-10} y={1712} width={760} height={52} rx={8} fill="#a8703f" stroke={INK} strokeWidth={8} />
  </g>
);

/* ---------- inserts ---------- */
export const Room: React.FC<{ wall?: string; brick?: boolean; night?: boolean }> = ({ wall = "#9fd0c0", brick, night }) => (
  <g><rect {...BIG} y={-500} height={3200} fill={brick ? "url(#brk)" : wall} />{night && <rect {...BIG} y={-500} height={3200} fill="#141a3c" opacity={0.42} />}<rect {...BIG} y={1500} height={1300} fill={night ? "#4a3c46" : "#d9b67c"} /><path d="M-500 1500 H1580" stroke={INK} strokeWidth={S} /></g>
);
/** a low bed from the side; mattress top at y */
export const Khat: React.FC<{ y: number }> = ({ y }) => (
  <g stroke={INK} strokeWidth={S}><rect x={30} y={y - 210} width={36} height={520} rx={8} fill="#a8703f" /><rect x={1010} y={y - 90} width={36} height={400} rx={8} fill="#a8703f" /><rect x={50} y={y} width={980} height={64} rx={20} fill="#ef9fb8" /><rect x={50} y={y + 60} width={980} height={50} fill="#c98a4a" /></g>
);
export const Bicycle: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...J} fill="none">
    {[-170, 170].map((wx) => <g key={wx} transform={`translate(${wx} -100) rotate(${t * 260})`}><circle r={96} strokeWidth={16} /><circle r={96} stroke="#6b6d7a" strokeWidth={5} />{[0, 45, 90, 135].map((a) => <path key={a} transform={`rotate(${a})`} d="M-90 0 H90" stroke="#8d8f9c" strokeWidth={4} />)}</g>)}
    {[[INK, 22], ["#2f6fb5", 11]].map(([c, w]) => <path key={c} d="M-170 -100 L-70 -260 H110 L0 -100Z M-170 -100 H0 L-80 -300 M110 -260 L170 -100 M110 -260 L98 -330 L150 -350" stroke={c as string} strokeWidth={w as number} />)}
    <path d="M-124 -306 H-40" strokeWidth={26} /><circle cy={-100} r={26} fill="#c9d1da" strokeWidth={6} />
  </g>
);
export const Letter: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...J} strokeWidth={6}><rect x={-56} y={-36} width={112} height={72} rx={5} fill="#fffaf0" /><path d="M-56 -34 L0 12 L56 -34" fill="none" /><rect x={26} y={8} width={20} height={20} fill="#e0313d" strokeWidth={3} /></g>
);
/** a month sheet; the whole Friday column is red, and `n` of the Fridays already have their question mark */
export const Calendar: React.FC<{ x: number; y: number; s?: number; n: number }> = ({ x, y, s = 1, n }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-330} y={-300} width={660} height={620} rx={20} fill="#fffaf0" stroke={INK} strokeWidth={9} /><path d="M-330 -280 Q-330 -300 -310 -300 H310 Q330 -300 330 -280 V-186 H-330Z" fill="#2f6fb5" stroke={INK} strokeWidth={9} />
    {["শনি", "রবি", "সোম", "মঙ্গল", "বুধ", "বৃহ", "শুক্র"].map((d, i) => <text key={d} x={-279 + i * 93} y={-226} {...txt(38, i === 6 ? "#ffd62e" : "#fff")}>{d}</text>)}
    <rect x={233} y={-180} width={92} height={494} fill="#ffd9d3" />
    {Array.from({ length: 28 }, (_, i) => { const c = i % 7, r = Math.floor(i / 7), q = c === 6 && r < n; return <text key={i} x={-279 + c * 93} y={-96 + r * 118} {...txt(q ? 92 : 48, c === 6 ? "#d8323c" : "#8a8290")}>{q ? "?" : String(i + 1).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[+d])}</text>; })}
  </g>
);
/** a grinding stone on each end of a pole */
export const StoneBar: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 420 }) => (
  <g transform={`translate(${x} ${y})`} {...J}><path d={`M${-w / 2} 0 H${w / 2}`} strokeWidth={26} /><path d={`M${-w / 2} 0 H${w / 2}`} stroke="#c98a4a" strokeWidth={12} />{[-1, 1].map((d) => <g key={d} transform={`translate(${(d * w) / 2} 0)`}><rect x={-34} y={-92} width={68} height={184} rx={22} fill="#8b8f9c" strokeWidth={8} /><path d="M-12 -56 V50 M10 -40 V60" stroke="#6b6f7c" strokeWidth={7} strokeDasharray="4 16" /></g>)}</g>
);
export const TeaStall: React.FC = () => (
  <g>
    <rect x={560} y={840} width={560} height={680} fill="#e7c07f" stroke={INK} strokeWidth={S} />
    {[930, 1060].map((y) => <g key={y}><rect x={600} y={y} width={440} height={16} fill="#a8703f" stroke={INK} strokeWidth={5} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={620 + i * 82} y={y - 66} width={50} height={64} rx={8} fill={["#e8504f", "#4f8fd6", "#f6c445", "#68b95a", "#9b6bd1"][(i + (y > 1000 ? 2 : 0)) % 5]} stroke={INK} strokeWidth={5} />)}</g>)}
    <path d="M500 860 L580 700 H1140 V860Z" fill="#2fa28f" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
    <rect x={640} y={610} width={400} height={104} rx={12} fill="#fff0c4" stroke={INK} strokeWidth={S} /><text x={840} y={684} {...txt(66, "#a3242e")}>চা দোকান</text>
  </g>
);
export const TeaCounter: React.FC = () => (
  <g><rect x={540} y={1230} width={600} height={40} rx={8} fill="#c98a4a" stroke={INK} strokeWidth={S} /><rect x={560} y={1268} width={560} height={250} fill="#a8703f" stroke={INK} strokeWidth={S} /></g>
);
