// Cover for "প্যাকেটটা খুলবেন না": the bride, wide-eyed, looks down at a present that only has more wrapping paper under its paper.
// Drawn for this size, not enlarged from the reel rig. No hands. Nothing of what is really inside is shown.
// Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";

const W = 13, CX = 506, CY = 1256;
const star = (r: number) => Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, q = i % 2 ? r * 0.45 : r; return `${i ? "L" : "M"}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join("") + "Z";
/** a rip that starts at the top edge and goes down r pixels; ragged, uneven edge */
const rnd = (a: number, b: number) => Math.abs(Math.sin(a * 12.9898 + b * 78.233) * 43758.5453) % 1;
const hole = (r: number, seed: number, n = 10 + seed) => `M${CX + r * 1.06} 1180` + Array.from({ length: n + 1 }, (_, i) => {
  const a = ((i + (i && i < n ? (rnd(seed, i) - 0.5) * 0.7 : 0)) / n) * Math.PI, q = r + (rnd(seed + 5, i) - 0.5) * 46;
  return `L${(CX + Math.cos(a) * q * 1.06).toFixed(0)} ${(CY + Math.pow(Math.sin(a), 0.8) * q).toFixed(0)}`;
}).join("") + `L${CX - r * 1.06} 1180Z`;
type P = { c: string; d: string; p: "stripe" | "flower" | "dot" | "star" };
const LAYERS: (P & { r: number })[] = [
  { r: 392, c: "#16a3a8", d: "#ffe7a0", p: "stripe" }, { r: 326, c: "#f5559b", d: "#fff", p: "flower" },
  { r: 260, c: "#ff8a2c", d: "#fff0c0", p: "dot" }, { r: 192, c: "#2f74e0", d: "#fff", p: "star" },
];
const Print: React.FC<{ q: P; k: number }> = ({ q, k }) => q.p === "stripe"
  ? <g stroke={q.d} strokeWidth={20}>{Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${-200 + i * 58} 1960 l700 -900`} />)}</g>
  : <g fill={q.d}>{Array.from({ length: 16 }, (_, j) => Array.from({ length: 18 }, (_, i) => <g key={`${i}-${j}`} transform={`translate(${20 + i * 66 + (j % 2) * 33} ${1110 + j * 56}) rotate(${(i * 23 + j * 41) % 40}) scale(${k})`}>
    {q.p === "dot" ? <circle r={13} /> : q.p === "star" ? <path d={star(21)} /> : <>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 13} cy={Math.sin((a * Math.PI) / 180) * 13} r={10} />)}<circle r={8} fill="#ffd34a" /></>}</g>))}</g>;

const Y = "#ffe03a", ROWS: [string, number, number, string][] = [["প্যাকেটটা", 462, 184, "#fff"], ["খুলবেন না", 690, 224, Y]];
const FACE = "M540 772 C700 772 786 880 786 1010 C786 1160 672 1246 540 1246 C408 1246 294 1160 294 1010 C294 880 380 772 540 772Z";
const VEIL = "M540 706 C770 706 884 850 888 1030 C890 1160 930 1260 1000 1330 H80 C150 1260 190 1160 192 1030 C196 850 310 706 540 706Z";
const FRONT = "M64 1262 Q506 1236 948 1262 Q964 1600 948 1960 H64 Q48 1600 64 1262Z";
const LOOP = "M6 0 C50 -96 196 -112 200 -30 C204 44 84 44 6 0Z";

