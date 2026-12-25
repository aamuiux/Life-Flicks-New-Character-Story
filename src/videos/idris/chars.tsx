// Characters of "ইদ্রিস পিয়নের কাক": looks, head pieces, the crows, the goat and the props that travel.
import React from "react";
import { INK, Look, P } from "../dorji/chars";

const J = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const ratan: Look = { skin: "#d29a63", hair: "#1f1c24", style: "wave", top: "#f6f4ec", outfit: "sando", legs: "#2f6fb5", lungi: true, towel: "#d8434f", fat: 0.95 };
const chairman: Look = { skin: "#dca36c", hair: "#17131c", style: "wave", top: "#7fc4d8", trim: "#f7f3e4", outfit: "panjabi", legs: "#f4efe2", mustache: true, fat: 1.25 };
const king: Look = { skin: "#b97c4a", hair: "#17131c", style: "none", top: "#7b3fa0", trim: "#ffd23c", outfit: "panjabi", legs: "#d8434f", mustache: true, fat: 1.05 };

export const IDRIS = {
  /** narrator, ঘরজামাই: sando genji, lungi, gamchha */
  ratan,
  /** after the crows took his sandals and gamchha */
  ratanBare: { ...ratan, towel: undefined, barefoot: ratan.skin },
  /** sandals gone, gamchha still there */
  ratanNoShoe: { ...ratan, barefoot: ratan.skin },
  /** retired postman: still wears the khaki */
  idris: { skin: "#a96e40", hair: "#e9e7ee", style: "short", top: "#c2a063", outfit: "shirt", legs: "#8d713c", glasses: true, mustache: true, beard: "#f1eff4", fat: 0.82 },
  /** father-in-law: big belly, big moustache */
  kadam: { skin: "#c98b55", hair: "#2a2630", style: "bald", top: "#a8323f", trim: "#ffd23c", outfit: "panjabi", legs: "#33406b", lungi: true, mustache: true, streaks: true, fat: 1.5 },
  amma: { skin: "#d29a63", hair: "#b9b5c0", style: "short", top: "#2f8f5b", outfit: "shirt", legs: "#f5f1e4", fat: 0.92, sleeve: 0.5, saree: { cloth: "#f5f1e4", border: "#2f8f5b" } },
  parul: { skin: "#e6ae78", hair: "#1f1c24", style: "short", top: "#f2b63c", outfit: "shirt", legs: "#d9365e", fat: 0.92, sleeve: 0.45, saree: { cloth: "#d9365e", border: "#ffd23c" } },
  chairman,
  chairmanBald: { ...chairman, style: "none" },
  king,
  kingHair: { ...king, style: "wave" },
  /** tea stall owner */
  dokandar: { skin: "#b97c4a", hair: "#26222a", style: "kid", top: "#ef8a3a", outfit: "shirt", legs: "#4d6a45", lungi: true, sleeve: 0.45, band: "#d8434f", fat: 1.1 },
} satisfies Record<string, Look>;

/** the postman's peaked cap and shoulder bag; goes in the `front` slot */
export const PostmanKit: React.FC = () => (
  <g {...J}>
    <path d="M62 -318 L-78 -176" stroke={INK} strokeWidth={24} />
    <path d="M62 -318 L-78 -176" stroke="#7a4a2a" strokeWidth={12} />
    <g transform="translate(-86 -146) rotate(-5)">
      <rect x={-54} y={-42} width={108} height={86} rx={10} fill="#8f5a33" strokeWidth={7} />
      <path d="M-54 -34 Q-54 -42 -44 -42 H44 Q54 -42 54 -34 L36 6 H-36Z" fill="#a76c40" strokeWidth={6} />
      <circle cx={0} cy={4} r={8} fill="#f0c23c" strokeWidth={5} />
      <path d="M-30 -42 L-24 -64 L18 -60 L20 -42Z" fill="#fff" strokeWidth={5} />
    </g>
    <g transform="translate(0 -428)">
      <path d="M-102 -66 C-146 -168 146 -168 102 -66 Q0 -100 -102 -66Z" fill="#b08d4f" strokeWidth={7} />
      <path d="M-102 -68 Q0 -102 102 -68 L103 -46 Q0 -80 -103 -46Z" fill="#7a2f33" strokeWidth={7} />
      <path d="M-78 -55 Q0 -78 78 -55 Q58 -40 0 -46 Q-58 -40 -78 -55Z" fill="#33303c" strokeWidth={6} />
      <circle cx={0} cy={-112} r={15} fill="#f0c23c" strokeWidth={5} />
    </g>
  </g>
);

