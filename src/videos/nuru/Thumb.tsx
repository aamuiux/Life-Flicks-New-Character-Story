// Cover for "নুরু মামার অদ্ভুত ভুল": the title on a dark top, Nuru Mama big and close with two glasses of tea, his excuse
// in a bubble. The stall stays blurred behind. Everything important sits in the 1080x1350 centre crop.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { StallBack, TeaGlass } from "./set";
import { CAST } from "./Video";

const T: React.FC<{ y: number; size: number; fill: string; children: string }> = ({ y, size, fill, children }) => (
  <text x={540} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.16} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }}>{children}</text>
);

const S = 1.85; // Nuru's size
const FEET = 1840;
const POSE = { l: [-150, -262] as [number, number], le: [-170, -190] as [number, number], r: [150, -262] as [number, number], re: [170, -190] as [number, number] };

export const NuruThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#6e4a33" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <filter id="nblur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7" /></filter>
        <linearGradient id="nshade" x1={0} y1={0} x2={0} y2={1}>
          <stop offset="0" stopColor="#05060f" stopOpacity={0.92} />
          <stop offset="0.3" stopColor="#05060f" stopOpacity={0.72} />
          <stop offset="0.46" stopColor="#05060f" stopOpacity={0} />
        </linearGradient>
        <radialGradient id="nglow" cx={540} cy={1100} r={700} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffd97a" stopOpacity={0.55} />
          <stop offset="1" stopColor="#ffd97a" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="nvig" cx={540} cy={1000} r={1150} gradientUnits="userSpaceOnUse">
          <stop offset="0.55" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.6} />
        </radialGradient>
      </defs>
      <g filter="url(#nblur)">
        <g transform="translate(540 900) scale(1.45) translate(-540 -650)">
          <StallBack frame={0} noKettle />
        </g>
      </g>
      <rect width={1080} height={1920} fill="url(#nglow)" />
      <rect width={1080} height={1920} fill="url(#nshade)" />
      <Char look={CAST.nuru} x={540} y={FEET} s={S} frame={20} seed={1} face="sly" pose={POSE} />
      {/* the counter in front of him */}
      <rect x={-20} y={1400} width={1120} height={52} rx={10} fill="#c8954f" stroke={INK} strokeWidth={10} />
      <rect x={-20} y={1450} width={1120} height={500} fill="#2a7f8c" stroke={INK} strokeWidth={10} />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${70 + i * 105} 1456 V1920`} stroke="#236e7a" strokeWidth={8} />)}
      {/* two glasses held out */}
      {[-1, 1].map((d) => (
        <g key={d}>
          <TeaGlass x={540 + d * 150 * S} y={FEET - 262 * S + 70} s={2.25} fill={0.8} steam={1} frame={d * 20} />
          <ellipse cx={540 + d * 150 * S + d * 22} cy={FEET - 262 * S + 14} rx={47} ry={38} fill={CAST.nuru.skin} stroke={INK} strokeWidth={11} />
        </g>
      ))}
      <rect width={1080} height={1920} fill="url(#nvig)" />
      <T y={420} size={100} fill="#fff">নুরু মামার অদ্ভুত</T>
      <T y={655} size={260} fill="#ffd62e">ভুল!</T>
      <g>
        <rect x={160} y={1456} width={760} height={174} rx={64} fill="#fffaf0" stroke={INK} strokeWidth={10} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.35))" }} />
        <path d="M486 1459 L540 1390 L594 1459Z" fill="#fffaf0" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <path d="M490 1461 H590" stroke="#fffaf0" strokeWidth={16} />
        <text x={540} y={1522} fontSize={60} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>ভুলে দুই কাপ</text>
        <text x={540} y={1600} fontSize={74} fill="#d8222f" textAnchor="middle" fontFamily={FONT} fontWeight={700}>বানাই ফেলছি!</text>
      </g>
    </svg>
  </AbsoluteFill>
);
