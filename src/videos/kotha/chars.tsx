// Characters and props of "মায়ের ভয়ংকর একটা কথা আছে". The family is the one of the earlier মিতু videos; new: the slide machine in the head.
import React from "react";
import { INK, Look, P } from "../dorji/chars";
import { HIND } from "../dorji/font";
import { CHOKH } from "../chokh/chars";
import { Garment } from "../chokh/set";
import { HUMKI } from "../humki/chars";
import { Crow } from "../idris/chars";

const J = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type At = { at?: P; s?: number; r?: number };
const tf = ({ at = [0, 0], s = 1, r = 0 }: At) => `translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`;
const Tx: React.FC<{ x?: number; y: number; size: number; fill?: string; children: React.ReactNode }> = ({ x = 0, y, size, fill = INK, children }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight={700} fill={fill} stroke="none" fontFamily={HIND}>{children}</text>
);

export const KOTHA = {
  mitu: HUMKI.mitu,
  ma: HUMKI.ma,
  /** home from the office */
  baba: CHOKH.baba,
  /** next morning, vest and lungi */
  babaHome: HUMKI.baba,
} satisfies Record<string, Look>;

/* ---------- the slide machine ---------- */
/** the eyes light up like two projector lenses; goes in `front`, over the normal eyes */
export const LampEyes: React.FC<{ k?: number }> = ({ k = 1 }) => (
  <g transform="translate(0 -430)" {...J}>
    {[-42, 42].map((x) => <g key={x} transform={`translate(${x} 0)`}><circle r={48} fill="#fff3a0" stroke="none" opacity={0.55 * k} /><circle r={34} fill="#5b5868" strokeWidth={7} /><circle r={25} fill={k > 0.5 ? "#ffe14a" : "#8a8798"} strokeWidth={5} /><circle r={14} fill="#fffce0" stroke="none" opacity={k} /></g>)}
  </g>
);
/** light from the eyes at `from` to a slide of size w × h centred at `to` */
export const Beam: React.FC<{ from: P; to: P; w: number; h: number }> = ({ from, to, w, h }) => (
  <path d={`M${from[0] - 14} ${from[1]} L${to[0] - w / 2} ${to[1] + h / 2} L${to[0] - w / 2} ${to[1] - h / 2} H${to[0] + w / 2} L${to[0] + w / 2} ${to[1] + h / 2} L${from[0] + 14} ${from[1]}Z`} fill="#fff6b0" opacity={0.6} />
);
/** one slide in its card mount, 360 × 280, number on the corner */
export const Slide: React.FC<At & { n?: string; bg?: string; children?: React.ReactNode }> = ({ n, bg = "#bfe6f5", children, ...p }) => {
  const id = React.useId();
  return (
    <g transform={tf(p)} {...J}>
      <rect x={-180} y={-140} width={360} height={280} rx={16} fill="#fffdf5" strokeWidth={9} /><clipPath id={id}><rect x={-154} y={-114} width={308} height={228} rx={8} /></clipPath>
      <g clipPath={`url(#${id})`}><rect x={-154} y={-114} width={308} height={228} fill={bg} stroke="none" />{children}</g><rect x={-154} y={-114} width={308} height={228} rx={8} fill="none" strokeWidth={6} />
      {n && <g transform="translate(-166 -126)"><circle r={34} fill="#e8434f" strokeWidth={7} /><Tx y={n.length > 1 ? 14 : 18} size={n.length > 1 ? 38 : 52} fill="#fff">{n}</Tx></g>}
    </g>
  );
};
/** a long ribbon of slides, along the path given by points; each frame is a small coloured picture */
export const Ribbon: React.FC<{ pts: [number, number, number][]; s?: number }> = ({ pts, s = 1 }) => {
  const C = ["#ffd34d", "#8fd8b6", "#ff9ac0", "#8fc7f0", "#ffb27a", "#c3a6f0"];
  return <g {...J}>{pts.map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-62} y={-54} width={124} height={108} fill="#2b2833" strokeWidth={5} />{[-44, -15, 15, 44].map((a) => <g key={a}><rect x={a - 7} y={-48} width={14} height={10} rx={3} fill="#fff" stroke="none" /><rect x={a - 7} y={38} width={14} height={10} rx={3} fill="#fff" stroke="none" /></g>)}<rect x={-52} y={-32} width={104} height={64} rx={5} fill={C[i % 6]} strokeWidth={4} /><circle cx={-14} cy={-4} r={14} fill={KOTHA.baba.skin} strokeWidth={4} /><path d={i % 2 ? "M-32 30 Q-14 4 6 30Z M20 -14 h20 v26 h-20Z" : "M-32 30 Q-14 4 6 30Z M16 14 q14 -34 26 0Z"} fill="#fff" strokeWidth={4} /></g>)}</g>;
};

