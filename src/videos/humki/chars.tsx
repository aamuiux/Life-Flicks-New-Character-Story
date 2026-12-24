// Characters and props of "মায়ের অদ্ভুত হুমকি". মিতু, মা and বাবা come from the চোখের ভাষা video; the rest is new.
import React from "react";
import { INK, Look, P } from "../dorji/chars";
import { CHOKH } from "../chokh/chars";

const J = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type At = { at?: P; s?: number; r?: number; flip?: boolean };
const tf = ({ at = [0, 0], s = 1, r = 0, flip }: At) => `translate(${at[0]} ${at[1]}) rotate(${r}) scale(${flip ? -s : s} ${s})`;
const HIND = "Hind Siliguri";

export const HUMKI = {
  mitu: CHOKH.mitu,
  ma: CHOKH.ma,
  /** the same বাবা, at home: vest and the blue lungi */
  baba: { ...CHOKH.baba, top: "#f6f4ec", outfit: "sando", legs: "#3b6fc9", lungi: true, sleeve: 0 },
  /** lost his goat three months ago */
  halim: { skin: "#b87a4c", hair: "#eceae4", style: "balding", top: "#7fb069", trim: "#f4f1de", outfit: "panjabi", legs: "#9a5a3c", lungi: true, fat: 1.12, sleeve: 0.8, towel: "#e8434f" },
  chor: { skin: "#d3a06c", hair: "#1f1b22", style: "short", top: "#f3efe4", outfit: "shirt", legs: "#d3a06c", shorts: "#4a4a5e", fat: 0.82, sleeve: 0.4, barefoot: "#d3a06c", mustache: true },
  /** went out for salt three years ago */
  rafiq: { skin: "#c9935f", hair: "#3a2b26", style: "curly", top: "#c9b79a", outfit: "shirt", legs: "#77706a", fat: 0.84, sleeve: 0.6, patches: true, barefoot: "#c9935f" },
} satisfies Record<string, Look>;

/** white moustache and a short beard, clear of the mouth */
export const HalimKit: React.FC = () => (
  <g transform="translate(0 -428)" {...J}>
    <path d="M-88 34 Q-84 104 0 112 Q84 104 88 34 Q62 72 34 66 Q0 88 -34 66 Q-62 72 -88 34Z" fill="#f4f1ea" strokeWidth={6} />
    <path d="M0 24 Q-22 14 -44 34 Q-22 44 0 34 Q22 44 44 34 Q22 14 0 24Z" fill="#f4f1ea" strokeWidth={5} />
  </g>
);
/** black stripes, a cloth mask pushed up on the forehead */
export const ChorKit: React.FC = () => (
  <g {...J}>
    <clipPath id="chorT"><path d="M-54 -311 Q0 -340 54 -311 L64 -156 H-64Z" /></clipPath>
    <g clipPath="url(#chorT)" stroke="#2b2833" strokeWidth={15}>{[-292, -258, -224, -190].map((y) => <path key={y} d={`M-80 ${y} H80`} />)}</g>
    <path d="M-100 -478 Q0 -508 100 -478 L98 -448 Q0 -480 -98 -448Z" fill="#2b2833" strokeWidth={6} />{[-40, 40].map((x) => <ellipse key={x} cx={x} cy={-474} rx={15} ry={9} fill={HUMKI.chor.skin} strokeWidth={4} />)}
    <path d="M96 -466 L132 -486 M96 -462 L134 -454" stroke="#2b2833" strokeWidth={12} />
  </g>
);
/** a beard down to the belt, with a leaf and a small nest's worth of dust in it */
export const RafiqKit: React.FC<{ mouth?: number }> = ({ mouth = 0 }) => (
  <g transform="translate(0 -428)" {...J}>
    <path d="M-98 16 Q-112 120 -62 190 Q-40 176 -34 226 Q-14 196 0 246 Q14 196 34 226 Q40 176 62 190 Q112 120 98 16 Q66 40 40 30 Q0 20 -40 30 Q-66 40 -98 16Z" fill="#3a2b26" strokeWidth={7} />
    <path d="M-58 96 Q-50 140 -34 168 M0 110 V190 M58 96 Q50 140 34 168" stroke="#6d574d" strokeWidth={5} fill="none" />
    <ellipse cy={56} rx={18} ry={7 + mouth * 14} fill="#6d1f26" strokeWidth={5} />
    <path d="M40 130 q26 -24 46 -4 q-20 22 -46 4Z M44 130 l30 -2" fill="#68b95a" strokeWidth={5} />
  </g>
);
export const SaltPack: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M-42 -58 L-34 -72 L-18 -60 L0 -74 L18 -60 L34 -72 L42 -58 L46 58 H-46Z" fill="#fff" strokeWidth={7} /><path d="M-44 -18 H44 L45 34 H-45Z" fill="#2f8fd0" strokeWidth={5} />
    <text y={20} textAnchor="middle" fontSize={40} fontWeight={700} fill="#fff" stroke="none" fontFamily={HIND}>লবণ</text>
  </g>
);

