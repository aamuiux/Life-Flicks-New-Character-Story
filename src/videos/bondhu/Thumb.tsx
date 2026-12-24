// Cover (1080x1920) for "বন্ধুকে দেওয়া এক অদ্ভুত স্বীকৃতি", on the layout of the user's best cover:
// small white line with a loud "অদ্ভুত" sticker, a huge yellow title, one clear picture
// (the uncle in the hospital bed, his friend in a cap on the chair beside him with prayer beads)
// and the twist in a bubble. Everything that matters sits inside the 1080x1350 centre crop (y 285..1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { BedBack, BedFront, ChairBack, Drip, Monitor, Seated, Tasbih, Ward } from "./set";
import { CAST } from "./Video";

const Title: React.FC<{ x?: number; y: number; size: number; fill: string; stroke?: number; anchor?: "middle" | "start" | "end"; children: string }> = ({ x = 540, y, size, fill, stroke = 0.17, anchor = "middle", children }) => (
  <text x={x} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * stroke} paintOrder="stroke" strokeLinejoin="round" textAnchor={anchor} fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.35))" }}>{children}</text>
);

export const BondhuThumb: React.FC = () => {
  const fr = { x: 250, seat: 1250, s: 1.12 };
  const un = { x: 680, y: 1300, s: 1.1 };
  const hand = { x: fr.x - 40 * fr.s, y: fr.seat + 160 * fr.s - 205 * fr.s };
  return (
    <AbsoluteFill style={{ background: "#bcd6d2" }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920">
        <defs>
          <filter id="bgBlur"><feGaussianBlur stdDeviation="6" /></filter>
          <linearGradient id="topShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0a1020" stopOpacity={0.88} />
            <stop offset="0.6" stopColor="#0a1020" stopOpacity={0.5} />
            <stop offset="1" stopColor="#0a1020" stopOpacity={0} />
          </linearGradient>
          <radialGradient id="glow" cx={430} cy={1080} r={520} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fff6cf" stopOpacity={0.6} />
            <stop offset="1" stopColor="#fff6cf" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="vig" cx={540} cy={1000} r={1150} gradientUnits="userSpaceOnUse">
            <stop offset="0.6" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.5} />
          </radialGradient>
        </defs>
        <g transform="translate(-50 40) scale(1.1)">
          <g filter="url(#bgBlur)"><Ward frame={20} /></g>
          <Monitor x={960} y={640} frame={20} s={0.85} />
          <Drip x={920} to={[un.x + 62 * un.s, un.y - 150 * un.s]} frame={20} />
          <BedBack x={un.x} />
          <Char look={CAST.uncle} x={un.x} y={un.y} s={un.s} frame={20} seed={2} face="happy" gaze={-1} tilt={-7}
            pose={{ l: [-62, -150], le: [-118, -228], r: [62, -150], re: [118, -228] }} />
          <BedFront x={un.x} />
          <ChairBack x={fr.x} y={fr.seat} s={fr.s} />
          <Seated id="thumbFriend" seat={fr.seat} floor={1450} p={{ look: CAST.friend, x: fr.x, y: 0, s: fr.s, frame: 20, seed: 3, gaze: 1, face: "smile", tilt: 5,
            pose: { l: [-40, -205], le: [-120, -230], r: [58, -212], re: [128, -240] } }} />
          <Tasbih x={hand.x} y={hand.y - 6} s={0.9} spin={0.6} />
        </g>
        <circle cx={430} cy={1080} r={520} fill="url(#glow)" />
        <rect width={1080} height={1920} fill="url(#vig)" />
        <rect width={1080} height={860} fill="url(#topShade)" />

        {/* titles: বন্ধুকে দেওয়া এক / [অদ্ভুত] / স্বীকৃতি! */}
        <Title y={300} size={92} fill="#ffffff">বন্ধুকে দেওয়া এক</Title>
        <g transform="translate(540 478) rotate(-5)">
          <rect x={-200} y={-100} width={400} height={176} rx={30} fill="#e02f3c" stroke={INK} strokeWidth={10} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.35))" }} />
          <text x={0} y={8} fontSize={118} fill="#fff" textAnchor="middle" fontFamily={FONT} fontWeight={700}>অদ্ভুত</text>
          <path d="M224 -40 l44 -14 M226 10 l46 4 M-224 -40 l-44 -14 M-226 10 l-46 4" stroke="#ffd62e" strokeWidth={12} strokeLinecap="round" />
        </g>
        <Title y={790} size={220} fill="#ffd62e" stroke={0.14}>স্বীকৃতি!</Title>

        {/* the twist */}
        <g>
          <path d="M260 1626 L150 1800 L330 1622Z" fill="#fffaf0" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <rect x={90} y={1385} width={900} height={245} rx={70} fill="#fffaf0" stroke={INK} strokeWidth={9} />
          <path d="M266 1630 L324 1626" stroke="#fffaf0" strokeWidth={14} />
          <text x={540} y={1480} fontSize={66} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>তিন রাত বাড়ি যাননি…</text>
          <text x={540} y={1590} fontSize={92} fill="#e02f3c" textAnchor="middle" fontFamily={FONT} fontWeight={700}>অথচ উনি ভাইও না!</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
