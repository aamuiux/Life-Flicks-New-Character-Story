// Sets and props for "নুরু মামার অদ্ভুত ভুল": a clone of "নুরু টি স্টল" from the user's earlier Nuru Mama video
// (tin roof, wooden sign, jar shelves, hanging bananas, kettle on a clay stove, teal counter with the "চা গরম গরম" panel),
// plus the bench, the tea glasses, the biscuit, the বাকির খাতা, newspaper clippings, rain and a few inserts.
import React from "react";
import { INK } from "../dorji/chars";
import { HIND } from "../dorji/font";

export const GROUND = 1500; // pavement line
export const BEHIND = 1400; // Nuru Mama's feet, hidden by the counter
export const FRONT = 1760; // customers' feet in front of the counter
const S = 7;
export const txt = (size: number, fill: string, extra: React.SVGProps<SVGTextElement> = {}) => ({ fontSize: size, fill, fontFamily: HIND, fontWeight: 700, textAnchor: "middle" as const, ...extra });

const Building: React.FC<{ x: number; y: number; w: number; c: string; night?: number; rows?: number }> = ({ x, y, w, c, night = 0, rows = 6 }) => (
  <g>
    <rect x={x} y={y} width={w} height={1500} fill={night ? "#2c3260" : c} stroke={INK} strokeWidth={6} />
    <rect x={x - 8} y={y - 18} width={w + 16} height={24} fill={night ? "#232850" : "#5a6070"} stroke={INK} strokeWidth={5} />
    {Array.from({ length: rows * 3 }, (_, i) => {
      const cx = x + 24 + (i % 3) * ((w - 48) / 3);
      const cy = y + 40 + Math.floor(i / 3) * 150;
      return <g key={i}><rect x={cx} y={cy} width={(w - 48) / 3 - 18} height={96} fill={night ? (i % 4 ? "#ffd86b" : "#1d2248") : "#465a7a"} stroke={INK} strokeWidth={4} /><path d={`M${cx - 4} ${cy + 100} h${(w - 48) / 3 - 10}`} stroke={INK} strokeWidth={5} /></g>;
    })}
  </g>
);

