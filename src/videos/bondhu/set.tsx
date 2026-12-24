import React from "react";
import { Char, CharProps, INK, Look } from "../dorji/chars";
import { FLOOR, Floor } from "../dorji/set";
import { HIND } from "../dorji/font";

export { FLOOR };
const Line = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const };
const mix = (a: string, b: string, k: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(",")})`;
};

/* ---------------- hospital ---------------- */

/** night ward: mint wall, window with moon (dawn 0..1 turns it into sunrise), tube light, wall clock */
export const Ward: React.FC<{ frame: number; dawn?: number; clock?: number }> = ({ frame, dawn = 0, clock = 0 }) => {
  const wall = mix("#bcd6d2", "#f3dcc0", dawn);
  const low = mix("#9fc0bb", "#e8c9a2", dawn);
  return (
    <g>
      <rect x={-300} y={-300} width={1680} height={FLOOR + 300} fill={wall} />
      <rect x={-300} y={1010} width={1680} height={FLOOR - 1010} fill={low} />
      <path d="M-300 1010 H1380" stroke={mix("#7fa6a0", "#c49a6c", dawn)} strokeWidth={8} />
      {/* window */}
      <g>
        <rect x={90} y={250} width={380} height={470} rx={12} fill="#e9eef0" {...Line} />
        <clipPath id="ward-win"><rect x={114} y={274} width={332} height={422} /></clipPath>
        <g clipPath="url(#ward-win)">
          <rect x={114} y={274} width={332} height={422} fill={mix("#1c2a55", "#ffb36b", dawn)} />
          <rect x={114} y={520} width={332} height={176} fill={mix("#243566", "#ffd98f", dawn)} opacity={0.8} />
          {dawn < 0.6 && <circle cx={360} cy={370} r={44} fill="#fff6cf" opacity={1 - dawn / 0.6} />}
          {dawn < 0.6 && <circle cx={380} cy={358} r={40} fill={mix("#1c2a55", "#ffb36b", dawn)} opacity={1 - dawn / 0.6} />}
          {dawn > 0 && <circle cx={280} cy={700 - dawn * 120} r={70} fill="#fff1a8" opacity={dawn} />}
          {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={150 + i * 70} cy={300 + ((i * 53) % 120)} r={3} fill="#fff" opacity={(1 - dawn) * (0.5 + 0.5 * Math.sin(frame / 20 + i))} />)}
          <path d="M114 696 V620 h40 v-50 h50 v30 h40 v-70 h60 v60 h40 v-40 h50 v90Z" fill={mix("#141c3a", "#b86a4a", dawn)} />
        </g>
        <path d="M280 274 V696 M114 485 H446" stroke="#e9eef0" strokeWidth={14} />
        <rect x={70} y={712} width={420} height={26} rx={8} fill="#dfe6e8" {...Line} strokeWidth={6} />
      </g>
      {/* tube light */}
      <rect x={420} y={120} width={300} height={30} rx={14} fill="#f4fbff" {...Line} strokeWidth={6} />
      <ellipse cx={570} cy={150} rx={260} ry={60} fill="#eaffff" opacity={0.25 * (1 - dawn)} />
      {/* wall clock */}
      <g transform="translate(560 420)">
        <circle r={78} fill="#fffdf6" {...Line} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -62 V-52" stroke={INK} strokeWidth={5} transform={`rotate(${i * 30})`} />)}
        <path d="M0 0 V-36" stroke={INK} strokeWidth={9} strokeLinecap="round" transform={`rotate(${clock * 30 + 60})`} />
        <path d="M0 0 V-56" stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${clock * 360 + 120})`} />
        <circle r={7} fill="#e2453c" />
      </g>
      {/* curtain rail and the folded privacy curtain */}
      <path d="M-300 210 H1380" stroke="#8aa0a6" strokeWidth={10} />
      <path d="M1010 214 Q1040 600 1020 1330 L1300 1330 L1300 214Z" fill={mix("#9cc6e0", "#e8c3a0", dawn * 0.5)} {...Line} />
      <path d="M1060 230 Q1080 700 1066 1320 M1120 230 Q1140 700 1126 1320" stroke="#6f9bb8" strokeWidth={6} fill="none" />
      <Floor fill={mix("#dfe8e6", "#f0e2cc", dawn)} grid={mix("#c3d0cd", "#dcc8a8", dawn)} />
    </g>
  );
};

/** the bed behind the patient: headboard and pillow */
export const BedBack: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <rect x={x - 240} y={760} width={480} height={420} rx={26} fill="#d7dde2" {...Line} />
    <rect x={x - 200} y={800} width={400} height={300} rx={16} fill="#c4ccd3" />
    <path d={`M${x - 150} 980 Q${x} 900 ${x + 150} 980 Q${x + 170} 1040 ${x + 120} 1060 L${x - 120} 1060 Q${x - 170} 1040 ${x - 150} 980Z`} fill="#fbfbf7" {...Line} />
  </g>
);

