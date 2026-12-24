// Cover in the user's chosen "B" style: warm rays, the title with a red "অদ্ভুত" sticker, two big faces in the centre,
// and the twist line as a question in a bubble. Everything important sits in the 1080x1350 centre crop.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { Sunburst } from "../dorji/set";
import { Bowl, Thonga } from "./set";
import { CAST } from "./Video";

const T: React.FC<{ y: number; size: number; fill: string; stroke?: number; children: string }> = ({ y, size, fill, stroke = 0.16, children }) => (
  <text x={540} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * stroke} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.35))" }}>{children}</text>
);

export const MuriThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#f5a93a" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="mvig" cx={540} cy={960} r={1150} gradientUnits="userSpaceOnUse">
          <stop offset="0.5" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.55} />
        </radialGradient>
      </defs>
      <Sunburst a="#f5a93a" b="#ffc65c" frame={0} cy={1100} />
      <circle cx={540} cy={1120} r={440} fill="#fff3c8" opacity={0.55} />
      <Char look={CAST.mama} x={690} y={1910} s={1.4} frame={20} seed={2} face="smile" gaze={-1} tilt={-6} pose={{ l: [-60, -260], le: [-150, -220], r: [60, -260], re: [150, -220] }} />
      <Bowl x={690 - 0} y={1910 - 250 * 1.4} s={0.6} frame={0} smoke={1} />
      <Char look={CAST.sajib} x={290} y={1910} s={1.15} frame={20} seed={3} face="shock" gaze={1} tilt={5} pose={{ l: [-60, -250], le: [-130, -220], r: [60, -250], re: [130, -220] }} />
      <Thonga x={290} y={1910 - 190 * 1.15} s={0.65} />
      <rect width={1080} height={1920} fill="url(#mvig)" />
      <T y={430} size={104} fill="#fff">জব্বার মামার</T>
      <g transform="translate(540 600) rotate(-5) scale(0.85)">
        <rect x={-235} y={-112} width={470} height={204} rx={36} fill="#e02f3c" stroke={INK} strokeWidth={11} style={{ filter: "drop-shadow(0 14px 0 rgba(0,0,0,0.35))" }} />
        <text x={0} y={14} fontSize={140} fill="#fff" textAnchor="middle" fontFamily={FONT} fontWeight={700}>অদ্ভুত</text>
        <path d="M268 -70 l60 -22 M274 -8 l64 4 M266 54 l56 24 M-268 -70 l-60 -22 M-274 -8 l-64 4 M-266 54 l-56 24" stroke="#ffd62e" strokeWidth={15} strokeLinecap="round" />
      </g>
      <T y={890} size={200} fill="#ffd62e" stroke={0.15}>ভাঙা মুড়ি!</T>
      <g>
        <rect x={95} y={950} width={890} height={210} rx={70} fill="#fffaf0" stroke={INK} strokeWidth={9} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.3))" }} />
        <path d="M300 1156 L250 1240 L380 1156Z" fill="#fffaf0" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <path d="M296 1154 H384" stroke="#fffaf0" strokeWidth={14} />
        <text x={540} y={1032} fontSize={64} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>মামা… এই মুড়ি তো</text>
        <text x={540} y={1130} fontSize={86} fill="#e02f3c" textAnchor="middle" fontFamily={FONT} fontWeight={700}>ভাঙা না!</text>
      </g>
    </svg>
  </AbsoluteFill>
);