/* ---------- lost things with a mind of their own ---------- */
const Bundle: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}><path d="M-70 40 L64 -52" stroke={INK} strokeWidth={17} /><path d="M-70 40 L64 -52" stroke="#a5653a" strokeWidth={8} /><path d="M30 -34 Q18 14 62 20 Q108 14 92 -36 Q64 -58 30 -34Z" fill="#e8434f" strokeWidth={6} /><path d="M58 -48 l-14 -24 l22 10 l14 -18 l2 26Z" fill="#e8434f" strokeWidth={5} />{[[48, -12], [72, -18], [62, 4]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={5} fill="#fff" stroke="none" />)}</g>
);
const Drop: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -16 Q14 4 0 12 Q-14 4 0 -16Z" fill="#7fd4ff" stroke={INK} strokeWidth={4} />;
/** the handles are its eyes, the blades its legs (soles at 0,0). walk = leg swing in degrees; plain = an ordinary pair of scissors */
export const Scissors: React.FC<At & { walk?: number; gx?: number; gy?: number; plain?: boolean; sweat?: boolean; bundle?: boolean; shut?: boolean }> = ({ walk = 0, gx = 0, gy = 0, plain, sweat, bundle, shut, ...p }) => (
  <g transform={tf(p)} {...J}>
    {!plain && <ellipse cy={2} rx={70} ry={10} fill="#000" opacity={0.15} stroke="none" />}
    {bundle && <Bundle at={[62, -196]} s={1.05} />}
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(0 -140) rotate(${d * (plain ? 3 : 12) + walk * d})`}>
        <path d={`M${-13} -8 H13 L${d * 4} ${128} Q${d * 2} 138 ${-d * 4} 128Z`} fill="#dfe6ee" strokeWidth={6} /><path d="M0 8 V104" stroke="#fff" strokeWidth={4} />
        {!plain && <path d={`M-20 128 Q-20 112 0 112 Q26 112 32 134 H-20Z`} fill="#3b6fc9" strokeWidth={6} />}
      </g>
    ))}
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M0 -140 L${d * 30} -178`} stroke={INK} strokeWidth={30} /><path d={`M0 -140 L${d * 30} -178`} stroke="#e8434f" strokeWidth={17} />
        <ellipse cx={d * 40} cy={-212} rx={38} ry={42} fill="#e8434f" strokeWidth={7} /><ellipse cx={d * 40} cy={-212} rx={23} ry={27} fill={plain ? "#8a5a36" : "#fff"} strokeWidth={6} />
        {!plain && (shut ? <path d={`M${d * 40 - 17} -210 q17 12 34 0`} strokeWidth={7} fill="none" /> : <circle cx={d * 40 + gx * 10} cy={-212 + gy * 12} r={9} fill={INK} stroke="none" />)}
        {!plain && <path d={`M${d * 20} ${-272} L${d * 62} ${-262}`} strokeWidth={8} />}
      </g>
    ))}
    <circle cy={-140} r={10} fill="#ffd34d" strokeWidth={5} />
    {sweat && <><Drop x={-96} y={-240} s={1.3} /><Drop x={98} y={-256} s={1.1} /><Drop x={-104} y={-190} /></>}
  </g>
);

