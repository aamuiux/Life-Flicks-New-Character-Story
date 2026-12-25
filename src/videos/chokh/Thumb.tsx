// Cover for "মায়ের চোখের ভাষা" (user's idea, 2026-12-25): Ma's two huge eyes fill the picture, মিতু's hand sneaks towards the
// biscuits under them, and the only text is Ma's silent line. No title, round pictures or ribbon.
// Drawn for this size: enlarging the small reel character gave ugly thick lines (the user rejected that version).
// Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";

const SKIN = "#e0a873", SHADE = "#c98a58", W = 13;
const FACE = "M-70 1500 C-70 720 190 566 540 566 S1150 720 1150 1500Z";

/** d = -1 left, 1 right; looks down at the hand */
const Eye: React.FC<{ d: number }> = ({ d }) => {
  const x = 540 + d * 246, R = 212, ix = 14, iy = 74;
  return (
    <g transform={`translate(${x} 930)`} strokeLinecap="round" strokeLinejoin="round">
      <ellipse cy={10} rx={R + 30} ry={R + 26} fill={SHADE} opacity={0.22} />
      {/* lashes on the outer corner */}
      {[[-40, 44], [-24, 52], [-8, 46]].map(([a, l]) => { const q = ((d > 0 ? a : 180 - a) * Math.PI) / 180, c = Math.cos(q), s = Math.sin(q); return <path key={a} d={`M${c * R} ${s * R} Q${c * (R + l * 0.6) + d * 4} ${s * (R + l * 0.6) + 6} ${c * (R + l) + d * 6} ${s * (R + l) - 16}`} stroke={INK} strokeWidth={17} fill="none" />; })}
      <clipPath id={`eye${d}`}><circle r={R} /></clipPath>
      <circle r={R} fill="url(#white)" />
      <g clipPath={`url(#eye${d})`}>
        <g transform={`translate(${ix} ${iy})`}>
          <circle r={128} fill="url(#iris)" stroke="#3a1c10" strokeWidth={12} />
          {Array.from({ length: 28 }, (_, i) => <path key={i} transform={`rotate(${i * 12.86})`} d="M0 -72 V-112" stroke={i % 2 ? "#e39a4c" : "#6b3517"} strokeWidth={6} opacity={0.55} />)}
          <circle r={66} fill="#17101a" />
          <circle cx={-46} cy={-52} r={36} fill="#fff" /><circle cx={50} cy={46} r={16} fill="#fff" opacity={0.85} />
        </g>
        {/* the stern upper lid, lower towards the nose, and its shadow on the eye */}
        <g transform={`rotate(${d * -13})`}><rect x={-300} y={-330} width={600} height={236} fill="#3a1c30" opacity={0.18} /><rect x={-300} y={-360} width={600} height={242} fill="#d1965f" /><path d="M-300 -118 H300" stroke={INK} strokeWidth={22} /></g>
      </g>
      <circle r={R} fill="none" stroke={INK} strokeWidth={W + 3} />
      {/* brow: thick at the nose, thin at the temple */}
      <path transform={`scale(${d} 1)`} d="M-172 -204 Q-178 -240 -142 -250 Q10 -312 132 -262 Q30 -276 -116 -202 Q-154 -180 -172 -204Z" fill="#2a1a22" stroke="#2a1a22" strokeWidth={10} />
    </g>
  );
};

const Cookie: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => {
  const n = 18, R = 86;
  const edge = Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.2832, b = ((i + 1) / n) * 6.2832, m = (a + b) / 2; return `${i ? "" : `M${R} 0`} Q${Math.cos(m) * (R + 17)} ${Math.sin(m) * (R + 17)} ${Math.cos(b) * R} ${Math.sin(b) * R}`; }).join(" ") + "Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinejoin="round">
      <path d={edge} fill="url(#cookie)" stroke={INK} strokeWidth={W - 2} />
      <circle r={62} fill="none" stroke="#b8732c" strokeWidth={5} opacity={0.75} />
      {[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 36} cy={Math.sin((a * Math.PI) / 180) * 36} r={7} fill="#8f5420" />)}<circle r={7} fill="#8f5420" />
      <path transform={`rotate(${-r})`} d="M-58 -40 Q-40 -66 -8 -71" stroke="#fff3cf" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.9} />
    </g>
  );
};

/** one silhouette: every part is stroked in ink first, then in skin, so there are no seams */
const PARTS: [string, number][] = [
  ["M1240 1628 L884 1512", 118], ["M884 1512 L800 1488", 156],
  ["M786 1444 Q716 1408 640 1424", 52], ["M770 1480 Q690 1462 604 1482", 54], ["M776 1520 Q700 1520 624 1540", 51], ["M800 1550 Q742 1566 684 1588", 45],
  ["M850 1446 Q800 1392 748 1362", 54],
];
const ChildHand: React.FC = () => (
  <g fill="none" strokeLinecap="round">
    <g opacity={0.22} transform="translate(-4 34)">{PARTS.map(([d, w]) => <path key={d} d={d} stroke="#06343a" strokeWidth={w + 14} />)}</g>
    {PARTS.map(([d, w]) => <path key={d} d={d} stroke={INK} strokeWidth={w + 2 * W} />)}
    {PARTS.map(([d, w]) => <path key={d} d={d} stroke="#eab685" strokeWidth={w} />)}
    {[[634, 1422, -8], [597, 1482, 8], [618, 1541, 14], [680, 1589, 20]].map(([x, y, r]) => <ellipse key={y} cx={x} cy={y} rx={14} ry={11} transform={`rotate(${r} ${x} ${y})`} fill="#ffd9cf" stroke="#c9855c" strokeWidth={4} />)}
    {[[776, 1468, 812, 1476], [780, 1503, 818, 1508], [796, 1536, 830, 1538]].map(([a, b, c, e]) => <path key={b} d={`M${a} ${b} L${c} ${e}`} stroke="#c9855c" strokeWidth={7} />)}
    {/* sleeve of her orange dress */}
    <g strokeLinejoin="round"><path d="M968 1438 L1200 1500 V1760 L918 1622 Q908 1524 968 1438Z" fill="#ff7f5c" stroke={INK} strokeWidth={W} /><path d="M1000 1452 Q944 1530 952 1634" stroke="#ffd45e" strokeWidth={26} /></g>
  </g>
);