/** street behind the stall: four coloured blocks, a pole with wires, sky */
export const City: React.FC<{ night?: number; dusk?: number }> = ({ night = 0, dusk = 0 }) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill={night ? "#1c2148" : dusk ? "#f6b26b" : "#a7dcf3"} />
    {!night && <circle cx={760} cy={dusk ? 420 : 160} r={70} fill={dusk ? "#ffdf8a" : "#fff3b0"} opacity={0.9} />}
    {!night && !dusk && <g fill="#fff"><ellipse cx={200} cy={150} rx={90} ry={34} /><ellipse cx={250} cy={130} rx={60} ry={36} /></g>}
    <Building x={-260} y={220} w={420} c="#8fcfc0" night={night} />
    <Building x={180} y={300} w={300} c="#f3e1b0" night={night} />
    <Building x={480} y={120} w={300} c="#b9a3e0" night={night} />
    <Building x={790} y={260} w={480} c="#f3cf6b" night={night} />
    <rect x={930} y={300} width={22} height={1220} fill="#5a5f70" stroke={INK} strokeWidth={4} />
    <path d="M-400 360 Q300 420 940 330 M-400 390 Q300 450 940 360 M940 330 Q1200 300 1480 340" stroke={INK} strokeWidth={4} fill="none" />
    <rect x={-400} y={GROUND} width={1880} height={1000} fill={night ? "#3e4260" : "#b9b0a2"} />
    {Array.from({ length: 6 }, (_, r) => <path key={r} d={`M-400 ${GROUND + 70 + r * 90} H1480`} stroke={night ? "#33364f" : "#a69c8d"} strokeWidth={4} />)}
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-400 + (i % 15) * 130 + (Math.floor(i / 15) % 2) * 65} ${GROUND + 70 + (i % 6) * 90} v90`} stroke={night ? "#33364f" : "#a69c8d"} strokeWidth={4} />)}
  </g>
);

export const TeaGlass: React.FC<{ x: number; y: number; s?: number; fill?: number; steam?: number; frame?: number; tea?: string }> = ({ x, y, s = 1, fill = 0.75, steam = 0, frame = 0, tea = "#b8682e" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {steam > 0 && [0, 1].map((i) => <path key={i} d={`M${-10 + i * 20} -70 q${12} ${-20 - Math.sin(frame / 9 + i) * 8} 0 -42`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.7 * steam} strokeLinecap="round" />)}
    <path d="M-30 -60 L30 -60 L24 0 L-24 0Z" fill="#e8f4fa" opacity={0.65} />
    <path d={`M${-30 + 6 * (1 - fill)} ${-60 * fill} L${30 - 6 * (1 - fill)} ${-60 * fill} L24 0 L-24 0Z`} fill={tea} />
    <path d="M-30 -60 L30 -60 L24 0 L-24 0Z" fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-20 -50 L-17 -10" stroke="#fff" strokeWidth={5} opacity={0.6} />
  </g>
);

export const Kettle: React.FC<{ x: number; y: number; s?: number; r?: number; shine?: boolean }> = ({ x, y, s = 1, r = 0, shine }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M58 -40 Q120 -60 130 -110 L144 -104 Q136 -40 66 -10Z" fill="#c9d1da" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-80 0 Q-90 -90 0 -100 Q90 -90 80 0Z" fill="#d6dde5" stroke={INK} strokeWidth={S} />
    <path d="M-60 -96 Q0 -190 60 -96" fill="none" stroke={INK} strokeWidth={10} />
    <ellipse cx={0} cy={-100} rx={30} ry={10} fill="#aab3bd" stroke={INK} strokeWidth={5} />
    <path d="M-50 -70 Q-56 -30 -40 -12" stroke="#fff" strokeWidth={9} fill="none" opacity={0.8} strokeLinecap="round" />
    {shine && [[-110, -120], [110, -170], [0, -210]].map(([sx, sy], i) => <path key={i} transform={`translate(${sx} ${sy})`} d="M0 -22 Q3 -3 22 0 Q3 3 0 22 Q-3 3 -22 0 Q-3 -3 0 -22Z" fill="#fff36b" stroke={INK} strokeWidth={4} />)}
  </g>
);

const Stove: React.FC<{ x: number; y: number; frame: number }> = ({ x, y, frame }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-100 0 L-80 -110 L80 -110 L100 0Z" fill="#d9773f" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
    <rect x={-60} y={-80} width={120} height={50} rx={24} fill="#3b2a24" stroke={INK} strokeWidth={5} />
    {[-30, 0, 30].map((fx, i) => <path key={i} d={`M${fx - 9} -36 q9 ${-26 - 6 * Math.sin(frame / 5 + i)} 18 0Z`} fill={i === 1 ? "#ffd23c" : "#ff7a2f"} />)}
  </g>
);

export const Bananas: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -40 V0" stroke={INK} strokeWidth={6} />
    {[-50, -25, 0, 25, 50].map((a, i) => <path key={i} transform={`rotate(${a})`} d="M0 0 Q30 60 10 130 Q-6 130 -6 120 Q10 70 -10 4Z" fill="#ffd23c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />)}
  </g>
);

const Jar: React.FC<{ x: number; y: number; lid: string; dot: string }> = ({ x, y, lid, dot }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-42} y={-110} width={84} height={110} rx={14} fill="#eef6fa" opacity={0.85} stroke={INK} strokeWidth={5} />
    <rect x={-46} y={-130} width={92} height={26} rx={8} fill={lid} stroke={INK} strokeWidth={5} />
    {[[-18, -26], [14, -24], [-2, -52], [-22, -74], [18, -70]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={16} fill={dot} stroke={INK} strokeWidth={3} />)}
  </g>
);

/** the closed red book that lives on the counter */
export const KhataClosed: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-26} width={160} height={30} rx={4} fill="#fbf3dc" stroke={INK} strokeWidth={4} />
    <rect x={-84} y={-40} width={168} height={22} rx={4} fill="#d8323c" stroke={INK} strokeWidth={5} />
    <text x={0} y={-2} {...txt(20, "#d8323c")}>বাকির খাতা</text>
  </g>
);

/** নুরু টি স্টল. night: the flap half down, one bulb. The counter is drawn separately (Counter), in front of Nuru. */
export const StallBack: React.FC<{ frame: number; night?: number; dusk?: number; flap?: number; noKettle?: boolean }> = ({ frame, night = 0, dusk = 0, flap = 0, noKettle }) => (
  <g>
    <City night={night} dusk={dusk} />
    {/* back wall: planks */}
    <rect x={70} y={420} width={940} height={760} fill={night ? "#4a3428" : "#6e4a33"} stroke={INK} strokeWidth={S} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M70 ${470 + i * 80} H1010`} stroke={night ? "#3a281f" : "#5c3d2a"} strokeWidth={5} />)}
    <rect x={70} y={420} width={30} height={1080} fill="#c8954f" stroke={INK} strokeWidth={5} />
    <rect x={980} y={420} width={30} height={1080} fill="#c8954f" stroke={INK} strokeWidth={5} />
    <g opacity={night ? 0.6 : 1}>
      {/* hanging packets */}
      <path d="M120 470 H900" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 11 }, (_, i) => <g key={i} transform={`translate(${140 + i * 70} 470)`}><rect x={-24} y={0} width={48} height={70} rx={6} fill={["#e8333f", "#f6b83c", "#3a8fd6", "#2fb56a", "#e8333f", "#9a5bd6", "#f6b83c", "#3a8fd6", "#f07a3c", "#2fb56a", "#e8333f"][i]} stroke={INK} strokeWidth={4} /><rect x={-14} y={16} width={28} height={16} rx={3} fill="#fff" opacity={0.85} /></g>)}
      {/* shelves with jars */}
      <rect x={110} y={720} width={620} height={20} fill="#c8954f" stroke={INK} strokeWidth={5} />
      <Jar x={180} y={718} lid="#e8333f" dot="#f2c06b" /><Jar x={300} y={718} lid="#2f8a4a" dot="#f6d34a" /><Jar x={420} y={718} lid="#3a6fd6" dot="#e89a5a" />
      <rect x={110} y={900} width={860} height={20} fill="#c8954f" stroke={INK} strokeWidth={5} />
      {[[150, "#2f8a4a"], [220, "#e8333f"], [290, "#3a6fd6"]].map(([px, c], i) => <rect key={i} x={(px as number) - 30} y={790} width={60} height={110} rx={6} fill={c as string} stroke={INK} strokeWidth={5} />)}
      <Jar x={420} y={898} lid="#f6b83c" dot="#7fd36a" /><Jar x={840} y={898} lid="#9a5bd6" dot="#f6d34a" />
      {/* red radio */}
      <g transform="translate(820 660)">
        <rect x={-80} y={-60} width={160} height={110} rx={12} fill="#d8323c" stroke={INK} strokeWidth={S} />
        <rect x={-50} y={-30} width={70} height={30} rx={4} fill="#f6d78a" stroke={INK} strokeWidth={4} />
        <circle cx={46} cy={0} r={22} fill="#7a1f26" stroke={INK} strokeWidth={4} />
        <path d="M-60 -60 L-90 -110" stroke={INK} strokeWidth={5} />
      </g>
      <Bananas x={930} y={500} s={0.9} />
      {/* the hanging bulb */}
      <path d="M560 420 V480" stroke={INK} strokeWidth={4} />
      <circle cx={560} cy={500} r={24} fill={night ? "#fff6b8" : "#dfe8ee"} stroke={INK} strokeWidth={5} />
    </g>
    {night > 0 && <circle cx={560} cy={520} r={480} fill="#ffe7a0" opacity={0.16} />}
    {/* tin roof */}
    <path d="M20 440 L60 330 L1020 330 L1060 440Z" fill={night ? "#59607a" : "#8d9bb0"} stroke={INK} strokeWidth={S} strokeLinejoin="round" />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${70 + i * 62} 335 L${44 + i * 64} 436`} stroke={night ? "#474d66" : "#6f7c92"} strokeWidth={5} />)}
    {/* the wooden sign */}
    <g>
      <rect x={250} y={190} width={580} height={150} rx={14} fill="#a8683a" stroke={INK} strokeWidth={S + 1} />
      <rect x={266} y={206} width={548} height={118} rx={10} fill="none" stroke="#7a4524" strokeWidth={5} />
      <path d="M320 190 L340 120 M760 190 L740 120" stroke={INK} strokeWidth={5} />
      <text x={540} y={278} {...txt(80, "#fff", { stroke: INK, strokeWidth: 9, paintOrder: "stroke" })}>নুরু টি স্টল</text>
      <text x={540} y={318} {...txt(30, "#fff2c9")}>চা • বিস্কুট • কলা</text>
    </g>
    {!noKettle && (
      <g>
        <Stove x={850} y={1150} frame={frame} />
        <Kettle x={850} y={1040} s={0.85} />
      </g>
    )}
    {/* the wooden flap, lowered at night */}
    {flap > 0 && (
      <g>
        <rect x={70} y={430} width={940} height={640 * flap} fill="#8a5a33" stroke={INK} strokeWidth={S} />
        {Array.from({ length: Math.floor((640 * flap) / 60) }, (_, i) => <path key={i} d={`M70 ${480 + i * 60} H1010`} stroke="#6e4426" strokeWidth={5} />)}
      </g>
    )}
  </g>
);

export const Counter: React.FC<{ night?: number; glasses?: number; khata?: boolean }> = ({ night = 0, glasses = 4, khata = true }) => (
  <g>
    <rect x={60} y={1140} width={960} height={40} rx={8} fill="#c8954f" stroke={INK} strokeWidth={S} />
    <rect x={80} y={1178} width={920} height={320} fill={night ? "#1d5a63" : "#2a7f8c"} stroke={INK} strokeWidth={S} />
    {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${160 + i * 80} 1180 V1496`} stroke={night ? "#184e56" : "#236e7a"} strokeWidth={5} />)}
    <g transform="translate(540 1340)">
      <rect x={-260} y={-120} width={520} height={240} rx={16} fill="#fbf0d8" stroke={INK} strokeWidth={6} />
      <rect x={-240} y={-100} width={480} height={200} rx={12} fill="none" stroke="#d8323c" strokeWidth={5} strokeDasharray="16 12" />
      <text x={-60} y={40} {...txt(150, "#c22a33")}>চা</text>
      <g transform="translate(90 40)"><TeaGlass x={0} y={0} s={1.4} fill={0.8} /></g>
      <text x={-20} y={96} {...txt(34, "#1d6b75")}>গরম গরম</text>
      {[[215, 70, "#f6b83c"], [215, -70, "#3a8fd6"]].map(([fx, fy, c], i) => (
        <g key={i} transform={`translate(${fx} ${fy})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={14 * Math.cos((a * Math.PI) / 180)} cy={14 * Math.sin((a * Math.PI) / 180)} r={11} fill={c as string} stroke={INK} strokeWidth={3} />)}<circle r={7} fill="#ffd23c" stroke={INK} strokeWidth={3} /></g>
      ))}
    </g>
    {/* tray of glasses and the book */}
    <rect x={150} y={1128} width={260} height={14} rx={6} fill="#dfe6ec" stroke={INK} strokeWidth={4} />
    {Array.from({ length: glasses }, (_, i) => <TeaGlass key={i} x={185 + i * 62} y={1128} s={0.62} fill={i % 2 ? 0.75 : 0} />)}
    {khata && <KhataClosed x={640} y={1140} s={0.9} />}
  </g>
);

export const Bench: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 560 }) => (
  <g>
    {[x + 40, x + w - 60].map((lx) => <rect key={lx} x={lx} y={y + 30} width={22} height={150} fill="#7a4a2a" stroke={INK} strokeWidth={5} />)}
    <rect x={x} y={y} width={w} height={40} rx={8} fill="#a8703f" stroke={INK} strokeWidth={S} />
  </g>
);
export const Stool: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-60 0 L-74 140 M60 0 L74 140" stroke="#7a4a2a" strokeWidth={16} strokeLinecap="round" />
    <ellipse cx={0} cy={0} rx={90} ry={22} fill="#b0773f" stroke={INK} strokeWidth={S} />
  </g>
);

export const Biscuit: React.FC<{ x: number; y: number; s?: number; r?: number; half?: boolean }> = ({ x, y, s = 1, r = 0, half }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={half ? "M-50 -24 L10 -24 L4 -8 L14 4 L6 24 L-50 24 Q-56 24 -56 18 L-56 -18 Q-56 -24 -50 -24Z" : "M-50 -24 H50 Q56 -24 56 -18 V18 Q56 24 50 24 H-50 Q-56 24 -56 18 V-18 Q-56 -24 -50 -24Z"} fill="#e8b65a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-34, -14, 6, 26].filter((dx) => !half || dx < 0).map((dx) => <circle key={dx} cx={dx} cy={0} r={4} fill="#b07a2a" />)}
  </g>
);

export const Bun: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 0 Q-64 -60 0 -64 Q64 -60 60 0Z" fill="#e5a14f" stroke={INK} strokeWidth={5} />
    <path d="M-40 -30 q10 -10 20 0 M0 -44 q10 -10 20 0 M24 -24 q10 -10 20 0" stroke="#fbe1b0" strokeWidth={5} fill="none" />
    <rect x={-64} y={-4} width={128} height={12} rx={5} fill="#d38a3a" stroke={INK} strokeWidth={4} />
  </g>
);
export const Singara: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-50 0 L0 -70 L50 0 Q0 14 -50 0Z" fill="#e0a043" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
);
export const Cake: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-50} y={-50} width={100} height={50} rx={6} fill="#f2c27a" stroke={INK} strokeWidth={5} />
    <rect x={-50} y={-62} width={100} height={18} rx={6} fill="#ffb3c7" stroke={INK} strokeWidth={5} />
  </g>
);

/** Sajib's green file; open shows a photocopied certificate */
export const FileFolder: React.FC<{ x: number; y: number; s?: number; r?: number; open?: boolean; wet?: boolean }> = ({ x, y, s = 1, r = 0, open, wet }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {open ? (
      <g>
        <rect x={-300} y={-200} width={600} height={400} rx={10} fill="#3f9e6a" stroke={INK} strokeWidth={S} />
        <rect x={-270} y={-180} width={260} height={360} fill="#f7f4ea" stroke={INK} strokeWidth={5} />
        <rect x={10} y={-180} width={260} height={360} fill="#f7f4ea" stroke={INK} strokeWidth={5} />
        <text x={-140} y={-120} {...txt(30, "#2a3a8c")}>সার্টিফিকেট</text>
        <text x={-140} y={-70} {...txt(26, "#5a5f70")}>মাস্টার্স (পাস)</text>
        <circle cx={-140} cy={60} r={46} fill="none" stroke="#d8323c" strokeWidth={6} />
        <text x={-140} y={72} {...txt(26, "#d8323c")}>সিল</text>
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M40 ${-140 + i * 50} h${200 - (i % 3) * 30}`} stroke="#9aa5b8" strokeWidth={6} />)}
        <text x={140} y={150} {...txt(24, "#8a8f9c")}>ফটোকপি</text>
      </g>
    ) : (
      <g>
        <rect x={-110} y={-80} width={220} height={160} rx={8} fill={wet ? "#2f7a54" : "#3f9e6a"} stroke={INK} strokeWidth={S} />
        <rect x={-110} y={-80} width={60} height={20} rx={4} fill="#2f7a54" stroke={INK} strokeWidth={4} />
        {wet && [[-60, 0], [20, 30], [60, -30]].map(([dx, dy], i) => <path key={i} d={`M${dx} ${dy} q-8 14 0 22 q8 -8 0 -22Z`} fill="#bfe6ff" stroke={INK} strokeWidth={3} />)}
      </g>
    )}
  </g>
);