/* ---------- evidence ---------- */
export const Egg: React.FC<At> = (p) => <g transform={tf(p)} {...J}><path d="M0 -34 C22 -34 32 -4 28 10 C24 32 -24 32 -28 10 C-32 -4 -22 -34 0 -34Z" fill="#fff8ea" strokeWidth={6} /><path d="M-12 -14 q3 -8 9 -10" stroke="#e9d9b8" strokeWidth={5} fill="none" /></g>;
/** the crow who has breakfast at this window every day, napkin on; feet at `at` */
export const DinerCrow: React.FC<At & { frame?: number; open?: number }> = ({ frame = 30, open = 0.5, ...p }) => (
  <g transform={tf(p)} {...J}><Crow x={0} y={0} frame={frame} bag={false} open={open} /></g>
);
export const Napkin: React.FC<At> = (p) => <g transform={tf(p)} {...J}><path d="M-34 -16 Q0 6 34 -16 L22 34 L0 50 L-22 34Z" fill="#fff" strokeWidth={6} /><path d="M-24 10 H24 M-10 -4 V40 M10 -4 V40" stroke="#e8434f" strokeWidth={5} /><path d="M-34 -16 l-18 -8 l2 20Z" fill="#fff" strokeWidth={5} /></g>;
/** white school shirt; `ink` puts the blue lake on it */
export const Uniform: React.FC<At & { ink?: boolean }> = ({ ink, ...p }) => (
  <g transform={tf(p)} {...J}>
    <Garment c="#ffffff" /><path d="M-34 -68 L0 -38 L34 -68 L20 -78 H-20Z" fill="#dfe9f5" strokeWidth={5} />
    {ink && <><path d="M-34 -2 Q-42 -28 -14 -24 Q2 -44 18 -22 Q42 -24 36 4 Q46 24 22 30 Q14 52 -4 36 Q-32 42 -28 20 Q-44 14 -34 -2Z" fill="#2f63d6" strokeWidth={5} /><path d="M14 34 V54 M-16 36 V46" stroke="#2f63d6" strokeWidth={9} /><circle cx={-34} cy={48} r={6} fill="#2f63d6" stroke="none" /></>}
  </g>
);
export const FoldedUniform: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}><path d="M-84 34 Q-92 6 -80 -22 H80 Q92 6 84 34Z" fill="#fff" strokeWidth={8} /><path d="M-86 8 H86" strokeWidth={5} /><path d="M-40 -22 L0 14 L40 -22 L24 -36 H-24Z" fill="#dfe9f5" strokeWidth={6} /><path d="M104 -44 v28 M90 -30 h28 M-108 -30 v20 M-118 -20 h20" stroke="#ffd034" strokeWidth={8} /></g>
);
/** Ma's favourite cup, glued: the handle went on the inside. Foot at `at`, about 150 wide */
export const WrongCup: React.FC<At & { steam?: boolean }> = ({ steam, ...p }) => (
  <g transform={tf(p)} {...J}>
    {steam && <path d="M-26 -196 q-16 -22 0 -42 t0 -42 M22 -206 q-16 -22 0 -42 t0 -42" stroke="#fff" strokeWidth={9} fill="none" opacity={0.9} />}
    <ellipse cy={-128} rx={76} ry={22} fill="#8c4f24" strokeWidth={8} />
    <path d="M52 -122 C48 -206 -34 -204 -30 -122" stroke={INK} strokeWidth={31} fill="none" /><path d="M52 -122 C48 -206 -34 -204 -30 -122" stroke="#ff7ba8" strokeWidth={15} fill="none" />
    <path d="M-76 -128 Q0 -92 76 -128 Q78 -34 44 -4 Q0 10 -44 -4 Q-78 -34 -76 -128Z" fill="#fff" strokeWidth={8} />
    <path d="M-52 -46 Q0 -26 52 -46" stroke="#ff7ba8" strokeWidth={9} fill="none" />
    <g transform="translate(-6 -72)">{[0, 72, 144, 216, 288].map((a) => <circle key={a} transform={`rotate(${a})`} cy={-13} r={10} fill="#e8434f" strokeWidth={4} />)}<circle r={8} fill="#ffd34d" strokeWidth={4} /></g>
    <path d="M58 -118 L38 -84 L56 -62 L36 -34 L46 -8" stroke="#c9a45a" strokeWidth={8} fill="none" /><path d="M38 -84 L20 -92" stroke="#c9a45a" strokeWidth={7} />
    <circle cx={57} cy={-60} r={8} fill="#ffe9a8" strokeWidth={4} />
  </g>
);
/** the ring of dust where the cup used to stand */
export const DustRing: React.FC<At> = (p) => <g transform={tf(p)} {...J}><rect x={-130} y={-10} width={260} height={30} rx={6} fill="#b0763f" strokeWidth={8} /><path d="M-130 -14 Q-100 -34 -66 -16 M66 -16 Q100 -34 130 -14" stroke="#b5a78e" strokeWidth={15} fill="none" /><path d="M-52 -18 V-126 H52 V-18" stroke="#8a8172" strokeWidth={6} strokeDasharray="12 12" fill="none" /><Tx y={-46} size={76} fill="#e8434f">?</Tx></g>;