/** আম্মা's age: grey hair at the parting, smile lines, crow's feet */
export const AmmaAge: React.FC = () => (
  <g transform="translate(0 -428)" fill="none" strokeLinecap="round">
    <path d="M-74 -44 Q-52 -86 0 -88 Q52 -86 74 -44 Q44 -72 0 -76 Q-44 -72 -74 -44Z" fill="#d6d3dc" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-34 38 Q-42 52 -32 62 M34 38 Q42 52 32 62 M-62 -10 l-12 -6 M-62 0 l-13 2 M62 -10 l12 -6 M62 0 l13 2" stroke="#8d5c33" strokeWidth={5} />
  </g>
);

/** bald shine */
export const Shine: React.FC = () => (
  <g transform="translate(0 -428)" stroke="#fff" strokeLinecap="round" fill="none">
    <path d="M-58 -62 Q-34 -82 -6 -84" strokeWidth={11} />
    <path d="M16 -83 l8 1" strokeWidth={11} />
  </g>
);

export const Crown: React.FC = () => (
  <g transform="translate(0 -428)" {...J}>
    <path d="M-84 -54 L-100 -142 L-52 -104 L0 -166 L52 -104 L100 -142 L84 -54 Q0 -84 -84 -54Z" fill="#ffd23c" strokeWidth={7} />
    {([[-100, -142], [0, -166], [100, -142]] as P[]).map(([x, y]) => <circle key={x} cx={x} cy={y} r={12} fill="#e8333f" strokeWidth={5} />)}
    <circle cx={0} cy={-96} r={12} fill="#2fb5a4" strokeWidth={5} />
  </g>
);

