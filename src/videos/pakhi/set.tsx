import React from "react";
import { INK } from "../dorji/chars";
import { FLOOR, Floor } from "../dorji/set";

export { FLOOR, Floor };
const Line = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const };

/** small colourful bird. flap 0..1 raises the wing, beak 0..1 opens it, look -1..1 moves the pupil */
export const Bird: React.FC<{ x: number; y: number; s?: number; flap?: number; beak?: number; look?: number; up?: number; flip?: boolean; face?: "sad" | "happy" | "plain"; blink?: boolean }> = ({
  x, y, s = 1, flap = 0, beak = 0, look = 0, up = 0, flip, face = "plain", blink,
}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {/* tail */}
    <path d="M-52 6 L-104 -10 L-96 14 L-108 34 L-50 26Z" fill="#2f8fd8" {...Line} strokeWidth={6} />
    {/* legs */}
    <path d="M-10 44 v18 M14 44 v18" stroke="#e98a2a" strokeWidth={7} strokeLinecap="round" />
    {/* body */}
    <ellipse cx={0} cy={6} rx={60} ry={50} fill="#ffcf3a" {...Line} />
    <ellipse cx={12} cy={22} rx={34} ry={26} fill="#ff9a3c" />
    {/* head */}
    <circle cx={36} cy={-44} r={40} fill="#ffcf3a" {...Line} />
    <path d="M14 -82 q10 -26 26 -6 q8 -22 22 -2" fill="#ff5a5a" {...Line} strokeWidth={5} />
    {/* beak */}
    <g transform="translate(72 -40)">
      <path d={`M0 -10 L34 ${-2 - beak * 6} L0 2Z`} fill="#ff8a1e" {...Line} strokeWidth={5} />
      <path d={`M0 2 L28 ${6 + beak * 16} L0 12Z`} fill="#e96d12" {...Line} strokeWidth={5} />
    </g>
    {/* eye */}
    {blink ? (
      <path d="M38 -50 q12 9 24 0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    ) : face === "happy" ? (
      <path d="M36 -46 q13 -16 26 0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    ) : (
      <g>
        <circle cx={50} cy={-50} r={15} fill="#fff" stroke={INK} strokeWidth={5} />
        <circle cx={52 + look * 5} cy={-50 - up * 6} r={8} fill={INK} />
        <circle cx={55 + look * 5} cy={-54 - up * 6} r={3} fill="#fff" />
      </g>
    )}
    {face === "sad" && <path d="M34 -72 L62 -64" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
    {/* wing, hinged at the shoulder */}
    <g transform={`translate(-6 -6) rotate(${-flap * 70})`}>
      <path d="M0 0 C40 -6 50 30 20 44 C0 52 -40 40 -46 20 C-30 18 -16 8 0 0Z" fill="#33b5a5" {...Line} strokeWidth={6} />
      <path d="M-30 24 q14 4 26 -2 M-18 34 q14 2 24 -6" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    </g>
  </g>
);

/** dome bird cage standing on its base; door 0..1 swings the front door open. children are drawn inside, behind the bars */
export const Cage: React.FC<{ x: number; y: number; s?: number; door?: number; lock?: boolean; swing?: boolean; children?: React.ReactNode }> = ({ x, y, s = 1, door = 0, lock, swing, children }) => {
  const W = 190, H = 300;
  const bars = Array.from({ length: 11 }, (_, i) => -W + (i * 2 * W) / 10);
  const dw = swing ? 204 : 120, dh = swing ? 252 : 170, dx = -dw / 2, dy = -dh - 22;
  const open = Math.cos(door * Math.PI * 0.48);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* back */}
      <path d={`M${-W} 0 V${-H} C${-W} ${-H - 190} ${W} ${-H - 190} ${W} ${-H} V0Z`} fill="#fff8e6" opacity={0.55} />
      {children}
      {/* bars */}
      <g stroke="#7a5230" strokeWidth={8} fill="none" strokeLinecap="round">
        {bars.map((bx) => (
          <path key={bx} d={swing && bx > dx && bx < dx + dw
            ? `M${bx} 0 V${dy + dh + 8} M${bx} ${dy - 8} V${-H} Q${bx * 0.55} ${-H - 150 + Math.abs(bx) * 0.35} 0 ${-H - 142}`
            : `M${bx} 0 V${-H} Q${bx * 0.55} ${-H - 150 + Math.abs(bx) * 0.35} 0 ${-H - 142}`} />
        ))}
        {swing && <rect x={dx} y={dy} width={dw} height={dh} rx={8} stroke="#5d3b1f" strokeWidth={9} />}
        <path d={swing ? `M${-W} ${-H} H${W} M${-W} ${-H / 2} H${dx} M${dx + dw} ${-H / 2} H${W}` : `M${-W} ${-H} H${W} M${-W} ${-H / 2} H${W}`} />
      </g>
      {/* door, on top of the bars */}
      <g transform={swing ? `translate(${dx} ${dy}) scale(-0.78 1) skewY(-10)` : `translate(${dx} ${dy}) scale(${open} 1)`}>
        <rect x={0} y={0} width={dw} height={dh} rx={8} fill="#fff8e6" fillOpacity={0.35} stroke="#5d3b1f" strokeWidth={10} />
        {[24, 48, 72, 96].map((bx) => <path key={bx} d={`M${bx} 0 V${dh}`} stroke="#5d3b1f" strokeWidth={6} />)}
      </g>
      {lock && (
        <g transform={`translate(${dx + dw * open} ${dy + dh / 2})`}>
          <path d="M-16 -8 V-24 a16 16 0 0 1 32 0 V-8" fill="none" stroke={INK} strokeWidth={8} />
          <rect x={-26} y={-10} width={52} height={42} rx={8} fill="#f6c445" {...Line} strokeWidth={6} />
          <circle cx={0} cy={8} r={6} fill={INK} />
        </g>
      )}
      {/* top ring and base */}
      <circle cx={0} cy={-H - 160} r={24} fill="none" stroke="#5d3b1f" strokeWidth={10} />
      <rect x={-W - 22} y={-14} width={2 * W + 44} height={34} rx={14} fill="#b9773d" {...Line} />
      <rect x={-W - 22} y={-H - 8} width={2 * W + 44} height={16} rx={8} fill="#b9773d" {...Line} strokeWidth={5} />
    </g>
  );
};

