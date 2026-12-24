// Cover (1080x1920) for the caged-bird reel, on the layout of the user's best cover:
// small white line with a loud "অদ্ভুত" sticker, a huge yellow title, one clear picture
// (the cage door is OPEN, the bird stays inside, the owner smiles with the key), and an
// unanswered question in a bubble. Everything that matters sits inside the 1080x1350
// centre crop that profile grids show (y 285..1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { Bird, Cage, Perch, SkyRoom } from "./set";
import { CAST } from "./Video";

const Title: React.FC<{ x?: number; y: number; size: number; fill: string; stroke?: number; anchor?: "middle" | "start" | "end"; children: string }> = ({ x = 540, y, size, fill, stroke = 0.17, anchor = "middle", children }) => (
  <text x={x} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * stroke} paintOrder="stroke" strokeLinejoin="round" textAnchor={anchor} fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.35))" }}>{children}</text>
);

/** golden key held up by the owner */
const Key: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = -35, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <circle cx={0} cy={0} r={70} fill="#ffe46b" opacity={0.35} />
    <circle cx={0} cy={0} r={34} fill="#f6c445" stroke={INK} strokeWidth={8} />
    <circle cx={0} cy={0} r={13} fill="#7a5230" stroke={INK} strokeWidth={6} />
    <rect x={30} y={-10} width={110} height={20} rx={6} fill="#f6c445" stroke={INK} strokeWidth={7} />
    <path d="M112 10 v24 h14 v-24 M88 10 v18 h14 v-18" fill="#f6c445" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-16 -18 l8 -6" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
  </g>
);

export const PakhiThumb: React.FC = () => {
  const cage = { x: 705, y: 1372, s: 1.22 };
  const owner = { x: 250, y: 1650, s: 1.25 };
  const hand: [number, number] = [150, -372];
  return (
    <AbsoluteFill style={{ background: "#f3dcb2" }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920">
        <defs>
          <filter id="bgBlur"><feGaussianBlur stdDeviation="5" /></filter>
          <linearGradient id="topShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#120a10" stopOpacity={0.85} />
            <stop offset="0.6" stopColor="#120a10" stopOpacity={0.5} />
            <stop offset="1" stopColor="#120a10" stopOpacity={0} />
          </linearGradient>
          <radialGradient id="glow" cx={cage.x} cy={1150} r={480} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fff6cf" stopOpacity={0.85} />
            <stop offset="1" stopColor="#fff6cf" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="vig" cx={540} cy={1000} r={1150} gradientUnits="userSpaceOnUse">
            <stop offset="0.6" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.5} />
          </radialGradient>
        </defs>

        {/* room with the open sky in the window, softly blurred */}
        <g filter="url(#bgBlur)" opacity={0.92}>
          <g transform="translate(-40 260) scale(1.08)">
            <SkyRoom frame={40} />
          </g>
        </g>
        <circle cx={cage.x} cy={1150} r={480} fill="url(#glow)" />

        {/* table under the cage */}
        <rect x={-20} y={cage.y + 10} width={1120} height={620} fill="#a86a38" stroke={INK} strokeWidth={8} />
        <rect x={-20} y={cage.y + 10} width={1120} height={26} fill="#c4884f" stroke={INK} strokeWidth={6} />

        {/* the owner, smiling, key held high */}
        <Char look={CAST.owner} x={owner.x} y={owner.y} s={owner.s} frame={30} seed={1} gaze={1} face="sly" tilt={-3}
          pose={{ l: [-112, -170], r: hand, re: [160, -262] }} />

        {/* the cage: door wide open, the bird still on its perch, scared */}
        <Cage x={cage.x} y={cage.y} s={cage.s} swing>
          <Perch y={-40} />
          <Bird x={28} y={-126} s={1.32} face="plain" look={-0.9} up={-0.2} flip />
        </Cage>
        <Key x={owner.x + hand[0] * owner.s + 18} y={owner.y + hand[1] * owner.s - 34} r={-55} s={1.05} />
        {/* little sparkles around the open door */}
        {[[cage.x - 175, 1080], [cage.x + 215, 1080], [cage.x - 200, 1250]].map(([sx, sy], i) => (
          <path key={i} d={`M${sx} ${sy - 22} L${sx + 6} ${sy - 6} L${sx + 22} ${sy} L${sx + 6} ${sy + 6} L${sx} ${sy + 22} L${sx - 6} ${sy + 6} L${sx - 22} ${sy} L${sx - 6} ${sy - 6}Z`} fill="#fff6a8" stroke={INK} strokeWidth={4} />
        ))}

        <rect width={1080} height={1920} fill="url(#vig)" />
        <rect width={1080} height={860} fill="url(#topShade)" />

        {/* titles: ভালোবাসার [অদ্ভুত] / খাঁচা! */}
        <Title x={500} y={455} size={98} fill="#ffffff" anchor="end">ভালোবাসার</Title>
        <g transform="translate(745 418) rotate(-6)">
          <rect x={-190} y={-100} width={380} height={176} rx={30} fill="#e02f3c" stroke={INK} strokeWidth={10} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.35))" }} />
          <text x={0} y={8} fontSize={112} fill="#fff" textAnchor="middle" fontFamily={FONT} fontWeight={700}>অদ্ভুত</text>
          <path d="M200 -96 l26 -34 M214 -60 l40 -12 M-200 -96 l-26 -34" stroke="#ffd62e" strokeWidth={12} strokeLinecap="round" />
        </g>
        <Title y={745} size={260} fill="#ffd62e" stroke={0.14}>খাঁচা!</Title>

        {/* the question, from off-screen */}
        <g>
          <path d="M800 1626 L960 1800 L880 1622Z" fill="#fffaf0" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <rect x={90} y={1385} width={900} height={245} rx={70} fill="#fffaf0" stroke={INK} strokeWidth={9} />
          <path d="M806 1630 L876 1626" stroke="#fffaf0" strokeWidth={14} />
          <text x={540} y={1480} fontSize={66} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>দরজা খোলা… তবু পাখিটা</text>
          <text x={540} y={1590} fontSize={100} fill="#e02f3c" textAnchor="middle" fontFamily={FONT} fontWeight={700}>উড়ছে না কেন?!</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