/** the chairman's hair, on its own */
export const Wig: React.FC<{ at?: P; s?: number; r?: number }> = ({ at = [0, 0], s = 1, r = 0 }) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`} {...J}>
    <path transform="translate(0 72)" d="M-106 -8 C-122 -112 -48 -138 4 -128 C26 -160 100 -130 90 -100 C118 -82 114 -40 104 -8 C94 -48 76 -62 40 -66 C4 -44 -50 -54 -76 -62 C-92 -48 -100 -30 -106 -8Z" fill="#17131c" strokeWidth={7} />
    <path d="M-66 -12 Q-30 -44 6 -34 M30 -48 Q58 -52 72 -36" stroke="#6b6474" strokeWidth={6} fill="none" />
  </g>
);

const FEATHER = "#2b2a35";
const WING = "#3d3c4b";
const NAPE = "#8f8d9b"; // a Bangladeshi house crow has a grey neck

const CrowHead: React.FC<{ open: number; tilt: number }> = ({ open, tilt }) => (
  <g transform={`rotate(${tilt})`}>
    <path d={`M30 ${-6 - open * 3} L92 ${2 - open * 12} L34 8Z`} fill="#4a4854" strokeWidth={5} />
    <path d={`M30 6 L${80 - open * 6} ${8 + open * 18} L28 18Z`} fill="#4a4854" strokeWidth={5} />
    <circle r={39} fill={FEATHER} strokeWidth={6} />
    <path d="M-20 -32 q-10 -14 -20 -12 M-8 -38 q-4 -14 -14 -18" strokeWidth={6} fill="none" />
    <circle cx={12} cy={-7} r={14} fill="#fff" strokeWidth={4} />
    <circle cx={16} cy={-6} r={6.5} fill={INK} stroke="none" />
  </g>
);

/** khaki satchel every crow carries: the emblem of the job */
const Satchel: React.FC = () => (
  <g>
    <path d="M36 -30 Q22 6 -6 24" stroke="#7a4a2a" strokeWidth={7} fill="none" />
    <rect x={-32} y={18} width={46} height={36} rx={6} fill="#c79a5b" strokeWidth={5} />
    <path d="M-32 24 L-9 40 L14 24" fill="none" strokeWidth={4} />
  </g>
);

export type CrowProps = {
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  frame: number;
  seed?: number;
  /** wings beating instead of standing; y is then the body centre, not the feet */
  fly?: boolean;
  open?: number;
  tilt?: number;
  /** body angle when flying */
  lean?: number;
  bag?: boolean;
  /** held in the claws (flying), drawn at the feet */
  carry?: React.ReactNode;
};

export const Crow: React.FC<CrowProps> = ({ x, y, s = 1, flip, frame, seed = 0, fly, open = 0, tilt = 0, lean = 0, bag = true, carry }) => {
  const t = frame / 60 + seed * 0.37;
  if (fly) {
    const f = Math.sin(t * 17); // -1 down, 1 up
    const wing = (k: number) => `M-34 -12 C-56 ${-70 * k - 12} -72 ${-128 * k} -118 ${-150 * k} L-88 ${-150 * k - 10} L-78 ${-168 * k - 6} L-54 ${-150 * k - 8} L-38 ${-160 * k - 4} C-6 ${-120 * k} 30 ${-60 * k} 32 -10Z`;
    const k = 0.25 + f * 0.75;
    return (
      <g transform={`translate(${x} ${y - f * 6 * s}) scale(${flip ? -s : s} ${s}) rotate(${lean})`} {...J}>
        <path d={wing(k * 0.85)} transform="translate(22 -6)" fill={FEATHER} strokeWidth={6} />
        <path d="M-58 -8 L-150 -22 L-138 0 L-152 14 L-60 22Z" fill={FEATHER} strokeWidth={6} />
        <path d="M10 26 v24 M-10 28 v22" stroke="#4a4854" strokeWidth={8} />
        {carry && <g transform="translate(0 52)">{carry}</g>}
        <ellipse rx={80} ry={37} fill={FEATHER} strokeWidth={6} />
        <path d="M34 -34 Q88 -36 82 4 Q70 34 40 30 Q24 -4 34 -34Z" fill={NAPE} strokeWidth={5} />
        {bag && <Satchel />}
        <g transform="translate(88 -20)"><CrowHead open={open} tilt={tilt} /></g>
        <path d={wing(k)} fill={WING} strokeWidth={6} />
      </g>
    );
  }
  const bob = Math.sin(t * 2.6) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} {...J}>
      <ellipse cx={0} cy={2} rx={62} ry={9} fill="#000" opacity={0.14} stroke="none" />
      <path d="M-12 -46 V-4 M14 -46 V-4 M-12 -4 h20 M14 -4 h20 M-12 -4 h-10 M14 -4 h-8" stroke="#4a4854" strokeWidth={8} fill="none" />
      <g transform={`translate(0 ${-92 + bob})`}>
        <path d="M-52 14 L-128 60 L-110 68 L-116 84 L-34 50Z" fill={FEATHER} strokeWidth={6} />
        <ellipse rx={72} ry={47} transform="rotate(-24)" fill={FEATHER} strokeWidth={6} />
        <path d="M22 -52 Q66 -62 72 -22 Q66 14 40 14 Q14 -14 22 -52Z" fill={NAPE} strokeWidth={5} />
        <path d="M22 -14 C-6 -38 -46 -14 -84 42 C-46 48 8 40 22 -14Z" fill={WING} strokeWidth={6} />
        <path d="M-52 26 Q-28 20 -12 4 M-34 34 Q-10 26 4 10" strokeWidth={4} fill="none" />
        {bag && <g transform="translate(22 0)"><Satchel /></g>}
        <g transform="translate(54 -62)"><CrowHead open={open} tilt={tilt} /></g>
      </g>
    </g>
  );
};

/** the goat that attends school (feet at 0,0) */
export const Goat: React.FC<{ x: number; y: number; s?: number; flip?: boolean; frame: number; sad?: boolean; book?: boolean }> = ({ x, y, s = 1, flip, frame, sad, book }) => {
  const chew = Math.sin(frame / 7) * (sad ? 0 : 4);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} {...J}>
      <ellipse cx={0} cy={2} rx={120} ry={13} fill="#000" opacity={0.14} stroke="none" />
      {[-72, -40, 40, 70].map((lx) => (
        <g key={lx}><rect x={lx - 12} y={-84} width={24} height={82} rx={8} fill="#fbf7ee" strokeWidth={6} /><rect x={lx - 13} y={-16} width={26} height={16} rx={5} fill="#4a3a34" strokeWidth={5} /></g>
      ))}
      <path d="M-98 -140 q-30 -18 -26 -40 q22 4 36 26Z" fill="#fbf7ee" strokeWidth={6} />
      <path d="M-104 -132 Q-100 -176 -40 -172 H50 Q96 -170 98 -122 Q96 -70 40 -70 H-50 Q-104 -72 -104 -132Z" fill="#fbf7ee" strokeWidth={7} />
      <path d="M-62 -170 Q-20 -178 -14 -140 Q-30 -112 -66 -126 Q-84 -146 -62 -170Z" fill="#a5714a" strokeWidth={5} />
      <path d="M58 -160 L82 -222 L132 -200 L98 -112Z" fill="#fbf7ee" strokeWidth={7} />
      <path d="M60 -160 L95 -114" stroke="#e8333f" strokeWidth={13} />
      <g transform="translate(118 -226)">
        <path d="M-22 -34 Q-40 -76 -66 -76 M0 -40 Q-8 -84 -34 -94" stroke={INK} strokeWidth={20} fill="none" />
        <path d="M-22 -34 Q-40 -76 -66 -76 M0 -40 Q-8 -84 -34 -94" stroke="#cbb79a" strokeWidth={9} fill="none" />
        <path d="M-38 -34 Q0 -56 30 -28 L64 14 Q66 38 40 40 L-8 38 Q-44 22 -38 -34Z" fill="#fbf7ee" strokeWidth={7} />
        <path d={`M-32 -18 Q-78 ${sad ? 30 : -6} -86 ${sad ? 44 : 14} Q-52 ${sad ? 44 : 26} -26 4Z`} fill="#a5714a" strokeWidth={6} />
        <circle cx={14} cy={-10} r={9} fill={INK} stroke="none" />
        {sad ? <path d="M0 -32 L26 -24" strokeWidth={6} /> : <path d="M2 -28 Q14 -36 26 -26" strokeWidth={6} fill="none" />}
        <path d={sad ? "M34 32 q10 -10 20 -4" : `M30 ${24 + chew} q12 10 26 0`} strokeWidth={6} fill="none" />
        <circle cx={56} cy={14} r={4} fill={INK} stroke="none" />
        <path d="M2 38 Q4 66 -8 76 Q26 70 24 40Z" fill="#e6dcc8" strokeWidth={5} />
      </g>
      {book && (
        <g transform="translate(186 -30)">
          <path d="M-56 16 L-50 -26 Q-24 -36 0 -22 Q24 -36 50 -26 L56 16 Q24 6 0 18 Q-24 6 -56 16Z" fill="#fff" strokeWidth={6} />
          <path d="M0 -22 V18" strokeWidth={5} />
          <text x={-27} y={4} textAnchor="middle" fontSize={30} fontWeight={700} fill="#d8434f" stroke="none" fontFamily="Hind Siliguri">অ</text>
          <text x={27} y={4} textAnchor="middle" fontSize={30} fontWeight={700} fill="#2f6fb5" stroke="none" fontFamily="Hind Siliguri">আ</text>
        </g>
      )}
    </g>
  );
};

/** ইদ্রিস's lost umbrella, hanging by its handle from (0,0) */
export const Umbrella: React.FC<{ at: P; s?: number; r?: number }> = ({ at, s = 1, r = 0 }) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`} {...J}>
    <path d="M-28 22 Q-28 -6 -2 -6 Q18 -6 18 22 V84" stroke={INK} strokeWidth={24} fill="none" />
    <path d="M-28 22 Q-28 -6 -2 -6 Q18 -6 18 22 V84" stroke="#a5653a" strokeWidth={11} fill="none" />
    <path d="M-2 84 Q18 72 38 84 L46 120 L24 300 L18 322 L12 300 L-10 120Z" fill="#34323f" strokeWidth={7} />
    <path d="M8 92 L16 296 M28 92 L20 296" stroke="#77748a" strokeWidth={4} />
    <path d="M-8 150 Q18 164 43 150" stroke="#e8333f" strokeWidth={10} fill="none" />
  </g>
);

