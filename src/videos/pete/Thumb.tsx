// Cover for "পেটে কে কথা বলে": the owl staring down at its own huge belly, somebody looking back out of it, the frog screaming beside it.
// Faces only, no hands or wings. Drawn for this size, not enlarged from the reel rig.
// Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";

const W = 13;
const BUMPS = [[962, 1200, 88]];
const TALK = "M0 -186 C132 -190 206 -104 198 4 C192 118 110 172 0 170 C-110 172 -192 118 -198 4 C-206 -104 -132 -190 0 -186Z";

export const PeteThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#123c40" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="pbg" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#0b2b33" /><stop offset="0.55" stopColor="#1d6662" /><stop offset="1" stopColor="#123c40" /></linearGradient>
        <radialGradient id="pglow"><stop offset="0" stopColor="#ffd35c" stopOpacity={0.95} /><stop offset="0.5" stopColor="#ffb53c" stopOpacity={0.4} /><stop offset="1" stopColor="#ffb53c" stopOpacity={0} /></radialGradient>
        <radialGradient id="pfur" cx={600} cy={700} r={1000} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#a67fd6" /><stop offset="0.55" stopColor="#8457b8" /><stop offset="1" stopColor="#5a3888" /></radialGradient>
        <radialGradient id="pbelly" cx="0.56" cy="0.34" r="0.72"><stop offset="0" stopColor="#fff3c4" /><stop offset="0.55" stopColor="#fbdc9c" /><stop offset="1" stopColor="#e0a864" /></radialGradient>
        <radialGradient id="pdisc" cx="0.5" cy="0.4" r="0.7"><stop offset="0" stopColor="#fff8e6" /><stop offset="1" stopColor="#f0d3a0" /></radialGradient>
        <radialGradient id="piris"><stop offset="0" stopColor="#ffd23c" /><stop offset="1" stopColor="#f08c14" /></radialGradient>
        <linearGradient id="pbill" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#ffd04a" /><stop offset="1" stopColor="#f59a1c" /></linearGradient>
        <linearGradient id="ptalk" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#3a1c3a" /><stop offset="1" stopColor="#1c0d22" /></linearGradient>
        <radialGradient id="pfrog" cx="0.45" cy="0.25" r="0.85"><stop offset="0" stopColor="#9be05c" /><stop offset="0.65" stopColor="#69b843" /><stop offset="1" stopColor="#3f8a2c" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#pbg)" />
      <g stroke="#0c3238" strokeWidth={14} fill="none" opacity={0.55}><path d="M70 -20 Q130 700 40 1960 M210 -20 Q250 700 150 1960 M900 -20 Q850 700 940 1960 M1030 -20 Q990 700 1060 1960" /></g>
      <circle cx={600} cy={860} r={660} fill="url(#pglow)" />

      {/* owl: the belly and the knocks share one outline */}
      <g strokeLinejoin="round" strokeLinecap="round" stroke={INK} strokeWidth={W}>
        <g strokeWidth={W * 2}>{BUMPS.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}<ellipse cx={625} cy={1560} rx={465} ry={560} /></g>
        <g stroke="none" fill="url(#pfur)">{BUMPS.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}<ellipse cx={625} cy={1560} rx={465} ry={560} /></g>
        <ellipse cx={650} cy={1580} rx={370} ry={478} fill="url(#pbelly)" stroke="none" />
        {/* somebody in there */}
        <g transform="translate(706 1385) rotate(5)">
          <path d={TALK} fill="#ffe9a8" stroke="#ffc65a" strokeWidth={60} opacity={0.55} /><path d={TALK} fill="url(#ptalk)" stroke="none" />
          {[-1, 1].map((d) => <g key={d}><circle cx={d * 78} cy={-44} r={70} fill="#fff27a" stroke="none" /><circle cx={d * 78 - 12} cy={-66} r={30} fill="#17101a" stroke="none" /><circle cx={d * 78 - 2} cy={-78} r={10} fill="#fff" stroke="none" /></g>)}
          <path d="M-74 56 Q0 42 74 56 Q62 120 0 122 Q-62 120 -74 56Z" fill="#e0384a" stroke="none" /><path d="M-44 106 Q0 78 44 106 Q22 120 0 121 Q-22 120 -44 106Z" fill="#ff8f96" stroke="none" />
        </g>

        {/* the knock */}
        <path d="M1040 1090 l26 -34 M1000 1060 l10 -44 M946 1066 l-10 -42" stroke="#ffe03a" strokeWidth={20} />
        {/* owl's head, tipped down to look */}
        <g transform="translate(590 838) rotate(4)">
          {[-1, 1].map((d) => <path key={d} d={`M${d * 96} -196 L${d * 262} -306 L${d * 268} -70Z`} fill="#5f3d8e" />)}
          <path d="M0 -226 C206 -226 318 -120 314 14 C308 160 176 232 0 232 C-176 232 -308 160 -314 14 C-318 -120 -206 -226 0 -226Z" fill="url(#pfur)" />
          <path d="M0 -94 C32 -206 276 -196 272 -6 C268 128 116 188 0 188 C-116 188 -268 128 -272 -6 C-276 -196 -32 -206 0 -94Z" fill="url(#pdisc)" stroke="none" />
          <path d="M-54 -192 l26 38 l28 -38 l28 38 l26 -38" stroke="#c3a2e8" strokeWidth={15} fill="none" />
          {[-1, 1].map((d) => <ellipse key={d} cx={d * 212} cy={104} rx={40} ry={25} fill="#f0605f" opacity={0.45} stroke="none" />)}
          {/* eyes wide open, looking down */}
          {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 134} -24)`}><circle r={116} fill="#fff" /><circle cx={d * -6 + 10} cy={42} r={62} fill="url(#piris)" strokeWidth={9} /><circle cx={d * -6 + 12} cy={50} r={33} fill="#17101a" stroke="none" /><circle cx={d * -6 + 28} cy={32} r={13} fill="#fff" stroke="none" /><path d={d < 0 ? "M-96 -112 Q-40 -160 44 -146" : "M96 -112 Q40 -160 -44 -146"} stroke="#3c2460" strokeWidth={20} fill="none" /></g>)}
          <path d="M-50 92 Q0 118 50 92 Q44 176 0 182 Q-44 176 -50 92Z" fill="#8e2436" /><path d="M-26 150 Q0 134 26 150 L0 196Z" fill="url(#pbill)" /><path d="M0 34 Q58 54 60 92 Q30 124 0 128 Q-30 124 -60 92 Q-58 54 0 34Z" fill="url(#pbill)" />
        </g>
      </g>

      {/* frog: he heard it too */}
      <g transform="translate(232 1420) rotate(-6)" strokeLinejoin="round" strokeLinecap="round" stroke={INK} strokeWidth={W}>
        <path d="M-210 640 Q-220 260 -120 130 H120 Q220 260 210 640Z" fill="url(#pfrog)" /><path d="M-130 640 L-96 210 Q0 250 96 210 L130 640Z" fill="#fdfdfb" />
        {[-1, 1].map((d) => <circle key={d} cx={d * 106} cy={-130} r={92} fill="url(#pfrog)" />)}
        <path d="M0 -130 C148 -130 226 -62 222 30 C216 144 120 196 0 196 C-120 196 -216 144 -222 30 C-226 -62 -148 -130 0 -130Z" fill="url(#pfrog)" />
        <path d="M-90 -200 H90 V-90 H-90Z" fill="#84cc50" stroke="none" />{[-1, 1].map((d) => <g key={d}><circle cx={d * 106} cy={-130} r={80} fill="#84cc50" stroke="none" /><circle cx={d * 106} cy={-134} r={68} fill="#fff" strokeWidth={11} /><circle cx={d * 106 + 26} cy={-138} r={25} fill="#17101a" stroke="none" /><circle cx={d * 106 + 34} cy={-148} r={9} fill="#fff" stroke="none" /></g>)}
        <path d="M-17 -46 v8 M17 -46 v8" strokeWidth={11} />{[-1, 1].map((d) => <ellipse key={d} cx={d * 178} cy={4} rx={26} ry={18} fill="#f0605f" opacity={0.5} stroke="none" />)}
        <path d="M0 2 C78 2 122 66 132 148 Q66 168 0 168 Q-66 168 -132 148 C-122 66 -78 2 0 2Z" fill="#7c1c2e" /><path d="M-78 158 Q0 96 78 158 Q40 167 0 167 Q-40 167 -78 158Z" fill="#f47c86" stroke="none" />
        <g transform="translate(0 -216)"><path d="M-84 48 L-98 -44 Q0 -90 98 -44 L84 48 Q0 22 -84 48Z" fill="#fdfdfb" /><path d="M0 -46 V16 M-31 -15 H31" stroke="#e5343f" strokeWidth={21} /></g>
      </g>

      <text x={540} y={474} fontSize={186} fill="#fff" stroke="#08222a" strokeWidth={36} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(4,20,26,0.6))" }}>পেটে <tspan fill="#ffe03a">কে?</tspan></text>
    </svg>
  </AbsoluteFill>
);