/** blanket over the patient's legs, mattress, foot board and wheels */
export const BedFront: React.FC<{ x: number; tug?: number }> = ({ x, tug = 0 }) => (
  <g>
    <rect x={x - 270} y={1150} width={540} height={70} rx={20} fill="#f6f6f1" {...Line} />
    <path d={`M${x - 262} ${1150 + tug * 10} Q${x - 120} ${1120 - tug * 16} ${x} ${1136} Q${x + 130} ${1120} ${x + 262} ${1150} L${x + 262} 1270 L${x - 262} 1270Z`} fill="#7fb6d9" {...Line} />
    <path d={`M${x - 262} ${1176 + tug * 8} Q${x} ${1158} ${x + 262} 1176`} stroke="#f6f6f1" strokeWidth={14} fill="none" />
    <path d={`M${x - 180} 1200 l20 50 M${x - 60} 1196 l10 60 M${x + 80} 1200 l-6 58`} stroke="#5f97bd" strokeWidth={5} fill="none" />
    <rect x={x - 280} y={1260} width={560} height={90} rx={14} fill="#c9d1d8" {...Line} />
    <rect x={x - 230} y={1276} width={460} height={20} rx={8} fill="#aeb8c1" />
    <path d={`M${x - 240} 1350 V1420 M${x + 240} 1350 V1420`} stroke={INK} strokeWidth={14} />
    {[-240, 240].map((d) => <circle key={d} cx={x + d} cy={1436} r={20} fill="#555" {...Line} strokeWidth={5} />)}
  </g>
);

/** saline stand; the tube runs down to `to` */
export const Drip: React.FC<{ x: number; to: [number, number]; frame: number }> = ({ x, to, frame }) => {
  const drop = (frame % 90) / 90;
  return (
    <g>
      <path d={`M${x} 520 V1440 M${x - 60} 1440 H${x + 60}`} stroke="#9aa4ad" strokeWidth={12} strokeLinecap="round" />
      <path d={`M${x - 50} 520 H${x + 50}`} stroke="#9aa4ad" strokeWidth={10} strokeLinecap="round" />
      <path d={`M${x - 30} 530 h60 v120 q0 30 -30 30 q-30 0 -30 -30Z`} fill="#dff3ff" {...Line} strokeWidth={5} />
      <rect x={x - 24} y={580} width={48} height={60} fill="#a8dcf5" opacity={0.8} />
      <rect x={x - 6} y={680} width={12} height={30} fill="#f6f6f1" stroke={INK} strokeWidth={3} />
      <circle cx={x} cy={712 + drop * 14} r={4} fill="#6fc3ef" opacity={1 - drop} />
      <path d={`M${x} 710 C${x} 900 ${to[0] + 60} ${to[1] - 200} ${to[0]} ${to[1]}`} stroke="#e6f1f5" strokeWidth={7} fill="none" />
      <path d={`M${x} 710 C${x} 900 ${to[0] + 60} ${to[1] - 200} ${to[0]} ${to[1]}`} stroke={INK} strokeWidth={2} fill="none" opacity={0.4} />
    </g>
  );
};