/** an old shoe whose sole flaps open */
export const Shoe: React.FC<{ x: number; y: number; s?: number; flap: number }> = ({ x, y, s = 1, flap }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${flap * 18} -180 0)`}>
      <path d="M-200 0 Q-200 -20 -180 -20 L180 -20 Q220 -20 220 10 L220 20 L-200 20Z" fill="#8a6a4a" stroke={INK} strokeWidth={S} />
    </g>
    <path d="M-190 -20 L-180 -170 Q-120 -190 -40 -150 L120 -120 Q210 -100 210 -20Z" fill="#4a3428" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
    <path d="M-120 -150 L-20 -110 M-110 -120 L-10 -86" stroke="#d9cbb0" strokeWidth={6} />
    {flap > 0.3 && <path d="M140 -6 l20 10 M170 -6 l14 14" stroke={INK} strokeWidth={4} />}
  </g>
);

/** a newspaper page with job ads; cut: how many are cut out */
export const Newspaper: React.FC<{ x: number; y: number; s?: number; r?: number; cut?: number }> = ({ x, y, s = 1, r = 0, cut = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-260} y={-340} width={520} height={680} fill="#efe9d8" stroke={INK} strokeWidth={S} />
    <text x={0} y={-270} {...txt(48, INK)}>দৈনিক খবর</text>
    <path d="M-230 -240 H230" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 4 }, (_, i) => {
      const ax = i % 2 ? 20 : -230, ay = -210 + Math.floor(i / 2) * 260;
      return i < cut ? <rect key={i} x={ax} y={ay} width={210} height={220} fill="#6e4a33" stroke={INK} strokeWidth={4} strokeDasharray="10 8" /> : (
        <g key={i}><rect x={ax} y={ay} width={210} height={220} fill="#fffdf2" stroke={INK} strokeWidth={4} /><text x={ax + 105} y={ay + 50} {...txt(30, "#c22a33")}>নিয়োগ</text>{[0, 1, 2, 3].map((k) => <path key={k} d={`M${ax + 20} ${ay + 90 + k * 32} h${170 - (k % 2) * 40}`} stroke="#9aa5b8" strokeWidth={6} />)}</g>
      );
    })}
  </g>
);
export const Scissors: React.FC<{ x: number; y: number; s?: number; r?: number; open: number }> = ({ x, y, s = 1, r = 0, open }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[-1, 1].map((d) => (
      <g key={d} transform={`rotate(${d * open * 18})`}>
        <path d={`M0 0 L150 ${d * 8} L0 ${d * 14}Z`} fill="#d6dde5" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <circle cx={-46} cy={d * 22} r={26} fill="none" stroke="#e8333f" strokeWidth={13} />
      </g>
    ))}
    <circle r={7} fill={INK} />
  </g>
);

/** an open বাকির খাতা. page: "ads" (job clippings, one circled) | "sajib" (his page, empty) */
export const KhataOpen: React.FC<{ x: number; y: number; s?: number; r?: number; page: "ads" | "sajib"; ads?: number; circle?: number }> = ({ x, y, s = 1, r = 0, page, ads = 6, circle = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-410} y={-300} width={820} height={600} rx={14} fill="#c4473a" stroke={INK} strokeWidth={S} />
    {[-1, 1].map((d) => (
      <g key={d}>
        <rect x={d < 0 ? -390 : 0} y={-280} width={390} height={560} fill="#fffdf6" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${d < 0 ? -370 : 20} ${-200 + i * 48} h350`} stroke="#bcd3ee" strokeWidth={3} />)}
      </g>
    ))}
    <path d="M0 -280 V280" stroke={INK} strokeWidth={6} />
    {page === "ads" ? (
      <g>
        {Array.from({ length: 6 }, (_, i) => i < ads && (
          <g key={i} transform={`translate(${(i % 2 ? 195 : -195) + ((i * 37) % 30) - 15} ${-170 + Math.floor(i / 2) * 175}) rotate(${((i * 53) % 12) - 6})`}>
            <rect x={-150} y={-70} width={300} height={140} fill="#efe9d8" stroke={INK} strokeWidth={4} />
            <text x={0} y={-24} {...txt(30, "#c22a33")}>নিয়োগ বিজ্ঞপ্তি</text>
            {[0, 1].map((k) => <path key={k} d={`M-120 ${10 + k * 30} h${240 - k * 70}`} stroke="#9aa5b8" strokeWidth={6} />)}
            <rect x={-30} y={-84} width={60} height={22} fill="#f3e7b0" opacity={0.8} />
          </g>
        ))}
        {circle > 0 && <ellipse cx={195} cy={5} rx={180} ry={95} fill="none" stroke="#d8323c" strokeWidth={10} pathLength={100} strokeDasharray={`${circle * 100} 200`} transform="rotate(-4 195 5)" />}
      </g>
    ) : (
      <g>
        <text x={-195} y={-215} {...txt(44, "#2a3a8c")}>রশিদ চাচা</text>
        {Array.from({ length: 8 }, (_, i) => <text key={i} x={-195} y={-150 + i * 48} {...txt(30, "#5a5f70")}>{["চা — ১০", "বিস্কুট — ৫", "চা — ১০", "চা — ১০", "বিস্কুট — ৫", "চা — ১০", "চা — ১০", "বিস্কুট — ৫"][i]}</text>)}
        <text x={195} y={-215} {...txt(44, "#2a3a8c")}>সজীব</text>
      </g>
    )}
  </g>
);