export const Perch: React.FC<{ y: number }> = ({ y }) => (
  <path d={`M-150 ${y} H150`} stroke="#8a5a2f" strokeWidth={14} strokeLinecap="round" />
);

export const Bowl: React.FC<{ x: number; y: number; s?: number; water?: boolean; full?: number }> = ({ x, y, s = 1, water, full = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {!water && full > 0 && [-22, -6, 10, 24, -14, 4, 18].map((sx, i) => <ellipse key={i} cx={sx} cy={-16 - (i > 3 ? 10 : 0)} rx={9} ry={6} fill="#e2b15a" stroke={INK} strokeWidth={3} opacity={full} />)}
    <path d="M-44 -18 H44 Q40 22 0 22 Q-40 22 -44 -18Z" fill={water ? "#4fa8e8" : "#e85a5a"} {...Line} strokeWidth={6} />
    {water && <ellipse cx={0} cy={-18} rx={44} ry={8} fill="#9ad8ff" stroke={INK} strokeWidth={5} opacity={full} />}
  </g>
);

/** a living room with a big window of open sky; sky 0..1 brightens the view */
export const SkyRoom: React.FC<{ frame: number; wall?: string; sky?: number; night?: boolean }> = ({ frame, wall = "#f3dcb2", sky = 1, night }) => {
  const drift = (frame * 0.35) % 1600;
  return (
    <g>
      <rect x={-300} y={-300} width={1680} height={FLOOR + 300} fill={wall} />
      <rect x={-300} y={1150} width={1680} height={FLOOR - 1150} fill="#e6c995" />
      <path d={`M-300 1150 H1380`} stroke="#b98a55" strokeWidth={8} />
      {/* window */}
      <g>
        <rect x={150} y={250} width={780} height={760} rx={14} fill="#5d3b1f" {...Line} />
        <clipPath id="sky-clip"><rect x={182} y={282} width={716} height={696} /></clipPath>
        <g clipPath="url(#sky-clip)">
          <rect x={182} y={282} width={716} height={696} fill={night ? "#1d2c5e" : "#5cc2f5"} />
          <rect x={182} y={282} width={716} height={696} fill="#cfefff" opacity={0.35 * (1 - sky)} />
          {[0, 1, 2].map((i) => {
            const cx = ((i * 560 + drift) % 1600) - 200;
            const cy = 400 + i * 160;
            return (
              <g key={i} fill="#fff" opacity={0.95}>
                <ellipse cx={cx} cy={cy} rx={90} ry={34} />
                <ellipse cx={cx - 40} cy={cy - 20} rx={48} ry={36} />
                <ellipse cx={cx + 30} cy={cy - 28} rx={56} ry={42} />
              </g>
            );
          })}
          <circle cx={780} cy={420} r={70} fill="#ffe46b" opacity={sky} />
          {/* far birds */}
          {[0, 1].map((i) => {
            const bx = ((frame * (1.6 + i * 0.5) + i * 400) % 1000) + 100;
            const by = 600 + i * 90 + Math.sin(frame / 20 + i) * 10;
            const w = Math.sin(frame / 5 + i) * 10;
            return <path key={i} d={`M${bx - 26} ${by - w} Q${bx - 12} ${by - 12} ${bx} ${by} Q${bx + 12} ${by - 12} ${bx + 26} ${by - w}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
          })}
          {/* distant trees */}
          <path d="M182 978 V860 Q260 780 340 860 Q420 790 500 870 Q600 800 690 870 Q790 790 898 860 V978Z" fill="#6cc46a" stroke={INK} strokeWidth={6} />
        </g>
        <path d="M540 282 V978 M182 630 H898" stroke="#5d3b1f" strokeWidth={22} />
        <rect x={130} y={1000} width={820} height={34} rx={10} fill="#8a5a2f" {...Line} />
      </g>
      {/* curtains */}
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(540 0) scale(${d} 1) translate(-540 0)`}>
          <path d={`M90 200 H260 Q${250 + Math.sin(frame / 50) * 8} 620 300 1060 H90Z`} fill="#e0525a" {...Line} />
          <path d="M140 220 Q130 640 150 1050 M200 220 Q196 640 220 1050" stroke="#b8323c" strokeWidth={6} fill="none" />
        </g>
      ))}
      <rect x={60} y={186} width={960} height={26} rx={12} fill="#7a4a2a" {...Line} />
      <Floor />
    </g>
  );
};

/** a small table for the cage */
export const Stand: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 260 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={36} rx={8} fill="#a86a38" {...Line} />
    <path d={`M${-w / 2 + 30} 36 V${FLOOR - y + 140} M${w / 2 - 30} 36 V${FLOOR - y + 140}`} stroke={INK} strokeWidth={30} strokeLinecap="round" />
    <path d={`M${-w / 2 + 30} 36 V${FLOOR - y + 140} M${w / 2 - 30} 36 V${FLOOR - y + 140}`} stroke="#8a5a2f" strokeWidth={18} strokeLinecap="round" />
  </g>
);