/** heart monitor with a moving green trace */
export const Monitor: React.FC<{ x: number; y: number; frame: number; s?: number }> = ({ x, y, frame, s = 1 }) => {
  const w = 220, h = 150;
  const phase = (frame % 60) / 60;
  const pts: string[] = [];
  for (let i = 0; i <= 44; i++) {
    const u = i / 44;
    const k = (u + 1 - phase) % 1;
    const yy = k > 0.42 && k < 0.47 ? -38 : k > 0.47 && k < 0.5 ? 22 : k > 0.55 && k < 0.62 ? -8 : 0;
    pts.push(`${-w / 2 + 16 + u * (w - 32)},${yy}`);
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M0 ${h / 2} V${h / 2 + 120}`} stroke="#9aa4ad" strokeWidth={14} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill="#3a4250" {...Line} />
      <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={8} fill="#0e1c18" />
      <polyline points={pts.join(" ")} fill="none" stroke="#56f08a" strokeWidth={4} strokeLinejoin="round" />
      <text x={w / 2 - 22} y={-h / 2 + 40} fill="#56f08a" fontSize={24} fontWeight={700} textAnchor="end" fontFamily="monospace">72</text>
    </g>
  );
};

/** plastic chair, the part behind the sitter */
export const ChairBack: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-330} width={240} height={250} rx={40} fill="#3d7fbf" {...Line} />
    <path d="M-80 -290 H80 M-80 -250 H80" stroke="#2f6aa3" strokeWidth={10} strokeLinecap="round" />
    <path d="M-110 0 L-120 180 M110 0 L120 180" stroke={INK} strokeWidth={16} strokeLinecap="round" />
    <path d="M-110 0 L-120 180 M110 0 L120 180" stroke="#2f6aa3" strokeWidth={8} strokeLinecap="round" />
    <rect x={-140} y={-30} width={280} height={44} rx={16} fill="#4a8fd0" {...Line} />
  </g>
);

/** a person sitting on a chair, facing us: the body is cut at the hip and a lap and shins are drawn */
export const Seated: React.FC<{ p: CharProps; seat: number; floor: number; id: string; lap?: React.ReactNode }> = ({ p, seat, floor, id, lap }) => {
  const s = p.s ?? 1.4;
  const w = 85 * (p.look.fat ?? 1) * s;
  const top = p.look.outfit === "panjabi" ? p.look.top : p.look.legs;
  return (
    <g>
      <clipPath id={id}><rect x={p.x - 400} y={-400} width={800} height={seat + 400 + 4} /></clipPath>
      <g clipPath={`url(#${id})`}><Char {...p} y={seat + 160 * s} /></g>
      {[-1, 1].map((d) => (
        <g key={d}>
          <rect x={p.x + d * 34 * s - 20 * s} y={seat + 30 * s} width={40 * s} height={floor - seat - 30 * s} rx={8} fill={p.look.shorts ? p.look.skin : p.look.legs} {...Line} />
          <rect x={p.x + d * 34 * s - 27 * s} y={floor - 22 * s} width={54 * s} height={24 * s} rx={12} fill="#5b4334" {...Line} />
        </g>
      ))}
      {[-1, 1].map((d) => <rect key={d} x={p.x + d * 36 * s - 30 * s} y={seat - 6 * s} width={60 * s} height={56 * s} rx={26 * s} fill={p.look.shorts ?? p.look.legs} {...Line} />)}
      {p.look.outfit === "panjabi" && <path d={`M${p.x - w * 0.92} ${seat - 30 * s} Q${p.x} ${seat - 40 * s} ${p.x + w * 0.92} ${seat - 30 * s} L${p.x + w * 0.85} ${seat + 26 * s} Q${p.x} ${seat + 40 * s} ${p.x - w * 0.85} ${seat + 26 * s}Z`} fill={top} {...Line} strokeWidth={5} />}
      {lap}
    </g>
  );
};

/** prayer beads: a loop of beads hanging from a hand; spin moves them round */
export const Tasbih: React.FC<{ x: number; y: number; s?: number; spin: number }> = ({ x, y, s = 1, spin }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={44} rx={34} ry={46} fill="none" stroke="#6b4a2a" strokeWidth={3} />
    {Array.from({ length: 17 }, (_, i) => {
      const a = (i / 17) * Math.PI * 2 + spin;
      return <circle key={i} cx={Math.sin(a) * 34} cy={44 - Math.cos(a) * 46} r={7.5} fill={i === 0 ? "#3d7a5a" : "#8a5a32"} stroke={INK} strokeWidth={2.5} />;
    })}
    <path d="M0 90 v26" stroke="#3d7a5a" strokeWidth={6} />
    <circle cx={0} cy={122} r={8} fill="#3d7a5a" stroke={INK} strokeWidth={2.5} />
  </g>
);

export const Flask: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-28} y={-120} width={56} height={120} rx={14} fill="#d9472f" {...Line} strokeWidth={5} />
    <rect x={-18} y={-146} width={36} height={30} rx={6} fill="#efe9dc" {...Line} strokeWidth={5} />
    <path d="M-28 -70 h56" stroke="#a83420" strokeWidth={6} />
  </g>
);

export const OldBag: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-40 -100 Q0 -150 40 -100" fill="none" stroke={INK} strokeWidth={8} />
    <rect x={-70} y={-104} width={140} height={104} rx={16} fill="#8b7a5a" {...Line} strokeWidth={5} />
    <path d="M-70 -66 H70" stroke="#6d5e44" strokeWidth={6} />
    <rect x={-20} y={-80} width={40} height={26} rx={5} fill="#c9a227" stroke={INK} strokeWidth={4} />
  </g>
);

export const FruitBag: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={-20} cy={6} r={22} fill="#ef5b5b" stroke={INK} strokeWidth={4} />
    <circle cx={18} cy={2} r={22} fill="#f6a23c" stroke={INK} strokeWidth={4} />
    <path d="M-40 10 L-46 80 Q0 96 46 80 L40 10Z" fill="#fffef6" fillOpacity={0.85} {...Line} strokeWidth={5} />
    <path d="M-30 12 Q-20 -40 0 -36 Q20 -40 30 12" fill="none" stroke={INK} strokeWidth={5} />
  </g>
);

/* ---------------- flashback ---------------- */

