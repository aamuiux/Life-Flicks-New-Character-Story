// Cover in the user's chosen "B" style: warm rays, the title with a red "অদ্ভুত" sticker, two big characters in the centre,
// and chacha's question in a bubble (the curiosity, not the answer). Everything important sits in the 1080x1350 centre crop.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { Sunburst } from "../dorji/set";
import { BigPhone, Paper } from "./set";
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
      <Sunburst a="#f5a93a" b="#ffc65c" frame={0} cy={1100} />
      <circle cx={540} cy={1120} r={440} fill="#fff3c8" opacity={0.55} />
      <Char look={CAST.tipu} x={740} y={1910} s={1.3} frame={20} seed={1} face="happy" gaze={-1} tilt={-5} pose={{ l: [-110, -250], le: [-150, -200], r: [-10, -250], re: [80, -200] }} />
      <BigPhone x={680} y={1560} s={0.5} r={-6} screen="call" frame={0} inner={
        <g>
          <rect x={-150} y={-300} width={300} height={600} fill="#a9d8f2" />
          <rect x={-150} y={200} width={300} height={100} fill="#b8a98e" />
          <Char look={CAST.son} x={0} y={360} s={0.75} frame={10} seed={9} face="happy" pose={{ l: [-112, -170], r: [150, -380], re: [130, -260] }} />
          <path transform={`translate(0 ${360 - 428 * 0.75}) scale(0.75)`} d="M-112 -20 C-112 -150 112 -150 112 -20 Z M-130 -26 H130 V-14 H-130Z" fill="#f6d34a" stroke={INK} strokeWidth={7} />
        </g>} />
      <Char look={CAST.chacha} x={300} y={1910} s={1.2} frame={20} seed={40} face="sad" gaze={1} tilt={5} pose={{ l: [-112, -170], r: [115, -310], re: [140, -230] }} />
      <Paper x={440} y={1530} s={0.42} r={-8} open={1} />
      <rect width={1080} height={1920} fill="url(#tvig)" />
      <T y={440} size={130} fill="#fff">টিপুর</T>
      <g transform="translate(540 610) rotate(-5) scale(0.85)">
        <rect x={-235} y={-112} width={470} height={204} rx={36} fill="#e02f3c" stroke={INK} strokeWidth={11} style={{ filter: "drop-shadow(0 14px 0 rgba(0,0,0,0.35))" }} />
        <text x={0} y={14} fontSize={140} fill="#fff" textAnchor="middle" fontFamily={FONT} fontWeight={700}>অদ্ভুত</text>
        <path d="M268 -70 l60 -22 M274 -8 l64 4 M266 54 l56 24 M-268 -70 l-60 -22 M-274 -8 l-64 4 M-266 54 l-56 24" stroke="#ffd62e" strokeWidth={15} strokeLinecap="round" />
      </g>
      <T y={890} size={190} fill="#ffd62e" stroke={0.15}>রিচার্জ!</T>
      <g>
        <rect x={95} y={950} width={890} height={210} rx={70} fill="#fffaf0" stroke={INK} strokeWidth={9} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.3))" }} />
        <path d="M250 1156 L210 1240 L330 1156Z" fill="#fffaf0" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <path d="M246 1154 H334" stroke="#fffaf0" strokeWidth={14} />
        <text x={540} y={1032} fontSize={62} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>বাবা, আজকে টাকা লাগবো না…</text>
        <text x={540} y={1128} fontSize={78} fill="#e02f3c" textAnchor="middle" fontFamily={FONT} fontWeight={700}>ছেলেটারে একটু দেখা যায়?</text>
      </g>
    </svg>
  </AbsoluteFill>
);
