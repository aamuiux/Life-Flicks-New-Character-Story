import React from "react";
import { INK } from "./chars";

export const FLOOR = 1330; // wall/floor line

const Line = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const };

export const Floor: React.FC<{ fill?: string; grid?: string }> = ({ fill = "#efe7d2", grid = "#d3c8ac" }) => (
  <g>
    <rect x={-300} y={FLOOR} width={1680} height={900} fill={fill} />
    <g stroke={grid} strokeWidth={4}>
      {Array.from({ length: 17 }, (_, i) => {
        const x = -300 + i * 105;
        return <path key={i} d={`M${540 + (x - 540) * 0.72} ${FLOOR} L${540 + (x - 540) * 1.75} 2200`} />;
      })}
      {[34, 80, 142, 224, 332, 474, 660].map((d) => <path key={d} d={`M-300 ${FLOOR + d} H1380`} />)}
    </g>
    <rect x={-300} y={FLOOR - 8} width={1680} height={20} fill="#9a6a45" stroke={INK} strokeWidth={5} />
  </g>
);

const Roll: React.FC<{ x: number; y: number; c: string; h?: number }> = ({ x, y, c, h = 118 }) => (
  <g>
    <rect x={x} y={y - h} width={50} height={h} rx={10} fill={c} {...Line} strokeWidth={6} />
    <ellipse cx={x + 25} cy={y - h} rx={25} ry={10} fill={c} stroke={INK} strokeWidth={5} />
    <circle cx={x + 25} cy={y - h} r={6} fill="#8a6a50" />
  </g>
);

const ROLLS = ["#ef5b5b", "#2fb5a4", "#f6c445", "#6d7fe0", "#ee7fb4", "#68b95a", "#f08a3c", "#9b6bd1"];