/** leaves home whenever Ma hums */
export const Cat: React.FC<At & { bundle?: boolean; walk?: number }> = ({ bundle, walk = 0, ...p }) => (
  <g transform={tf(p)} {...J}>
    <ellipse cy={2} rx={92} ry={11} fill="#000" opacity={0.15} stroke="none" />
    <path d="M-66 -84 Q-132 -96 -118 -160 Q-112 -186 -92 -176" stroke={INK} strokeWidth={30} fill="none" /><path d="M-66 -84 Q-132 -96 -118 -160 Q-112 -186 -92 -176" stroke="#f0a04b" strokeWidth={17} fill="none" />
    {[-48, -18, 26, 54].map((x, i) => <rect key={x} transform={`rotate(${(i % 2 ? 1 : -1) * walk} ${x} -60)`} x={x - 12} y={-62} width={25} height={62} rx={12} fill={i % 2 ? "#fff" : "#f0a04b"} strokeWidth={6} />)}
    <path d="M-76 -90 Q-70 -128 -10 -126 H40 Q78 -124 76 -84 Q72 -46 30 -46 H-40 Q-76 -48 -76 -90Z" fill="#f0a04b" strokeWidth={7} /><path d="M-40 -124 l6 24 M-14 -126 l4 24 M12 -126 l2 22" stroke="#c9742a" strokeWidth={9} />
    {bundle && <Bundle at={[-14, -176]} s={0.9} flip />}
    <g transform="translate(78 -152)">
      <path d="M-46 -24 L-44 -74 L-12 -48 H16 L46 -74 L48 -24Z" fill="#f0a04b" strokeWidth={7} /><ellipse rx={56} ry={46} fill="#f0a04b" strokeWidth={7} /><path d="M-40 -28 L-10 -50 H14 L42 -28Z" fill="#f0a04b" stroke="none" />
      <path d="M-6 -44 v18 M8 -44 v14" stroke="#c9742a" strokeWidth={8} /><ellipse cx={4} cy={18} rx={28} ry={18} fill="#fff" stroke="none" />
      {[-22, 26].map((x) => <g key={x}><path d={`M${x - 14} -8 H${x + 14}`} strokeWidth={8} /><circle cx={x + 2} cy={0} r={7} fill={INK} stroke="none" /></g>)}
      <path d="M-2 10 h12 l-6 7Z" fill="#ef6f6f" strokeWidth={4} /><path d="M-10 28 q14 -10 28 0" strokeWidth={6} fill="none" /><path d="M36 14 l34 -6 M36 22 l34 6 M-30 14 l-30 -6 M-30 22 l-30 6" strokeWidth={4} />
    </g>
  </g>
);

