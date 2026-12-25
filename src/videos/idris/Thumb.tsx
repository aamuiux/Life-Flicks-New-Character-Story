// Cover for "ইদ্রিস পিয়নের কাক": a crow with a postbag drags রতন away by the lungi. Where to? That is the question.
// Clean version (2026-12-25): no "অদ্ভুত", one crow instead of four, Idris as a round portrait, the plain sunset of the reel's opening.
// Never hint at আম্মা's house, the bricks or the umbrella. Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK, P } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { Portrait } from "../babama/Thumb";
import { Crow, IDRIS, PostmanKit } from "./chars";

const T: React.FC<{ x?: number; y: number; size: number; fill: string; children: string }> = ({ x = 540, y, size, fill, children }) => (
  <text x={x} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.16} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }}>{children}</text>
);
const CROW = { x: 845, y: 905, s: 1.18 };
const S = 1.48, FEET: P = [478, 1806];
const GRAB: P = [FEET[0] + 150 * S, FEET[1] - 130 * S];

export const IdrisThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#e8622c" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="ishade" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#2a0a1c" stopOpacity={0.96} /><stop offset="0.3" stopColor="#4a1028" stopOpacity={0.8} /><stop offset="0.46" stopColor="#4a1028" stopOpacity={0} /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="#7a1f3d" /><circle cx={540} cy={1180} r={660} fill="#ff8f45" /><circle cx={540} cy={1180} r={500} fill="#ffc45a" />
      <path d="M-20 1700 Q540 1650 1100 1710 V1940 H-20Z" fill="#b9743a" stroke={INK} strokeWidth={10} />
      <rect width={1080} height={1920} fill="url(#ishade)" />
      <g transform={`rotate(7 ${FEET[0]} ${FEET[1]})`}>
        <Char look={IDRIS.ratanBare} x={FEET[0]} y={FEET[1]} s={S} frame={30} seed={4} face="shock" gaze={1} tilt={-8} stride={32} pose={{ l: [-120, -420], le: [-160, -300], r: [40, -196], re: [140, -240] }} />
      </g>
      {[0].map((o) => { const d = `M${GRAB[0]} ${GRAB[1] + o} Q${GRAB[0] + 190} ${GRAB[1] - 180} ${CROW.x + o} ${CROW.y + 62}`; return <g key={o} fill="none"><path d={d} stroke={INK} strokeWidth={20} /><path d={d} stroke="#f3d9a4" strokeWidth={9} /></g>; })}
      <g transform={`translate(${FEET[0]} ${FEET[1]}) scale(${S}) rotate(7)`}>
        <path d="M50 -188 L150 -196 L138 -160 L160 -138 L136 -112 L156 -84 L44 -52Z" fill="#2f6fb5" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M52 -150 L140 -154 M50 -100 L142 -106 M96 -188 L94 -66" stroke="#cfe8cf" strokeWidth={4} opacity={0.75} />
      </g>
      <Crow x={CROW.x} y={CROW.y} s={CROW.s} frame={5} fly lean={-8} open={1} />
      <g transform="translate(212 880) scale(0.82)"><Portrait id="cidris" x={0} y={0} ring="#fff" bg="#cfe8dc">
        <Char look={IDRIS.idris} x={0} y={428 * 1.22 + 26} s={1.22} frame={30} seed={2} face="smile" gaze={1} front={<PostmanKit />} />
      </Portrait></g>
      <T y={404} size={128} fill="#fff">ইদ্রিস পিয়নের</T>
      <T y={650} size={250} fill="#ffd62e">কাক!</T>
      <g transform="rotate(-1.5 540 1556)">
        <rect x={150} y={1492} width={780} height={132} rx={34} fill="#fffaf0" stroke={INK} strokeWidth={10} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }} />
        <text x={540} y={1588} fontSize={96} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>আমারে <tspan fill="#d8222f">কই</tspan> নেয়?</text>
      </g>
    </svg>
  </AbsoluteFill>
);