/** study room: wall, bookshelf, window with curtains, desk */
export const Study: React.FC<{ frame: number; wall?: string }> = ({ frame, wall = "#dfe6f0" }) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={FLOOR + 300} fill={wall} />
    <g>
      <rect x={-40} y={330} width={360} height={470} rx={10} fill="#bfe6ff" {...Line} />
      <path d="M140 330 V800 M-40 565 H320" stroke="#fff" strokeWidth={16} />
      <rect x={-40} y={330} width={360} height={470} rx={10} fill="none" {...Line} />
      <path d={`M-80 300 H60 Q${50 + Math.sin(frame / 50) * 6} 560 80 840 H-80Z M360 300 H220 Q${230 - Math.sin(frame / 50) * 6} 560 200 840 H360Z`} fill="#3f6fd1" {...Line} />
    </g>
    {/* bookshelf */}
    <g transform="translate(720 360)">
      <rect x={0} y={0} width={330} height={560} rx={8} fill="#a8703f" {...Line} />
      {[140, 280, 420].map((sy) => <rect key={sy} x={0} y={sy} width={330} height={16} fill="#8a5a2f" stroke={INK} strokeWidth={5} />)}
      {[0, 1, 2].map((r) =>
        ["#ef5b5b", "#2fb5a4", "#f6c445", "#6d7fe0", "#ee7fb4", "#68b95a"].map((c, i) => (
          <rect key={`${r}${i}`} x={20 + i * 48} y={r * 140 + 34 + (i % 2) * 14} width={38} height={106 - (i % 2) * 14} rx={4} fill={c} stroke={INK} strokeWidth={4} />
        )),
      )}
    </g>
    {/* framed certificate */}
    <g transform="translate(420 420) rotate(-2)">
      <rect x={0} y={0} width={210} height={160} rx={6} fill="#fff4d6" {...Line} />
      <path d="M40 52 H170 M40 86 H150 M40 116 H120" stroke="#c9a55a" strokeWidth={9} strokeLinecap="round" />
    </g>
    <Floor fill="#e8e1d4" grid="#cfc5b3" />
  </g>
);

