// Three cover options, all centred inside the 1080x1350 middle crop (y 285..1635).
// A: the video's opening title card. B: one huge picture, like the Dorji cover. C: then/now split, like the Nuru cover.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { Sunburst } from "../dorji/set";
import { School, Slate, Ward } from "./set";
import { Avatar, CAST } from "./Video";

const T: React.FC<{ x?: number; y: number; size: number; fill: string; stroke?: number; children: string }> = ({ x = 540, y, size, fill, stroke = 0.17, children }) => (
  <text x={x} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * stroke} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.35))" }}>{children}</text>
);
const Sticker: React.FC<{ y: number; s?: number }> = ({ y, s = 1 }) => (
  <g transform={`translate(540 ${y}) rotate(-5) scale(${s})`}>
    <rect x={-235} y={-112} width={470} height={204} rx={36} fill="#e02f3c" stroke={INK} strokeWidth={11} style={{ filter: "drop-shadow(0 14px 0 rgba(0,0,0,0.35))" }} />
    <text x={0} y={14} fontSize={140} fill="#fff" textAnchor="middle" fontFamily={FONT} fontWeight={700}>অদ্ভুত</text>
    <path d="M268 -70 l60 -22 M274 -8 l64 4 M266 54 l56 24 M-268 -70 l-60 -22 M-274 -8 l-64 4 M-266 54 l-56 24" stroke="#ffd62e" strokeWidth={15} strokeLinecap="round" />
  </g>
);
const Bubble: React.FC<{ y: number; a: string; b: string }> = ({ y, a, b }) => (
  <g>
    <rect x={95} y={y} width={890} height={230} rx={70} fill="#fffaf0" stroke={INK} strokeWidth={9} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.3))" }} />
    <text x={540} y={y + 90} fontSize={66} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>{a}</text>
    <text x={540} y={y + 188} fontSize={86} fill="#e02f3c" textAnchor="middle" fontFamily={FONT} fontWeight={700}>{b}</text>
  </g>
);
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: "#241a14" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <filter id="blur"><feGaussianBlur stdDeviation="10" /></filter>
        <radialGradient id="vig" cx={540} cy={960} r={1150} gradientUnits="userSpaceOnUse">
          <stop offset="0.5" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.6} />
        </radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);

export const BondhuThumbA: React.FC = () => (
  <Svg>
    <g filter="url(#blur)"><Ward frame={20} /></g>
    <rect width={1080} height={1920} fill="#0a1020" opacity={0.48} />
    <rect width={1080} height={1920} fill="url(#vig)" />
    <T y={470} size={106} fill="#fff">বন্ধুকে দেওয়া এক</T>
    <Sticker y={648} />
    <T y={975} size={250} fill="#ffd62e" stroke={0.13}>স্বীকৃতি!</T>
    <Avatar id="aU" x={305} y={1180} r={170} look={CAST.uncle} face="happy" bg="#fff1c2" />
    <Avatar id="aF" x={775} y={1180} r={170} look={CAST.friend} face="happy" bg="#fff1c2" />
    <text x={540} y={1222} fontSize={120} textAnchor="middle">🤝</text>
    <Bubble y={1395} a="তিন রাত বাড়ি যাননি…" b="অথচ উনি ভাইও না!" />
  </Svg>
);

export const BondhuThumbB: React.FC = () => (
  <Svg>
    <Sunburst a="#f5a93a" b="#ffc65c" frame={0} cy={1080} />
    <circle cx={540} cy={1100} r={430} fill="#fff3c8" opacity={0.6} />
    <Char look={CAST.uncle} x={350} y={1760} s={1.35} frame={20} seed={2} face="happy" gaze={1} tilt={7} pose={{ l: [-112, -170], r: [150, -330], re: [150, -250] }} />
    <Char look={CAST.friend} x={730} y={1760} s={1.35} frame={20} seed={3} face="happy" gaze={-1} tilt={-7} pose={{ l: [-150, -330], le: [-150, -250], r: [112, -170] }} />
    <rect width={1080} height={1920} fill="url(#vig)" />
    <T y={440} size={100} fill="#fff">বন্ধুকে দেওয়া এক</T>
    <Sticker y={578} s={0.82} />
    <T y={895} size={220} fill="#ffd62e" stroke={0.15}>স্বীকৃতি!</T>
    <Bubble y={1400} a="ভাই না, রক্তের কেউ না…" b="তবু ৩ রাত পাশে!" />
  </Svg>
);

const Tag: React.FC<{ x: number; y: number; bg: string; children: string }> = ({ x, y, bg, children }) => (
  <g>
    <rect x={x - 85} y={y - 52} width={170} height={96} rx={24} fill={bg} stroke={INK} strokeWidth={8} />
    <text x={x} y={y + 17} fontSize={60} fill="#fff" textAnchor="middle" fontFamily={FONT} fontWeight={700}>{children}</text>
  </g>
);

export const BondhuThumbC: React.FC = () => (
  <Svg>
    <clipPath id="top"><path d="M0 0 H1080 V1085 L0 1145 Z" /></clipPath>
    <clipPath id="bot"><path d="M0 1145 L1080 1085 V1920 H0 Z" /></clipPath>
    <g clipPath="url(#top)">
      <g filter="url(#blur)"><School frame={20} /></g>
      <rect width={1080} height={1145} fill="#3a2410" opacity={0.28} />
      <Char look={CAST.kidUncle} x={405} y={1190} s={0.82} frame={20} seed={1} face="happy" gaze={1} />
      <Char look={CAST.kidFriend} x={675} y={1190} s={0.82} frame={20} seed={2} face="happy" gaze={-1} />
      <g transform="translate(540 975) scale(0.75)"><Slate x={0} y={0} doodle={0} /><text x={0} y={22} fontSize={66} fill="#f2f0e6" textAnchor="middle" fontFamily={FONT} fontWeight={700}>বন্ধু</text></g>
    </g>
    <g clipPath="url(#bot)">
      <g transform="translate(0 420)"><g filter="url(#blur)"><Ward frame={20} /></g></g>
      <Char look={CAST.uncle} x={380} y={1850} s={1} frame={20} seed={2} face="happy" gaze={1} tilt={6} pose={{ l: [-112, -170], r: [150, -330], re: [150, -250] }} />
      <Char look={CAST.friend} x={700} y={1850} s={1} frame={20} seed={3} face="happy" gaze={-1} tilt={-6} pose={{ l: [-150, -330], le: [-150, -250], r: [112, -170] }} />
    </g>
    <path d="M-10 1145 L1090 1085" stroke="#fffdf6" strokeWidth={16} />
    <rect width={1080} height={1920} fill="url(#vig)" />
    <T y={405} size={96} fill="#fff">বন্ধুকে দেওয়া এক</T>
    <T y={575} size={142} fill="#ffd62e">অদ্ভুত স্বীকৃতি!</T>
    <Tag x={180} y={760} bg="#3d5a8a">তখন</Tag>
    <Tag x={900} y={1250} bg="#c4682f">এখন</Tag>
    <g transform="translate(540 1112) rotate(-3)">
      <rect x={-300} y={-90} width={600} height={172} rx={34} fill="#ffd13a" stroke={INK} strokeWidth={10} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.35))" }} />
      <text x={0} y={30} fontSize={104} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>৫০ বছর পর</text>
    </g>
  </Svg>
);
