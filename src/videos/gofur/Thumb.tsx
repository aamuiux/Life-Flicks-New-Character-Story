// Cover for "গফুর মিয়ার এক টাকা" (user's idea, 2026-12-25): only the bare footprints in the flour, one coin, and one question.
// No people, no round pictures, no ribbon, no title. Never hint at the thief or the graveyard.
// Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { Coin } from "./chars";
import { Print } from "./set";

const STEPS: [number, number, number][] = [[330, 1700, 2.75], [650, 1500, 2.35], [400, 1265, 2.0], [660, 1105, 1.6]];
const SPECKS = Array.from({ length: 26 }, (_, i) => [170 + (i * 379) % 740, 960 + (i * 211) % 920, 7 + (i % 4) * 4]);

export const GofurThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#4a2f22" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="gglow" cx={0} cy={0} r={200} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffc21a" stopOpacity={0.95} /><stop offset="0.5" stopColor="#ffd24a" stopOpacity={0.5} /><stop offset="1" stopColor="#ffd24a" stopOpacity={0} /></radialGradient>
        <radialGradient id="gvig" cx={540} cy={1080} r={1080} gradientUnits="userSpaceOnUse"><stop offset="0.55" stopColor="#140a1e" stopOpacity={0} /><stop offset="1" stopColor="#140a1e" stopOpacity={0.5} /></radialGradient>
      </defs>
      {/* wooden floor */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${540 + (i - 3) * 130} -40 L${540 + (i - 3) * 300} 1960`} stroke="#352016" strokeWidth={9} />)}
      <rect width={1080} height={1920} fill="url(#gvig)" />
      {/* flour */}
      <path d="M210 742 Q380 672 560 704 Q760 664 880 750 Q960 900 1010 1120 Q1100 1420 1130 1960 H-50 Q-30 1420 70 1130 Q110 880 210 742Z" fill="#d9c7a8" transform="translate(0 16)" />
      <path d="M210 742 Q380 672 560 704 Q760 664 880 750 Q960 900 1010 1120 Q1100 1420 1130 1960 H-50 Q-30 1420 70 1130 Q110 880 210 742Z" fill="#fffaf0" />
      {SPECKS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#eee2cc" />)}
      <g transform="translate(500 890)"><circle r={200} fill="url(#gglow)" /><Coin at={[0, 0]} r={98} />
        {[[-150, -70, 1.5], [146, -84, 1.9], [150, 62, 1.1]].map(([x, y, s]) => <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -22 Q3 -3 22 0 Q3 3 0 22 Q-3 3 -22 0 Q-3 -3 0 -22Z" fill="#fff36b" stroke={INK} strokeWidth={3} />)}
      </g>
      {STEPS.map(([x, y, s], i) => <Print key={i} x={x} y={y} s={s} left={i % 2 === 1} />)}
      <text x={540} y={560} fontSize={270} fill="#ffd62e" stroke={INK} strokeWidth={42} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 14px 0 rgba(0,0,0,0.45))" }}>চোর কে?</text>
    </svg>
  </AbsoluteFill>
);
