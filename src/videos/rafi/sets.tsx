// Backgrounds: village road, tea stall, room with a window. All 1080x1920, drawn with some bleed for camera moves.
import React from "react";
import { random } from "remotion";
import { INK } from "./art";

const Cloud: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} fill="#fff" opacity={0.92}>
    <ellipse cx={0} cy={0} rx={130} ry={42} /><circle cx={-45} cy={-28} r={50} /><circle cx={35} cy={-40} r={64} />
  </g>
);

const Tree: React.FC<{ x: number; y: number; s: number; c: string }> = ({ x, y, s, c }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-18,0 L-12,-160 L12,-160 L18,0 Z" fill="#7a5236" />
    <g fill={c}><circle cx={0} cy={-230} r={105} /><circle cx={-85} cy={-175} r={72} /><circle cx={85} cy={-180} r={78} /></g>
    <g fill="#fff" opacity={0.12}><circle cx={-35} cy={-262} r={52} /></g>
  </g>
);

const Palm: React.FC<{ x: number; y: number; s: number; sway: number }> = ({ x, y, s, sway }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-14,0 C-4,-180 10,-330 34,-440 L58,-436 C34,-320 22,-170 18,0 Z" fill="#8a6342" />
    <g transform={`translate(46,-444) rotate(${sway})`} fill="#3f8a4c">
      {[-165, -125, -80, -35, 15, 60].map((a) => <path key={a} transform={`rotate(${a})`} d="M0,0 C60,-52 150,-46 214,22 C140,0 70,8 0,0 Z" />)}
    </g>
  </g>
);

const Banana: React.FC<{ x: number; y: number; s: number; sway: number }> = ({ x, y, s, sway }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-13} y={-130} width={26} height={130} fill="#7f9a52" />
    <g transform={`translate(0,-128) rotate(${sway})`}>
      {[-62, -24, 14, 52].map((a, i) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0,0 C-62,-60 -50,-175 8,-235 C66,-170 56,-62 0,0 Z" fill={i % 2 ? "#5fa857" : "#4c9650"} />
          <path d="M0,0 L7,-215" stroke="#a9d186" strokeWidth={5} />
        </g>
      ))}
    </g>
  </g>
);

const TinHouse: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} stroke={INK} strokeOpacity={0.55} strokeWidth={5} strokeLinejoin="round">
    <rect x={-150} y={-165} width={300} height={165} fill="#e9d2a8" />
    <path d="M-185,-158 L-105,-262 L105,-262 L185,-158 Z" fill="#a9604c" />
    {[-120, -70, -20, 30, 80, 130].map((v) => <path key={v} d={`M${v * 0.65},-258 L${v},-162`} fill="none" strokeWidth={3} />)}
    <rect x={-35} y={-112} width={70} height={112} fill="#6d8f8a" />
    <rect x={-118} y={-110} width={50} height={50} fill="#6d8f8a" /><rect x={68} y={-110} width={50} height={50} fill="#6d8f8a" />
  </g>
);