export const Shop: React.FC<{ frame: number; night?: boolean }> = ({ frame }) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={FLOOR + 300} fill="#f7dfb4" />
    <rect x={-300} y={1010} width={1680} height={FLOOR - 1010} fill="#eac795" />
    <path d={`M-300 1010 H1380`} stroke="#b98e62" strokeWidth={8} />
    {/* chand-raat window */}
    <g>
      <rect x={64} y={350} width={300} height={360} rx={16} fill="#1f2f63" {...Line} />
      <path d="M262 415 a52 52 0 1 0 52 74 a42 42 0 1 1 -52 -74Z" fill="#ffe27a" />
      {[[118, 420], [170, 500], [110, 590], [200, 640], [310, 610], [190, 400]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={4 + 2.2 * Math.max(0, Math.sin(frame / 14 + i * 2))} fill="#fff" />
      ))}
      <path d="M214 350 V710 M64 530 H364" stroke={INK} strokeWidth={7} />
      <path d="M40 330 q40 190 -6 400 h76 q30 -230 16 -400Z M388 330 q-40 190 6 400 h-76 q-30 -230 -16 -400Z" fill="#ef5b5b" {...Line} />
      <rect x={20} y={318} width={388} height={22} rx={11} fill="#b9772f" {...Line} strokeWidth={5} />
    </g>
    {/* fabric shelves */}
    {[560, 730].map((y, row) => (
      <g key={y}>
        {Array.from({ length: 7 }, (_, i) => <Roll key={i} x={640 + i * 62} y={y} c={ROLLS[(i + row * 3) % 8]} h={96 + ((i * 7 + row * 5) % 4) * 12} />)}
        <rect x={620} y={y} width={470} height={24} rx={8} fill="#b0763f" {...Line} strokeWidth={6} />
      </g>
    ))}
    {/* hanging garments */}
    <path d="M640 830 H1100" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${700 + i * 130} 830) rotate(${Math.sin(frame / 45 + i) * 1.4})`}>
        <path d="M0 0 v22 l-34 22 h68 l-34 -22" fill="none" stroke={INK} strokeWidth={5} />
        <path d="M-34 44 L-56 100 L-34 108 L-40 190 H40 L34 108 L56 100 L34 44 Q0 66 -34 44Z" fill={["#4aa8dd", "#f6c445", "#68b95a"][i]} {...Line} strokeWidth={6} />
      </g>
    ))}
    {/* fairy lights */}
    <path d="M-20 168 Q135 250 290 180 T600 180 T900 180 T1120 180" fill="none" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 14 }, (_, i) => {
      const x = 30 + i * 78;
      const on = (Math.floor(frame / 20) + i) % 2 === 0;
      return <circle key={i} cx={x} cy={200 + Math.sin(i * 1.55) * 18} r={13} fill={ROLLS[i % 8]} stroke={INK} strokeWidth={4} opacity={on ? 1 : 0.55} />;
    })}
    <Floor />
  </g>
);

/** the tailor's treadle sewing machine, drawn in front of him in the same units as the character */
export const SewingStation: React.FC<{ x: number; y: number; s: number; frame: number; run?: boolean }> = ({ x, y, s, frame, run }) => {
  const spin = run ? frame * 17 : 0;
  const bob = run ? Math.abs(Math.sin(frame * 0.9)) * 14 : 0;
  const iron = { fill: "none", stroke: "#2b2a33", strokeWidth: 11, strokeLinecap: "round" as const };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={8} rx={175} ry={14} fill="#000" opacity={0.14} />
      {/* iron stand, treadle and drive wheel */}
      <path d="M-132 -160 C-100 -110 -150 -60 -140 6 M-132 -160 C-160 -100 -100 -60 -104 6 M132 -160 C100 -110 150 -60 140 6 M132 -160 C160 -100 100 -60 104 6" {...iron} />
      <path d="M-120 -44 H120" {...iron} strokeWidth={8} />
      <path d="M-62 -4 L58 -4 L44 -24 L-48 -24Z" fill="#4b4a57" {...Line} strokeWidth={5} />
      <g transform={`translate(70 -76) rotate(${spin})`}>
        <circle r={44} {...iron} strokeWidth={9} />
        <path d="M-44 0 H44 M0 -44 V44 M-31 -31 L31 31 M-31 31 L31 -31" {...iron} strokeWidth={5} />
        <circle r={9} fill="#c9a227" />
      </g>
      {/* table */}
      <rect x={-165} y={-182} width={380} height={30} rx={8} fill="#b9772f" {...Line} />
      <path d="M-150 -167 H200" stroke="#8c5a2e" strokeWidth={4} />
      {/* cloth being stitched */}
      <path d="M-158 -186 Q-90 -200 -20 -188 L-26 -180 L-128 -180 L-134 -112 Q-150 -100 -162 -118 Z" fill="#ee7fb4" {...Line} strokeWidth={5} />
      <path d="M-150 -188 H-36" stroke="#fff" strokeWidth={3} strokeDasharray="8 7" />
      {/* machine: bed, pillar, arm, needle head */}
      <rect x={-112} y={-200} width={226} height={19} rx={8} fill="#25242d" {...Line} strokeWidth={5} />
      <path d="M52 -198 C58 -232 44 -250 28 -256 C0 -266 -34 -252 -58 -254 L-60 -222 L-108 -222 L-108 -262 C-108 -296 -80 -302 -52 -296 C-10 -286 24 -308 62 -296 C96 -284 100 -240 94 -198 Z" fill="#25242d" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-96 -274 C-60 -290 -10 -262 40 -282 M66 -262 C74 -246 74 -226 70 -208" fill="none" stroke="#f2c94c" strokeWidth={5} strokeLinecap="round" />
      <circle cx={-84} cy={-248} r={9} fill="#f2c94c" stroke={INK} strokeWidth={3} />
      <path d={`M-88 -222 v${12 + bob}`} stroke="#c9ccd6" strokeWidth={6} />
      <path d={`M-88 ${-210 + bob} v10`} stroke={INK} strokeWidth={3} />
      {/* thread spool */}
      <path d="M10 -296 v-12" stroke={INK} strokeWidth={5} />
      <rect x={-4} y={-336} width={28} height={30} rx={4} fill="#e8333f" {...Line} strokeWidth={4} />
      <path d="M-8 -336 H28 M-8 -306 H28" stroke="#c9a227" strokeWidth={7} strokeLinecap="round" />
      <path d="M-4 -322 Q-60 -320 -92 -270 L-90 -222" fill="none" stroke="#e8333f" strokeWidth={3} />
      {/* thread box */}
      <g transform="translate(166 -182)">
        <path d="M-40 -8 L-36 -58 L36 -58 L40 -8Z" fill="#8c5a2e" />
        {["#e8333f", "#2fb5a4", "#f6c445", "#6d7fe0", "#ee7fb4", "#68b95a"].map((c, i) => (
          <g key={c} transform={`translate(${-22 + (i % 3) * 22} ${i < 3 ? -66 : -50})`}>
            <rect x={-9} y={-16} width={18} height={30} rx={3} fill={c} stroke={INK} strokeWidth={4} />
            <path d="M-12 -16 H12 M-12 14 H12" stroke="#e9d3a8" strokeWidth={5} strokeLinecap="round" />
          </g>
        ))}
        <path d="M-42 -40 L-38 0 H38 L42 -40Z" fill="#b9772f" {...Line} strokeWidth={6} />
        <path d="M-40 -40 H40" stroke="#d99a55" strokeWidth={4} />
        <rect x={-10} y={-26} width={20} height={10} rx={3} fill="#c9a227" stroke={INK} strokeWidth={3} />
      </g>
      {/* hand wheel */}
      <g transform={`translate(100 -262) rotate(${spin})`}>
        <circle r={28} fill="#c9ccd6" {...Line} strokeWidth={6} />
        <path d="M-26 0 H26 M0 -26 V26" stroke="#5b5d69" strokeWidth={6} />
        <circle r={8} fill="#25242d" />
      </g>
    </g>
  );
};

export const Sunburst: React.FC<{ a: string; b: string; frame: number; cx?: number; cy?: number }> = ({ a, b, frame, cx = 540, cy = 960 }) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={2520} fill={a} />
    <g transform={`translate(${cx} ${cy}) rotate(${frame * 0.12})`} fill={b}>
      {Array.from({ length: 14 }, (_, i) => <path key={i} d="M0 0 L2000 -190 L2000 190Z" transform={`rotate(${(i * 360) / 14})`} />)}
    </g>
  </g>
);

export const Phone: React.FC<{ x: number; y: number; r: number; s?: number; cracked?: boolean }> = ({ x, y, r, s = 1, cracked }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-44} y={-80} width={88} height={160} rx={18} fill="#2b2a36" {...Line} />
    <rect x={-33} y={-64} width={66} height={120} rx={6} fill="#7fd4ff" />
    <circle cx={0} cy={68} r={6} fill="#bbb" />
    {cracked && <path d="M-33 -30 L-4 -6 L-18 22 M-4 -6 L33 -40 M-4 -6 L33 34" fill="none" stroke="#fff" strokeWidth={5} />}
  </g>
);

export const Heart: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} d="M0 18 C-34 -6 -24 -36 0 -18 C24 -36 34 -6 0 18Z" fill="#ef4f6d" stroke={INK} strokeWidth={5} />
);

/** green parrot; flap 0..1 opens the wings, beak 0..1 opens the beak */
export const Parrot: React.FC<{ x: number; y: number; s?: number; flap?: number; beak?: number; flip?: boolean; frame: number; panjabi?: boolean }> = ({ x, y, s = 1, flap = 0, beak = 0, flip, frame, panjabi }) => {
  const bob = Math.sin(frame / 9) * 3;
  const wing = (side: number) => (
    <g transform={`translate(${side * 8} -70) rotate(${side * (12 + flap * 70 + Math.sin(frame * 0.9) * flap * 22)})`}>
      <path d={`M0 0 C${side * 60} -6 ${side * 76} 46 ${side * 54} 92 C${side * 30} 70 ${side * 8} 40 0 0Z`} fill="#2fa24f" {...Line} strokeWidth={6} />
      <path d={`M${side * 30} 40 l${side * 26} 46 M${side * 18} 52 l${side * 20} 34`} stroke="#e8333f" strokeWidth={6} strokeLinecap="round" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <path d="M-14 -6 L-26 54 L-6 50 L0 70 L8 48 L24 52 L14 -6Z" fill="#2c7ec9" {...Line} strokeWidth={6} />
      {wing(-1)}
      <ellipse cx={0} cy={-66} rx={42} ry={62} fill="#45c35f" {...Line} />
      <path d="M-30 -40 Q0 -10 30 -40" fill="none" stroke="#f6d34a" strokeWidth={10} strokeLinecap="round" />
      {panjabi && (
        <g>
          <path d="M-40 -64 Q0 -84 40 -64 L44 -10 Q0 4 -44 -10Z" fill="#e8333f" {...Line} strokeWidth={5} />
          <path d="M0 -76 V-30" stroke="#ffd84d" strokeWidth={5} />
          <rect x={8} y={-56} width={20} height={18} rx={3} fill="#c61f2c" stroke={INK} strokeWidth={4} />
          <path d="M14 -60 l4 -14 4 14" fill="#3aa142" stroke={INK} strokeWidth={3} />
        </g>
      )}
      {wing(1)}
      <circle cx={0} cy={-136} r={40} fill="#45c35f" {...Line} />
      <circle cx={14} cy={-146} r={12} fill="#fff" stroke={INK} strokeWidth={4} />
      <circle cx={17} cy={-146} r={6} fill={INK} />
      <g transform="translate(34 -134)">
        <path d={`M0 -14 C26 -20 34 6 22 22 C18 8 10 0 0 0Z`} fill="#f29a2e" {...Line} strokeWidth={5} transform={`rotate(${-beak * 12})`} />
        <path d="M0 2 C10 4 16 10 16 18 C8 16 2 12 0 8Z" fill="#d97818" {...Line} strokeWidth={5} transform={`rotate(${beak * 28})`} />
      </g>
      <path d="M-18 -170 q-6 -30 10 -36 q0 18 8 30" fill="#2fa24f" {...Line} strokeWidth={5} />
      <path d="M-10 0 v14 M10 0 v14" stroke="#7a5a3a" strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};

/** round biscuit tin where Mama hides the cloth scraps */
export const Tin: React.FC<{ x: number; y: number; s?: number; open?: number; frame: number }> = ({ x, y, s = 1, open = 0, frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {open > 0 && ["#ef5b5b", "#2fb5a4", "#f6c445", "#ee7fb4", "#6d7fe0"].map((c, i) => (
      <path key={c} transform={`translate(${-40 + i * 20} ${-92 - open * (20 + (i % 2) * 18) + Math.sin(frame / 10 + i) * 3}) rotate(${i * 37})`} d="M-16 -12 L18 -16 L14 14 L-12 16Z" fill={c} stroke={INK} strokeWidth={4} />
    ))}
    <path d="M-70 -86 V-8 Q0 14 70 -8 V-86" fill="#2c6fc4" {...Line} />
    <path d="M-70 -54 Q0 -34 70 -54" fill="none" stroke="#f6d34a" strokeWidth={8} />
    <ellipse cx={0} cy={-58} rx={22} ry={12} fill="#f4b63f" stroke={INK} strokeWidth={4} />
    <g transform={`translate(${open * 70} ${-86 - open * 60}) rotate(${open * 30})`}>
      <ellipse cx={0} cy={0} rx={78} ry={20} fill="#3a82d6" {...Line} />
      <ellipse cx={0} cy={-5} rx={50} ry={10} fill="#6aa5ea" />
    </g>
  </g>
);

/** late night: half-closed shutter on top, one hanging bulb, everything else dim */
export const Night: React.FC<{ frame: number; bulbX?: number }> = ({ frame, bulbX = 560 }) => {
  const flick = 0.92 + 0.08 * Math.sin(frame * 0.7) * Math.sin(frame * 0.23);
  return (
    <g>
      <defs>
        <radialGradient id="bulbLight" cx={bulbX} cy={950} r={1150} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffd98a" stopOpacity={0.0} />
          <stop offset="0.5" stopColor="#1a1840" stopOpacity={0.2 * flick} />
          <stop offset="1" stopColor="#0d0b26" stopOpacity={0.5} />
        </radialGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#bulbLight)" />
      <g>
        <rect x={-300} y={-300} width={1680} height={600} fill="#8a92a4" stroke={INK} strokeWidth={8} />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-300 ${-270 + i * 40} H1380`} stroke="#6b7284" strokeWidth={6} />)}
        <rect x={-300} y={286} width={1680} height={26} fill="#5d6476" stroke={INK} strokeWidth={6} />
        <rect x={500} y={266} width={80} height={30} rx={8} fill="#c9a227" stroke={INK} strokeWidth={5} />
      </g>
      <path d={`M${bulbX} 300 V440`} stroke={INK} strokeWidth={6} />
      <circle cx={bulbX} cy={480} r={150 * flick} fill="#ffe9a8" opacity={0.25} />
      <path d={`M${bulbX - 22} 440 h44 v18 h-44Z`} fill="#555" stroke={INK} strokeWidth={5} />
      <circle cx={bulbX} cy={486} r={34} fill="#fff3b8" stroke={INK} strokeWidth={6} />
    </g>
  );
};