/** brown goat, ashamed when it comes home; no head or ear is ever put on a person */
export const HalimGoat: React.FC<At & { kid?: boolean; walk?: number; sorry?: boolean }> = ({ kid, walk = 0, sorry, ...p }) => {
  const c = kid ? "#fbf3e2" : "#b5794a", d = kid ? "#b5794a" : "#8a5431";
  return (
    <g transform={tf(p)} {...J}>
      <ellipse cy={2} rx={112} ry={12} fill="#000" opacity={0.15} stroke="none" />
      {[-66, -36, 38, 66].map((x, i) => <g key={x} transform={`rotate(${(i % 2 ? 1 : -1) * walk} ${x} -80)`}><rect x={x - 12} y={-84} width={24} height={84} rx={8} fill={c} strokeWidth={6} /><rect x={x - 13} y={-16} width={26} height={16} rx={5} fill="#3a2a26" strokeWidth={5} /></g>)}
      <path d="M-92 -146 q-34 -10 -32 -36 q26 0 42 24Z" fill={c} strokeWidth={6} />
      <path d="M-100 -126 Q-100 -172 -44 -172 H48 Q94 -170 96 -122 Q94 -68 40 -68 H-48 Q-100 -70 -100 -126Z" fill={c} strokeWidth={7} /><path d="M-70 -150 q24 -22 44 0 q8 26 -18 32 q-30 0 -26 -32Z M14 -110 q22 -14 38 4 q-4 22 -24 20 q-16 -6 -14 -24Z" fill={kid ? d : "#fbf3e2"} stroke="none" />
      <path d={sorry ? "M56 -150 L100 -176 L134 -130 L92 -96Z" : "M56 -156 L84 -220 L130 -196 L96 -108Z"} fill={c} strokeWidth={7} />
      <g transform={`translate(${sorry ? "136 -150) rotate(22" : "118 -224) rotate(0"})`}>
        {!kid && <><path d="M-18 -34 Q-32 -70 -56 -70 M2 -38 Q-4 -78 -28 -88" stroke={INK} strokeWidth={19} fill="none" /><path d="M-18 -34 Q-32 -70 -56 -70 M2 -38 Q-4 -78 -28 -88" stroke="#e0cfae" strokeWidth={8} fill="none" /></>}
        <path d="M-36 -32 Q0 -54 30 -28 L62 14 Q64 38 40 40 L-8 38 Q-42 22 -36 -32Z" fill={c} strokeWidth={7} /><path d="M-30 -16 Q-74 26 -80 42 Q-50 46 -24 6Z" fill={d} strokeWidth={6} />
        <circle cx={14} cy={-8} r={kid ? 11 : 9} fill={INK} stroke="none" /><path d={sorry ? "M-2 -32 L26 -22" : "M2 -28 Q14 -36 26 -26"} strokeWidth={6} fill="none" /><path d={sorry ? "M32 30 q10 -10 20 -4" : "M30 24 q12 10 26 0"} strokeWidth={6} fill="none" />
        {!kid && <path d="M2 38 Q4 64 -8 74 Q26 68 24 40Z" fill="#fbf3e2" strokeWidth={5} />}
      </g>
    </g>
  );
};

/** one lost sandal, seen from the side, with two small feet when it marches */
export const LoneSandal: React.FC<At & { c?: string; strap?: string; walk?: number; plain?: boolean }> = ({ c = "#4aa3d8", strap = "#ffd34d", walk = 0, plain, ...p }) => (
  <g transform={tf(p)} {...J}>
    {!plain && [-34, 36].map((x, i) => <path key={x} transform={`rotate(${(i ? 1 : -1) * walk} ${x} -26)`} d={`M${x} -26 V-4 h16`} strokeWidth={9} fill="none" />)}
    <path d="M-78 -46 Q-84 -26 -66 -22 H70 Q88 -26 80 -42 Q40 -34 4 -40 Q-40 -52 -78 -46Z" fill={c} strokeWidth={6} />
    <path d="M-30 -46 Q0 -104 48 -40" stroke={INK} strokeWidth={24} fill="none" /><path d="M-30 -46 Q0 -104 48 -40" stroke={strap} strokeWidth={13} fill="none" />
    {!plain && [48, 68].map((x) => <circle key={x} cx={x} cy={-54} r={10} fill="#fff" strokeWidth={5} />)}{!plain && [51, 71].map((x) => <circle key={x} cx={x} cy={-54} r={4} fill={INK} stroke="none" />)}
  </g>
);

