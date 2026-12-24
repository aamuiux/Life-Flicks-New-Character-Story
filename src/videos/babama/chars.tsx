// Characters of "বাবা-মায়ের অদ্ভুত ঝগড়া": looks, `front` pieces (glasses on the nose tip, aanchal tucked in, slapped cheek) and the props.
import React from "react";
import { INK, Look, P } from "../dorji/chars";

const J = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type At = { at?: P; s?: number; r?: number };
const tf = ({ at = [0, 0], s = 1, r = 0 }: At) => `translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`;

const baba: Look = { skin: "#c98b55", hair: "#3a3540", style: "bald", top: "#f6f4ec", outfit: "sando", legs: "#7a4fa3", lungi: true, mustache: true, streaks: true, fat: 1.2 };
export const BABAMA = {
  /** narrator, 19: kameez, salwar, messy top knot */
  mitu: { skin: "#e0a56e", hair: "#241d26", style: "bun", top: "#ff7f5c", trim: "#ffe27a", outfit: "panjabi", legs: "#ffd45e", fat: 0.86, sleeve: 0.5, barefoot: "#ff8fb3" },
  baba,
  /** the same man dressed for the office */
  babaOffice: { ...baba, top: "#a9cdf0", outfit: "shirt", legs: "#4a4f66", lungi: false },
  /** saree, head covered */
  ma: { skin: "#d89f68", hair: "#241d26", style: "short", top: "#f28a2e", outfit: "shirt", legs: "#167f86", fat: 1.12, sleeve: 0.45, saree: { cloth: "#1a939b", border: "#ffc83d" } },
} satisfies Record<string, Look>;

/** loose strands, ear studs and the orna */
/** `neat`: no stray hairs on the bun */
export const MituKit: React.FC<{ neat?: boolean }> = ({ neat }) => (
  <g {...J}>
    <path d="M-62 -330 Q0 -262 62 -330 L78 -306 Q0 -212 -78 -306Z" fill="#ffd45e" strokeWidth={6} />
    <path d="M-76 -100 H76" stroke="#ffe27a" strokeWidth={13} />
    <path d="M-50 -238 h.1 M50 -238 h.1 M-46 -160 h.1 M46 -160 h.1 M0 -186 h.1 M0 -132 h.1" stroke="#ffe27a" strokeWidth={13} />
    <g transform="translate(0 -428)">
      {!neat && <path d="M-24 -138 Q-46 -166 -66 -158 M8 -148 Q14 -178 40 -176 M36 -124 Q64 -138 74 -124" fill="none" strokeWidth={7} />}
      {/* side-swept fringe and long locks that frame the face */}
      {[-1, 1].map((d) => <path key={d} transform={`scale(${d} 1)`} d="M70 -78 C112 -52 122 0 112 60 Q108 100 90 112 Q98 70 90 34 Q88 -26 58 -62Z" fill="#241d26" strokeWidth={6} />)}
      <path d="M-86 -52 Q-44 -104 36 -84 Q74 -72 88 -40 Q48 -60 4 -62 Q-46 -62 -86 -28Z" fill="#241d26" strokeWidth={6} />
      <path d="M-40 -88 Q0 -76 40 -88" stroke="#ff4f7b" strokeWidth={13} fill="none" />
      {[-103, 103].map((x) => <circle key={x} cx={x * 0.9} cy={74} r={8} fill="#ffd23c" strokeWidth={4} />)}
    </g>
  </g>
);

/** reading glasses that have slid to the tip of the nose: he looks over them */
export const NoseGlasses: React.FC = () => (
  <g transform="translate(0 -404)" fill="#ffffff55" stroke="#b3262f" strokeWidth={7} strokeLinecap="round">
    <path d="M0 14 C16 6 50 10 64 40 C42 34 24 42 0 30 C-24 42 -42 34 -64 40 C-50 10 -16 6 0 14Z" fill="#4b4550" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-62 -6 L-100 -22 M62 -6 L100 -22 M-10 -4 Q0 -10 10 -4" fill="none" />
    <path d="M-60 -12 H-10 Q-10 12 -35 12 Q-60 12 -60 -12Z M10 -12 H60 Q60 12 35 12 Q10 12 10 -12Z" strokeLinejoin="round" />
  </g>
);