/** a filter that turns everything inside into an old yellowed photo */
export const SepiaDefs: React.FC = () => (
  <defs>
    <filter id="sepia" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values="0.45 0.6 0.15 0 0.06  0.38 0.55 0.13 0 0.04  0.28 0.42 0.12 0 0  0 0 0 1 0" />
    </filter>
    <filter id="soft"><feGaussianBlur stdDeviation="14" /></filter>
    <filter id="softer"><feGaussianBlur stdDeviation="6" /></filter>
  </defs>
);

/** village school room: green chalkboard, window, a long bench */
export const School: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={FLOOR + 300} fill="#f1d9a4" />
    <rect x={-300} y={1000} width={1680} height={FLOOR - 1000} fill="#d9b679" />
    <rect x={180} y={300} width={720} height={400} rx={10} fill="#2f6b4f" stroke="#7a4f2a" strokeWidth={22} />
    <text x={540} y={470} fill="#f4f1e6" fontSize={86} fontFamily={HIND} fontWeight={700} textAnchor="middle" opacity={0.85}>অ আ ক খ</text>
    <text x={540} y={600} fill="#f4f1e6" fontSize={70} fontFamily={HIND} fontWeight={700} textAnchor="middle" opacity={0.7}>১ + ১ = ২</text>
    <rect x={-160} y={320} width={240} height={300} rx={8} fill="#8fd0f0" stroke="#7a4f2a" strokeWidth={16} />
    <path d="M-40 320 V620 M-160 470 H80" stroke="#7a4f2a" strokeWidth={10} />
    <path d={`M-160 620 Q-100 ${560 + Math.sin(frame / 30) * 6} -40 620 Q20 ${570 + Math.sin(frame / 25) * 6} 80 620`} fill="#6cc46a" />
    <Floor fill="#e0c48e" grid="#c8a96e" />
  </g>
);

/** long wooden school bench and desk in front of the boys */
export const SchoolDesk: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 600 }) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={40} rx={8} fill="#a86a38" {...Line} />
    <rect x={x - w / 2 + 10} y={y + 40} width={w - 20} height={80} fill="#8a5a2f" {...Line} />
    <path d={`M${x - w / 2 + 40} ${y + 120} V${y + 250} M${x + w / 2 - 40} ${y + 120} V${y + 250}`} stroke={INK} strokeWidth={24} strokeLinecap="round" />
    <path d={`M${x - w / 2 + 40} ${y + 120} V${y + 250} M${x + w / 2 - 40} ${y + 120} V${y + 250}`} stroke="#8a5a2f" strokeWidth={12} strokeLinecap="round" />
  </g>
);

export const Slate: React.FC<{ x: number; y: number; r?: number; s?: number; doodle?: number }> = ({ x, y, r = 0, s = 1, doodle = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-110} y={-76} width={220} height={152} rx={10} fill="#b7834c" {...Line} />
    <rect x={-92} y={-60} width={184} height={120} rx={4} fill="#36403f" />
    <g stroke="#f2f0e6" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.9}>
      <circle cx={-40} cy={-6} r={22} pathLength={100} strokeDasharray={`${doodle * 100} 200`} />
      <path d="M-40 16 v26 M-56 28 h32" pathLength={100} strokeDasharray={`${doodle * 100} 200`} />
      <circle cx={40} cy={-6} r={22} pathLength={100} strokeDasharray={`${Math.max(0, doodle - 0.3) * 140} 200`} />
      <path d="M40 16 v26 M24 28 h32" pathLength={100} strokeDasharray={`${Math.max(0, doodle - 0.3) * 140} 200`} />
      <path d="M-18 36 Q0 46 18 36" pathLength={100} strokeDasharray={`${Math.max(0, doodle - 0.6) * 250} 200`} />
    </g>
  </g>
);

/** the tin signboard */
export const Sign: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-280} y={-70} width={560} height={140} rx={10} fill="#f6c445" {...Line} strokeWidth={8} />
    <rect x={-262} y={-54} width={524} height={108} rx={6} fill="none" stroke="#c0392b" strokeWidth={6} />
    <text x={0} y={22} fill="#b8262c" fontSize={74} fontFamily={HIND} fontWeight={700} textAnchor="middle">দুই বন্ধু ট্রেডার্স</text>
    {[-250, 250].map((d) => <circle key={d} cx={d} cy={-40} r={6} fill="#777" stroke={INK} strokeWidth={3} />)}
  </g>
);