export const Desk: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 560 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={44} rx={10} fill="#b0773f" {...Line} />
    <rect x={-w / 2 + 20} y={44} width={w - 40} height={FLOOR - y + 40} rx={8} fill="#9a6535" {...Line} />
    <path d={`M${-w / 2 + 60} ${110} H${w / 2 - 60}`} stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={140} r={9} fill={INK} />
  </g>
);

/** a sheet of paper with a little drawing: kind "dream" (paint palette + camera), "plan" (doctor cross) */
export const Paper: React.FC<{ x: number; y: number; r?: number; s?: number; kind: "dream" | "plan"; fold?: number }> = ({ x, y, r = 0, s = 1, kind, fold = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 - fold * 0.5)} ${s})`}>
    <rect x={-90} y={-115} width={180} height={230} rx={8} fill="#fffdf6" {...Line} strokeWidth={6} />
    {kind === "dream" ? (
      <g>
        <path d="M-50 -40 C-70 -100 50 -110 54 -54 C58 -20 24 -30 16 -10 C8 10 -34 10 -50 -40Z" fill="#f6d9a6" stroke={INK} strokeWidth={5} />
        {[["#ef5b5b", -30, -60], ["#2fb5a4", 0, -76], ["#6d7fe0", 28, -64], ["#f6c445", -36, -30]].map(([c, cx, cy]) => <circle key={String(c)} cx={Number(cx)} cy={Number(cy)} r={10} fill={String(c)} stroke={INK} strokeWidth={3} />)}
        <rect x={-46} y={26} width={92} height={60} rx={10} fill="#3a3a48" stroke={INK} strokeWidth={5} />
        <circle cx={0} cy={56} r={20} fill="#7fd4ff" stroke={INK} strokeWidth={5} />
        <rect x={-20} y={16} width={30} height={14} rx={4} fill="#3a3a48" stroke={INK} strokeWidth={4} />
      </g>
    ) : (
      <g>
        <rect x={-22} y={-70} width={44} height={110} rx={6} fill="#e8333f" stroke={INK} strokeWidth={5} />
        <rect x={-55} y={-37} width={110} height={44} rx={6} fill="#e8333f" stroke={INK} strokeWidth={5} />
        <path d="M-60 66 H60 M-60 92 H30" stroke="#9aa3b5" strokeWidth={9} strokeLinecap="round" />
      </g>
    )}
  </g>
);

/** living room with a sofa and a side window */
export const Lounge: React.FC<{ frame: number; wall?: string; dim?: number }> = ({ frame, wall = "#f6d9d9", dim = 0 }) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={FLOOR + 300} fill={wall} />
    <g transform="translate(700 300)">
      <rect x={0} y={0} width={330} height={430} rx={10} fill="#a9dcf7" {...Line} />
      <path d="M165 0 V430 M0 215 H330" stroke="#fff" strokeWidth={14} />
      <rect x={0} y={0} width={330} height={430} rx={10} fill="none" {...Line} />
      <path d={`M-40 -20 H90 Q${80 + Math.sin(frame / 50) * 6} 220 110 460 H-40Z M370 -20 H240 Q${250 - Math.sin(frame / 50) * 6} 220 220 460 H370Z`} fill="#f08a3c" {...Line} />
    </g>
    <g transform="translate(110 380)">
      <rect x={0} y={0} width={240} height={180} rx={8} fill="#fff4d6" {...Line} />
      <path d="M30 140 L90 70 L130 110 L170 60 L210 140Z" fill="#68b95a" stroke={INK} strokeWidth={5} />
      <circle cx={70} cy={50} r={20} fill="#f6c445" stroke={INK} strokeWidth={5} />
    </g>
    <g transform="translate(540 1110)">
      <rect x={-420} y={-120} width={840} height={150} rx={40} fill="#5f7fd6" {...Line} />
      <rect x={-460} y={0} width={920} height={150} rx={40} fill="#6d8fe4" {...Line} />
      <rect x={-500} y={-60} width={100} height={210} rx={40} fill="#5f7fd6" {...Line} />
      <rect x={400} y={-60} width={100} height={210} rx={40} fill="#5f7fd6" {...Line} />
    </g>
    <Floor fill="#efe2cf" grid="#d8c7ad" />
    <rect x={-300} y={-300} width={1680} height={2520} fill="#2a2440" opacity={dim} />
  </g>
);

/** dining room: table with bills and papers */
export const Dining: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={FLOOR + 300} fill="#e4ead8" />
    <g transform="translate(400 300)">
      <rect x={0} y={0} width={280} height={360} rx={10} fill="#bfe6ff" {...Line} />
      <path d="M140 0 V360 M0 180 H280" stroke="#fff" strokeWidth={14} />
      <rect x={0} y={0} width={280} height={360} rx={10} fill="none" {...Line} />
    </g>
    <g transform="translate(140 340)">
      <circle cx={70} cy={70} r={70} fill="#fff" {...Line} />
      <path d={`M70 70 L70 25 M70 70 L${70 + Math.cos(frame / 60) * 35} ${70 + Math.sin(frame / 60) * 35}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
    </g>
    <Floor fill="#eadfca" grid="#d2c3a6" />
  </g>
);

