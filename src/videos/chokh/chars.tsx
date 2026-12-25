// Characters of "মায়ের চোখের ভাষা": looks, the talking eyes, `front` kits and props.
import React from "react";
import { INK, Look, P } from "../dorji/chars";
import { BABAMA } from "../babama/chars";

const J = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type At = { at?: P; s?: number; r?: number };
const tf = ({ at = [0, 0], s = 1, r = 0 }: At) => `translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`;
const HIND = "Hind Siliguri";

export const CHOKH = {
  /** narrator: the same মিতু as in "বাবা-মায়ের অদ্ভুত ঝগড়া" */
  mitu: BABAMA.mitu,
  ma: { skin: "#dca570", hair: "#241d26", style: "bald", top: "#ffb62e", outfit: "shirt", legs: "#8d1f55", fat: 1.0, sleeve: 0.45, saree: { cloth: "#d23a78", border: "#ffd34d" } },
  /** thin, trousers pulled on over the lungi */
  baba: { skin: "#c08450", hair: "#2a2630", style: "wave", top: "#8fd8b6", outfit: "shirt", legs: "#6b5a4a", mustache: true, fat: 0.88, sleeve: 0.55 },
  ronirMa: { skin: "#e6b483", hair: "#4a2c22", style: "bald", top: "#ff9a4a", outfit: "shirt", legs: "#3b2a7a", fat: 1.26, sleeve: 0.45, saree: { cloth: "#6a4fc4", border: "#8ff0d0" } },
} satisfies Record<string, Look>;