/** small market shop front with shutter, sacks and shelves; night adds dark sky, rain adds streaks */
export const ShopFront: React.FC<{ frame: number; night?: boolean; rain?: boolean; sign?: React.ReactNode }> = ({ frame, night, rain, sign }) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={FLOOR + 300} fill={night ? "#2a3150" : "#9ad6f0"} />
    {!night && <circle cx={940} cy={160} r={80} fill="#ffe46b" />}
    <rect x={60} y={360} width={960} height={FLOOR - 360} fill={night ? "#7c6a58" : "#e7c08a"} {...Line} />
    <rect x={60} y={300} width={960} height={70} fill={night ? "#5a3d2a" : "#a0522d"} {...Line} />
    {/* opening */}
    <rect x={140} y={600} width={800} height={FLOOR - 600} fill={night ? "#3b2d22" : "#6b4a30"} {...Line} />
    <path d="M140 600 h800 v40 h-800Z" fill="#9aa4ad" {...Line} strokeWidth={5} />
    {[0, 1, 2].map((r) => <rect key={r} x={170} y={690 + r * 150} width={740} height={16} fill="#a86a38" stroke={INK} strokeWidth={4} />)}
    {[0, 1, 2].map((r) => Array.from({ length: 7 }, (_, i) => (
      <rect key={`${r}${i}`} x={190 + i * 102} y={630 + r * 150} width={64} height={60} rx={6} fill={["#ef5b5b", "#f6c445", "#68b95a", "#6d7fe0", "#ee7fb4", "#f08a3c", "#2fb5a4"][(i + r * 2) % 7]} stroke={INK} strokeWidth={4} opacity={night ? 0.55 : 1} />
    )))}
    {/* sacks */}
    {[0, 1, 2].map((i) => <path key={i} d={`M${240 + i * 130} ${FLOOR} q-10 -120 20 -150 h70 q30 30 20 150Z`} fill="#d8c08f" {...Line} strokeWidth={5} />)}
    {night && <circle cx={540} cy={560} r={240} fill="#ffd98a" opacity={0.18} />}
    {night && <path d="M540 380 V470" stroke={INK} strokeWidth={5} />}
    {night && <circle cx={540} cy={490} r={22} fill="#fff3b8" stroke={INK} strokeWidth={5} />}
    {sign}
    <rect x={-300} y={FLOOR} width={1680} height={900} fill={night ? "#3a3a46" : "#cdb48a"} />
    <path d={`M-300 ${FLOOR} H1380`} stroke={INK} strokeWidth={8} />
    {rain && (
      <g stroke="#cfe6ff" strokeWidth={4} opacity={0.6}>
        {Array.from({ length: 60 }, (_, i) => {
          const x = ((i * 97) % 1500) - 200;
          const y = ((i * 211 + frame * 28) % 2200) - 200;
          return <path key={i} d={`M${x} ${y} l-14 46`} />;
        })}
      </g>
    )}
  </g>
);

export const Ladder: React.FC<{ x: number; y: number; h?: number }> = ({ x, y, h = 560 }) => (
  <g>
    <path d={`M${x - 70} ${y} L${x - 30} ${y - h} M${x + 70} ${y} L${x + 30} ${y - h}`} stroke={INK} strokeWidth={22} strokeLinecap="round" />
    <path d={`M${x - 70} ${y} L${x - 30} ${y - h} M${x + 70} ${y} L${x + 30} ${y - h}`} stroke="#c98a4a" strokeWidth={12} strokeLinecap="round" />
    {Array.from({ length: 6 }, (_, i) => {
      const k = (i + 0.6) / 6.5;
      const w = 70 - 40 * k;
      return <path key={i} d={`M${x - w} ${y - h * k} H${x + w}`} stroke="#c98a4a" strokeWidth={10} />;
    })}
  </g>
);

export const Hammer: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-8} y={-110} width={16} height={120} rx={6} fill="#a86a38" {...Line} strokeWidth={4} />
    <rect x={-36} y={-136} width={72} height={34} rx={6} fill="#8a96a3" {...Line} strokeWidth={4} />
  </g>
);

