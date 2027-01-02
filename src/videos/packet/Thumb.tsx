// Cover for "প্যাকেটটা খুলবেন না": the packet alone, ripped open, with only more wrapping paper under its paper (the user had the bride taken out).
// Drawn for this size, not enlarged from the reel rig. No hands. Nothing of what is really inside is shown.
// Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";

const W = 13, CX = 948, CY = 1262;
const star = (r: number) => Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, q = i % 2 ? r * 0.45 : r; return `${i ? "L" : "M"}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join("") + "Z";
/** a rip of about r pixels that starts from the top right corner of the front; ragged, uneven edge */
const rnd = (a: number, b: number) => Math.abs(Math.sin(a * 12.9898 + b * 78.233) * 43758.5453) % 1;
const hole = (r: number, seed: number, n = 13 + seed) => `M${CX + 90} ${CY - 90}` + Array.from({ length: n + 1 }, (_, i) => {
  const a = Math.PI * (0.44 + (0.62 * (i + (rnd(seed, i) - 0.5) * 0.7)) / n), q = r + (i % 2 ? 1 : -1) * (8 + rnd(seed + 5, i) * 20);
  return `L${(CX + Math.cos(a) * q).toFixed(0)} ${(CY + Math.sin(a) * q * 1.08).toFixed(0)}`;
}).join("") + "Z";
type P = { c: string; d: string; p: "stripe" | "flower" | "dot" | "star" };
const LAYERS: (P & { r: number })[] = [
  { r: 590, c: "#16a3a8", d: "#ffe7a0", p: "stripe" }, { r: 468, c: "#f5559b", d: "#fff", p: "flower" },
  { r: 346, c: "#ff8a2c", d: "#fff0c0", p: "dot" }, { r: 224, c: "#2f74e0", d: "#fff", p: "star" },
];
const Print: React.FC<{ q: P; k: number }> = ({ q, k }) => q.p === "stripe"
  ? <g stroke={q.d} strokeWidth={20}>{Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${-260 + i * 58} 2010 l740 -951`} />)}</g>
  : <g fill={q.d}>{Array.from({ length: 18 }, (_, j) => Array.from({ length: 18 }, (_, i) => <g key={`${i}-${j}`} transform={`translate(${20 + i * 66 + (j % 2) * 33} ${1110 + j * 56}) rotate(${(i * 23 + j * 41) % 40}) scale(${k})`}>
    {q.p === "dot" ? <circle r={13} /> : q.p === "star" ? <path d={star(21)} /> : <>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 13} cy={Math.sin((a * Math.PI) / 180) * 13} r={10} />)}<circle r={8} fill="#ffd34a" /></>}</g>))}</g>;

const Y = "#ffe03a", ROWS: [string, number, number, string][] = [["প্যাকেটটা", 462, 184, "#fff"], ["খুলবেন না", 690, 224, Y]];
const FRONT = "M64 1262 Q506 1236 948 1262 Q966 1640 948 2014 Q506 2034 64 2014 Q46 1640 64 1262Z";
const LOOP = "M6 0 C50 -96 196 -112 200 -30 C204 44 84 44 6 0Z";