export const Chilli: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60 -8 C-20 -30 40 -24 74 30 C30 10 -20 18 -58 14Z" fill="#37a84a" {...Line} />
    <path d="M-40 -8 C-10 -18 30 -12 56 18" fill="none" stroke="#8fe08f" strokeWidth={6} strokeLinecap="round" />
    <path d="M-60 -8 Q-80 -14 -84 -36" fill="none" stroke="#5a7a2a" strokeWidth={10} strokeLinecap="round" />
  </g>
);

export const Perfume: React.FC<{ x: number; y: number; s?: number; spray: number; frame: number }> = ({ x, y, s = 1, spray, frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {spray > 0 && Array.from({ length: 12 }, (_, i) => {
      const p = ((frame / 30 + i / 12) % 1);
      return <circle key={i} cx={40 + p * 220} cy={-110 + Math.sin(i * 2.3) * p * 90} r={6 + p * 14} fill="#c9e8ff" opacity={(1 - p) * spray} stroke="#7ab6e8" strokeWidth={2} />;
    })}
    <rect x={-46} y={-80} width={92} height={110} rx={26} fill="#f7a8d8" {...Line} />
    <rect x={-20} y={-112} width={40} height={34} rx={6} fill="#c9a227" {...Line} strokeWidth={6} />
    <rect x={18} y={-108} width={26} height={12} rx={4} fill="#c9a227" stroke={INK} strokeWidth={4} />
    <path d="M-26 -40 Q0 -54 26 -40" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** Eid morning street: sunburst sky, bunting, a moon-and-star sign */
export const EidMorning: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <Sunburst a="#ffcf3f" b="#ffdd6b" frame={frame} cy={900} />
    <circle cx={540} cy={900} r={260} fill="#fff4c2" opacity={0.7} />
    {[0, 1].map((r) => (
      <g key={r}>
        <path d={`M-40 ${120 + r * 140} Q540 ${250 + r * 140} 1120 ${120 + r * 140}`} fill="none" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 13 }, (_, i) => {
          const x = -10 + i * 90;
          const yy = 120 + r * 140 + 130 * (1 - ((x - 540) / 580) ** 2) - 2;
          return <path key={i} d={`M${x - 30} ${yy} L${x + 30} ${yy} L${x} ${yy + 58}Z`} fill={ROLLS[(i + r * 3) % 8]} stroke={INK} strokeWidth={5} strokeLinejoin="round" transform={`rotate(${Math.sin(frame / 25 + i) * 6} ${x} ${yy})`} />;
        })}
      </g>
    ))}
    <rect x={-300} y={FLOOR} width={1680} height={900} fill="#7cc46a" />
    <path d={`M-300 ${FLOOR} H1380`} stroke={INK} strokeWidth={8} />
    <path d={`M-300 ${FLOOR + 160} Q540 ${FLOOR + 90} 1380 ${FLOOR + 160} V2300 H-300Z`} fill="#d9c49a" stroke={INK} strokeWidth={6} />
  </g>
);

export const Sparkle: React.FC<{ x: number; y: number; s: number; c?: string }> = ({ x, y, s, c = "#fff36b" }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -30 Q4 -4 30 0 Q4 4 0 30 Q-4 4 -30 0 Q-4 -4 0 -30Z" fill={c} stroke={INK} strokeWidth={4} />
);