/** account book */
export const Ledger: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-130} y={-80} width={260} height={160} rx={8} fill="#b23a3a" {...Line} />
    <rect x={-118} y={-70} width={116} height={140} fill="#fffdf2" stroke={INK} strokeWidth={4} />
    <rect x={2} y={-70} width={116} height={140} fill="#fffdf2" stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-104 ${-46 + i * 24} h88 M16 ${-46 + i * 24} h88`} stroke="#8aa0c8" strokeWidth={4} />)}
  </g>
);

export const TeaCup: React.FC<{ x: number; y: number; s?: number; steam?: number; frame?: number }> = ({ x, y, s = 1, steam = 1, frame = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {steam > 0 && [0, 1].map((i) => <path key={i} d={`M${-10 + i * 20} -40 q-12 -20 0 -40 q12 -20 0 -40`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={steam * (0.5 + 0.4 * Math.sin(frame / 10 + i))} />)}
    <path d="M-32 -36 h64 l-8 50 q-24 10 -48 0Z" fill="#fffdf6" {...Line} strokeWidth={5} />
    <path d="M32 -26 q22 0 18 18 q-4 12 -22 10" fill="none" stroke={INK} strokeWidth={5} />
    <rect x={-28} y={-34} width={56} height={10} fill="#b56b2a" />
    <ellipse cx={0} cy={18} rx={44} ry={9} fill="#fffdf6" stroke={INK} strokeWidth={4} />
  </g>
);

/* ---------------- corridor, street, montage ---------------- */

/** long hospital corridor in perspective; children of `inside` are seen through the glass door at the left */
export const Corridor: React.FC<{ frame: number; trolley?: number; inside?: React.ReactNode }> = ({ frame, trolley = 0, inside }) => {
  const vx = 640, vy = 760;
  return (
    <g>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#c9dcd8" />
      <path d={`M-300 -300 L${vx - 120} ${vy - 120} L${vx + 120} ${vy - 120} L1380 -300Z`} fill="#e9f1ef" />
      <path d={`M-300 2220 L${vx - 120} ${vy + 90} L${vx + 120} ${vy + 90} L1380 2220Z`} fill="#dbe4df" />
      <path d={`M1380 -300 L${vx + 120} ${vy - 120} L${vx + 120} ${vy + 90} L1380 2220Z`} fill="#b8cfca" />
      <rect x={vx - 120} y={vy - 120} width={240} height={210} fill="#f4f7f5" {...Line} strokeWidth={5} />
      <rect x={vx - 40} y={vy - 80} width={80} height={170} fill="#9cc6e0" stroke={INK} strokeWidth={4} />
      {/* ceiling lights */}
      {[0.15, 0.35, 0.6].map((k) => {
        const y = -300 + (vy - 120 + 300) * k;
        const w = 260 * (1 - k);
        return <rect key={k} x={vx - w / 2 + (1 - k) * -200} y={y} width={w} height={22 * (1 - k) + 6} rx={8} fill="#fbffff" stroke={INK} strokeWidth={4} />;
      })}
      {/* doors on the right wall */}
      {[0.2, 0.5].map((k) => {
        const x = 1380 + (vx + 120 - 1380) * k;
        const top = -300 + (vy - 120 + 300) * k + 260 * (1 - k);
        const bot = 2220 + (vy + 90 - 2220) * k;
        return <path key={k} d={`M${x} ${top} L${x - 120 * (1 - k)} ${top + 40 * (1 - k)} L${x - 120 * (1 - k)} ${bot - 30 * (1 - k)} L${x} ${bot}Z`} fill="#8fb3c9" {...Line} strokeWidth={5} />;
      })}
      {/* rails */}
      <path d={`M-300 1180 L${vx - 120} ${vy + 10}`} stroke="#7fa6a0" strokeWidth={14} />
      <path d={`M1380 1180 L${vx + 120} ${vy + 10}`} stroke="#7fa6a0" strokeWidth={14} />
      {/* trolley rolling far away */}
      {trolley > 0 && trolley < 1 && (() => {
        const k = 0.75 + trolley * 0.2;
        const x = vx - 60 + trolley * 120;
        const y = vy + 90 - 30 * (1 - k);
        const s = (1 - k) * 2.2 + 0.25;
        return (
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-90} y={-90} width={180} height={50} rx={10} fill="#f6f6f1" {...Line} />
            <path d="M-70 -40 V-10 M70 -40 V-10" stroke={INK} strokeWidth={8} />
            <circle cx={-70} cy={-4} r={10} fill="#555" />
            <circle cx={70} cy={-4} r={10} fill="#555" />
          </g>
        );
      })()}
      {/* glass door into the ward, on the left */}
      <g>
        <rect x={-40} y={420} width={360} height={1020} fill="#e9f1ef" {...Line} />
        <clipPath id="glass"><rect x={0} y={470} width={280} height={420} rx={6} /></clipPath>
        <g clipPath="url(#glass)">
          <rect x={0} y={470} width={280} height={420} fill="#9fc0bb" />
          {inside}
          <rect x={0} y={470} width={280} height={420} fill="#dff4ff" opacity={0.25} />
          <path d="M20 490 l60 -40 M60 520 l120 -90" stroke="#fff" strokeWidth={10} opacity={0.5} />
        </g>
        <rect x={0} y={470} width={280} height={420} rx={6} fill="none" stroke={INK} strokeWidth={6} />
        <rect x={250} y={960} width={20} height={110} rx={8} fill="#9aa4ad" stroke={INK} strokeWidth={4} />
      </g>
      <text x={140} y={400} fill={INK} fontSize={40} fontFamily={HIND} fontWeight={700} textAnchor="middle">ওয়ার্ড ৪</text>
      {frame < 0 && null}
    </g>
  );
};

/** a polaroid photo; the children are drawn in a 400×400 box centred on 0,0 */
export const Polaroid: React.FC<{ x: number; y: number; r?: number; s?: number; id: string; children?: React.ReactNode; bg?: string; label?: string }> = ({ x, y, r = 0, s = 1, id, children, bg = "#9ad6f0", label }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-236} y={-236} width={472} height={560} rx={8} fill="#000" opacity={0.18} transform="translate(10 14)" />
    <rect x={-236} y={-236} width={472} height={560} rx={8} fill="#fffdf6" {...Line} strokeWidth={5} />
    <clipPath id={id}><rect x={-200} y={-200} width={400} height={400} /></clipPath>
    <g clipPath={`url(#${id})`}>
      <rect x={-200} y={-200} width={400} height={400} fill={bg} />
      {children}
    </g>
    <rect x={-200} y={-200} width={400} height={400} fill="none" stroke={INK} strokeWidth={4} />
    {label && <text x={0} y={280} fill="#4a4550" fontSize={44} fontFamily={HIND} fontWeight={600} textAnchor="middle">{label}</text>}
  </g>
);