export const PacketThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#06384a" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="kbg" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#052c46" /><stop offset="0.35" stopColor="#0a6d83" /><stop offset="0.7" stopColor="#16b09c" /></linearGradient>
        <radialGradient id="kglow"><stop offset="0" stopColor="#d8ffe0" stopOpacity={0.95} /><stop offset="0.5" stopColor="#5fe0c0" stopOpacity={0.55} /><stop offset="1" stopColor="#5fe0c0" stopOpacity={0} /></radialGradient>
        <linearGradient id="kgold" x1={0} y1={1260} x2={0} y2={1920} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffdb55" /><stop offset="0.6" stopColor="#ffbe2a" /><stop offset="1" stopColor="#e8921a" /></linearGradient>
        <linearGradient id="kbow" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#ff5a70" /><stop offset="1" stopColor="#c0182f" /></linearGradient>
        <clipPath id="kf"><path d={FRONT} /></clipPath>
        {LAYERS.map((l, i) => <clipPath key={i} id={`kh${i}`}><path d={hole(l.r, i + 1)} /></clipPath>)}
      </defs>
      <rect width={1080} height={1920} fill="url(#kbg)" />
      <g fill="#fff" opacity={0.09}>{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30 + 8} 540 980)`} d="M540 980 L390 -700 H690Z" />)}</g>
      <circle cx={540} cy={980} r={700} fill="url(#kglow)" />

      <g strokeLinejoin="round" strokeLinecap="round" stroke={INK} strokeWidth={W} fill="none">
        <ellipse cx={560} cy={1738} rx={560} ry={62} fill="#032c36" opacity={0.45} stroke="none" />
        <g transform="translate(-14 -290)">
        {/* the packet */}
        <path d="M948 1262 L1050 1200 V1950 L948 2014Z" fill="#b87a14" /><path d="M64 1262 L166 1200 H1050 L948 1262 Q506 1236 64 1262Z" fill="#ffe98a" /><path d="M444 1250 L546 1200 H670 L568 1250Z" fill="#ff5a70" strokeWidth={10} /><path d="M948 1590 L1050 1526 V1650 L948 1714Z" fill="#8e0f2c" strokeWidth={10} />
        <path d={FRONT} fill="url(#kgold)" />
        <g clipPath="url(#kf)" stroke="none"><Print q={{ c: "", d: "#e0304e", p: "star" }} k={1.05} /><path d="M64 1262 Q506 1236 948 1262 V1300 Q506 1270 64 1300Z" fill="#fff" opacity={0.35} /><rect x={900} y={1240} width={60} height={800} fill="#8a4a00" opacity={0.16} /></g>
        <g clipPath="url(#kf)"><rect x={444} y={1220} width={124} height={860} fill="#d4213d" strokeWidth={10} /><rect x={40} y={1590} width={940} height={124} fill="#d4213d" strokeWidth={10} /><rect x={449} y={1580} width={114} height={144} fill="#d4213d" stroke="none" /><path d="M60 1612 H940" stroke="#ff8090" strokeWidth={8} /><path d="M468 1240 V2000" stroke="#ff8090" strokeWidth={8} /></g>
        <path d={FRONT} />
        {/* paper under paper under paper */}
        {LAYERS.map((l, i) => <g key={i}>
          <g clipPath="url(#kf)"><path d={hole(l.r + 24, i + 1)} fill="#fffaf0" strokeWidth={6} />
            <g clipPath={`url(#kh${i})`} stroke="none"><rect width={1080} height={2060} fill={l.c} /><Print q={l} k={0.95} /><path d={hole(l.r, i + 1)} stroke="#1a0820" strokeWidth={56} opacity={0.3} /></g>
            <path d={hole(l.r, i + 1)} strokeWidth={10} /></g>
        </g>)}
<path d={FRONT} />
        {/* the bow */}
        <g transform="translate(530 1232) scale(1.42)">
          {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`}><path d="M4 10 Q56 40 70 138 L98 108 L134 122 Q112 24 20 -12Z" fill="url(#kbow)" /><path d={LOOP} fill="url(#kbow)" /><path d="M34 -10 C80 -62 148 -66 150 -28 C148 0 88 12 34 -10Z" fill="#6a0618" opacity={0.6} stroke="none" /><path d="M70 -62 Q120 -88 164 -72" stroke="#ffb0ba" strokeWidth={10} /></g>)}
          <path d="M-36 -30 Q0 -46 36 -30 Q46 2 34 34 Q0 48 -34 34 Q-46 2 -36 -30Z" fill="url(#kbow)" /><path d="M-16 -22 Q-20 2 -14 22" stroke="#ffb0ba" strokeWidth={8} />
        </g>
        </g>
      </g>

      {[0, 1].map((top) => ROWS.map(([w, y, z, c]) => <text key={w + top} x={540} y={y} fontSize={z} fill={top ? c : "#04202f"} stroke={top ? "none" : "#04202f"} strokeWidth={40} strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={top ? undefined : { filter: "drop-shadow(0 13px 0 rgba(2,20,30,0.65))" }}>{w}</text>))}
    </svg>
  </AbsoluteFill>
);