export const OfficeKit: React.FC = () => (
  <g {...J}>
    <path d="M-14 -300 H14 L9 -278 L20 -196 L0 -174 L-20 -196 L-9 -278Z" fill="#b3262f" strokeWidth={5} />
    <path d="M34 -262 h40 v36 q-20 12 -40 0Z" fill="#c8e0f7" strokeWidth={4} />
    <path d="M46 -262 v-14 M58 -262 v-12" stroke="#2f6fb5" strokeWidth={7} />
  </g>
);

export const Briefcase: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M-20 0 V-18 H20 V0" fill="none" strokeWidth={9} />
    <rect x={-58} y={0} width={116} height={78} rx={10} fill="#7b4a2c" strokeWidth={7} />
    <path d="M-58 30 H58" strokeWidth={5} /><rect x={-10} y={22} width={20} height={18} rx={3} fill="#ffd23c" strokeWidth={4} />
  </g>
);

/** aanchal tucked in at the waist, bangles: ready for battle */
export const MaKit: React.FC = () => (
  <g {...J}>
    <path d="M40 -214 Q88 -238 104 -200 Q112 -164 84 -126 Q70 -160 44 -178Z" fill="#1a939b" strokeWidth={6} />
    <path d="M101 -184 Q104 -160 84 -130" stroke="#ffc83d" strokeWidth={10} fill="none" />
  </g>
);

/** a slapped cheek: red, swollen, with stars */
export const Slapped: React.FC<{ frame?: number }> = ({ frame = 0 }) => (
  <g transform="translate(0 -428)" {...J}>
    <path d="M92 -4 Q136 14 126 52 Q112 88 68 78" fill="#ef7f70" strokeWidth={7} />
    <ellipse cx={82} cy={38} rx={36} ry={34} fill="#ef7f70" stroke="none" />
    <path d="M58 22 L92 12 M56 38 L98 32 M60 54 L96 52 M68 68 L90 70" stroke="#c9363f" strokeWidth={8} />
    {[0, 1, 2, 3].map((i) => { const a = frame / 14 + (i * Math.PI) / 2; return <Star key={i} at={[Math.cos(a) * 150, -128 + Math.sin(a) * 34]} s={0.9} />; })}
  </g>
);

export const Star: React.FC<At & { fill?: string }> = ({ fill = "#ffd62e", ...p }) => (
  <path transform={tf(p)} d="M0 -26 L8 -9 L26 -7 L12 6 L16 25 L0 15 L-16 25 L-12 6 L-26 -7 L-8 -9Z" fill={fill} strokeWidth={5} {...J} />
);

export const Phone: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <rect x={-26} y={-46} width={52} height={92} rx={10} fill="#2b2a35" strokeWidth={6} /><rect x={-17} y={-34} width={34} height={64} rx={3} fill="#8fe0ff" strokeWidth={0} stroke="none" />
    <path d="M-6 -12 L10 -2 L-6 8Z" fill="#fff" stroke="none" />
  </g>
);

/** wooden-handled spatula: Ma's pointer, gavel and weapon */
export const Khunti: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M0 40 V-86" stroke={INK} strokeWidth={22} /><path d="M0 -30 V-86" stroke="#c9ced8" strokeWidth={9} /><path d="M0 40 V-28" stroke="#a5653a" strokeWidth={12} />
    <path d="M-26 -84 H26 L32 -146 Q0 -160 -32 -146Z" fill="#d9dee6" strokeWidth={6} /><path d="M-12 -98 v-34 M12 -98 v-34" strokeWidth={5} />
  </g>
);

export const Cup: React.FC<At & { steam?: boolean }> = ({ steam, ...p }) => (
  <g transform={tf(p)} {...J}>
    <path d="M30 -16 Q58 -20 52 4 Q46 20 24 16" fill="none" strokeWidth={8} />
    <path d="M-34 -28 H34 L26 24 Q0 34 -26 24Z" fill="#fff" strokeWidth={6} /><ellipse cx={0} cy={-28} rx={34} ry={9} fill="#b9692e" strokeWidth={6} />
    <path d="M-30 -4 Q0 6 30 -4" stroke="#e8434f" strokeWidth={7} fill="none" />
    <ellipse cx={0} cy={30} rx={46} ry={8} fill="#fff" strokeWidth={5} />
    {steam && <path d="M-12 -46 q-12 -16 0 -30 q12 -16 0 -30 M14 -46 q-12 -16 0 -30 q12 -16 0 -30" stroke="#fff" strokeWidth={7} fill="none" />}
  </g>
);

