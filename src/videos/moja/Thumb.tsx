// Cover for "আমি তো মজা করলাম": the porcupine laughing at his own joke, the rabbit next to him full of his quills, in the night yard of the opening.
// Faces only, no hands. Drawn for this size, not enlarged from the reel rig.
// Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";

const W = 13;
/** one quill, root at 0 0, pointing up; banded cream and brown */
const Spine: React.FC<{ x?: number; y?: number; r: number; L: number; w?: number }> = ({ x = 0, y = 0, r, L, w = 30 }) => {
  const id = `mq${Math.round(x)}_${Math.round(y)}_${Math.round(r * 10)}`, body = `M${-w / 2} 0 Q${-w * 0.56} ${-L * 0.5} 0 ${-L} Q${w * 0.56} ${-L * 0.5} ${w / 2} 0Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinejoin="round">
      <clipPath id={id}><path d={body} /></clipPath><path d={body} fill="#fff6e2" />
      <g clipPath={`url(#${id})`}>{[[0.06, 0.2], [0.4, 0.17], [0.72, 0.3]].map(([a, h]) => <rect key={a} x={-w} y={-L * (a + h)} width={2 * w} height={L * h} fill="#4a2c22" />)}<rect x={w * 0.08} y={-L} width={w} height={L} fill="#1d1020" opacity={0.18} /></g>
      <path d={body} fill="none" stroke={INK} strokeWidth={8} />
    </g>
  );
};
/** a quill stuck in somebody: the sharp end is inside, at 0 0 */
const In: React.FC<{ x: number; y: number; r: number; L?: number }> = ({ x, y, r, L = 190 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinejoin="round" strokeLinecap="round">
    <path d={`M0 4 L-17 ${-L * 0.55} L-15 ${-L} Q0 ${-L - 18} 15 ${-L} L17 ${-L * 0.55}Z`} fill="none" stroke="#fff" strokeWidth={24} />
    <clipPath id={`mi${x}_${y}`}><path d={`M0 4 L-17 ${-L * 0.55} L-15 ${-L} Q0 ${-L - 18} 15 ${-L} L17 ${-L * 0.55}Z`} /></clipPath>
    <path d={`M0 4 L-17 ${-L * 0.55} L-15 ${-L} Q0 ${-L - 18} 15 ${-L} L17 ${-L * 0.55}Z`} fill="#fff6e2" />
    <g clipPath={`url(#mi${x}_${y})`}><rect x={-30} y={-L * 0.3} width={60} height={L * 0.34} fill="#4a2c22" /><rect x={-30} y={-L * 0.74} width={60} height={L * 0.24} fill="#4a2c22" /><rect x={3} y={-L - 20} width={30} height={L + 20} fill="#1d1020" opacity={0.18} /></g>
    <path d={`M0 4 L-17 ${-L * 0.55} L-15 ${-L} Q0 ${-L - 18} 15 ${-L} L17 ${-L * 0.55}Z`} fill="none" stroke={INK} strokeWidth={9} />
    <path d="M-38 -12 L-22 2 M38 -12 L22 2" stroke={INK} strokeWidth={9} />
  </g>
);
const FUR = "M0 -292 C190 -292 322 -170 330 20 C334 190 210 318 0 322 C-210 318 -334 190 -330 20 C-322 -170 -190 -292 0 -292Z";
const fan = (n: number, a: number, L: number, w: number, k: number) => Array.from({ length: n }, (_, i) => { const r = -a + (2 * a * i) / (n - 1), q = (r * Math.PI) / 180, j = ((i * 37 + k * 13) % 7) / 7; return <Spine key={`${k}-${i}`} x={Math.sin(q) * 235} y={-Math.cos(q) * 225} r={r + (j - 0.5) * 7} L={L * (0.86 + 0.26 * j)} w={w} />; });

export const MojaThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#1b2060" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="msky" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#141848" /><stop offset="0.5" stopColor="#33409c" /></linearGradient>
        <radialGradient id="mback"><stop offset="0" stopColor="#ffb347" stopOpacity={0.9} /><stop offset="0.55" stopColor="#ff8a3c" stopOpacity={0.4} /><stop offset="1" stopColor="#ff8a3c" stopOpacity={0} /></radialGradient>
        <radialGradient id="mfur" cx={0} cy={-90} r={430} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#8f6048" /><stop offset="0.7" stopColor="#74493a" /><stop offset="1" stopColor="#573226" /></radialGradient>
        <radialGradient id="mface" cx={0} cy={-20} r={330} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffdcae" /><stop offset="0.7" stopColor="#f6c68f" /><stop offset="1" stopColor="#e3a66c" /></radialGradient>
        <radialGradient id="mgrey" cx="0.42" cy="0.32" r="0.8"><stop offset="0" stopColor="#dfe1ee" /><stop offset="0.65" stopColor="#b9bccf" /><stop offset="1" stopColor="#8e92ae" /></radialGradient>
        <linearGradient id="mpink" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#ffc2cb" /><stop offset="1" stopColor="#f48fa2" /></linearGradient>
        <linearGradient id="mcoat" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#9a66dc" /><stop offset="1" stopColor="#64389e" /></linearGradient>
        <linearGradient id="mbow" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#ffe04a" /><stop offset="1" stopColor="#f5a81c" /></linearGradient>
        <linearGradient id="mtear" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#d9f4ff" /><stop offset="1" stopColor="#58b6ee" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#msky)" />
      {[[90, 130], [330, 210], [620, 90], [960, 250], [470, 250], [820, 160], [180, 270]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={6} fill="#fff" />)}
      <path d="M-20 620 Q60 480 160 580 Q260 440 380 570 Q500 450 600 570 Q720 440 830 570 Q940 460 1100 610 V900 H-20Z" fill="#171c55" />
      <rect y={600} width={1080} height={1400} fill="#6b3f58" stroke={INK} strokeWidth={9} /><rect x={-20} y={580} width={1120} height={40} fill="#c47a62" stroke={INK} strokeWidth={9} />
      <g stroke="#4c2a42" strokeWidth={7} fill="none">{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M0 ${680 + i * 56} H1080 ${Array.from({ length: 7 }, (_, j) => `M${(i % 2 ? 80 : 0) + j * 160} ${680 + i * 56} v56`).join(" ")}`} />)}</g>
      <circle cx={640} cy={1030} r={620} fill="url(#mback)" />

      {/* porcupine: delighted with himself */}
      <g transform="translate(672 1060) rotate(5)" strokeLinejoin="round" strokeLinecap="round">
        {fan(35, 142, 335, 42, 1)}{fan(30, 138, 265, 42, 2)}{fan(25, 132, 200, 42, 3)}
        <path d="M-300 900 Q-330 420 -190 280 H190 Q330 420 300 900Z" fill="url(#mfur)" stroke={INK} strokeWidth={W} /><path d="M-170 900 Q-190 470 0 400 Q190 470 170 900Z" fill="url(#mface)" stroke={INK} strokeWidth={W} />
        {[-1, 1].map((d) => <g key={d}><circle cx={d * 296} cy={-120} r={66} fill="url(#mfur)" stroke={INK} strokeWidth={W} /><circle cx={d * 300} cy={-116} r={32} fill="#e0a08a" /></g>)}
        <path d={FUR} fill="url(#mfur)" stroke={INK} strokeWidth={W} />
        <path d="M0 -92 C60 -196 232 -176 262 -20 C290 150 190 284 0 288 C-190 284 -290 150 -262 -20 C-232 -176 -60 -196 0 -92Z" fill="url(#mface)" stroke={INK} strokeWidth={11} />
        <path d="M-120 -244 Q0 -286 120 -244" stroke="#b98465" strokeWidth={16} fill="none" opacity={0.8} />
        {[-1, 1].map((d) => <ellipse key={d} cx={d * 196} cy={96} rx={50} ry={34} fill="#ff6a4a" opacity={0.45} />)}
        {/* eyes squeezed shut with laughter */}
        {[-1, 1].map((d) => <g key={d} fill="none" stroke={INK}><path d={`M${d * 58} 6 Q${d * 124} -104 ${d * 196} 2`} strokeWidth={24} /><path d={`M${d * 84} -126 Q${d * 140} -166 ${d * 200} -116`} stroke="#3c2018" strokeWidth={24} /></g>)}
        <path d="M-164 112 Q0 158 164 112 Q158 262 0 266 Q-158 262 -164 112Z" fill="#6e1826" stroke={INK} strokeWidth={W} />
        <path d="M-96 234 Q0 168 96 234 Q50 264 0 265 Q-50 264 -96 234Z" fill="#f0697a" />
        <path d="M-46 133 h44 v50 q-22 12 -44 0Z M2 133 h44 v50 q-22 12 -44 0Z" fill="#fff" stroke={INK} strokeWidth={9} />
        <path d="M-186 96 Q-166 100 -160 122 M186 96 Q166 100 160 122" stroke={INK} strokeWidth={W} fill="none" />
        <path d="M-76 40 Q0 -22 76 40 Q66 112 0 118 Q-66 112 -76 40Z" fill="#33202a" stroke={INK} strokeWidth={W} /><ellipse cx={-22} cy={40} rx={24} ry={12} fill="#fff" opacity={0.75} />
        {/* bow tie */}
        <g transform="translate(0 348)" stroke={INK} strokeWidth={W}><path d="M0 0 Q-90 -84 -176 -66 V74 Q-90 84 0 0Z M0 0 Q90 -84 176 -66 V74 Q90 84 0 0Z" fill="url(#mbow)" />{[[-132, -20], [-120, 34], [-76, 4], [132, -20], [120, 34], [76, 4]].map(([x, y]) => <circle key={x + y} cx={x} cy={y} r={12} fill="#e2502c" stroke="none" />)}<circle r={38} fill="#ff9a24" /></g>
      </g>

      {/* rabbit: did not find it funny */}
      <g transform="translate(240 1380) rotate(-5) scale(1)" strokeLinejoin="round" strokeLinecap="round" stroke={INK} strokeWidth={W}>
        
        <path d="M-240 640 Q-260 290 -110 190 H110 Q260 290 240 640Z" fill="url(#mcoat)" /><path d="M-66 200 Q0 250 66 200 L84 640 H-84Z" fill="#f4f4fb" />
        <path d="M-116 -120 C-176 -260 -160 -400 -98 -412 C-34 -410 -16 -270 -28 -140Z" fill="url(#mgrey)" /><path d="M-96 -150 C-134 -250 -126 -344 -98 -352 C-66 -348 -54 -250 -62 -154Z" fill="url(#mpink)" stroke="none" />
        <path d="M28 -140 C30 -290 90 -400 160 -372 C250 -330 262 -232 214 -214 C172 -204 160 -254 138 -262 C118 -240 118 -170 106 -110Z" fill="url(#mgrey)" /><path d="M62 -154 C66 -260 106 -336 150 -322 C172 -312 186 -290 178 -282 C128 -300 92 -240 92 -148Z" fill="url(#mpink)" stroke="none" />
        <path d="M0 -176 C132 -176 198 -84 194 30 C190 148 112 208 0 210 C-112 208 -190 148 -194 30 C-198 -84 -132 -176 0 -176Z" fill="url(#mgrey)" />
        <path d="M0 66 C74 46 132 86 120 134 C106 186 54 206 0 207 C-54 206 -106 186 -120 134 C-132 86 -74 46 0 66Z" fill="#fff" stroke="none" />
        {/* flat, tired, wet eyes */}
        {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 84} -12)`}><clipPath id={`mr${d}`}><circle r={68} /></clipPath><circle r={68} fill="#fff" /><g clipPath={`url(#mr${d})`} stroke="none"><circle cx={26} cy={16} r={32} fill="#17101a" /><circle cx={38} cy={4} r={11} fill="#fff" /><path d="M-60 52 Q0 30 60 52 V80 H-60Z" fill="#9fdcff" opacity={0.85} /><rect x={-80} y={-90} width={160} height={74} fill="#a3a7c0" /></g><path d="M-66 -16 H66" strokeWidth={14} /><circle r={68} fill="none" /><path d={d < 0 ? "M-62 -84 Q-6 -126 46 -128" : "M62 -84 Q6 -126 -46 -128"} fill="none" strokeWidth={17} /></g>)}
        <path d="M-96 62 q-34 56 0 76 q34 -20 0 -76Z" fill="url(#mtear)" strokeWidth={9} />
        <path d="M-26 74 Q0 58 26 74 Q18 102 0 104 Q-18 102 -26 74Z" fill="#f48fa2" strokeWidth={10} />
        <path d="M0 104 V122 M-54 152 Q0 104 54 152" fill="none" /><path d="M-25 130 h24 v40 q-12 7 -24 0Z M1 130 h24 v40 q-12 7 -24 0Z" fill="#fff" strokeWidth={8} />
        {/* his "jokes" */}
        <In x={-18} y={-150} r={-14} L={170} /><In x={-128} y={320} r={-34} L={165} /><In x={118} y={318} r={58} L={185} />
      </g>

      <text x={540} y={440} fontSize={150} fill="#fff" stroke="#0d0f33" strokeWidth={32} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(8,8,35,0.6))" }}>I am <tspan fill="#ffe03a">joking!</tspan></text>
    </svg>
  </AbsoluteFill>
);
