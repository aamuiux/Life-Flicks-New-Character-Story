// Cover images (1080x1920) for "দর্জি মামার অদ্ভুত ডেলিভারি", built on the layout of the user's
// best-performing cover: one big laughing character behind his counter, a shop sign on top,
// a dark gradient from the top that softens the sign, a small white line over a huge yellow
// title, and the customer's question in a bubble from off-screen: the problem is shown, Mama's
// excuse is held back for the video's first seconds.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK, LOOKS, POSES } from "./chars";
import { SewingStation } from "./set";

import { HIND as FONT } from "./font";
const ROLLS = ["#ef5b5b", "#2fb5a4", "#f6c445", "#6d7fe0", "#ee7fb4", "#68b95a", "#f08a3c", "#9b6bd1"];

const Title: React.FC<{ y: number; size: number; fill: string; stroke?: number; children: string }> = ({ y, size, fill, stroke = 0.17, children }) => (
  <text x={540} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * stroke} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.35))" }}>{children}</text>
);

/** the shop seen close: sign, chand-raat window, fabric shelves, fairy lights */
const Shop: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#f4d7a6" />
    <filter id="bgBlur"><feGaussianBlur stdDeviation="4" /></filter>
    <g filter="url(#bgBlur)" opacity={0.85}>
    {[[40, 720], [40, 930], [790, 720], [790, 930]].map(([x, y], k) => (
      <g key={k}>
        {Array.from({ length: 4 }, (_, i) => (
          <g key={i}>
            <rect x={x + i * 62} y={y - 150 + (i % 2) * 16} width={54} height={150 - (i % 2) * 16} rx={10} fill={ROLLS[(i + k * 2) % 8]} stroke={INK} strokeWidth={6} />
            <ellipse cx={x + i * 62 + 27} cy={y - 150 + (i % 2) * 16} rx={27} ry={10} fill={ROLLS[(i + k * 2) % 8]} stroke={INK} strokeWidth={5} />
            <rect x={x + i * 62 + 4} y={y - 110 + (i % 2) * 16} width={46} height={12} fill="#fff" opacity={0.35} />
          </g>
        ))}
        <rect x={x - 20} y={y} width={290} height={24} rx={8} fill="#a96a35" stroke={INK} strokeWidth={6} />
      </g>
    ))}
    <path d="M40 1040 H330" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    {["#4aa8dd", "#f6c445"].map((c, i) => (
      <g key={c} transform={`translate(${110 + i * 140} 1040)`}>
        <path d="M0 0 v20 l-30 20 h60 l-30 -20" fill="none" stroke={INK} strokeWidth={5} />
        <path d="M-32 40 L-52 92 L-32 100 L-38 180 H38 L32 100 L52 92 L32 40 Q0 60 -32 40Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      </g>
    ))}
    </g>
    <filter id="signBlur"><feGaussianBlur stdDeviation="3.2" /></filter>
    <g transform="translate(540 205) rotate(-1.5)" filter="url(#signBlur)">
      <path d="M-200 -110 L-160 -170 M200 -110 L160 -170" stroke={INK} strokeWidth={6} />
      <rect x={-380} y={-110} width={760} height={190} rx={22} fill="#7b4a26" stroke={INK} strokeWidth={9} />
      <rect x={-356} y={-88} width={712} height={146} rx={14} fill="none" stroke="#c99a5e" strokeWidth={5} />
      <text x={0} y={4} fontSize={92} fill="#f6d9a0" textAnchor="middle" fontFamily={FONT} fontWeight={700}>মামা টেইলার্স</text>
      <text x={0} y={52} fontSize={34} fill="#d8b27a" textAnchor="middle" fontFamily={FONT} fontWeight={700}>পাঞ্জাবি • ফ্রক • শার্ট • ঈদের অর্ডার</text>
    </g>
    <path d="M-20 330 Q270 400 540 340 T1100 330" fill="none" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 13 }, (_, i) => {
      const x = 20 + i * 86;
      const y = 340 + 40 * Math.sin((i / 12) * Math.PI * 2 + 0.6);
      return (
        <g key={i}>
          <circle cx={x} cy={y} r={30} fill={ROLLS[i % 8]} opacity={0.25} />
          <circle cx={x} cy={y} r={13} fill={ROLLS[i % 8]} stroke={INK} strokeWidth={4} />
        </g>
      );
    })}
    <defs>
      <radialGradient id="glow" cx={540} cy={820} r={520} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#fff3c4" stopOpacity={0.9} />
        <stop offset="1" stopColor="#fff3c4" stopOpacity={0} />
      </radialGradient>
      <linearGradient id="floorShade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1a0f08" stopOpacity={0} />
        <stop offset="1" stopColor="#1a0f08" stopOpacity={0.85} />
      </linearGradient>
      <radialGradient id="vig" cx={540} cy={900} r={1150} gradientUnits="userSpaceOnUse">
        <stop offset="0.6" stopColor="#000" stopOpacity={0} />
        <stop offset="1" stopColor="#000" stopOpacity={0.45} />
      </radialGradient>
    </defs>
    <circle cx={540} cy={820} r={520} fill="url(#glow)" />
  </g>
);