export const PacketThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#06384a" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="kbg" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#052c46" /><stop offset="0.35" stopColor="#0a6d83" /><stop offset="0.7" stopColor="#16b09c" /></linearGradient>
        <radialGradient id="kglow"><stop offset="0" stopColor="#d8ffe0" stopOpacity={0.95} /><stop offset="0.5" stopColor="#5fe0c0" stopOpacity={0.55} /><stop offset="1" stopColor="#5fe0c0" stopOpacity={0} /></radialGradient>
        <radialGradient id="kskin" cx={540} cy={960} r={330} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffd3a0" /><stop offset="0.65" stopColor="#f0b47c" /><stop offset="1" stopColor="#d38f58" /></radialGradient>
        <radialGradient id="kveil" cx={470} cy={800} r={560} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ff4a5e" /><stop offset="0.55" stopColor="#d81f3e" /><stop offset="1" stopColor="#8e0f2c" /></radialGradient>
        <linearGradient id="kgold" x1={0} y1={1260} x2={0} y2={1920} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffdb55" /><stop offset="0.6" stopColor="#ffbe2a" /><stop offset="1" stopColor="#e8921a" /></linearGradient>
        <linearGradient id="kbow" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#ffe768" /><stop offset="1" stopColor="#f2a51e" /></linearGradient>
        <radialGradient id="kwhite" cx="0.45" cy="0.35" r="0.75"><stop offset="0" stopColor="#fff" /><stop offset="0.75" stopColor="#fdfdff" /><stop offset="1" stopColor="#cdd2ee" /></radialGradient>
        <radialGradient id="kiris" cx="0.5" cy="0.65" r="0.62"><stop offset="0" stopColor="#c9803c" /><stop offset="0.6" stopColor="#8a4a1e" /><stop offset="1" stopColor="#4a220e" /></radialGradient>
        <radialGradient id="kearr" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff2a0" /><stop offset="0.5" stopColor="#ffcf3a" /><stop offset="1" stopColor="#d98a14" /></radialGradient>
        <clipPath id="kf"><path d={FRONT} /></clipPath><clipPath id="kv"><path d={VEIL} /></clipPath><clipPath id="kc"><path d={FACE} /></clipPath>
        {LAYERS.map((l, i) => <clipPath key={i} id={`kh${i}`}><path d={hole(l.r, i + 1)} /></clipPath>)}
      </defs>
      <rect width={1080} height={1920} fill="url(#kbg)" />
      <g fill="#fff" opacity={0.09}>{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30 + 8} 540 980)`} d="M540 980 L390 -700 H690Z" />)}</g>
      <circle cx={540} cy={980} r={700} fill="url(#kglow)" />

      <g strokeLinejoin="round" strokeLinecap="round" stroke={INK} strokeWidth={W} fill="none">
        {/* the veil with its gold border */}
        <path d={VEIL} fill="url(#kveil)" />
        <g clipPath="url(#kv)">
          <g stroke="none" fill="#ffd45a">{Array.from({ length: 13 }, (_, j) => Array.from({ length: 13 }, (_, i) => <path key={`${i}-${j}`} transform={`translate(${90 + i * 78 + (j % 2) * 39} ${730 + j * 56})`} d={star(12)} />))}</g>
          <path d="M250 800 C216 900 232 1100 130 1330 M830 800 C864 900 848 1100 950 1330" stroke="#7a0b25" strokeWidth={12} opacity={0.55} />
          <path d={FACE} transform="translate(540 1009) scale(1.17) translate(-540 -1009)" fill="#ffc93a" strokeWidth={10} />
          <path d={FACE} transform="translate(540 1009) scale(1.1) translate(-540 -1009)" stroke="#c61f3a" strokeWidth={12} strokeDasharray="2 30" />
        </g>
        <path d={VEIL} />
        {/* face */}
        <path d={FACE} fill="url(#kskin)" />
        <g clipPath="url(#kc)" stroke="none">
          <path d="M280 940 C320 800 420 772 540 772 C660 772 760 800 800 940 C740 850 640 828 540 824 C440 828 340 850 280 940Z" fill="#221a22" />
          <path d="M290 1100 Q400 1262 540 1262 Q680 1262 790 1100 V1270 H290Z" fill="#a85a34" opacity={0.3} />
          {[-1, 1].map((d) => <ellipse key={d} cx={540 + d * 180} cy={1118} rx={50} ry={30} fill="#ff4f5f" opacity={0.42} />)}
        </g>
        <path d={FACE} />
        {/* gold ornament on the parting */}
        <path d="M540 776 V838" stroke="#ffcf3a" strokeWidth={14} /><circle cx={540} cy={858} r={26} fill="url(#kearr)" strokeWidth={9} /><circle cx={540} cy={858} r={9} fill="#e0304e" stroke="none" />
        {/* eyes, rolled down to the packet */}
        {[-1, 1].map((d) => <g key={d} transform={`translate(${540 + d * 112} 1000)`}>
          <clipPath id={`ke${d}`}><circle r={92} /></clipPath>
          <circle r={92} fill="url(#kwhite)" />
          <g clipPath={`url(#ke${d})`}><circle cx={d * -12} cy={36} r={53} fill="url(#kiris)" strokeWidth={8} /><circle cx={d * -12} cy={42} r={29} fill="#140d12" stroke="none" /><circle cx={d * -12 + 17} cy={20} r={14} fill="#fff" stroke="none" /><circle cx={d * -12 - 16} cy={60} r={7} fill="#fff" stroke="none" opacity={0.85} /></g>
          <circle r={92} strokeWidth={W} />
          <path d={`M${d * 74} -54 l${d * 30} -20 M${d * 88} -26 l${d * 32} -8`} strokeWidth={11} />
        </g>)}
        {[-1, 1].map((d) => <path key={d} d={`M${540 + d * 56} 880 Q${540 + d * 120} 846 ${540 + d * 196} 894`} stroke="#221a22" strokeWidth={20} />)}
        <path d="M524 1086 q16 14 32 0" strokeWidth={9} />
        {/* open mouth */}
        <path d="M540 1118 C588 1118 604 1150 600 1178 C594 1214 566 1226 540 1226 C514 1226 486 1214 480 1178 C476 1150 492 1118 540 1118Z" fill="#6a1022" strokeWidth={11} /><path d="M500 1138 Q540 1122 580 1138 L576 1152 H504Z" fill="#fff" stroke="none" />
        {/* earrings */}
        {[-1, 1].map((d) => <g key={d} transform={`translate(${540 + d * 268} 1112)`}><circle r={24} fill="url(#kearr)" strokeWidth={9} /><path d="M-34 74 Q-32 26 0 24 Q32 26 34 74Z" fill="url(#kearr)" strokeWidth={9} /><circle cy={84} r={9} fill="#e0304e" strokeWidth={6} /></g>)}

        {/* the packet */}
        <path d="M948 1262 L1050 1200 V1960 H948Z" fill="#b87a14" /><path d="M64 1262 L166 1200 H1050 L948 1262 Q506 1236 64 1262Z" fill="#ffe98a" />
        <path d={FRONT} fill="url(#kgold)" />
        <g clipPath="url(#kf)" stroke="none"><Print q={{ c: "", d: "#e0304e", p: "star" }} k={1.05} /><path d="M64 1262 Q506 1236 948 1262 V1300 Q506 1270 64 1300Z" fill="#fff" opacity={0.35} /><rect x={900} y={1240} width={60} height={700} fill="#8a4a00" opacity={0.16} /></g>
        <g clipPath="url(#kf)"><rect x={444} y={1220} width={124} height={740} fill="#d4213d" strokeWidth={10} /><path d="M468 1240 V1940" stroke="#ff8090" strokeWidth={8} /></g>
        <path d={FRONT} />
        {/* paper under paper under paper */}
        {LAYERS.map((l, i) => <g key={i}>
          <g clipPath="url(#kf)"><path d={hole(l.r + 24, i + 1)} fill="#fffaf0" strokeWidth={6} />
            <g clipPath={`url(#kh${i})`} stroke="none"><rect width={1080} height={1920} fill={l.c} /><Print q={l} k={0.95} /><path d={hole(l.r, i + 1)} stroke="#1a0820" strokeWidth={56} opacity={0.3} /></g>
            <path d={hole(l.r, i + 1)} strokeWidth={10} /></g>
        </g>)}