export const Remote: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <rect x={-34} y={-92} width={68} height={184} rx={18} fill="#3a3a4c" strokeWidth={7} /><circle cx={-13} cy={-56} r={13} fill="#fff" strokeWidth={4} /><circle cx={14} cy={-56} r={13} fill="#fff" strokeWidth={4} /><circle cx={-11} cy={-52} r={5} fill={INK} stroke="none" /><circle cx={16} cy={-52} r={5} fill={INK} stroke="none" />
    <path d="M-10 -32 q10 -9 20 0" stroke="#fff" strokeWidth={5} fill="none" />{[-8, 18, 44, 70].map((y, i) => [-16, 0, 16].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r={6} fill={i ? "#cfd6e2" : ["#e8434f", "#ffd34d", "#68b95a"][(x + 16) / 16]} stroke="none" />))}
  </g>
);
export const Tiffin: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M-34 -58 Q0 -108 34 -58" stroke={INK} strokeWidth={17} fill="none" /><path d="M-34 -58 Q0 -108 34 -58" stroke="#ffd34d" strokeWidth={7} fill="none" /><rect x={-74} y={-60} width={148} height={34} rx={12} fill="#ff8fb3" strokeWidth={7} /><rect x={-68} y={-28} width={136} height={88} rx={16} fill="#ffc2d6" strokeWidth={7} />
    {[-24, 24].map((x) => <path key={x} d={`M${x - 11} 4 q11 -12 22 0`} strokeWidth={6} fill="none" />)}{[-46, 46].map((x) => <ellipse key={x} cx={x} cy={18} rx={11} ry={7} fill="#ef6f6f" opacity={0.7} stroke="none" />)}<path d="M-12 24 q6 7 12 0 q6 7 12 0" strokeWidth={5} fill="none" />
    <path d="M-74 -44 q-20 -20 -4 -34 M74 -52 l22 -14 M78 -42 l24 2" stroke="#9aa0aa" strokeWidth={4} fill="none" />
  </g>
);

/** ringing phone with the threat on it */
export const HumkiPhone: React.FC<At & { waves?: boolean | "left" }> = ({ waves = true, ...p }) => (
  <g transform={tf(p)} {...J}>
    <rect x={-40} y={-74} width={80} height={148} rx={14} fill="#2b2833" strokeWidth={6} /><rect x={-31} y={-60} width={62} height={116} rx={6} fill="#ffe3a3" strokeWidth={4} />
    <path d="M-23 -2 Q-26 -40 0 -40 Q26 -40 23 -2Z" fill="#d23a78" strokeWidth={4} /><circle cy={-6} r={17} fill={HUMKI.ma.skin} strokeWidth={4} /><path d="M-12 -14 l8 4 M12 -14 l-8 4" strokeWidth={4} /><path d="M-6 3 q6 -7 12 0" strokeWidth={4} fill="none" />
    {[-20, -10, 0, 10, 20].map((x, i) => <path key={x} d={`M${x} ${36 - [5, 12, 8, 14, 6][i]} V${36 + [5, 12, 8, 14, 6][i]}`} stroke="#e8434f" strokeWidth={5} />)}
    {waves && [0, 1].map((i) => (waves === "left" ? [-1] : [-1, 1]).map((d) => <path key={`${i}${d}`} d={`M${d * (56 + i * 22)} ${-26 - i * 14} q${d * 20} ${26 + i * 14} 0 ${52 + i * 28}`} stroke="#e8434f" strokeWidth={8} fill="none" />))}
  </g>
);
/** wedding loudspeaker on a bamboo pole (foot at 0,0) */
export const Mike: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M0 0 V-300" stroke={INK} strokeWidth={24} /><path d="M0 0 V-300" stroke="#c9a45a" strokeWidth={13} /><path d="M-7 -90 h14 M-7 -190 h14" strokeWidth={5} />
    <path d="M-52 -268 L62 -350 V-186Z" fill="#cfd6e2" strokeWidth={8} /><ellipse cx={66} cy={-268} rx={28} ry={86} fill="#eef1f5" strokeWidth={8} /><ellipse cx={70} cy={-268} rx={13} ry={42} fill="#59606d" strokeWidth={5} /><rect x={-82} y={-294} width={40} height={52} rx={10} fill="#e8434f" strokeWidth={7} />
    {["#ffd34d", "#e8434f", "#68b95a", "#ff7ba8"].map((c, i) => <circle key={c} cx={-46 + i * 29} cy={-150 + Math.sin((i * Math.PI) / 3) * 16} r={13} fill={c} strokeWidth={5} />)}
  </g>
);