/** the new panjabi Mama holds up: its pocket has no bottom, and his finger comes through it */
const Panjabi: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) rotate(-6)`}>
    <path d="M-95 0 Q0 -22 95 0 L190 110 L150 160 L112 120 L118 470 L-118 470 L-112 120 L-150 160 L-190 110Z" fill="#17a3a0" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-36 -6 Q0 30 36 -6" fill="#0f7d7b" stroke={INK} strokeWidth={7} />
    <path d="M0 24 V230" stroke="#f6d34a" strokeWidth={12} strokeLinecap="round" />
    {[70, 120, 170].map((by) => <circle key={by} cx={0} cy={by} r={8} fill={INK} />)}
    {/* the pocket: three sewn sides, the bottom torn open */}
    <path d="M30 150 H122 V260" fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M30 150 V260" stroke={INK} strokeWidth={7} />
    <path d="M30 150 H122" stroke="#f6d34a" strokeWidth={9} strokeLinecap="round" />
    <path d="M36 164 H116 M36 164 V250 M116 164 V250" fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="7 6" />
    <path d="M30 260 l8 12 l8 -10 l10 14 l9 -12 l10 12 l9 -10 l10 12 l9 -10 l10 10 l9 -12" fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M52 272 q-6 22 4 34 M100 270 q8 18 -2 30" fill="none" stroke="#f6d34a" strokeWidth={4} strokeLinecap="round" />
    {/* Mama's finger poking out through the hole */}
    <g transform="translate(76 262) scale(1.35)">
      <rect x={-17} y={-10} width={34} height={86} rx={17} fill={LOOKS.mama.skin} stroke={INK} strokeWidth={7} />
      <path d="M-8 60 q8 8 16 0" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <path d="M-30 96 l-12 10 M30 96 l12 10 M0 102 v16" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>
    <path d="M-150 160 L-112 120" stroke={INK} strokeWidth={6} />
  </g>
);

const Cover: React.FC = () => {
  const s = 1.9;
  const feet = 1700;
  return (
    <AbsoluteFill style={{ background: "#f4d7a6" }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920">
        <Shop />
        <Char look={LOOKS.mama} x={640} y={feet} s={s} frame={30} seed={2} face="happy" mouth={0.85} tilt={4}
          pose={{ l: [-282, -455], le: [-210, -330], r: [-175, -300], re: [10, -250] }} />
        <SewingStation x={640} y={feet + 60} s={s} frame={0} />
        <Panjabi x={285} y={850} />
        <rect x={-20} y={1480} width={1120} height={500} fill="#2c6e7a" stroke={INK} strokeWidth={8} />
        {[1560, 1640, 1720, 1800].map((y) => <path key={y} d={`M-20 ${y} H1100`} stroke="#245b65" strokeWidth={6} />)}
        <rect y={1450} width={1080} height={470} fill="url(#floorShade)" />
        <rect width={1080} height={1920} fill="url(#vig)" />
        <defs>
          <linearGradient id="topShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#140b06" stopOpacity={0.82} />
            <stop offset="0.55" stopColor="#140b06" stopOpacity={0.45} />
            <stop offset="1" stopColor="#140b06" stopOpacity={0} />
          </linearGradient>
        </defs>
        <rect width={1080} height={820} fill="url(#topShade)" />
        <Title y={470} size={88} fill="#ffffff">দর্জি মামার অদ্ভুত</Title>
        <Title y={690} size={196} fill="#ffd62e" stroke={0.15}>ডেলিভারি!</Title>
        <g>
          <path d="M820 1720 L1000 1890 L900 1716Z" fill="#fffaf0" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <rect x={100} y={1480} width={880} height={250} rx={70} fill="#fffaf0" stroke={INK} strokeWidth={9} />
          <path d="M826 1724 L894 1720" stroke="#fffaf0" strokeWidth={14} />
          <text x={540} y={1580} fontSize={70} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>মামা, নতুন পাঞ্জাবির</text>
          <text x={540} y={1690} fontSize={96} fill="#e02f3c" textAnchor="middle" fontFamily={FONT} fontWeight={700}>পকেটের তলা কই?!</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// the same cover serves YouTube and Facebook
export const DorjiThumbYT: React.FC = () => <Cover />;
export const DorjiThumbFB: React.FC = () => <Cover />;
