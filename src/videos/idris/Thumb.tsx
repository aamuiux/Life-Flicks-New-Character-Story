// Cover for "ইদ্রিস পিয়নের অদ্ভুত কাক": crows with postbags drag রতন away by the lungi. Where to? That is the question.
// Never hint at আম্মা's house, the bricks or the umbrella. Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK, P } from "../dorji/chars";
import { Sunburst } from "../dorji/set";
import { HIND as FONT } from "../dorji/font";
import { Crow, IDRIS } from "./chars";

const T: React.FC<{ x?: number; y: number; size: number; fill: string; children: string }> = ({ x = 540, y, size, fill, children }) => (
  <text x={x} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.16} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }}>{children}</text>
);
// x, y, size, wing phase
const CROWS: [number, number, number, number][] = [[625, 885, 1.02, 5], [875, 1000, 1.0, 16], [630, 1165, 1.02, 5], [875, 1290, 1.0, 16]];
const S = 1.42, FEET: P = [250, 1660];
const GRAB: P = [FEET[0] + 150 * S, FEET[1] - 130 * S];

export const IdrisThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#e8622c" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="ishade" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#2a0a1c" stopOpacity={0.96} /><stop offset="0.3" stopColor="#4a1028" stopOpacity={0.8} /><stop offset="0.46" stopColor="#4a1028" stopOpacity={0} /></linearGradient>
        <radialGradient id="ivig" cx={540} cy={1080} r={1150} gradientUnits="userSpaceOnUse"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.5} /></radialGradient>
      </defs>
      <Sunburst a="#ff9a3d" b="#ffb857" frame={40} cx={560} cy={1180} />
      <circle cx={640} cy={1160} r={430} fill="#ffe08a" opacity={0.75} />
      <path d="M-20 1560 Q540 1510 1100 1570 V1940 H-20Z" fill="#b9743a" stroke={INK} strokeWidth={10} />
      <rect width={1080} height={1920} fill="url(#ishade)" />
      <g transform={`rotate(7 ${FEET[0]} ${FEET[1]})`}>
        <Char look={IDRIS.ratanBare} x={FEET[0]} y={FEET[1]} s={S} frame={30} seed={4} face="shock" gaze={1} tilt={-8} stride={32} pose={{ l: [-120, -420], le: [-160, -300], r: [40, -196], re: [140, -240] }} />
      </g>
      {CROWS.map(([x, y, s], i) => { const d = `M${GRAB[0]} ${GRAB[1] + (i - 1.5) * 24} Q${(GRAB[0] + x) / 2} ${(GRAB[1] + y) / 2 + 40} ${x} ${y + 50 * s}`; return <g key={i} fill="none"><path d={d} stroke={INK} strokeWidth={13} /><path d={d} stroke="#f3d9a4" strokeWidth={6} /></g>; })}
      <g transform={`translate(${FEET[0]} ${FEET[1]}) scale(${S}) rotate(7)`}>
        <path d="M50 -188 L150 -196 L138 -160 L160 -138 L136 -112 L156 -84 L44 -52Z" fill="#2f6fb5" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M52 -150 L140 -154 M50 -100 L142 -106 M96 -188 L94 -66" stroke="#cfe8cf" strokeWidth={4} opacity={0.75} />
      </g>
      {CROWS.map(([x, y, s, f], i) => <Crow key={i} x={x} y={y} s={s} frame={f} fly lean={-8} open={i % 2 ? 0 : 1} />)}
      <rect width={1080} height={1920} fill="url(#ivig)" />
      <T y={412} size={112} fill="#fff">ইদ্রিস পিয়নের</T>
      <g transform="rotate(-5 330 560)" style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }}>
        <rect x={110} y={465} width={410} height={190} rx={36} fill="#e02f3c" stroke={INK} strokeWidth={11} /><text x={315} y={594} fontSize={132} fill="#fff" textAnchor="middle" fontFamily={FONT} fontWeight={700}>অদ্ভুত</text>
      </g>
      <T x={775} y={640} size={222} fill="#ffd62e">কাক!</T>
      <g transform="rotate(-2 730 1540)">
        <rect x={455} y={1474} width={560} height={132} rx={34} fill="#fffaf0" stroke={INK} strokeWidth={10} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }} />
        <text x={735} y={1566} fontSize={78} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>আমারে <tspan fill="#d8222f">কই</tspan> নেয়?</text>
      </g>
    </svg>
  </AbsoluteFill>
);