/** Ma's song book: wrapped in cloth, or open */
export const GaanKhata: React.FC<At & { wrapped?: boolean }> = ({ wrapped, ...p }) => (
  <g transform={tf(p)} {...J}>
    {wrapped ? (
      <><rect x={-84} y={-58} width={168} height={116} rx={12} fill="#f7d9e6" strokeWidth={7} /><path d="M-84 0 H84 M0 -58 V58" stroke="#d23a78" strokeWidth={13} /><path d="M0 0 Q-46 -46 -50 -10 Q-46 16 0 0 Q46 -46 50 -10 Q46 16 0 0Z" fill="#d23a78" strokeWidth={6} /></>
    ) : (
      <><rect x={-80} y={-100} width={160} height={200} rx={10} fill="#8d1f55" strokeWidth={7} /><path d="M-60 -100 V100" stroke="#ffd34d" strokeWidth={7} /><rect x={-42} y={-72} width={106} height={66} rx={8} fill="#fff6e0" strokeWidth={5} /><text x={11} y={-26} textAnchor="middle" fontSize={44} fontWeight={700} fill={INK} stroke="none" fontFamily={HIND}>গান</text>
        <path d="M-6 62 V26 L34 16 V52" strokeWidth={8} stroke="#ffd34d" fill="none" /><circle cx={-15} cy={64} r={10} fill="#ffd34d" stroke="none" /><circle cx={25} cy={54} r={10} fill="#ffd34d" stroke="none" /></>
    )}
  </g>
);
/** wet floor cloth */
export const Nyakra: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}><path d="M-22 -14 Q0 -26 22 -14 L46 74 Q30 64 18 80 Q4 66 -10 80 Q-24 64 -44 74Z" fill="#8fc7d8" strokeWidth={6} /><path d="M-18 14 H20 M-26 42 H32" stroke="#fff" strokeWidth={6} /><Drop x={-20} y={104} s={0.9} /><Drop x={22} y={112} s={0.8} /></g>
);
/** an old set carried on the head */
export const OldTV: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}><path d="M-20 -72 L-52 -124 M20 -72 L52 -124" strokeWidth={7} /><rect x={-104} y={-74} width={208} height={148} rx={18} fill="#a5653a" strokeWidth={8} /><rect x={-86} y={-56} width={130} height={110} rx={18} fill="#9fd3e8" strokeWidth={6} /><path d="M-66 -34 l34 -10 M-70 -12 l16 -5" stroke="#fff" strokeWidth={8} />{[-34, 0].map((y) => <circle key={y} cx={74} cy={y} r={12} fill="#ffd34d" strokeWidth={5} />)}<path d="M62 30 h24 M62 42 h24" strokeWidth={5} /></g>
);
/** steel almirah, closed (foot at 0,0) */
export const Alna: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}><path d="M-120 -14 V4 M120 -14 V4" strokeWidth={26} /><rect x={-160} y={-560} width={320} height={550} rx={12} fill="#4d7f74" strokeWidth={8} />{[-1, 1].map((d) => <g key={d}><rect x={d < 0 ? -146 : 2} y={-544} width={144} height={518} fill="#6aa598" strokeWidth={6} /><circle cx={d * 20} cy={-290} r={9} fill="#ffd34d" strokeWidth={5} /></g>)}</g>
);
