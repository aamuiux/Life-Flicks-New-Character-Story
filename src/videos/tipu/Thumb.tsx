// Cover for "টিপুর রিচার্জ". Clean version (2026-12-25): no "অদ্ভুত"; chacha and his question in the middle,
// Tipu and the son as round portraits, the same warm rays as the reel's opening. Everything important sits in the 1080x1350 centre crop.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK, POSES } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { Sunburst } from "../dorji/set";
import { Portrait } from "../babama/Thumb";
import { CAST } from "./Video";

const T: React.FC<{ y: number; size: number; fill: string; stroke?: number; children: string }> = ({ y, size, fill, stroke = 0.16, children }) => (
  <text x={540} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * stroke} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.35))" }}>{children}</text>
);

export const TipuThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#f5a93a" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="tvig" cx={540} cy={960} r={1150} gradientUnits="userSpaceOnUse">
          <stop offset="0.5" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.55} />
        </radialGradient>
      </defs>
      <Sunburst a="#f5a93a" b="#ffc65c" frame={0} cy={1180} />
      <rect width={1080} height={1920} fill="url(#tvig)" />
      <g transform="translate(212 880) scale(0.82)"><Portrait id="ctipu" x={0} y={0} ring="#fff" bg="#bfe6dd">
        <Char look={CAST.tipu} x={0} y={428 * 1.24 + 34} s={1.24} frame={20} seed={1} face="happy" />
      </Portrait></g>
      <g transform="translate(868 880) scale(0.82)"><Portrait id="cson" x={0} y={0} ring="#fff" bg="#a9d8f2">
        <Char look={CAST.son} x={0} y={428 * 1.24 + 34} s={1.24} frame={10} seed={9} face="happy" />
        <path transform="translate(0 34) scale(1.24)" d="M-112 -20 C-112 -150 112 -150 112 -20 Z M-130 -26 H130 V-14 H-130Z" fill="#f6d34a" stroke={INK} strokeWidth={7} />
      </Portrait></g>
      <Char look={CAST.chacha} x={540} y={1874} s={1.6} frame={20} seed={40} face="sad" gaze={0} pose={POSES.down} />
      <T y={404} size={150} fill="#fff">টিপুর</T>
      <T y={650} size={236} fill="#ffd62e" stroke={0.15}>রিচার্জ!</T>
      <g transform="rotate(-1.5 540 1556)">
        <rect x={90} y={1490} width={900} height={136} rx={34} fill="#fffaf0" stroke={INK} strokeWidth={10} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }} />
        <text x={540} y={1584} fontSize={82} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>ছেলেটারে একটু <tspan fill="#d8222f">দেখা</tspan> যায়?</text>
      </g>
    </svg>
  </AbsoluteFill>
);
