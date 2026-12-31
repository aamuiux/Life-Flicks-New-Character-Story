// Cover for "আপন ভেবে বললাম": the fox close up, whispering to the hen, in the walled yard of the opening at night.
// Faces only, no hands. Drawn for this size, not enlarged from the reel rig.
// Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";

const W = 13;
const HEAD = "M0 -300 C170 -306 312 -226 346 -70 Q400 0 486 48 Q396 136 306 160 C224 284 112 350 0 354 C-112 350 -224 284 -306 160 Q-396 136 -486 48 Q-400 0 -346 -70 C-312 -226 -170 -306 0 -300Z";
const MUZZLE = "M0 40 C70 -10 150 74 262 52 Q380 40 486 48 Q396 136 306 160 C224 284 112 350 0 354 C-112 350 -224 284 -306 160 Q-396 136 -486 48 Q-380 40 -262 52 C-150 74 -70 -10 0 40Z";

const FoxEye: React.FC<{ d: number }> = ({ d }) => (
  <g transform={`translate(${d * 160} -52)`} strokeLinejoin="round" strokeLinecap="round">
    <clipPath id={`ae${d}`}><circle r={96} /></clipPath>
    <circle r={96} fill="#fffdf2" />
    <g clipPath={`url(#ae${d})`}>
      <circle cx={-30} cy={26} r={62} fill="url(#airis)" stroke="#5a2f08" strokeWidth={9} /><ellipse cx={-34} cy={28} rx={21} ry={44} fill="#17101a" />
      <circle cx={-52} cy={4} r={17} fill="#fff" /><circle cx={-8} cy={50} r={9} fill="#fff" />
      <g transform={`rotate(${d * -15})`}><rect x={-150} y={-190} width={300} height={166} fill="#c9581a" /><path d="M-150 -24 H150" stroke={INK} strokeWidth={17} /></g>
    </g>
    <circle r={96} fill="none" stroke={INK} strokeWidth={W} />
    <path d={d < 0 ? "M-118 -152 Q-20 -152 82 -86" : "M118 -170 Q20 -160 -82 -86"} fill="none" stroke="#3a1a10" strokeWidth={32} />
  </g>
);

const Lit: React.FC<{ x: number; on?: boolean }> = ({ x, on = true }) => (
  <g transform={`translate(${x} 640)`} stroke={INK} strokeWidth={9} strokeLinejoin="round">
    {on && <circle cy={70} r={190} fill="url(#aglow)" stroke="none" />}
    <rect x={-92} y={0} width={184} height={190} fill="#a58c8e" /><path d="M-138 16 Q-60 -110 0 -140 Q60 -110 138 16Z" fill="#76603f" /><path d="M-36 190 V104 Q0 50 36 104 V190Z" fill={on ? "#ffd75a" : "#1a1c4c"} />
  </g>
);