export const Table: React.FC<{ x: number; y: number; w?: number; papers?: number }> = ({ x, y, w = 620, papers = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={36} rx={8} fill="#c88a4f" {...Line} />
    <rect x={-w / 2 + 30} y={36} width={22} height={260} fill="#8a5a2f" {...Line} strokeWidth={5} />
    <rect x={w / 2 - 52} y={36} width={22} height={260} fill="#8a5a2f" {...Line} strokeWidth={5} />
    {papers > 0 && (
      <g>
        <rect x={-120} y={-14} width={130} height={20} rx={4} fill="#fffdf6" stroke={INK} strokeWidth={4} transform="rotate(-4 -55 -4)" />
        <rect x={20} y={-16} width={110} height={22} rx={4} fill="#fff4d6" stroke={INK} strokeWidth={4} transform="rotate(5 75 -5)" />
        <rect x={-40} y={-34} width={90} height={26} rx={6} fill="#2fb5a4" stroke={INK} strokeWidth={4} />
      </g>
    )}
  </g>
);

export const Mirror: React.FC<{ x: number; y: number; children?: React.ReactNode }> = ({ x, y, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={0} rx={230} ry={330} fill="#b9773d" {...Line} />
    <clipPath id="mirror-clip"><ellipse cx={0} cy={0} rx={200} ry={300} /></clipPath>
    <ellipse cx={0} cy={0} rx={200} ry={300} fill="#d8eef7" stroke={INK} strokeWidth={6} />
    <g clipPath="url(#mirror-clip)">{children}</g>
    <path d="M-120 -170 L-60 -230 M-130 -110 L-40 -200" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
  </g>
);

/** wide open sky over green hills; rise 0..1 warms the light */
export const OpenSky: React.FC<{ frame: number; rise?: number }> = ({ frame, rise = 1 }) => (
  <g>
    <defs>
      <linearGradient id="sky-g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3aa7f0" />
        <stop offset="0.65" stopColor="#9fdcff" />
        <stop offset="1" stopColor="#ffe2a6" />
      </linearGradient>
    </defs>
    <rect x={-600} y={-2400} width={2280} height={4800} fill="url(#sky-g)" />
    <g transform={`translate(760 520) rotate(${frame * 0.15})`} opacity={0.35 * rise}>
      {Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 0 L900 -70 L900 70Z" fill="#fff6b0" transform={`rotate(${i * 30})`} />)}
    </g>
    <circle cx={760} cy={520} r={110} fill="#ffe46b" {...Line} />
    {[[-100, 300, 1.2], [300, -200, 1], [-200, -800, 1.3], [500, -1300, 1.1], [60, 800, 0.9]].map(([cx, cy, s], i) => {
      const x = ((Number(cx) + frame * (0.5 + i * 0.15)) % 1700) - 300;
      return (
        <g key={i} transform={`translate(${x} ${cy}) scale(${s})`} fill="#fff" stroke={INK} strokeWidth={6}>
          <path d="M-120 30 Q-130 -20 -70 -20 Q-60 -80 0 -70 Q50 -110 90 -50 Q150 -50 130 30Z" />
        </g>
      );
    })}
    <path d="M-600 1500 Q-100 1250 380 1420 Q800 1260 1680 1440 V2600 H-600Z" fill="#7ccf62" {...Line} />
    <path d="M-600 1650 Q200 1480 700 1640 Q1100 1520 1680 1620 V2600 H-600Z" fill="#5fb84e" {...Line} />
    {[[120, 1400], [900, 1380], [420, 1560]].map(([tx, ty], i) => (
      <g key={i} transform={`translate(${tx} ${ty})`}>
        <rect x={-16} y={-40} width={32} height={90} fill="#8a5a2f" {...Line} strokeWidth={5} />
        <circle cx={0} cy={-90} r={80} fill="#3f9a4c" {...Line} />
        <circle cx={-40} cy={-120} r={18} fill="#ef5b5b" stroke={INK} strokeWidth={4} />
        <circle cx={30} cy={-70} r={16} fill="#ef5b5b" stroke={INK} strokeWidth={4} />
      </g>
    ))}
  </g>
);

/** a heart that turns into a padlock: lock 0..1 grows the shackle and keyhole */
export const HeartLock: React.FC<{ x: number; y: number; s?: number; lock: number }> = ({ x, y, s = 1, lock }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M-70 -40 V${-110 - 10 * lock} a70 70 0 0 1 140 0 V-40`} fill="none" stroke={INK} strokeWidth={34} opacity={lock} />
    <path d={`M-70 -40 V${-110 - 10 * lock} a70 70 0 0 1 140 0 V-40`} fill="none" stroke="#b9c2cf" strokeWidth={20} opacity={lock} />
    <path d="M0 170 C-200 40 -190 -110 -80 -110 C-30 -110 0 -70 0 -40 C0 -70 30 -110 80 -110 C190 -110 200 40 0 170Z" fill={lock > 0.5 ? "#c94a5e" : "#ef4f6d"} {...Line} strokeWidth={9} />
    <g opacity={lock}>
      <circle cx={0} cy={0} r={26} fill={INK} />
      <path d="M-12 10 L12 10 L8 70 L-8 70Z" fill={INK} />
    </g>
  </g>
);