export const TeaTray: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <Cup at={[-56, -36]} s={0.85} steam /><Cup at={[48, -36]} s={0.85} steam />
    <path d="M-122 -12 H122 L108 14 H-108Z" fill="#c9414b" strokeWidth={6} />
  </g>
);

export const SugarJar: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M-50 -70 H50 Q62 -58 60 -40 V52 Q60 66 44 66 H-44 Q-60 66 -60 52 V-40 Q-62 -58 -50 -70Z" fill="#dff2fa" strokeWidth={7} />
    <path d="M-52 -4 Q-20 -24 10 -8 T52 -14 V50 Q52 58 42 58 H-42 Q-52 58 -52 50Z" fill="#fff" stroke="#b9cfda" strokeWidth={4} />
    <rect x={-54} y={-96} width={108} height={28} rx={8} fill="#e8434f" strokeWidth={7} />
    <rect x={-40} y={2} width={80} height={40} rx={6} fill="#ffe08a" strokeWidth={5} />
    <text y={31} textAnchor="middle" fontSize={32} fontWeight={700} fill={INK} stroke="none" fontFamily="Hind Siliguri">চিনি</text>
  </g>
);

export const Charger: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M-34 6 C-120 40 -20 90 40 56 S96 -30 40 -40 S-20 4 78 24" stroke={INK} strokeWidth={16} fill="none" /><path d="M-34 6 C-120 40 -20 90 40 56 S96 -30 40 -40 S-20 4 78 24" stroke="#fff" strokeWidth={7} fill="none" />
    <path d="M-52 -52 v-20 M-28 -52 v-20" stroke="#8d93a1" strokeWidth={9} /><rect x={-70} y={-54} width={60} height={62} rx={10} fill="#fff" strokeWidth={6} />
    <rect x={72} y={14} width={30} height={20} rx={3} fill="#c9ced8" strokeWidth={5} />
  </g>
);

export const MudSandals: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    {[-36, 36].map((x) => (
      <g key={x} transform={`translate(${x} 0) rotate(${x / 5})`}>
        <path d="M-22 -50 Q0 -74 22 -50 L18 48 Q0 62 -18 48Z" fill="#ff8fb3" strokeWidth={6} /><path d="M0 -40 L-20 0 M0 -40 L20 0" stroke="#d8327a" strokeWidth={10} fill="none" />
        <path d="M-21 22 q10 -14 18 0 q10 -16 23 -2 L18 50 Q0 64 -18 50Z" fill="#7a4d2b" strokeWidth={5} /><circle cx={-8} cy={-22} r={6} fill="#7a4d2b" strokeWidth={0} stroke="none" />
      </g>
    ))}
    <path d="M-84 66 q14 -10 24 2 M70 70 q12 -12 22 0" stroke="#7a4d2b" strokeWidth={12} fill="none" />
  </g>
);

export const GREEN = "#35b34a";
export const Lid: React.FC<At & { fill?: string }> = ({ fill = GREEN, ...p }) => (
  <g transform={tf(p)} {...J}><path d="M-62 8 Q-56 -34 0 -36 Q56 -34 62 8Z" fill={fill} strokeWidth={7} /><circle cy={-44} r={12} fill={fill} strokeWidth={6} /><path d="M-36 -10 Q-26 -22 -8 -24" stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} /></g>
);

export const Bowl: React.FC<At & { lid?: boolean }> = ({ lid, ...p }) => (
  <g transform={tf(p)} {...J}>
    {!lid && <><circle cx={-26} cy={-14} r={22} fill="#e8434f" strokeWidth={5} /><path d="M0 -8 q6 -40 40 -34 q8 26 -14 38Z" fill="#6f3b97" strokeWidth={5} /><circle cx={4} cy={-20} r={17} fill="#8ccf4d" strokeWidth={5} /></>}
    <path d="M-60 -8 H60 Q56 44 26 50 H-26 Q-56 44 -60 -8Z" fill="#f4f1ea" strokeWidth={7} /><path d="M-55 12 Q0 24 55 12" stroke="#2f8fd0" strokeWidth={7} fill="none" />
    {lid && <Lid at={[0, -14]} s={1.05} />}
  </g>
);

