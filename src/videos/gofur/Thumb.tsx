// Cover for "গফুর মিয়ার এক টাকা" (user's idea, 2026-12-25): only the bare footprints in the flour, one coin, and one question.
// No people, no round pictures, no ribbon, no title. Never hint at the thief or the graveyard. The reel opens on the same picture (Video.tsx).
// Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { Coin } from "./chars";
import { Print } from "./set";

const STEPS: [number, number, number][] = [[330, 1700, 2.75], [650, 1500, 2.35], [400, 1265, 2.0], [660, 1105, 1.6]];
const SPECKS = Array.from({ length: 26 }, (_, i) => [170 + (i * 379) % 740, 960 + (i * 211) % 920, 7 + (i % 4) * 4]);
const FLOUR = "M210 742 Q380 672 560 704 Q760 664 880 750 Q960 900 1010 1120 Q1100 1420 1130 1960 L1200 2300 H-120 L-50 1960 Q-30 1420 70 1130 Q110 880 210 742Z";

/** the floured floor in full-screen coordinates; `steps` = how far each footprint has landed (0..1), `glint` pulses the coin's light */
export const FlourFloor: React.FC<{ steps?: number[]; glint?: number }> = ({ steps = [1, 1, 1, 1], glint = 1 }) => (
  <g>
    <defs>
      <radialGradient id="gglow" cx={0} cy={0} r={200} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffc21a" stopOpacity={0.95} /><stop offset="0.5" stopColor="#ffd24a" stopOpacity={0.5} /><stop offset="1" stopColor="#ffd24a" stopOpacity={0} /></radialGradient>
      <radialGradient id="gvig" cx={540} cy={1080} r={1080} gradientUnits="userSpaceOnUse"><stop offset="0.55" stopColor="#140a1e" stopOpacity={0} /><stop offset="1" stopColor="#140a1e" stopOpacity={0.5} /></radialGradient>
    </defs>
    <rect x={-200} y={-200} width={1480} height={2500} fill="#4a2f22" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${540 + (i - 3) * 130} -40 L${540 + (i - 3) * 300} 1960`} stroke="#352016" strokeWidth={9} />)}
    <rect x={-200} y={-200} width={1480} height={2500} fill="url(#gvig)" />
    <path d={FLOUR} fill="#d9c7a8" transform="translate(0 16)" /><path d={FLOUR} fill="#fffaf0" />
    {SPECKS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#eee2cc" />)}
    <g transform="translate(500 890)"><circle r={200} fill="url(#gglow)" /><Coin at={[0, 0]} r={98} />
      {[[-150, -70, 1.5], [146, -84, 1.9], [150, 62, 1.1]].map(([x, y, s]) => <path key={x} transform={`translate(${x} ${y}) scale(${s * glint})`} d="M0 -22 Q3 -3 22 0 Q3 3 0 22 Q-3 3 -22 0 Q-3 -3 0 -22Z" fill="#fff36b" stroke={INK} strokeWidth={3} />)}
    </g>
    {STEPS.map(([x, y, s], i) => steps[i] > 0 && <g key={i} opacity={Math.min(1, steps[i] * 2)}><Print x={x} y={y} s={s * (1.35 - 0.35 * steps[i])} left={i % 2 === 1} /></g>)}
  </g>
);
export const Question: React.FC<{ y?: number; s?: number }> = ({ y = 560, s = 1 }) => (
  <text transform={`translate(540 ${y}) scale(${s})`} fontSize={270} fill="#ffd62e" stroke={INK} strokeWidth={42} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 14px 0 rgba(0,0,0,0.45))" }}>চোর কে?</text>
);

export const GofurThumb: React.FC = () => (
  <AbsoluteFill><svg width="100%" height="100%" viewBox="0 0 1080 1920"><FlourFloor /><Question /></svg></AbsoluteFill>
);
