// Cover for "মায়ের হুমকি" (user's idea, 2026-12-25): Ma's huge shadow on the wall and the frightened scissors under it.
// The only text is the threat itself, at the bottom. The reel opens on the same picture (Video.tsx).
// Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { Scissors } from "./chars";
import { MaShadow } from "./set";

const T: React.FC<{ y: number; size: number; fill: string; children: string }> = ({ y, size, fill, children }) => (
  <text x={540} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.16} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }}>{children}</text>
);

/** one warm lamp on a dark wall; also lights the hall in the reel's second shot */
export const Lamp: React.FC<{ id: string; cx?: number; cy?: number }> = ({ id, cx = 540, cy = 760 }) => (
  <radialGradient id={id} cx={cx} cy={cy} r={980} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffd98a" /><stop offset="0.45" stopColor="#f2a65a" /><stop offset="0.8" stopColor="#8a4a6e" /><stop offset="1" stopColor="#3a2a6a" /></radialGradient>
);
/** the shadow's wall in full-screen coordinates, the floor starts at y 1125. `grow` scales the shadow, `k` is the jolt of a hit */
export const ShadowWall: React.FC<{ grow?: number; k?: number; t?: number }> = ({ grow = 1, k = 0, t = 0 }) => (
  <g>
    <defs>
      <Lamp id="hlamp" />
      <linearGradient id="hfloor" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#6a4468" /><stop offset="0.5" stopColor="#2b1d4a" /><stop offset="1" stopColor="#1a1236" /></linearGradient>
      <clipPath id="hwall"><rect x={-200} y={-200} width={1480} height={1325} /></clipPath>
    </defs>
    <rect x={-200} y={-200} width={1480} height={1335} fill="url(#hlamp)" />
    <g clipPath="url(#hwall)"><MaShadow x={530} y={1525} s={2.2 * grow} o={1} c="#1d1438" /></g>
    <rect x={-200} y={1125} width={1480} height={795} fill="url(#hfloor)" /><rect x={-200} y={1918} width={1480} height={300} fill="#1a1236" />
    <path d="M-200 1125 H1280" stroke={INK} strokeWidth={10} />
    <g transform={`translate(${Math.sin(t * 60) * 3} ${-k * 26})`}>
      <Scissors at={[540, 1222]} s={1.62} gx={-0.3} gy={-0.85} walk={5} sweat />
      {/* its worried brows, light so they show on the shadow */}
      <g transform="translate(540 1222) scale(1.62)" stroke="#ffe3c2" strokeWidth={10} strokeLinecap="round" fill="none"><path d="M-16 -284 Q-40 -280 -64 -262" /><path d="M16 -284 Q40 -280 64 -262" /></g>
    </g>
  </g>
);
export const ThreatText: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`translate(540 1480) scale(${s}) translate(-540 -1480)`}><T y={1384} size={128} fill="#fff">আমি এসে</T><T y={1570} size={186} fill="#ffd62e">যদি পাই...!</T></g>
);

export const HumkiThumb: React.FC = () => (
  <AbsoluteFill><svg width="100%" height="100%" viewBox="0 0 1080 1920"><ShadowWall /><ThreatText /></svg></AbsoluteFill>
);