<path d={FRONT} />
        {/* the bow of the paper below */}
        <g transform="translate(506 1290)">
          {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`}><path d="M4 10 Q56 40 70 138 L98 108 L134 122 Q112 24 20 -12Z" fill="url(#kbow)" /><path d={LOOP} fill="url(#kbow)" /><path d="M34 -10 C80 -62 148 -66 150 -28 C148 0 88 12 34 -10Z" fill="#a05a00" opacity={0.55} stroke="none" /><path d="M70 -62 Q120 -88 164 -72" stroke="#fff6c0" strokeWidth={10} /></g>)}
          <path d="M-36 -30 Q0 -46 36 -30 Q46 2 34 34 Q0 48 -34 34 Q-46 2 -36 -30Z" fill="url(#kbow)" /><path d="M-16 -22 Q-20 2 -14 22" stroke="#fff6c0" strokeWidth={8} />
        </g>
      </g>

      {[0, 1].map((top) => ROWS.map(([w, y, z, c]) => <text key={w + top} x={540} y={y} fontSize={z} fill={top ? c : "#04202f"} stroke={top ? "none" : "#04202f"} strokeWidth={40} strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={top ? undefined : { filter: "drop-shadow(0 13px 0 rgba(2,20,30,0.65))" }}>{w}</text>))}
    </svg>
  </AbsoluteFill>
);