export const ChokhThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#c22f6c" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="hood" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#7d1650" /><stop offset="0.22" stopColor="#b92668" /><stop offset="0.5" stopColor="#e0447f" /></linearGradient>
        <radialGradient id="skin" cx={540} cy={1010} r={760} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ecb986" /><stop offset="0.6" stopColor={SKIN} /><stop offset="1" stopColor="#c98a58" /></radialGradient>
        <radialGradient id="white" cx="0.5" cy="0.6" r="0.6"><stop offset="0.6" stopColor="#fff" /><stop offset="1" stopColor="#d9e2f0" /></radialGradient>
        <radialGradient id="iris" cx="0.5" cy="0.62" r="0.6"><stop offset="0.3" stopColor="#c9762f" /><stop offset="0.75" stopColor="#8a4a20" /><stop offset="1" stopColor="#5a2b14" /></radialGradient>
        <radialGradient id="cookie" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#ffd88f" /><stop offset="0.6" stopColor="#eeb159" /><stop offset="1" stopColor="#cf8635" /></radialGradient>
        <radialGradient id="blush"><stop offset="0" stopColor="#f0605f" stopOpacity={0.6} /><stop offset="1" stopColor="#f0605f" stopOpacity={0} /></radialGradient>
        <linearGradient id="cloth" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#22b3b0" /><stop offset="1" stopColor="#0c6f7c" /></linearGradient>
        <clipPath id="face"><path d={FACE} /></clipPath>
      </defs>
      {/* the anchal over her head */}
      <rect width={1080} height={1920} fill="url(#hood)" />
      {[[-40, 520, 300, 60], [150, 480, 420, -40], [930, 480, 660, -40], [1120, 520, 780, 60]].map(([a, b, c, e]) => <path key={a} d={`M${a} ${b} Q${(a + c) / 2} ${(b + e) / 2 - 60} ${c} ${e}`} stroke="#8f1b57" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.45} />)}
      {/* gold border, then the face */}
      <path d={FACE} fill="none" stroke={INK} strokeWidth={150} /><path d={FACE} fill="none" stroke="#ffc93c" strokeWidth={124} /><path d={FACE} fill="none" stroke="#e0951f" strokeWidth={104} /><path d={FACE} fill="none" stroke="#ffd95e" strokeWidth={92} />
      <path d="M-104 1500 C-104 696 176 530 540 530 S1184 696 1184 1500" fill="none" stroke="#d2286a" strokeWidth={20} strokeDasharray="1 44" strokeLinecap="round" />
      <path d={FACE} fill="url(#skin)" stroke={INK} strokeWidth={W} />
      <g clipPath="url(#face)"><path d={FACE} fill="none" stroke="#7a3f2a" strokeWidth={64} opacity={0.22} /></g>
      {[120, 960].map((x) => <circle key={x} cx={x} cy={1232} r={140} fill="url(#blush)" />)}
      <Eye d={-1} /><Eye d={1} />
      <path d="M506 1150 Q540 1180 574 1150" stroke="#a9683c" strokeWidth={12} strokeLinecap="round" fill="none" />
      {/* the sweet smile that never moves */}
      <path d="M404 1206 Q540 1348 676 1206 Q540 1262 404 1206Z" fill="#d8365a" stroke={INK} strokeWidth={W} strokeLinejoin="round" />
      <path d="M382 1212 Q388 1190 408 1186 M698 1212 Q692 1190 672 1186" stroke="#a9683c" strokeWidth={10} strokeLinecap="round" fill="none" />
      {/* the table */}
      <g transform="translate(0 -26)">
      <path d="M-20 1396 H1100 V1980 H-20Z" fill="url(#cloth)" stroke={INK} strokeWidth={W} /><path d="M-20 1420 H1100" stroke="#fff" strokeWidth={14} opacity={0.85} strokeDasharray="34 18" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`translate(${70 + (i % 5) * 235 + (i > 4 ? 118 : 0)} ${i > 4 ? 1850 : 1735})`} d="M0 -20 L18 0 L0 20 L-18 0Z" fill="#7fe0d8" opacity={0.5} />)}
      <ellipse cx={330} cy={1610} rx={318} ry={58} fill="#06343a" opacity={0.3} />
      <ellipse cx={330} cy={1574} rx={308} ry={62} fill="#fff" stroke={INK} strokeWidth={W} /><ellipse cx={330} cy={1566} rx={240} ry={38} fill="#d4e6f2" /><path d="M58 1586 Q330 1660 602 1586" stroke="#ff8fb3" strokeWidth={9} fill="none" />
      <Cookie x={168} y={1500} r={8} /><Cookie x={494} y={1502} r={-14} /><Cookie x={332} y={1512} r={20} /><Cookie x={248} y={1390} r={-8} /><Cookie x={418} y={1392} r={12} />
      <ChildHand /></g>
      <text x={540} y={438} fontSize={160} fill="#fff" stroke="#2b0a24" strokeWidth={26} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(43,10,36,0.55))" }}>হাত দিয়েই <tspan fill="#ffe03a">দেখ?</tspan></text>
    </svg>
  </AbsoluteFill>
);
