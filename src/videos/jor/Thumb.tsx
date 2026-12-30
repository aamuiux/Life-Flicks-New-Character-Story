// Cover for "বাবার একশো তিন জ্বর": the opening scene close up. Baba under the quilts, the thermometer in his mouth,
// one finger up for his last words. Drawn for this size, not enlarged from the reel rig.
// Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { Will } from "./chars";

const W = 13, SKIN = "#d0935c", FACE = "M200 900 C196 690 340 590 540 590 S884 690 880 900 C878 1100 730 1226 540 1226 S202 1100 200 900Z";
const HAIR = "M196 884 C150 640 280 520 452 520 C500 452 640 436 712 498 C760 500 792 530 794 566 C894 640 916 770 884 884 C868 806 846 764 800 726 C640 676 440 676 280 726 C236 764 212 806 196 884Z";

const Eye: React.FC<{ d: number }> = ({ d }) => (
  <g transform={`translate(${540 + d * 138} 912)`} strokeLinecap="round" strokeLinejoin="round">
    <clipPath id={`je${d}`}><circle r={92} /></clipPath>
    <circle r={92} fill="#fff" />
    <g clipPath={`url(#je${d})`}>
      <circle cx={d * -8} cy={16} r={60} fill="url(#jiris)" stroke="#3a1c10" strokeWidth={9} /><circle cx={d * -8} cy={16} r={34} fill="#17101a" />
      <circle cx={d * -8 - 22} cy={-8} r={20} fill="#fff" /><circle cx={d * -8 + 24} cy={38} r={10} fill="#fff" />
      <path d="M-92 62 Q0 34 92 62 V110 H-92Z" fill="#bfe4f7" opacity={0.85} />
      {/* the lid droops towards the temple */}
      <g transform={`rotate(${d * 17})`}><rect x={-140} y={-190} width={280} height={148} fill="#bd7f4b" /><path d="M-140 -42 H140" stroke={INK} strokeWidth={15} /></g>
    </g>
    <circle r={92} fill="none" stroke={INK} strokeWidth={W} />
    <path transform={`scale(${d} 1)`} d="M-86 -150 Q-20 -152 92 -92" fill="none" stroke="#2a1a22" strokeWidth={30} />
    <path d={`M${-62} 112 Q0 138 62 112`} fill="none" stroke="#a5683a" strokeWidth={8} />
  </g>
);