export const Brick: React.FC<{ at?: P; s?: number; r?: number }> = ({ at = [0, 0], s = 1, r = 0 }) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`} {...J}>
    <path d="M-52 -14 L-34 -32 H62 L52 -14Z" fill="#e58a63" strokeWidth={6} />
    <path d="M52 -14 L62 -32 V8 L52 26Z" fill="#a8482f" strokeWidth={6} />
    <rect x={-52} y={-14} width={104} height={40} rx={3} fill="#cf6140" strokeWidth={6} />
  </g>
);

export const Pillow: React.FC<{ at?: P; s?: number; r?: number }> = ({ at = [0, 0], s = 1, r = 0 }) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`} {...J}>
    <path d="M-88 -40 Q-94 -54 -78 -50 Q0 -64 78 -50 Q94 -54 88 -40 Q100 0 88 40 Q94 54 78 50 Q0 64 -78 50 Q-94 54 -88 40 Q-100 0 -88 -40Z" fill="#fdfaf2" strokeWidth={7} />
    {[-54, -18, 18, 54].map((px) => <path key={px} d={`M${px} -50 Q${px + 5} 0 ${px} 50`} stroke="#5b9bd6" strokeWidth={7} fill="none" />)}
  </g>
);

export const Sandals: React.FC<{ at?: P; s?: number }> = ({ at = [0, 0], s = 1 }) => (
  <g transform={`translate(${at[0]} ${at[1]}) scale(${s})`} {...J}>
    {[-34, 34].map((sx) => (
      <g key={sx} transform={`translate(${sx} 0)`}>
        <path d="M-22 -50 Q0 -74 22 -50 L18 48 Q0 62 -18 48Z" fill="#4aa3d8" strokeWidth={6} />
        <path d="M0 -40 L-20 0 M0 -40 L20 0" stroke="#e8333f" strokeWidth={10} fill="none" />
      </g>
    ))}
  </g>
);