/** night street with a cycle rickshaw: the city rolls past */
export const NightStreet: React.FC<{ frame: number; dark?: number }> = ({ frame, dark = 0 }) => {
  const roll = (frame * 3) % 600;
  return (
    <g>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#1d2546" />
      {Array.from({ length: 6 }, (_, i) => {
        const x = ((i * 300 - roll * 0.5) % 1800 + 1800) % 1800 - 400;
        const h = 500 + ((i * 137) % 300);
        return (
          <g key={i}>
            <rect x={x} y={1100 - h} width={240} height={h} fill="#2c355e" stroke={INK} strokeWidth={5} />
            {Array.from({ length: 8 }, (_, j) => <rect key={j} x={x + 30 + (j % 3) * 70} y={1100 - h + 40 + Math.floor(j / 3) * 110} width={40} height={56} fill={(i + j) % 3 ? "#ffd98a" : "#3b4472"} opacity={0.85} />)}
          </g>
        );
      })}
      {Array.from({ length: 4 }, (_, i) => {
        const x = ((i * 450 - roll) % 1800 + 1800) % 1800 - 300;
        return (
          <g key={i}>
            <path d={`M${x} 1330 V640 q0 -40 40 -40 h60`} stroke="#555c70" strokeWidth={14} fill="none" />
            <ellipse cx={x + 110} cy={610} rx={34} ry={14} fill="#ffe9a8" />
            <path d={`M${x + 110} 620 L${x - 20} 1330 L${x + 240} 1330Z`} fill="#ffe9a8" opacity={0.12} />
          </g>
        );
      })}
      <rect x={-300} y={1100} width={1680} height={230} fill="#2a2f45" />
      <rect x={-300} y={1330} width={1680} height={900} fill="#3a3f52" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={((i * 260 - roll * 1.4) % 2080 + 2080) % 2080 - 300} y={1600} width={130} height={16} fill="#d8d2b8" opacity={0.7} />)}
      <rect x={-300} y={-300} width={1680} height={2520} fill="#000" opacity={dark} />
    </g>
  );
};

/** cycle rickshaw seen from the front: painted hood behind the passenger, seat, footboard, wheels at the sides */
export const Rickshaw: React.FC<{ x: number; y: number; s?: number; frame: number }> = ({ x, y, s = 1, frame }) => {
  const spin = (frame * 0.09) % 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* hood */}
      <path d="M-320 -470 C-330 -820 330 -820 320 -470 Z" fill="#c0392b" {...Line} strokeWidth={9} />
      <path d="M-280 -500 C-280 -760 280 -760 280 -500" fill="none" stroke="#f6c445" strokeWidth={16} />
      <path d="M-240 -500 C-240 -700 240 -700 240 -500" fill="none" stroke="#2fb5a4" strokeWidth={14} />
      <path d="M-200 -500 C-200 -640 200 -640 200 -500" fill="#7a1f2a" stroke={INK} strokeWidth={5} />
      {[-150, 0, 150].map((d, i) => (
        <g key={d} transform={`translate(${d} ${-720 + Math.abs(d) * 0.5})`}>
          <circle r={22} fill={["#f6c445", "#ee7fb4", "#68b95a"][i]} stroke={INK} strokeWidth={4} />
          <circle r={8} fill="#fff" />
        </g>
      ))}
      {/* back rest and seat */}
      <rect x={-240} y={-560} width={480} height={150} rx={30} fill="#2fb5a4" {...Line} />
      <path d="M-200 -520 h400 M-200 -480 h400" stroke="#f6c445" strokeWidth={8} />
      {/* wheels, seen edge-on */}
      {[-1, 1].map((d) => (
        <g key={d}>
          <rect x={d * 300 - 26} y={-360} width={52} height={360} rx={26} fill="#2b2a36" {...Line} />
          {[0, 1, 2].map((k) => <path key={k} d={`M${d * 300 - 18} ${-340 + ((spin + k / 3) % 1) * 320} h36`} stroke="#c8ccd6" strokeWidth={5} />)}
        </g>
      ))}
      <path d="M-300 -180 H300" stroke={INK} strokeWidth={16} />
      <rect x={-250} y={-430} width={500} height={80} rx={20} fill="#3dc1b0" {...Line} />
      {/* footboard */}
      <path d="M-200 -200 L200 -200 L230 -150 L-230 -150Z" fill="#8a96a3" {...Line} strokeWidth={6} />
    </g>
  );
};

