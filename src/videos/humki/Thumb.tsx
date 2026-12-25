// Cover for "মায়ের হুমকি" (user's idea, 2026-12-25): Ma's huge shadow on the wall and the frightened scissors under it.
// The only text is the threat itself, at the bottom. `Cast` below is still the opening picture of the reel (Video.tsx). Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { MaKit, TalkingEyes } from "../chokh/chars";
import { HUMKI, Scissors } from "./chars";
import { MituKit } from "../babama/chars";
import { MaShadow } from "./set";
import { Portrait } from "../babama/Thumb";

const SH = { filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" };
const T: React.FC<{ x?: number; y: number; size: number; fill: string; children: string }> = ({ x = 540, y, size, fill, children }) => (
  <text x={x} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.16} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={SH}>{children}</text>
);

/** the cover's people, shared with the opening of the reel. `up` 0..1 raises her finger, `k` is the jolt of a hit */
export const Cast: React.FC<{ y: number; up?: number; k?: number; t?: number }> = ({ y, up = 1, k = 0, t = 0 }) => {
  const mix = (a: number, b: number) => a + (b - a) * up;
  const fx = mix(70, 142), fy = mix(-205, -400);
  return (
    <g>
      <g transform={`translate(212 ${y - k * 12}) rotate(${-k * 5}) scale(0.82)`}><Portrait id="cmitu" x={0} y={0} ring="#fff" bg="#ffd45e">
        <Char look={HUMKI.mitu} x={0} y={428 * 1.24 + 34} s={1.24} frame={30} seed={1} face="shock" gaze={1} front={<MituKit neat />} />
      </Portrait></g>
      <g transform={`translate(868 ${y - k * 12}) rotate(${k * 5}) scale(0.82)`}><Portrait id="cscis" x={0} y={0} ring="#fff" bg="#bfe6ff">
        <Scissors at={[Math.sin(t * 60) * 3, 176 - k * 22]} s={1.2} gx={-0.9} gy={0.5} walk={6} sweat />
      </Portrait></g>
      <Char look={HUMKI.ma} x={540} y={1868} s={1.6 + 0.05 * k} frame={30} seed={3} face="flat" gaze={0} pose={{ l: [-66, -200], le: [-158, -232], r: [fx, fy], re: [mix(158, 164), mix(-232, -285)] }} front={<>
        <MaKit />{[-1, 1].map((d) => <path key={d} d={`M${d * 58} -474 Q${d * 71} -462 ${d * 77} -448`} stroke="#ffd34d" strokeWidth={11.5} fill="none" />)}
        <path d="M-23 -391 H23 V-352 H-23Z" fill={HUMKI.ma.skin} />
        <TalkingEyes skin={HUMKI.ma.skin} gx={0} gy={0.1} size={1} brow={20} />
        <path d="M-24 -358 Q0 -380 24 -358" stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none" />
        {up > 0.5 && <g strokeLinecap="round"><path d={`M${fx} ${fy - 16} V${fy - 66}`} stroke={INK} strokeWidth={31} /><path d={`M${fx} ${fy - 12} V${fy - 66}`} stroke={HUMKI.ma.skin} strokeWidth={19} /></g>}
      </>} />
    </g>
  );
};

/** the shadow's wall, lit by one lamp; the floor starts at y 1125 */
export const HumkiThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#2a2466" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="hlamp" cx={540} cy={760} r={980} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffd98a" /><stop offset="0.45" stopColor="#f2a65a" /><stop offset="0.8" stopColor="#8a4a6e" /><stop offset="1" stopColor="#3a2a6a" /></radialGradient>
        <linearGradient id="hfloor" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#6a4468" /><stop offset="0.5" stopColor="#2b1d4a" /><stop offset="1" stopColor="#1a1236" /></linearGradient>
        <clipPath id="hwall"><rect width={1080} height={1125} /></clipPath>
      </defs>
      <rect width={1080} height={1135} fill="url(#hlamp)" />
      <g clipPath="url(#hwall)"><MaShadow x={530} y={1525} s={2.2} o={1} c="#1d1438" /></g>
      <rect y={1125} width={1080} height={795} fill="url(#hfloor)" />
      <path d="M0 1125 H1080" stroke={INK} strokeWidth={10} />
      <Scissors at={[540, 1222]} s={1.62} gx={-0.3} gy={-0.85} walk={5} sweat />
      {/* its worried brows, light so they show on the shadow */}
      <g transform="translate(540 1222) scale(1.62)" stroke="#ffe3c2" strokeWidth={10} strokeLinecap="round" fill="none"><path d="M-16 -284 Q-40 -280 -64 -262" /><path d="M16 -284 Q40 -280 64 -262" /></g>
      <T y={1384} size={128} fill="#fff">আমি এসে</T>
      <T y={1570} size={186} fill="#ffd62e">যদি পাই...!</T>
    </svg>
  </AbsoluteFill>
);