/** rain streaks over the whole frame (screen space) */
export const Rain: React.FC<{ frame: number; amount?: number }> = ({ frame, amount = 1 }) => (
  <g opacity={0.55 * amount}>
    {Array.from({ length: 70 }, (_, i) => {
      const x = (i * 157) % 1400 - 160;
      const y = ((i * 263 + frame * 38) % 2300) - 300;
      return <path key={i} d={`M${x} ${y} l-22 70`} stroke="#cfe3ff" strokeWidth={5} strokeLinecap="round" />;
    })}
  </g>
);

/** a glossy cafe front for the closing contrast */
export const Cafe: React.FC = () => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="#2b2f45" />
    <rect x={90} y={360} width={900} height={1160} rx={20} fill="#3b3f58" stroke={INK} strokeWidth={S} />
    <rect x={130} y={420} width={820} height={160} rx={14} fill="#1d2033" stroke={INK} strokeWidth={5} />
    <text x={540} y={530} {...txt(90, "#f6d78a")}>☕ ক্যাফে</text>
    <rect x={150} y={640} width={780} height={760} rx={12} fill="#bfe3f2" opacity={0.85} stroke={INK} strokeWidth={6} />
    {[[300, 1100], [540, 1000], [780, 1100]].map(([lx, ly], i) => <g key={i}><path d={`M${lx} 640 V${ly - 200}`} stroke={INK} strokeWidth={4} /><path d={`M${lx - 50} ${ly - 200} h100 l-20 40 h-60Z`} fill="#f6d78a" stroke={INK} strokeWidth={4} /></g>)}
    <rect x={-400} y={1520} width={1880} height={900} fill="#555a70" />
    <g transform="translate(760 1310) rotate(4)">
      <rect x={-170} y={-120} width={340} height={240} rx={16} fill="#fffdf6" stroke={INK} strokeWidth={6} />
      <text x={0} y={-50} {...txt(40, INK)}>কফি</text>
      <text x={0} y={50} {...txt(84, "#d8323c")}>৳৩৫০</text>
    </g>
  </g>
);