/** dark lane under one street lamp */
export const DarkLane: React.FC<{ frame: number; flicker?: number }> = ({ frame, flicker = 0 }) => {
  const f = 1 - flicker * (Math.sin(frame * 1.3) * Math.sin(frame * 0.37) > 0.4 ? 0.5 : 0);
  return (
    <g>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#0f1020" />
      <path d="M-300 1330 H1380 V2220 H-300Z" fill="#1a1b2c" />
      <path d="M200 1330 L-300 2220 M880 1330 L1380 2220" stroke="#25263a" strokeWidth={10} />
      <rect x={-300} y={300} width={360} height={1030} fill="#151628" />
      <rect x={1020} y={360} width={360} height={970} fill="#151628" />
      <path d="M760 1330 V420 q0 -60 -60 -60 h-90" stroke="#3a3c52" strokeWidth={18} fill="none" />
      <ellipse cx={600} cy={380} rx={46} ry={20} fill="#ffe9a8" opacity={f} />
      <path d="M600 390 L330 1400 L870 1400Z" fill="#ffe9a8" opacity={0.18 * f} />
      <ellipse cx={600} cy={1400} rx={300} ry={60} fill="#ffe9a8" opacity={0.15 * f} />
    </g>
  );
};

/** a flat dark silhouette person; reach 0..1 lifts the arm forward */
export const Shadow: React.FC<{ x: number; y: number; s?: number; reach?: number; o?: number; flip?: boolean }> = ({ x, y, s = 1, reach = 0, o = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
    <ellipse cx={0} cy={-430} rx={80} ry={80} fill="#05050c" />
    <path d="M-80 -330 Q0 -360 80 -330 L90 -150 L-90 -150Z" fill="#05050c" />
    <rect x={-60} y={-160} width={46} height={160} rx={14} fill="#05050c" />
    <rect x={14} y={-160} width={46} height={160} rx={14} fill="#05050c" />
    <path d={`M70 -310 Q${120 + reach * 80} ${-260 - reach * 40} ${130 + reach * 140} ${-200 - reach * 60}`} stroke="#05050c" strokeWidth={34} strokeLinecap="round" fill="none" />
    <circle cx={-26} cy={-440} r={9} fill="#ff4a55" opacity={0.85} />
    <circle cx={26} cy={-440} r={9} fill="#ff4a55" opacity={0.85} />
  </g>
);

/** prayer mat on the floor, seen from the front */
export const PrayerMat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-230 0 L230 0 L280 120 L-280 120Z" fill="#2f7a5a" {...Line} />
    <path d="M-200 14 L200 14 L240 106 L-240 106Z" fill="none" stroke="#f6c445" strokeWidth={6} />
    <path d="M-60 30 Q0 -10 60 30 L70 90 L-70 90Z" fill="#c0392b" stroke="#f6c445" strokeWidth={5} />
  </g>
);

/** wooden photo frame; children are the photo (a 300×220 box centred on 0,0); small = a tiny older photo tucked in the corner */
export const PhotoFrame: React.FC<{ x: number; y: number; s?: number; id: string; children?: React.ReactNode; small?: React.ReactNode }> = ({ x, y, s = 1, id, children, small }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-190} y={-150} width={380} height={300} rx={10} fill="#8a5a2f" {...Line} />
    <rect x={-160} y={-120} width={320} height={240} fill="#f3e6c8" stroke={INK} strokeWidth={4} />
    <clipPath id={id}><rect x={-150} y={-110} width={300} height={220} /></clipPath>
    <g clipPath={`url(#${id})`} filter="url(#sepia)">{children}</g>
    <path d="M-60 150 L-90 230 M60 150 L90 230" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    {small && (
      <g transform="translate(140 96) rotate(12)">
        <rect x={-64} y={-54} width={128} height={108} fill="#fbf4e0" stroke={INK} strokeWidth={4} />
        <clipPath id={`${id}-s`}><rect x={-54} y={-44} width={108} height={84} /></clipPath>
        <g clipPath={`url(#${id}-s)`} filter="url(#sepia)">{small}</g>
      </g>
    )}
  </g>
);

export type { Look };