export const Village: React.FC<{ t: number; evening?: boolean }> = ({ t, evening }) => {
  const sway = Math.sin(t * 1.4) * 2.5;
  return (
    <g>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={evening ? "#7f8fc4" : "#74bdea"} /><stop offset="1" stopColor={evening ? "#ffd9ae" : "#e6f5f2"} />
        </linearGradient>
        <linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dcb788" /><stop offset="1" stopColor="#b98a61" /></linearGradient>
        <linearGradient id="field" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9cf72" /><stop offset="1" stopColor="#5f9a4c" /></linearGradient>
      </defs>
      <rect x={-200} y={-200} width={1480} height={1500} fill="url(#sky)" />
      <circle cx={860} cy={300} r={170} fill="#fff4cf" opacity={0.35} /><circle cx={860} cy={300} r={88} fill="#fff6da" />
      <Cloud x={220 + t * 9} y={330} s={1} /><Cloud x={720 + t * 6} y={540} s={0.65} />
      <g fill="#8fbb91">{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={-120 + i * 90} cy={1035 - random(`h${i}`) * 55} r={105} />)}</g>
      <rect x={-200} y={1050} width={1480} height={1100} fill="url(#field)" />
      <Tree x={90} y={1130} s={1.05} c="#4f9456" /><TinHouse x={250} y={1140} s={0.85} /><Tree x={430} y={1085} s={0.6} c="#639f5a" />
      <Palm x={770} y={1110} s={0.9} sway={sway} /><Palm x={880} y={1135} s={1.1} sway={-sway} /><Tree x={1040} y={1140} s={0.9} c="#4a8c57" />
      <path d="M500,1070 L640,1070 C720,1300 980,1520 1400,2150 L-320,2150 C100,1520 420,1300 500,1070 Z" fill="url(#road)" />
      <path d="M535,1100 C480,1350 300,1650 90,2150 M610,1100 C660,1350 800,1650 960,2150" stroke="#a77c58" strokeWidth={14} fill="none" opacity={0.35} />
      {Array.from({ length: 70 }, (_, i) => {
        const v = random(`p${i}`), py = 1150 + v * 760, spread = 90 + (py - 1070) * 0.7;
        return <ellipse key={i} cx={570 + (random(`q${i}`) - 0.5) * spread * 1.7} cy={py} rx={4 + v * 13} ry={2 + v * 6} fill="#8f6a4d" opacity={0.35} />;
      })}
      <Banana x={30} y={1400} s={1.35} sway={sway} /><Banana x={1075} y={1330} s={1.15} sway={-sway} />
      {Array.from({ length: 60 }, (_, i) => {
        const side = i % 2 ? 1 : -1, py = 1180 + random(`g${i}`) * 740, gx = 570 + side * (110 + (py - 1070) * 0.82 + random(`gg${i}`) * 90), s = 0.4 + (py - 1180) / 800;
        return <path key={i} transform={`translate(${gx},${py}) scale(${s}) rotate(${sway})`} d="M-30,0 L-20,-46 L-8,-8 L2,-62 L12,-8 L26,-44 L30,0 Z" fill="#4e8a43" />;
      })}
    </g>
  );
};

export const TeaStall: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Village t={t} evening />
    <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <rect x={70} y={720} width={940} height={640} fill="#c89a6a" />
      {[190, 330, 470, 610, 750, 890].map((v) => <path key={v} d={`M${v},720 L${v},1360`} strokeWidth={3} strokeOpacity={0.4} />)}
      <rect x={160} y={800} width={760} height={330} fill="#5a3d34" />
      <path d="M160,950 L920,950" strokeWidth={12} />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} transform={`translate(${210 + i * 80},945)`}>
          <rect x={-26} y={-82} width={52} height={78} rx={10} fill={["#e4c36a", "#d98a58", "#c9d8d4"][i % 3]} />
          <rect x={-20} y={-98} width={40} height={18} fill="#b5493f" />
        </g>
      ))}
      <path d="M-20,740 L90,560 L990,560 L1100,740 Z" fill="#8f9aa5" />
      {Array.from({ length: 17 }, (_, i) => <path key={i} d={`M${110 + i * 54},565 L${16 + i * 66},735`} strokeWidth={3} strokeOpacity={0.45} />)}
      <rect x={84} y={740} width={30} height={760} fill="#b88a45" /><rect x={966} y={740} width={30} height={760} fill="#b88a45" />
      <rect x={160} y={1130} width={760} height={230} fill="#9c6b49" />
      <g transform="translate(300,1128)">
        <ellipse cx={0} cy={-42} rx={66} ry={48} fill="#b9c1c9" />
        <path d="M58,-56 q52,-14 62,-52" fill="none" strokeWidth={15} /><path d="M-52,-78 q52,-62 104,0" fill="none" strokeWidth={9} />
      </g>
      {[640, 710, 780].map((v) => <path key={v} d={`M${v},1070 L${v + 48},1070 L${v + 40},1128 L${v + 8},1128 Z`} fill="#d9a066" />)}
    </g>
    <g stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.45}>
      {[0, 1, 2].map((i) => {
        const k = (t * 0.45 + i / 3) % 1;
        return <path key={i} transform={`translate(${410 + i * 8},${1010 - k * 150})`} d="M0,0 q28,-26 0,-52 q-28,-26 0,-52" opacity={Math.sin(k * Math.PI)} />;
      })}
    </g>
    <rect x={-200} y={1500} width={1480} height={700} fill="#b98d66" />
    <ellipse cx={540} cy={1510} rx={760} ry={46} fill="#cfa679" />
  </g>
);