/* ---------- Ma's house ---------- */
export const Cooker: React.FC<At & { shine?: boolean }> = ({ shine = true, ...p }) => (
  <g transform={tf(p)} {...J}>
    <path d="M70 -146 H196" strokeWidth={36} /><path d="M70 -146 H194" stroke="#4a4654" strokeWidth={21} /><path d="M-96 -104 h-34 v26 h34" fill="#4a4654" strokeWidth={8} />
    <path d="M-100 -132 V-26 Q-100 0 -72 0 H72 Q100 0 100 -26 V-132Z" fill="#dfe6ee" strokeWidth={9} /><path d="M-108 -132 Q-104 -176 0 -180 Q104 -176 108 -132Z" fill="#f4f8fb" strokeWidth={9} /><path d="M-108 -132 H108" strokeWidth={13} />
    <rect x={-14} y={-212} width={28} height={34} rx={6} fill="#e8434f" strokeWidth={7} /><circle cx={48} cy={-176} r={8} fill="#ffd34d" strokeWidth={5} />
    <path d="M-74 -106 V-36" stroke="#fff" strokeWidth={14} /><rect x={-34} y={-94} width={78} height={42} rx={8} fill="#e8434f" strokeWidth={6} /><Tx x={5} y={-61} size={34} fill="#fff">নতুন</Tx>
    {shine && <path d="M-132 -196 v44 M-154 -174 h44 M126 -226 v36 M108 -208 h36" stroke="#ffd034" strokeWidth={11} />}
  </g>
);
/** "a little rice"; `k` = how far the hill has grown. Plate centre at `at` */
export const RiceHill: React.FC<At & { k?: number; leg?: number | null }> = ({ k = 1, leg = 0, ...p }) => {
  const h = 60 + 190 * k;
  return (
    <g transform={tf(p)} {...J}>
      <ellipse cy={14} rx={186} ry={42} fill="#eef3f6" strokeWidth={9} /><ellipse cy={8} rx={146} ry={27} fill="#fff" strokeWidth={5} />
      <path d={`M-134 8 C-110 ${-h * 0.5} -70 ${-h} 0 ${-h} C70 ${-h} 110 ${-h * 0.5} 134 8 Q0 40 -134 8Z`} fill="#fffef8" strokeWidth={9} />
      {Array.from({ length: 22 }, (_, i) => { const v = ((i * 37) % 100) / 100, u = (((i * 61) % 100) / 100 - 0.5) * 2; return <path key={i} transform={`translate(${u * 104 * (1 - v * 0.65)} ${-v * h * 0.86 + 4}) rotate(${(i * 47) % 180})`} d="M-7 0 H7" stroke="#d9d0b8" strokeWidth={6} />; })}
      {leg !== null && <g transform={`translate(4 ${-h - 22 - leg}) rotate(-24)`}><path d="M44 6 H104" strokeWidth={25} /><path d="M44 6 H104" stroke="#fff6e0" strokeWidth={12} /><circle cx={110} cy={-4} r={13} fill="#fff6e0" strokeWidth={6} /><circle cx={110} cy={16} r={13} fill="#fff6e0" strokeWidth={6} /><path d="M56 6 Q44 -48 -18 -50 Q-78 -46 -78 4 Q-74 52 -18 54 Q40 50 56 6Z" fill="#c8682a" strokeWidth={8} /><path d="M-50 -10 Q-40 -30 -14 -32" stroke="#f0a060" strokeWidth={10} fill="none" /></g>}
    </g>
  );
};
/** the well-fed cow before Eid, garland on; feet at `at` */
export const EidCow: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    {[-104, -60, 50, 92].map((x) => <g key={x}><rect x={x - 15} y={-92} width={30} height={88} rx={8} fill="#a5623a" strokeWidth={7} /><rect x={x - 17} y={-18} width={34} height={18} rx={6} fill={INK} strokeWidth={5} /></g>)}
    <path d="M-132 -170 q-34 24 -22 84" strokeWidth={11} fill="none" /><circle cx={-154} cy={-78} r={11} fill={INK} />
    <path d="M-136 -120 Q-146 -214 -70 -212 H70 Q128 -212 122 -130 Q118 -72 60 -76 H-90 Q-132 -76 -136 -120Z" fill="#b9713f" strokeWidth={8} /><path d="M-86 -208 q34 44 74 0Z M-30 -80 q26 -40 58 0Z" fill="#fff3df" strokeWidth={5} />
    <path d="M64 -196 Q104 -110 146 -170" stroke={INK} strokeWidth={33} fill="none" /><path d="M64 -196 Q104 -110 146 -170" stroke="#ff9a2e" strokeWidth={20} fill="none" strokeDasharray="1 23" />
    <path d="M84 -272 q-22 -40 -2 -62 M164 -272 q22 -40 2 -62" stroke={INK} strokeWidth={22} fill="none" /><path d="M84 -272 q-22 -40 -2 -62 M164 -272 q22 -40 2 -62" stroke="#ffe9c4" strokeWidth={9} fill="none" />
    {[-1, 1].map((d) => <path key={d} d={`M${124 + d * 48} -254 q${d * 52} -14 ${d * 58} 18 q${-d * 30} 18 ${-d * 58} 4Z`} fill="#a5623a" strokeWidth={7} />)}
    <path d="M72 -258 Q124 -300 176 -258 Q182 -210 164 -170 Q124 -142 84 -170 Q66 -210 72 -258Z" fill="#b9713f" strokeWidth={8} /><ellipse cx={124} cy={-174} rx={42} ry={28} fill="#ffd9c0" strokeWidth={7} /><path d="M110 -178 h.1 M138 -178 h.1" strokeWidth={11} />
    {[102, 146].map((x) => <g key={x}><circle cx={x} cy={-228} r={14} fill="#fff" strokeWidth={5} /><circle cx={x + 3} cy={-226} r={6} fill={INK} stroke="none" /></g>)}
    <path d="M154 -160 q26 -2 40 -22 M156 -156 q30 8 44 -2" stroke="#5aa84a" strokeWidth={8} fill="none" />
  </g>
);
/** polythene shopping bag, 200 wide, mouth at the top, foot at `at` */
export const Poly: React.FC<At & { c?: string; children?: React.ReactNode }> = ({ c = "#ff9ac0", children, ...p }) => (
  <g transform={tf(p)} {...J}><path d="M-74 -170 Q-78 -258 -44 -258 Q-20 -256 -22 -170 M74 -170 Q78 -258 44 -258 Q20 -256 22 -170" stroke={INK} strokeWidth={26} fill="none" /><path d="M-74 -170 Q-78 -258 -44 -258 Q-20 -256 -22 -170 M74 -170 Q78 -258 44 -258 Q20 -256 22 -170" stroke={c} strokeWidth={12} fill="none" />{children}<path d="M-92 -176 Q-46 -158 0 -170 Q46 -182 92 -172 Q104 -90 98 -16 Q50 8 0 0 Q-52 8 -98 -14 Q-106 -92 -92 -176Z" fill={c} strokeWidth={8} /><path d="M-62 -140 Q-74 -80 -62 -36 M54 -138 Q40 -104 58 -78" stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} /></g>
);
/** bag in a bag in a bag, down to the empty Eid envelope */
export const BagNest: React.FC<At> = (p) => <g transform={tf(p)}><Poly c="#8fd8b6" s={1.25}><Poly at={[0, -96]} s={0.76} c="#ffd34d" r={3}><Poly at={[2, -108]} s={0.7} c="#ff9ac0" r={-5} /></Poly></Poly></g>;
export const Envelope: React.FC<At & { full?: boolean }> = ({ full, ...p }) => (
  <g transform={tf(p)} {...J}>{full && <g><rect x={-66} y={-104} width={132} height={90} rx={5} fill="#8fd8a6" strokeWidth={6} transform="rotate(-5)" /><circle cx={4} cy={-72} r={19} fill="#dff5e4" strokeWidth={5} /></g>}<path d="M-104 -46 L0 -104 L104 -46Z" fill={full ? "none" : "#c43d6b"} strokeWidth={full ? 0 : 7} /><rect x={-104} y={-48} width={208} height={130} rx={8} fill="#ff5f93" strokeWidth={8} /><path d="M72 24 a22 22 0 1 0 14 36 a17 17 0 1 1 -14 -36Z" fill="#ffe27a" strokeWidth={4} /><Tx y={2} size={42} fill="#fff">ঈদ সালামি</Tx><Tx x={-36} y={58} size={42} fill="#ffe27a">মিতু</Tx></g>
);
/** video call the way Ma and Khala do it: two foreheads */
export const ForeheadCall: React.FC<At> = (p) => {
  const id = React.useId();
  const Half: React.FC<{ y: number; skin: string; cloth: string; border: string; hair: string; bg: string; worry: number }> = ({ y, skin, cloth, border, hair, bg, worry }) => (
    <g transform={`translate(0 ${y})`}><rect x={-140} y={-122} width={280} height={244} fill={bg} stroke="none" /><path d="M-150 140 C-150 -130 150 -130 150 140Z" fill={cloth} strokeWidth={8} /><path d="M-116 140 C-116 -82 116 -82 116 140Z" fill={hair} strokeWidth={7} /><path d="M-116 140 C-112 -30 -30 -44 0 -52 C30 -44 112 -30 116 140Z" fill={skin} strokeWidth={6} /><path d="M-122 140 C-122 -92 122 -92 122 140" stroke={border} strokeWidth={13} fill="none" /><path d={`M-74 ${88 - worry} Q-50 ${70 - worry} -20 ${88} M74 ${88 - worry} Q50 ${70 - worry} 20 ${88}`} strokeWidth={12} fill="none" /><path d="M-34 34 q34 -10 68 0 M-24 52 q24 -7 48 0" stroke="#a86c43" strokeWidth={5} fill="none" /></g>
  );
  return (
    <g transform={tf(p)} {...J}>
      <rect x={-158} y={-270} width={316} height={540} rx={36} fill="#2b2833" strokeWidth={9} /><clipPath id={id}><rect x={-138} y={-240} width={276} height={480} rx={16} /></clipPath>
      <g clipPath={`url(#${id})`}><Half y={-120} skin="#e6b483" cloth="#2fa08c" border="#ffe27a" hair="#4a2c22" bg="#ffd9a8" worry={14} /><Half y={122} skin={KOTHA.ma.skin} cloth="#d23a78" border="#ffd34d" hair="#241d26" bg="#a9d3f5" worry={0} /></g>
      <path d="M-138 0 H138" strokeWidth={9} />
    </g>
  );
};
/** wash bucket; the clean white sleeve hangs out and nobody mentions it */
export const Bucket: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}><path d="M-104 -150 Q0 -290 104 -150" strokeWidth={9} fill="none" /><path d="M-96 -150 Q-84 -204 -40 -186 Q-10 -224 34 -192 Q86 -204 98 -150Z" fill="#ff9a6b" strokeWidth={8} /><path d="M-60 -160 Q-36 -198 8 -176 L20 -150Z" fill="#6d7fe0" strokeWidth={6} /><path d="M-114 -156 H114 L88 0 H-88Z" fill="#3f9be0" strokeWidth={9} /><path d="M-108 -118 H108" stroke="#8fd0f0" strokeWidth={10} /><path d="M22 -170 Q74 -186 88 -134 L98 -58 L52 -48 L42 -122 Q34 -146 16 -146Z" fill="#fff" strokeWidth={8} /><path d="M50 -66 L96 -76" strokeWidth={5} /></g>
);
/** fried, boiled and curried: what "না" to egg means. Tray centre at `at` */
export const EggFeast: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <g transform="translate(-150 0)"><ellipse rx={92} ry={36} fill="#eef3f6" strokeWidth={8} /><path d="M-60 -8 Q-54 -34 -20 -26 Q10 -40 40 -22 Q70 -12 52 8 Q20 26 -14 14 Q-58 18 -60 -8Z" fill="#fff" strokeWidth={6} /><ellipse cx={-4} cy={-10} rx={21} ry={13} fill="#ffb62e" strokeWidth={5} /></g>
    <g transform="translate(150 0)"><ellipse rx={92} ry={36} fill="#eef3f6" strokeWidth={8} />{[[-38, -18], [38, -18], [0, -34]].map(([x, y]) => <Egg key={x} at={[x, y]} s={0.92} />)}</g>
    <g transform="translate(0 40)"><path d="M-104 -34 Q-100 54 0 56 Q100 54 104 -34Z" fill="#6aa598" strokeWidth={9} /><ellipse cy={-34} rx={104} ry={30} fill="#d9581f" strokeWidth={8} />{[-46, 6, 54].map((x, i) => <path key={x} d={`M${x - 25} ${-34 + (i % 2) * 6} q0 -40 25 -40 q25 0 25 40 q-25 10 -50 0Z`} fill="#fff1d2" strokeWidth={6} />)}</g>
  </g>
);
export const Snore: React.FC<At> = (p) => <g transform={tf(p)} {...J}>{[[0, 0, 44], [44, -48, 60], [100, -108, 80]].map(([x, y, f]) => <text key={x} x={x} y={y} fontSize={f} fontWeight={700} fontFamily={HIND} fill="#fff" stroke={INK} strokeWidth={9} paintOrder="stroke">Z</text>)}</g>;