export const Jug: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M44 -40 Q92 -44 84 6 Q76 40 42 36" fill="none" strokeWidth={13} />
    <path d="M-50 -76 L-66 -88 H46 V56 Q44 68 30 68 H-34 Q-48 68 -50 56Z" fill="#cfeaf7" strokeWidth={7} /><path d="M-46 0 Q0 -12 42 0 V52 Q40 62 28 62 H-32 Q-44 62 -46 52Z" fill="#6cc3ea" stroke="none" />
  </g>
);
export const Bottle: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M-14 -84 H14 V-64 Q32 -52 32 -30 V58 Q32 68 22 68 H-22 Q-32 68 -32 58 V-30 Q-32 -52 -14 -64Z" fill="#dff2fa" strokeWidth={7} /><path d="M-28 10 H28 V56 Q28 63 20 63 H-20 Q-28 63 -28 56Z" fill="#6cc3ea" stroke="none" /><rect x={-19} y={-104} width={38} height={22} rx={5} fill="#f28a2e" strokeWidth={6} />
  </g>
);

export const Sandesh: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M-92 -44 L-76 -92 H76 L92 -44Z" fill="#ff9db8" strokeWidth={6} />
    {[-54, 0, 54].map((x) => <g key={x}><path d={`M${x - 24} -18 L${x - 18} -52 H${x + 18} L${x + 24} -18Z`} fill="#fff1cf" strokeWidth={5} /><circle cx={x} cy={-38} r={5} fill="#6fae3f" stroke="none" /></g>)}
    <rect x={-96} y={-28} width={192} height={62} rx={6} fill="#e8434f" strokeWidth={7} />
    <text y={16} textAnchor="middle" fontSize={36} fontWeight={700} fill="#fff" stroke="none" fontFamily="Hind Siliguri">সন্দেশ</text>
  </g>
);
export const Porota: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <ellipse cy={18} rx={98} ry={24} fill="#fff" strokeWidth={6} />
    {[6, -8, -22].map((y, i) => <g key={y}><ellipse cx={i * 5 - 5} cy={y} rx={76} ry={20} fill="#efb95f" strokeWidth={5} /><path d={`M${i * 5 - 40} ${y} q16 -9 30 0 M${i * 5 + 6} ${y + 4} q16 -8 28 -2`} stroke="#b97428" strokeWidth={5} fill="none" /></g>)}
  </g>
);

export const Trophy: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M-40 -78 Q-84 -84 -74 -44 Q-66 -20 -30 -22 M40 -78 Q84 -84 74 -44 Q66 -20 30 -22" fill="none" stroke={INK} strokeWidth={18} /><path d="M-40 -78 Q-84 -84 -74 -44 Q-66 -20 -30 -22 M40 -78 Q84 -84 74 -44 Q66 -20 30 -22" fill="none" stroke="#ffc83d" strokeWidth={7} />
    <path d="M-46 -96 H46 Q46 -14 12 0 V22 H34 V42 H-34 V22 H-12 V0 Q-46 -14 -46 -96Z" fill="#ffd23c" strokeWidth={7} /><path d="M-26 -78 Q-26 -40 -12 -24" stroke="#fff" strokeWidth={8} fill="none" />
  </g>
);

export const Elach: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}><path d="M0 -58 Q34 -26 26 20 Q16 52 0 58 Q-16 52 -26 20 Q-34 -26 0 -58Z" fill="#a9cf6a" strokeWidth={7} /><path d="M0 -44 V46 M-12 -26 Q-16 8 -8 38 M12 -26 Q16 8 8 38" stroke="#5f8d35" strokeWidth={5} fill="none" /><path d="M0 -58 q4 -14 14 -16" strokeWidth={8} fill="none" /></g>
);

export const Sofa: React.FC<At & { w?: number }> = ({ w = 640, ...p }) => (
  <g transform={tf(p)} {...J}>
    <rect x={-w / 2 + 30} y={-250} width={w - 60} height={220} rx={40} fill="#e56b82" strokeWidth={8} /><rect x={-w / 2 + 20} y={-110} width={w - 40} height={84} rx={24} fill="#f3889c" strokeWidth={8} />
    {[-1, 1].map((d) => <rect key={d} x={d < 0 ? -w / 2 - 20 : w / 2 - 60} y={-170} width={80} height={160} rx={34} fill="#d6556e" strokeWidth={8} />)}
  </g>
);