/** one silhouette: ink first, then skin, so there are no seams */
const Limb: React.FC<{ parts: [string, number][] }> = ({ parts }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round">{parts.map(([d, w]) => <path key={d} d={d} stroke={INK} strokeWidth={w + 2 * W} />)}{parts.map(([d, w]) => <path key={d} d={d} stroke={SKIN} strokeWidth={w} />)}</g>;

export const JorThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#4a2f9c" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="jwall" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#2a1a66" /><stop offset="0.35" stopColor="#6a4fd0" /></linearGradient>
        <linearGradient id="jwood" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#d99a55" /><stop offset="1" stopColor="#a86630" /></linearGradient>
        <radialGradient id="jskin" cx={520} cy={860} r={420} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#dfa56d" /><stop offset="0.65" stopColor={SKIN} /><stop offset="1" stopColor="#b57743" /></radialGradient>
        <radialGradient id="jiris" cx="0.5" cy="0.62" r="0.6"><stop offset="0.3" stopColor="#c9762f" /><stop offset="1" stopColor="#5a2b14" /></radialGradient>
        <radialGradient id="jhot"><stop offset="0" stopColor="#f0483f" stopOpacity={0.62} /><stop offset="1" stopColor="#f0483f" stopOpacity={0} /></radialGradient>
        <radialGradient id="jnose" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#ff9a8a" /><stop offset="1" stopColor="#dc3f3c" /></radialGradient>
        <linearGradient id="jblue" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#5aa5ec" /><stop offset="1" stopColor="#2f74c4" /></linearGradient>
        <linearGradient id="jyel" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#ffca45" /><stop offset="1" stopColor="#f09a1c" /></linearGradient>
        <linearGradient id="jred" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#ee6673" /><stop offset="1" stopColor="#b93550" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#jwall)" />
      <g stroke={INK} strokeWidth={W} strokeLinejoin="round">
        <path d="M-20 780 Q540 330 1100 780 V1500 H-20Z" fill="#8a4f24" /><path d="M40 850 Q540 440 1040 850 V1500 H40Z" fill="url(#jwood)" />
        <path d="M-30 1330 Q-10 800 150 760 Q540 690 930 760 Q1090 800 1110 1330Z" fill="#fff" />
      </g>
      <path d="M1010 1240 Q1030 1130 1016 1060" stroke="#cfd8ea" strokeWidth={14} strokeLinecap="round" fill="none" />
      {/* head */}
      <g stroke={INK} strokeWidth={W} strokeLinejoin="round">
        {[-1, 1].map((d) => <g key={d}><circle cx={540 + d * 346} cy={930} r={62} fill={SKIN} /><path d={`M${540 + d * 362} 900 q${d * 22} 30 ${d * -8} 56`} fill="none" stroke="#a5683a" strokeWidth={9} strokeLinecap="round" /></g>)}
        <path d={FACE} fill="url(#jskin)" />
        <path d={HAIR} fill="#2b2733" />
      </g>
      <path d="M330 610 Q390 560 470 560 M560 520 Q630 490 690 530" stroke="#5a5468" strokeWidth={14} strokeLinecap="round" fill="none" />
      {[320, 760].map((x) => <circle key={x} cx={x} cy={1056} r={120} fill="url(#jhot)" />)}
      <Eye d={-1} /><Eye d={1} />
      {/* wet strip on the forehead */}
      <g transform="rotate(-3 540 700)" strokeLinejoin="round"><path d="M344 654 Q540 622 736 654 L744 756 Q540 726 336 756Z" fill="#f4fbff" stroke={INK} strokeWidth={W} /><path d="M372 688 Q540 662 708 688 M372 716 Q540 690 708 716" stroke="#8fcbea" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
      {[[262, 800, 1], [246, 1000, 0.72]].map(([x, y, s]) => <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -46 Q34 4 0 32 Q-34 4 0 -46Z" fill="#6cc6f2" stroke={INK} strokeWidth={10} strokeLinejoin="round" />)}
      {/* open, wailing mouth with the thermometer in it */}
      <path d="M432 1176 Q446 1106 540 1106 T648 1176 Q600 1152 540 1152 T432 1176Z" fill="#6d1f26" stroke={INK} strokeWidth={W} strokeLinejoin="round" />
      <g transform="translate(560 1140) rotate(-21)" stroke={INK} strokeLinejoin="round" strokeLinecap="round">
        <path d="M0 -20 H50 Q70 -40 96 -40 H452 Q492 -40 492 0 T452 40 H96 Q70 40 50 20 H0Z" fill="#f3fbff" strokeWidth={W} />
        <path d="M10 0 H52" stroke="#e02b3a" strokeWidth={22} /><path d="M52 4 H372" stroke="#e02b3a" strokeWidth={17} />
        {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${120 + i * 32} -30 v${i % 5 ? 14 : 24}`} strokeWidth={6} />)}
        <path d="M106 26 H446" stroke="#c4dcea" strokeWidth={8} />
      </g>
      <path d="M540 1062 C486 1020 420 1036 372 1124 C430 1110 492 1140 540 1104 C588 1140 650 1110 708 1124 C660 1036 594 1020 540 1062Z" fill="#2b2733" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <ellipse cx={540} cy={1030} rx={50} ry={42} fill="url(#jnose)" stroke={INK} strokeWidth={W} /><ellipse cx={522} cy={1014} rx={13} ry={9} fill="#fff" opacity={0.8} />
      {/* the reading */}
      <g transform="translate(936 806) rotate(7) scale(0.86)" stroke={INK} strokeLinejoin="round"><path d="M-34 60 L-26 134 L22 60Z" fill="#e02b3a" strokeWidth={W} /><rect x={-150} y={-84} width={300} height={152} rx={36} fill="#e02b3a" strokeWidth={W} /><text y={38} fontSize={138} fill="#fff" stroke="none" textAnchor="middle" fontFamily={FONT} fontWeight={700}>১০৩</text></g>
      {/* last words: one finger up, out of the quilt */}
      <Limb parts={[["M150 1420 L146 1240", 92], ["M126 1150 H166", 118], ["M112 1130 V962", 50]]} />
      <g fill="none" strokeLinecap="round" stroke={INK} strokeWidth={9}><path d="M146 1096 V1140 M184 1100 V1142" /></g>
      <g fill="none" strokeLinecap="round"><path d="M88 1172 Q130 1140 176 1160" stroke={INK} strokeWidth={62} /><path d="M88 1172 Q130 1140 176 1160" stroke={SKIN} strokeWidth={42} /></g>
      {/* quilts up to the chin */}
      <g stroke={INK} strokeWidth={W} strokeLinejoin="round">
        <path d="M-20 1300 Q540 1150 1100 1300 V1500 H-20Z" fill="url(#jblue)" /><path d="M-20 1392 Q540 1250 1100 1392 V1600 H-20Z" fill="url(#jyel)" /><path d="M-20 1490 Q540 1356 1100 1490 V1980 H-20Z" fill="url(#jred)" />
      </g>
      <path d="M-20 1340 Q540 1196 1100 1340" stroke="#d3e9ff" strokeWidth={14} fill="none" /><path d="M-20 1434 Q540 1296 1100 1434" stroke="#fff0b8" strokeWidth={14} fill="none" /><path d="M-20 1530 Q540 1400 1100 1530" stroke="#ffd45e" strokeWidth={12} fill="none" strokeDasharray="34 18" />
      {[[90, 1640], [250, 1790], [830, 1790], [990, 1640], [540, 1850], [90, 1880], [990, 1880]].map(([x, y]) => <path key={`${x}${y}`} transform={`translate(${x} ${y})`} d="M0 -32 L26 0 L0 32 L-26 0Z" fill="#ffd45e" opacity={0.85} />)}
      {/* the will: a holed umbrella, the remote, a shoe */}
      <ellipse cx={575} cy={1612} rx={190} ry={26} fill="#5e1226" opacity={0.3} />
      <Will at={[575, 1478]} s={1.42} r={-7} title={false} />
      <text x={540} y={440} fontSize={140} fill="#fff" stroke="#170d3c" strokeWidth={28} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(23,13,60,0.55))" }}>আমি <tspan fill="#ffe03a">উইল</tspan> লিখব!</text>
    </svg>
  </AbsoluteFill>
);