/** room with a grilled window. rain 0..1, dawn 0..1 */
export const Room: React.FC<{ t: number; frame: number; rain: number; dawn: number }> = ({ t, frame, rain, dawn }) => {
  const mix = (a: string, b: string) => `color-mix(in srgb, ${b} ${Math.round(dawn * 100)}%, ${a})`;
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={2350} style={{ fill: mix("#46506f", "#b9917a") }} />
      <rect x={-200} y={1500} width={1480} height={700} style={{ fill: mix("#333650", "#8a634f") }} />
      <path d="M-200,1500 L1280,1500" stroke={INK} strokeWidth={8} />
      <clipPath id="win"><rect x={300} y={330} width={660} height={840} /></clipPath>
      <g clipPath="url(#win)">
        <rect x={300} y={330} width={660} height={840} style={{ fill: mix("#657a9c", "#ffd9a0") }} />
        <rect x={300} y={330} width={660} height={330} style={{ fill: mix("#52658a", "#a9c8e6") }} opacity={0.75} />
        <circle cx={760} cy={960 - dawn * 270} r={92} fill="#fff1c2" opacity={dawn} />
        <g style={{ fill: mix("#3c5262", "#6f9a68") }}>
          {[330, 450, 590, 720, 850, 960].map((v, i) => <circle key={v} cx={v} cy={1080 - (i % 3) * 38} r={115} />)}
          <rect x={300} y={1080} width={660} height={90} />
        </g>
        <g stroke="#cfe0ff" strokeLinecap="round" opacity={rain}>
          {Array.from({ length: 95 }, (_, i) => {
            const x = 300 + random(`rx${i}`) * 700, sp = 30 + random(`rs${i}`) * 18, y = 250 + ((random(`ry${i}`) * 960 + frame * sp) % 960);
            return <path key={i} d={`M${x},${y} l-11,52`} strokeWidth={2 + random(`rw${i}`) * 2.5} opacity={0.35 + random(`ro${i}`) * 0.45} />;
          })}
        </g>
        <g fill="#e4efff" opacity={0.25 + rain * 0.4}>
          {Array.from({ length: 28 }, (_, i) => {
            const y = 360 + ((random(`dy${i}`) * 780 + t * 14 * random(`ds${i}`)) % 780);
            return <ellipse key={i} cx={320 + random(`dx${i}`) * 620} cy={y} rx={4} ry={7} opacity={rain > 0.05 ? 1 : 0.2} />;
          })}
        </g>
      </g>
      <g fill="none" stroke="#2c2634" strokeWidth={11}>
        {[432, 564, 696, 828].map((v) => <path key={v} d={`M${v},330 L${v},1170`} />)}
        <path d="M300,610 L960,610 M300,890 L960,890" />
      </g>
      <rect x={300} y={330} width={660} height={840} fill="none" stroke="#7b5344" strokeWidth={36} />
      <rect x={282} y={312} width={696} height={876} fill="none" stroke={INK} strokeWidth={6} />
      <rect x={258} y={1180} width={744} height={46} rx={8} fill="#7b5344" stroke={INK} strokeWidth={6} />
      {/* curtain */}
      <path d={`M920,290 C1010,520 ${962 + Math.sin(t) * 12},880 1010,1250 L1190,1260 L1190,280 Z`} style={{ fill: mix("#5d5a7c", "#c97d66") }} stroke={INK} strokeWidth={6} />
      <path d="M240,292 L1120,292" stroke={INK} strokeWidth={14} />
      {/* shelf with books and a clay pot */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={20} y={640} width={200} height={22} fill="#7b5344" />
        <rect x={40} y={540} width={34} height={100} fill="#a2606a" /><rect x={74} y={560} width={30} height={80} fill="#5f87a0" /><rect x={104} y={530} width={28} height={110} fill="#c2a064" />
        <path d="M150,640 C120,610 138,572 164,568 L162,554 L192,554 L190,568 C216,572 234,610 204,640 Z" fill="#b06a48" />
      </g>
      {/* morning light across the room */}
      <path d="M300,330 L960,330 L760,1920 L-200,1920 Z" fill="#ffd89a" opacity={dawn * 0.17} style={{ mixBlendMode: "screen" }} />
    </g>
  );
};

export const Stool: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={200} ry={26} fill="#0e0a18" opacity={0.28} stroke="none" />
    <path d="M-92,-222 L-106,0 L-78,0 L-60,-222 Z M72,-222 L90,0 L118,0 L104,-222 Z" fill="#8c5d41" />
    <rect x={-128} y={-250} width={262} height={36} rx={10} fill="#a8744f" />
  </g>
);
