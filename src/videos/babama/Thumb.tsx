// Cover for "বাবা-মায়ের অদ্ভুত ঝগড়া": the parents glare from round portraits, মিতু is stuck in the middle.
// "মামলা!" instead of "অদ্ভুত ঝগড়া!" and the round portraits are the user's choice (2026-12-25).
// The label "সব দোষ আমার!!!" is the user's choice. Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK } from "../dorji/chars";
import { Sunburst } from "../dorji/set";
import { HIND as FONT } from "../dorji/font";
import { BABAMA, MaKit, MituKit, NoseGlasses } from "./chars";

const T: React.FC<{ x?: number; y: number; size: number; fill: string; children: string }> = ({ x = 540, y, size, fill, children }) => (
  <text x={x} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.16} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }}>{children}</text>
);

/** closed pink shoes with a strap, in character units (only on the cover: the sandals' toes looked odd this big) */
export const Shoes: React.FC = () => (
  <g stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 34} 0) scale(${d} 1)`}>
      <path d="M-23 -34 H20 Q22 -24 36 -16 Q44 -10 40 2 H-26 Q-28 -18 -23 -34Z" fill="#ff5f93" /><path d="M-28 0 H42" strokeWidth={15} /><path d="M-26 0 H40" stroke="#fff" strokeWidth={6} />
    </g>)}
  </g>
);

/** a parent as a clean round portrait: face and shoulders only */
const R = 212;
export const S = 1.52;
export const Portrait: React.FC<{ id: string; x: number; y: number; ring: string; bg: string; children: React.ReactNode }> = ({ id, x, y, ring, bg, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <clipPath id={id}><circle r={R} /></clipPath>
    <circle r={R + 22} fill={INK} style={{ filter: "drop-shadow(0 14px 0 rgba(0,0,0,0.35))" }} />
    <circle r={R + 13} fill={ring} />
    <circle r={R + 3} fill={INK} />
    <g clipPath={`url(#${id})`}><rect x={-R} y={-R} width={R * 2} height={R * 2} fill={bg} />{children}</g>
  </g>
);
export const PY = 412 * S;
const Ma: React.FC<{ look: typeof BABAMA.ma }> = ({ look }) => (
  <Char look={look} x={0} y={PY} s={S} frame={30} seed={3} face="glare" gaze={1} front={<MaKit />} />
);

export const BabaMaThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#e8412f" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="mared" x1={0} y1={0} x2={0} y2={1}><stop offset="0.12" stopColor="#e23a2c" /><stop offset="0.5" stopColor="#e5674a" /><stop offset="0.95" stopColor="#d89f68" /></linearGradient>
        <linearGradient id="bshade" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#2a0a1c" stopOpacity={0.96} /><stop offset="0.3" stopColor="#4a1028" stopOpacity={0.78} /><stop offset="0.43" stopColor="#4a1028" stopOpacity={0} /></linearGradient>
        <clipPath id="bhalf"><path d="M575 -20 L520 1940 H1100 V-20Z" /></clipPath>
      </defs>
      <Sunburst a="#4a45b0" b="#5b56c4" frame={40} cx={150} cy={1200} />
      <g clipPath="url(#bhalf)"><Sunburst a="#ffb52e" b="#ffc75a" frame={40} cx={930} cy={1200} /></g>
      <rect width={1080} height={1920} fill="url(#bshade)" />
      <Portrait id="pma" x={258} y={905} ring="#fff" bg="#ffd45e">
        <Ma look={{ ...BABAMA.ma, skin: "url(#mared)" }} />
      </Portrait>
      <Portrait id="pbaba" x={822} y={905} ring="#fff" bg="#6d67d8">
        <Char look={BABAMA.baba} x={0} y={PY} s={S} frame={30} seed={2} face="glare" gaze={-1} mouth={0.8} front={<NoseGlasses />} />
      </Portrait>
      <Char look={{ ...BABAMA.mitu, barefoot: undefined }} x={540} y={1880} s={1.42} frame={30} seed={1} face="shock" gaze={0} pose={{ l: [-122, -424], le: [-168, -300], r: [122, -424], re: [168, -300] }} front={<><MituKit neat /><Shoes /></>} />
      <T y={400} size={132} fill="#fff">বাবা-মায়ের</T>
      <T y={620} size={236} fill="#ffd62e">মামলা!</T>
      <g transform="rotate(-2 540 1560)">
        <rect x={205} y={1490} width={670} height={136} rx={34} fill="#fffaf0" stroke={INK} strokeWidth={10} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }} />
        <text x={540} y={1586} fontSize={92} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>সব দোষ <tspan fill="#d8222f">আমার!!!</tspan></text>
      </g>
    </svg>
  </AbsoluteFill>
);