export const AponThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#1b2060" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="asky" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#141848" /><stop offset="0.5" stopColor="#33409c" /></linearGradient>
        <radialGradient id="aglow"><stop offset="0" stopColor="#ffd75a" stopOpacity={0.6} /><stop offset="1" stopColor="#ffd75a" stopOpacity={0} /></radialGradient>
        <radialGradient id="aback"><stop offset="0" stopColor="#8a6cff" stopOpacity={0.75} /><stop offset="1" stopColor="#8a6cff" stopOpacity={0} /></radialGradient>
        <radialGradient id="afur" cx={0} cy={-90} r={440} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ff9a3c" /><stop offset="0.65" stopColor="#f47a20" /><stop offset="1" stopColor="#d25c14" /></radialGradient>
        <linearGradient id="amuz" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#f0dcc4" /></linearGradient>
        <radialGradient id="airis" cx="0.5" cy="0.65" r="0.6"><stop offset="0.25" stopColor="#ffd84a" /><stop offset="1" stopColor="#d98a10" /></radialGradient>
        <linearGradient id="ashawl" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#a02a5c" /><stop offset="1" stopColor="#6a1a40" /></linearGradient>
        <radialGradient id="ahen" cx="0.42" cy="0.35" r="0.75"><stop offset="0" stopColor="#f08a4a" /><stop offset="0.7" stopColor="#dd6530" /><stop offset="1" stopColor="#b84a20" /></radialGradient>
        <linearGradient id="acomb" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#ff5a5a" /><stop offset="1" stopColor="#d42434" /></linearGradient>
        <linearGradient id="abeak" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#ffd658" /><stop offset="1" stopColor="#f29a1c" /></linearGradient>
      </defs>
      {/* the opening yard: night, walls, one lamp already out */}
      <rect width={1080} height={1920} fill="url(#asky)" />
      {[[90, 130], [330, 210], [620, 90], [960, 250], [470, 250], [820, 160], [180, 270]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={6} fill="#fff" />)}
      <path d="M-20 620 Q60 480 160 580 Q260 440 380 570 Q500 450 600 570 Q720 440 830 570 Q940 460 1100 610 V900 H-20Z" fill="#171c55" />
      <rect y={560} width={1080} height={1400} fill="#6b3f58" stroke={INK} strokeWidth={9} /><rect x={-20} y={540} width={1120} height={40} fill="#c47a62" stroke={INK} strokeWidth={9} />
      <g stroke="#4c2a42" strokeWidth={7} fill="none">{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M0 ${640 + i * 56} H1080 ${Array.from({ length: 7 }, (_, j) => `M${(i % 2 ? 80 : 0) + j * 160} ${640 + i * 56} v56`).join(" ")}`} />)}</g>
      <circle cx={610} cy={960} r={640} fill="url(#aback)" />
      <Lit x={110} /><Lit x={985} on={false} />

      {/* fox */}
      <g stroke={INK} strokeWidth={W} strokeLinejoin="round">
        <path d="M250 1960 Q270 1400 480 1300 Q640 1250 800 1300 Q1040 1390 1110 1960Z" fill="url(#ashawl)" />
        <path d="M500 1290 Q650 1420 790 1290 L700 1960 H590Z" fill="url(#amuz)" />
        <path d="M790 1286 Q800 1560 640 1960" fill="none" stroke="#ffcf45" strokeWidth={34} /><path d="M812 1292 Q824 1560 666 1960 M768 1284 Q776 1560 614 1960" fill="none" strokeWidth={9} />
      </g>
      <g transform="translate(618 1008) rotate(-8) scale(0.94)" strokeLinejoin="round" strokeLinecap="round">
        {[-1, 1].map((d) => (
          <g key={d} transform={`scale(${d} 1)`} stroke={INK} strokeWidth={W}>
            <path d="M84 -270 Q170 -420 300 -486 Q376 -330 338 -90Z" fill="url(#afur)" /><path d="M172 -262 Q220 -350 286 -392 Q322 -290 300 -160Z" fill="#ffd9b0" stroke="none" />
            <path d="M206 -424 Q250 -462 300 -486 Q328 -428 340 -366 Q270 -376 206 -424Z" fill="#3a2230" />
          </g>
        ))}
        <path d={HEAD} fill="url(#afur)" stroke={INK} strokeWidth={W} /><path d={MUZZLE} fill="url(#amuz)" /><path d={HEAD} fill="none" stroke={INK} strokeWidth={W} />
        <path d="M-90 -262 Q0 -284 90 -262" stroke="#ffc07a" strokeWidth={14} fill="none" opacity={0.8} />
        <FoxEye d={-1} /><FoxEye d={1} />
        {/* smirk, higher on the hen's side, with fangs */}
        <path d="M-226 158 Q-150 244 -10 232 Q110 226 196 146 Q176 282 20 306 Q-150 316 -226 158Z" fill="#701c2c" stroke={INK} strokeWidth={W} />
        <path d="M-120 222 l24 54 l26 -45Z M84 217 l26 47 l20 -61Z" fill="#fff" stroke={INK} strokeWidth={8} /><path d="M-70 296 Q10 246 96 286 Q60 304 20 306 Q-26 310 -70 296Z" fill="#ee6673" />
        <path d="M-250 138 Q-226 142 -214 170 M184 166 Q196 138 222 128" stroke={INK} strokeWidth={W} fill="none" />
        <path d="M0 130 V228" stroke={INK} strokeWidth={W} />
        <path d="M-66 74 Q0 40 66 74 Q58 134 0 144 Q-58 134 -66 74Z" fill="#2a1c26" stroke={INK} strokeWidth={W} /><ellipse cx={-20} cy={78} rx={19} ry={9} fill="#fff" opacity={0.75} />
        {[-1, 1].map((d) => <g key={d} fill="#c9a98c">{[[196, 118], [236, 96], [232, 142]].map(([x, y]) => <circle key={x + y} cx={d * x + (d < 0 ? -34 : 24)} cy={y - 12} r={7} />)}</g>)}
      </g>

      {/* hen: she has just heard it */}
      <g transform="translate(222 1396) rotate(-5) scale(1.06)" strokeLinejoin="round" strokeLinecap="round" stroke={INK} strokeWidth={W}>
        <path d="M-230 620 Q-250 250 -120 130 H124 Q250 260 240 620Z" fill="url(#ahen)" />
        <path d="M-84 -166 C-150 -230 -112 -306 -44 -272 C-40 -352 62 -352 64 -272 C130 -300 156 -218 88 -160Z" fill="url(#acomb)" />
        <path d="M0 -196 C120 -196 182 -106 180 2 C180 110 156 160 140 190 H-140 C-156 160 -180 110 -180 2 C-182 -106 -120 -196 0 -196Z" fill="url(#ahen)" />
        {[-1, 1].map((d) => <circle key={d} cx={d * 128} cy={66} r={32} fill="#ff5a4a" opacity={0.45} stroke="none" />)}
        {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 76} -36)`}><circle r={70} fill="#fff" /><circle cx={18} cy={-14} r={27} fill="#17101a" stroke="none" /><circle cx={27} cy={-24} r={10} fill="#fff" stroke="none" /><path d={d < 0 ? "M-54 -92 Q-14 -120 34 -112" : "M54 -92 Q14 -120 -34 -112"} fill="none" strokeWidth={17} /></g>)}
        <path d="M-24 112 Q-46 176 -12 186 Q0 160 0 130 Q0 160 14 186 Q46 176 24 112Z" fill="url(#acomb)" />
        <path d="M-46 60 Q0 142 46 60Z" fill="#8a2028" /><path d="M-60 60 Q-30 14 0 6 Q30 14 60 60 Q0 82 -60 60Z" fill="url(#abeak)" />
        <path d="M-160 162 Q0 226 160 162 L172 246 Q0 334 -172 246Z" fill="#2f6fd0" />
        {[[-118, 234], [-60, 262], [0, 270], [60, 262], [118, 234]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={12} fill="#fff" stroke="none" />)}
      </g>

      <text x={540} y={436} fontSize={117} fill="#fff" stroke="#0d0f33" strokeWidth={30} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(8,8,35,0.6))" }}>আমার <tspan fill="#ffe03a">নাম</tspan> বলিস না!</text>
    </svg>
  </AbsoluteFill>
);