/** Dhaka, 1990: office blocks with closed doors, in sepia */
export const OldDhaka: React.FC = () => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="#e9d6b0" />
    {[[-120, 420, 380], [300, 300, 420], [760, 460, 420]].map(([bx, by, bw], i) => (
      <g key={i}>
        <rect x={bx} y={by} width={bw} height={1200} fill="#cdb48a" stroke="#5a4630" strokeWidth={6} />
        {Array.from({ length: 12 }, (_, j) => <rect key={j} x={bx + 30 + (j % 3) * (bw / 3 - 6)} y={by + 40 + Math.floor(j / 3) * 150} width={bw / 3 - 50} height={90} fill="#a88d62" stroke="#5a4630" strokeWidth={4} />)}
      </g>
    ))}
    <g transform="translate(510 1160)">
      <rect x={-140} y={0} width={280} height={340} fill="#7a5c3a" stroke="#5a4630" strokeWidth={6} />
      <path d="M-140 0 L140 340 M140 0 L-140 340" stroke="#a83a2a" strokeWidth={14} />
      <rect x={-180} y={-90} width={360} height={80} rx={8} fill="#f3e7c8" stroke="#5a4630" strokeWidth={5} />
      <text x={0} y={-35} {...txt(46, "#5a4630")}>অফিস</text>
    </g>
    <rect x={-400} y={1500} width={1880} height={900} fill="#bba27a" />
  </g>
);

/** a calendar page */
export const Calendar: React.FC<{ x: number; y: number; s?: number; year: string }> = ({ x, y, s = 1, year }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-170} width={300} height={340} rx={14} fill="#fffdf6" stroke={INK} strokeWidth={S} />
    <rect x={-150} y={-170} width={300} height={90} rx={14} fill="#d8323c" stroke={INK} strokeWidth={S} />
    {[-80, 80].map((rx) => <rect key={rx} x={rx - 10} y={-196} width={20} height={50} rx={8} fill="#5a5f70" stroke={INK} strokeWidth={4} />)}
    <text x={0} y={50} {...txt(100, INK)}>{year}</text>
  </g>
);

/** a box of sweets */
export const Sweets: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-50} width={160} height={100} rx={8} fill="#f7f4ea" stroke={INK} strokeWidth={S} />
    <path d="M-80 -10 H80 M0 -50 V50" stroke="#d8323c" strokeWidth={10} />
    <path d="M-14 -50 q14 -30 28 0" stroke="#d8323c" strokeWidth={8} fill="none" />
  </g>
);