/** The mothers' language. order = wide open; soft = half closed, no command in it. Drawn over the normal eyes. */
export const TalkingEyes: React.FC<{ skin: string; gx?: number; gy?: number; size?: number; soft?: boolean; brow?: number }> = ({ skin, gx = 0, gy = 0, size = 1, soft, brow = 12 }) => (
  <g transform="translate(0 -421)" {...J}>
    <path d="M-66 -44 Q0 -62 66 -44 V0 H-66Z" fill={skin} stroke="none" />
    {soft && [-72, 72].map((x) => <ellipse key={x} cx={x} cy={42} rx={17} ry={11} fill="#ef6f6f" opacity={0.5} stroke="none" />)}
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(${d * 43} 0) scale(${size * 0.92})`}>
        <ellipse rx={38} ry={38} fill="#fff" strokeWidth={7} />
        <circle cx={gx * 15} cy={gy * 14 + (soft ? 6 : 0)} r={soft ? 23 : 19} fill="#7a4220" strokeWidth={5} />
        <circle cx={gx * 15} cy={gy * 14 + (soft ? 6 : 0)} r={soft ? 13 : 9} fill={INK} stroke="none" />
        <circle cx={gx * 15 - 7} cy={gy * 14 + (soft ? 6 : 0) - 7} r={soft ? 8 : 6} fill="#fff" stroke="none" />
        {soft && <path d="M-36 -13 A38 38 0 0 1 36 -13 Q0 -32 -36 -13Z" fill={skin} strokeWidth={7} />}
        <path d={`M${d * 33} -20 L${d * 50} -30 M${d * 38} -5 L${d * 56} -9`} strokeWidth={7} />
      </g>
    ))}
    {[-1, 1].map((d) => <path key={d} d={soft ? `M${d * 22} -56 Q${d * 48} -60 ${d * 68} -38` : `M${d * 16} ${-46 + brow / 2} Q${d * 40} ${-52 - brow / 3} ${d * 70} ${-44 - brow / 2}`} fill="none" strokeWidth={9} />)}
  </g>
);

/** gold bangles and small ear studs */
export const MaKit: React.FC = () => (
  <g {...J}>{[-94, 94].map((x) => <circle key={x} cx={x} cy={-388} r={9} fill="#ffd34d" strokeWidth={4} />)}</g>
);

export const RonirMaKit: React.FC = () => (
  <g {...J}>
    <path d="M-52 -322 Q0 -262 52 -322" stroke={INK} strokeWidth={17} fill="none" /><path d="M-52 -322 Q0 -262 52 -322" stroke="#fff6e0" strokeWidth={10} strokeDasharray="1 14" fill="none" />
    <path d="M-52 -322 Q0 -262 52 -322" stroke="#ff6f91" strokeWidth={5} fill="none" opacity={0.5} />
    {[-94, 94].map((x) => <path key={x} d={`M${x} -396 l-9 22 h18Z`} fill="#8ff0d0" strokeWidth={4} />)}
    {[-68, 68].map((x) => <ellipse key={x} cx={x} cy={-386} rx={17} ry={11} fill="#ef6f6f" opacity={0.45} stroke="none" />)}
  </g>
);

/** the lungi he forgot to take off: bunched at the waist, sticking out of the trouser legs */
export const LungiPeek: React.FC = () => (
  <g {...J}>
    <path d="M-72 -146 H72 L76 -86 Q38 -78 6 -88 L0 -106 L-6 -88 Q-38 -78 -76 -86Z" fill="#6b5a4a" strokeWidth={6} />
    <path d="M-72 -138 Q-94 -150 -84 -172 Q-66 -160 -52 -176 Q-34 -160 -18 -176 Q0 -160 18 -176 Q34 -160 52 -176 Q66 -160 84 -172 Q94 -150 72 -138Z" fill="#3b6fc9" strokeWidth={6} />
    <path d="M-78 -156 Q0 -146 78 -156 M-36 -160 V-142 M0 -160 V-142 M36 -160 V-142" stroke="#d6e6ff" strokeWidth={4} fill="none" />
    <path d="M-72 -130 H72" strokeWidth={22} /><path d="M-70 -130 H70" stroke="#a5653a" strokeWidth={11} /><rect x={-13} y={-141} width={26} height={22} rx={4} fill="#ffd34d" strokeWidth={5} />
    {[-34, 34].map((x) => <g key={x}><path d={`M${x - 22} -52 H${x + 22} L${x + 31} -22 Q${x + 16} -12 ${x} -22 Q${x - 16} -12 ${x - 31} -22Z`} fill="#3b6fc9" strokeWidth={6} /><path d={`M${x - 24} -38 H${x + 24} M${x} -50 V-24`} stroke="#d6e6ff" strokeWidth={4} /></g>)}
  </g>
);

export const Handbag: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M-32 4 Q-30 -58 0 -58 Q30 -58 32 4" fill="none" stroke={INK} strokeWidth={15} /><path d="M-32 4 Q-30 -58 0 -58 Q30 -58 32 4" fill="none" stroke="#ff7ba8" strokeWidth={6} />
    <path d="M-52 0 H52 L62 78 Q0 92 -62 78Z" fill="#ff7ba8" strokeWidth={7} /><path d="M-54 14 Q0 54 54 14" fill="none" strokeWidth={5} /><circle cy={35} r={9} fill="#ffd34d" strokeWidth={5} />
  </g>
);

export const Biscuit: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}><circle r={30} fill="#e9ad58" strokeWidth={6} /><circle r={20} fill="none" stroke="#b9772f" strokeWidth={4} />{[[-8, -7], [8, -7], [-8, 8], [8, 8]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={3.5} fill="#8a5420" stroke="none" />)}</g>
);
export const SnackPlate: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <ellipse cy={22} rx={132} ry={28} fill="#fff" strokeWidth={7} /><ellipse cy={18} rx={104} ry={17} fill="#dff0f5" stroke="none" />
    <Biscuit at={[-82, -4]} /><Biscuit at={[-34, 2]} /><Biscuit at={[-58, -34]} />
    {[[28, 2], [78, 0], [54, -32]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r={25} fill="#fffaf0" strokeWidth={6} /><path d={`M${x - 12} ${y - 6} q5 -9 14 -9`} stroke="#d9cfb8" strokeWidth={5} fill="none" /></g>)}
  </g>
);

export const Note500: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <rect x={-78} y={-38} width={156} height={76} rx={6} fill="#a9d8a0" strokeWidth={6} /><rect x={-66} y={-26} width={132} height={52} rx={4} fill="none" stroke="#4d8a4c" strokeWidth={4} />
    <text y={17} textAnchor="middle" fontSize={48} fontWeight={700} fill="#275c33" stroke="none" fontFamily={HIND}>৫০০</text>
  </g>
);

export const EyeDrop: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M-9 -62 L-5 -90 H5 L9 -62Z" fill="#fff" strokeWidth={6} /><rect x={-22} y={-64} width={44} height={22} rx={5} fill="#2f8fd0" strokeWidth={6} />
    <path d="M-28 -42 H28 Q36 -34 36 -22 V44 Q36 56 24 56 H-24 Q-36 56 -36 44 V-22 Q-36 -34 -28 -42Z" fill="#fff" strokeWidth={7} />
    <path d="M-22 8 Q0 -16 22 8 Q0 30 -22 8Z" fill="#dff2fa" strokeWidth={5} /><circle cy={7} r={7} fill={INK} stroke="none" />
  </g>
);

/** the maths script: 13 out of 100 */
export const Khata: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M-72 -96 H46 L74 -68 V96 H-72Z" fill="#fffdf5" strokeWidth={7} /><path d="M46 -96 V-68 H74Z" fill="#dfd8c6" strokeWidth={5} />
    <path d="M-54 48 H56 M-54 72 H56" stroke="#9cc4e8" strokeWidth={4} />
    <ellipse cx={-2} cy={-20} rx={56} ry={46} fill="none" stroke="#e02b3a" strokeWidth={7} transform="rotate(-8)" />
    <text x={-2} y={-20} textAnchor="middle" fontSize={48} fontWeight={700} fill="#e02b3a" stroke="none" fontFamily={HIND}>১৩</text>
    <path d="M-36 -8 H32" stroke="#e02b3a" strokeWidth={5} /><text x={-2} y={18} textAnchor="middle" fontSize={27} fontWeight={700} fill="#e02b3a" stroke="none" fontFamily={HIND}>১০০</text>
  </g>
);

/** tipped cooking pot with one grain of rice left */
export const EmptyPot: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M-90 -30 C-112 70 -56 92 0 92 C56 92 112 70 90 -30Z" fill="#b9c0cc" strokeWidth={8} /><path d="M-70 10 Q-70 52 -40 68" stroke="#eef1f5" strokeWidth={9} fill="none" />
    <ellipse cy={-32} rx={104} ry={36} fill="#d9dee6" strokeWidth={8} /><ellipse cy={-30} rx={80} ry={23} fill="#59606d" strokeWidth={5} />
    <ellipse cx={8} cy={-26} rx={15} ry={6} fill="#fff" strokeWidth={4} transform="rotate(-14 8 -26)" />
  </g>
);

export const Cushion: React.FC<At & { paper?: boolean }> = ({ paper, ...p }) => (
  <g transform={tf(p)} {...J}>
    {paper && <path d="M20 40 L142 14 L158 66 L40 82Z" fill="#fffdf5" strokeWidth={6} />}{paper && <path d="M106 36 l28 -6 M110 52 l28 -6" stroke="#e02b3a" strokeWidth={6} />}
    <path d="M-92 -52 Q0 -72 92 -52 Q104 0 92 52 Q0 70 -92 52 Q-104 0 -92 -52Z" fill="#ffb62e" strokeWidth={8} /><path d="M-52 0 L0 -34 L52 0 L0 34Z" fill="#f0633a" strokeWidth={6} /><circle r={9} fill="#fff" strokeWidth={5} />
  </g>
);

export const Sofa: React.FC<At & { w?: number }> = ({ w = 640, ...p }) => (
  <g transform={tf(p)} {...J}>
    <rect x={-w / 2 + 30} y={-250} width={w - 60} height={220} rx={40} fill="#3fa79b" strokeWidth={8} /><rect x={-w / 2 + 20} y={-110} width={w - 40} height={84} rx={24} fill="#63c4b6" strokeWidth={8} />
    {[-1, 1].map((d) => <rect key={d} x={d < 0 ? -w / 2 - 20 : w / 2 - 60} y={-170} width={80} height={160} rx={34} fill="#2f8a80" strokeWidth={8} />)}
  </g>
);
