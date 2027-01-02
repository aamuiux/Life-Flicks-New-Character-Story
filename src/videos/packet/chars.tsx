// The cast of "প্যাকেটটা খুলবেন না": the packet itself (it talks with its bow), the thrifty father, the mother with the keys, the bride, and three givers.
import React from "react";
import { Char, INK, Look, P } from "../dorji/chars";
import { At, J, Person, PP, tf, Tx } from "../line/chars";

export { J, tf, Tx, Person };
export type { At };
const SK = ["#c98b55", "#dca36c", "#b97c4a", "#e6ae78"];

export const CAST = {
  baba: { skin: SK[0], hair: "#8d8993", style: "balding", top: "#f2b632", outfit: "shirt", legs: "#3f74b8", lungi: true, mustache: true, sleeve: 0.5, fat: 1.16 },
  babaFest: { skin: SK[0], hair: "#8d8993", style: "balding", top: "#fff3d8", trim: "#c9922c", outfit: "panjabi", legs: "#f4efe2", mustache: true, fat: 1.16 },
  ma: { skin: SK[1], hair: "#3a343c", style: "bald", top: "#a3283c", outfit: "shirt", legs: "#fff", saree: { cloth: "#1f9a8c", border: "#ffe08a" } },
  maFest: { skin: SK[1], hair: "#3a343c", style: "bald", top: "#7a1f4a", outfit: "shirt", legs: "#fff", saree: { cloth: "#14706e", border: "#ffcf3a" } },
  shila: { skin: SK[3], hair: "#1f1c24", style: "bald", top: "#a8142e", outfit: "shirt", legs: "#fff", saree: { cloth: "#d4213d", border: "#ffcf3a" }, fat: 0.94 },
  bhabi: { skin: SK[3], hair: "#1f1c24", style: "bald", top: "#ff8a2c", outfit: "shirt", legs: "#fff", saree: { cloth: "#8a4fd0", border: "#ffb3d4" }, fat: 1.14 },
  manager: { skin: SK[2], hair: "#1f1c24", style: "wave", top: "#2c3a6b", outfit: "shirt", legs: "#232c50", glasses: true, fat: 1.24 },
  khalu: { skin: SK[0], hair: "#f1eee8", style: "short", top: "#58b68a", trim: "#f2fff6", outfit: "panjabi", legs: "#f4efe2", beard: "#f1eee8", cap: "#fff", mustache: true },
  uncle: { skin: SK[2], hair: "#26222a", style: "short", top: "#e8734a", outfit: "shirt", legs: "#3b4050", mustache: true, sleeve: 0.5 },
} satisfies Record<string, Look>;

/* ---------- the packet ---------- */
type Paper = { c: string; d: string; p: "dot" | "stripe" | "star" | "check" | "flower" };
/** in the order they were put on: 1 = the father's red, 2 = ভাবি's blue, 3 = খালু's green ... 8 = the manager's gold */
export const PAPERS: Paper[] = [
  { c: "#e0304e", d: "#ffd34a", p: "dot" }, { c: "#2f7fe0", d: "#fff", p: "star" }, { c: "#2fa35c", d: "#c9f5a8", p: "stripe" }, { c: "#8a4fd0", d: "#ffb3e0", p: "check" },
  { c: "#ff8a2c", d: "#fff0c0", p: "dot" }, { c: "#f0609c", d: "#fff", p: "flower" }, { c: "#16a3a8", d: "#ffe08a", p: "stripe" }, { c: "#f6bd2c", d: "#e0304e", p: "star" },
];
const RIB = ["#ffd34a", "#ffd34a", "#e0304e", "#ffe98a", "#16a3a8", "#7a3fc0", "#ff6a4a", "#c61f3a"];
const star = (r: number) => Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, q = i % 2 ? r * 0.45 : r; return `${i ? "L" : "M"}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join("") + "Z";
const Print: React.FC<{ w: number; h: number; paper: Paper }> = ({ w, h, paper: { d, p } }) => {
  if (p === "stripe") return <g stroke={d} strokeWidth={15}>{Array.from({ length: Math.ceil((w + h) / 54) + 1 }, (_, i) => <path key={i} d={`M${-w / 2 - h + i * 54} 0 l${h} ${-h}`} />)}</g>;
  if (p === "check") return <g stroke={d} strokeWidth={8} opacity={0.8}>{Array.from({ length: Math.ceil(w / 58) }, (_, i) => <path key={i} d={`M${-w / 2 + 29 + i * 58} 0 V${-h}`} />)}{Array.from({ length: Math.ceil(h / 58) }, (_, i) => <path key={i} d={`M${-w / 2} ${-29 - i * 58} H${w / 2}`} />)}</g>;
  return <g>{Array.from({ length: Math.ceil(h / 62) }, (_, j) => Array.from({ length: Math.ceil(w / 70) + 1 }, (_, i) => <g key={`${i}-${j}`} transform={`translate(${-w / 2 + 20 + i * 70 + (j % 2) * 35} ${-32 - j * 62}) rotate(${(i * 23 + j * 41) % 40})`} fill={d}>
    {p === "dot" ? <circle r={10} /> : p === "star" ? <path d={star(17)} /> : <>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 11} cy={Math.sin((a * Math.PI) / 180) * 11} r={8} />)}<circle r={6} fill="#ffd34a" /></>}
  </g>))}</g>;
};
/** mood 1 = proud and perky, 0 = hanging its head */
export const Bow: React.FC<At & { c?: string; mood?: number; sway?: number }> = ({ c = "#ffd34a", mood = 1, sway = 0, ...p }) => {
  const a = 44 * (1 - mood);
  return <g transform={tf(p)} {...J}>{[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`}>
    <path transform={`rotate(${a * 0.3 + sway * d})`} d="M4 4 Q40 20 52 72 L70 54 L92 62 Q74 8 12 -8Z" fill={c} strokeWidth={8} />
    <g transform={`rotate(${a + sway})`}><path d="M0 0 C34 -76 128 -84 128 -24 C128 24 54 26 0 0Z" fill={c} strokeWidth={9} /><path d="M22 -8 C52 -40 96 -46 98 -22 C96 -4 56 2 22 -8Z" fill="#00000030" stroke="none" /></g>
  </g>)}<path d="M-22 -18 Q0 -28 22 -18 Q28 2 20 20 Q0 28 -20 20 Q-28 2 -22 -18Z" fill={c} strokeWidth={8} /></g>;
};
export const boxSize = (n: number) => ({ w: 250 + (n - 1) * 38, h: 176 + (n - 1) * 38, d: 64 + (n - 1) * 9 });
/** foot at (x, y); n = how many papers it wears */
export const Packet: React.FC<At & { n?: number; mood?: number; sway?: number; bow?: boolean; tag?: boolean; /** the top paper n+1 has just been ripped */ rip?: boolean; children?: React.ReactNode }> = ({ n = 1, mood = 1, sway = 0, bow = true, tag = true, rip, children, ...p }) => {
  const id = React.useId(), { w, h, d } = boxSize(n), paper = PAPERS[n - 1], rb = RIB[n - 1], k = d * 0.62, b = Math.max(0, n - 2) * 2.2, W = w / 2, rw = 34 + n * 2;
  const front = `M${-W} 0 Q${-W - b} ${-h / 2} ${-W} ${-h} Q0 ${-h - b * 0.5} ${W} ${-h} Q${W + b} ${-h / 2} ${W} 0 Q0 ${b * 0.5} ${-W} 0Z`;
  const over = PAPERS[n];
  return (
    <g transform={tf(p)} {...J}>
      <ellipse cx={d / 2} cy={4} rx={W + d * 0.8} ry={20} fill="#000" opacity={0.16} stroke="none" />
      <path d={`M${W} 0 Q${W + b} ${-h / 2} ${W} ${-h} L${W + d} ${-h - k} V${-k}Z`} fill={paper.c} strokeWidth={10} /><path d={`M${W} 0 Q${W + b} ${-h / 2} ${W} ${-h} L${W + d} ${-h - k} V${-k}Z`} fill="#1d1a24" opacity={0.3} stroke="none" />
      <path d={`M${W} ${-h * 0.5 + rw / 2} L${W + d} ${-h * 0.5 - k + rw / 2} V${-h * 0.5 - k - rw / 2} L${W} ${-h * 0.5 - rw / 2}Z`} fill={rb} strokeWidth={6} />
      <path d={`M${-W} ${-h} L${-W + d} ${-h - k} H${W + d} L${W} ${-h}Z`} fill={paper.c} strokeWidth={10} /><path d={`M${-W} ${-h} L${-W + d} ${-h - k} H${W + d} L${W} ${-h}Z`} fill="#fff" opacity={0.25} stroke="none" />
      <path d={`M${-rw / 2} ${-h} L${-rw / 2 + d} ${-h - k} h${rw} L${rw / 2} ${-h}Z`} fill={rb} strokeWidth={6} />
      <clipPath id={id}><path d={front} /></clipPath>
      <path d={front} fill={paper.c} stroke="none" /><g clipPath={`url(#${id})`} stroke="none"><Print w={w + 30} h={h + 20} paper={paper} /><path d={`M${-W - 20} 10 V${-h * 0.14} Q0 ${-h * 0.04} ${W + 20} ${-h * 0.14} V10Z`} fill="#1d1a24" opacity={0.14} /></g>
      <g clipPath={`url(#${id})`}><path d={`M${-rw / 2} 20 V${-h - 20} M${rw / 2} 20 V${-h - 20}`} strokeWidth={6} /><rect x={-rw / 2} y={-h - 20} width={rw} height={h + 40} fill={rb} strokeWidth={6} /><rect x={-W - 30} y={-h * 0.5 - rw / 2} width={w + 60} height={rw} fill={rb} strokeWidth={6} /></g>
      {/* a lifted corner: the earlier papers look out */}
      {n > 1 && <g><path d={`M${-W} -6 L${-W} -74 L${-W + 82} 0Z`} fill={PAPERS[n - 2].c} strokeWidth={6} />{n > 2 && <path d={`M${-W} -4 L${-W} -38 L${-W + 42} 0Z`} fill={PAPERS[n - 3].c} strokeWidth={5} />}<path d={`M${-W} -74 Q${-W + 62} -76 ${-W + 82} 0 Q${-W + 36} -22 ${-W} -74Z`} fill="#fff" strokeWidth={6} /></g>}
      <path d={front} fill="none" strokeWidth={11} />
      {tag && <g transform={`translate(${W * 0.56} ${-h * 0.5 + rw / 2 + 6}) rotate(9)`}><path d="M0 0 Q-20 -18 -34 -24" strokeWidth={5} fill="none" /><path d="M-40 4 H40 V62 H-40Z" fill="#fffdf2" strokeWidth={6} /><path d="M-24 24 H24 M-24 42 H10" stroke="#8a93b0" strokeWidth={6} /></g>}
      {bow && <Bow at={[d * 0.45, -h - k * 0.45]} s={0.9 + n * 0.06} c={rb} mood={mood} sway={sway} />}
      {rip && over && <g>
        <path d={`M${-W - 24} 8 L${-W - 30} ${-h * 0.5} L${-W + 14} ${-h * 0.4} L${-W + 40} ${-h * 0.56} L${-W * 0.5} ${-h * 0.3} L${-W * 0.24} ${-h * 0.38} L0 ${-h * 0.16} L${W * 0.3} ${-h * 0.34} L${W * 0.5} ${-h * 0.2} L${W - 14} ${-h * 0.46} L${W + 26} ${-h * 0.3} L${W + 22} 8Z`} fill={over.c} strokeWidth={10} />
        <path d={`M${-W - 30} ${-h * 0.5} L${-W + 14} ${-h * 0.4} L${-W + 40} ${-h * 0.56} L${-W * 0.5} ${-h * 0.3} L${-W * 0.24} ${-h * 0.38} L0 ${-h * 0.16} L${W * 0.3} ${-h * 0.34} L${W * 0.5} ${-h * 0.2} L${W - 14} ${-h * 0.46} L${W + 26} ${-h * 0.3}`} stroke="#fff" strokeWidth={9} fill="none" transform="translate(0 11)" />
      </g>}
      {children}
    </g>
  );
};
/** a torn piece of paper i (0..7) on the floor or in the air */
export const Scrap: React.FC<At & { i: number }> = ({ i, ...p }) => <g transform={tf(p)} {...J}><path d="M-92 -30 L-50 -56 L-28 -38 L10 -62 L44 -40 L96 -46 L78 2 L100 34 L40 30 L12 52 L-30 34 L-84 44 L-70 6Z" fill={PAPERS[i].c} strokeWidth={8} /><path d="M44 -40 L96 -46 L78 2 Q46 -4 44 -40Z" fill="#fff" strokeWidth={6} />{[[-54, 6], [-12, -18], [20, 12]].map(([x, y]) => PAPERS[i].p === "star" ? <path key={x} transform={`translate(${x} ${y})`} d={star(13)} fill={PAPERS[i].d} stroke="none" /> : <circle key={x} cx={x} cy={y} r={9} fill={PAPERS[i].d} stroke="none" />)}</g>;
/** a greeting card that fell out */
export const Slip: React.FC<At & { c?: string; children?: string }> = ({ c = "#e0304e", children, ...p }) => <g transform={tf(p)} {...J}><path d="M-92 -56 H92 V56 H-92Z" fill="#fffdf2" strokeWidth={8} /><path d="M-78 -42 H78 V42 H-78Z" stroke={c} strokeWidth={5} fill="none" />{children ? <Tx y={children.length > 7 ? 12 : 17} size={children.length > 7 ? 35 : 46}>{children}</Tx> : <path d="M-48 -12 H48 M-48 14 H20" stroke="#8a93b0" strokeWidth={9} />}</g>;

/* ---------- what is inside ---------- */
/** a plate seen from the front, 200 wide */
export const Dish: React.FC<At> = (p) => <g transform={tf(p)} {...J}><circle r={100} fill="#fff" strokeWidth={9} /><circle r={84} stroke="#2f6fd0" strokeWidth={7} fill="none" /><circle r={60} fill="#f1f6fc" stroke="#b8c8e0" strokeWidth={5} />{Array.from({ length: 8 }, (_, i) => <g key={i} transform={`rotate(${i * 45}) translate(0 -72)`}><circle r={8} fill="#2f6fd0" stroke="none" /></g>)}<g>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy={-17} rx={11} ry={16} fill="#4f8fe6" strokeWidth={4} />)}<circle r={9} fill="#ffd34a" strokeWidth={4} /></g></g>;
/** the same plates lying in a pile, seen from the side */
export const Pile: React.FC<At & { n?: number }> = ({ n = 5, ...p }) => <g transform={tf(p)} {...J}>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${(i % 2) * 5} ${-i * 19})`}><path d="M-112 -8 Q-90 22 -40 24 H40 Q90 22 112 -8Z" fill="#fff" strokeWidth={7} /><ellipse cy={-8} rx={112} ry={22} fill="#fff" strokeWidth={7} /><ellipse cy={-8} rx={88} ry={14} fill="none" stroke="#2f6fd0" strokeWidth={6} /></g>)}</g>;
const LINKS: P[] = [[-62, -8], [-58, 22], [-44, 48], [-24, 66], [0, 74], [24, 66], [44, 48], [58, 22], [62, -8]];
/** the gold necklace; (0, 0) is the throat */
export const Gold: React.FC<At & { shine?: boolean }> = ({ shine, ...p }) => <g transform={tf(p)} {...J}><path d="M-62 -14 Q-60 74 0 76 Q60 74 62 -14" strokeWidth={17} fill="none" /><path d="M-62 -14 Q-60 74 0 76 Q60 74 62 -14" stroke="#ffcf3a" strokeWidth={8} fill="none" />{LINKS.slice(1, -1).map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><circle r={12} fill="#ffcf3a" strokeWidth={5} /><path d="M0 12 q-9 14 0 20 q9 -6 0 -20" fill="#ffe98a" strokeWidth={4} /></g>)}<g transform="translate(0 92)"><path d="M0 -22 L26 4 L0 40 L-26 4Z" fill="#ffcf3a" strokeWidth={6} /><circle cy={6} r={9} fill="#e0304e" strokeWidth={4} /></g>{shine && [[-96, -20, 1], [104, 40, 0.8], [-70, 110, 0.7]].map(([x, y, k]) => <path key={x} transform={`translate(${x} ${y}) scale(${k})`} d="M0 -30 Q4 -4 30 0 Q4 4 0 30 Q-4 4 -30 0 Q-4 -4 0 -30Z" fill="#fff6b8" strokeWidth={6} />)}</g>;
/** the little red tin. open: lid off, necklace inside */
export const Tin: React.FC<At & { open?: boolean; empty?: boolean }> = ({ open, empty, ...p }) => <g transform={tf(p)} {...J}>
  {open && <g transform="translate(112 -34) rotate(38)"><path d="M-84 -16 Q0 12 84 -16 V12 Q0 42 -84 12Z" fill="#c61f3a" strokeWidth={8} /><ellipse cy={-16} rx={84} ry={22} fill="#e0304e" strokeWidth={8} /></g>}
  <path d="M-80 -44 V34 Q0 66 80 34 V-44Z" fill="#e0304e" strokeWidth={9} /><path d="M-80 0 Q0 30 80 0" stroke="#ffd34a" strokeWidth={9} fill="none" /><ellipse cy={-44} rx={80} ry={23} fill={open ? "#5a1420" : "#f04a64"} strokeWidth={9} />
  {open && !empty && <g><path d="M-52 -46 Q-30 -84 0 -56 Q34 -90 54 -46 Q0 -22 -52 -46Z" fill="#ffcf3a" strokeWidth={7} /><path d="M-26 -52 q12 -14 24 0 M8 -56 q14 -14 26 4" strokeWidth={5} fill="none" /><path d="M46 -48 Q84 -30 66 20" strokeWidth={15} fill="none" /><path d="M46 -48 Q84 -30 66 20" stroke="#ffcf3a" strokeWidth={7} fill="none" /><path d="M66 12 l14 16 l-14 22 l-14 -22Z" fill="#ffcf3a" strokeWidth={5} /></g>}
</g>;
export const Scissors: React.FC<At & { open?: number }> = ({ open = 16, ...p }) => <g transform={tf(p)} {...J}>{[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1) rotate(${open})`}><path d="M-9 0 L-4 -116 Q12 -110 10 0Z" fill="#dfe6f2" strokeWidth={7} /><circle cx={-12} cy={38} r={25} fill="none" strokeWidth={24} /><circle cx={-12} cy={38} r={25} fill="none" stroke="#ff8a2c" strokeWidth={10} /></g>)}<circle r={7} fill="#8d97a8" strokeWidth={5} /></g>;
export const Spatula: React.FC<At> = (p) => <g transform={tf(p)} {...J}><path d="M0 0 V-150" strokeWidth={24} /><path d="M0 0 V-150" stroke="#b8642c" strokeWidth={11} /><path d="M-34 0 H34 L40 74 Q0 92 -40 74Z" fill="#cfd6e2" strokeWidth={8} /><path d="M-14 20 V60 M14 20 V60" strokeWidth={6} /></g>;
export const Key: React.FC<At> = (p) => <g transform={tf(p)} {...J}><path d="M0 0 V84 M0 60 H24 M0 80 H24" strokeWidth={22} fill="none" /><path d="M0 0 V84 M0 60 H24 M0 80 H24" stroke="#ffcf3a" strokeWidth={9} fill="none" /><circle cy={-24} r={25} fill="none" strokeWidth={24} /><circle cy={-24} r={25} fill="none" stroke="#ffcf3a" strokeWidth={10} /></g>;

/* ---------- kits ---------- */
type K = PP & { fest?: boolean };
const out = (h: P, look: Look): P => [h[0] + Math.sign(h[0]) * 85 * ((look.fat ?? 1) - 1), h[1]];
export const Held: React.FC<{ look: Look; hand: P; children: React.ReactNode }> = ({ look, hand, children }) => <g transform={`translate(${out(hand, look).join(" ")})`}>{children}<circle r={23} fill={look.skin} stroke={INK} strokeWidth={7} /></g>;
const Lashes: React.FC<{ face?: string; lid?: string }> = ({ face, lid }) => { if (face === "happy" || face === "sleepy") return null; const big = face === "shock" || face === "glare", x = big ? 62 : 50; return <g {...J} strokeWidth={6} fill="none">{lid && !big && [-40, 40].map((e) => <path key={e} d={`M${e - 19} -446 Q${e} -460 ${e + 19} -446`} stroke={lid} strokeWidth={9} />)}{[-1, 1].map((d) => <path key={d} d={`M${d * x} ${big ? -448 : -431} l${d * 12} -7`} />)}</g>; };
const Ears: React.FC<{ r?: number; drop?: boolean }> = ({ r = 11, drop }) => <>{[-1, 1].map((d) => <g key={d} {...J}><circle cx={d * 90} cy={-386} r={r} fill="#ffd034" strokeWidth={5} />{drop && <path d={`M${d * 90} ${-386 + r} l-15 26 h30Z`} fill="#ffd034" strokeWidth={5} />}</g>)}</>;

export const Baba: React.FC<K> = ({ fest, front, ...p }) => <Person {...p} look={fest ? CAST.babaFest : CAST.baba} strap="#3b4050" front={<g {...J}>
  {fest ? <path d="M-96 -306 Q-70 -336 -40 -330 L-52 -128 L-98 -128Z" fill="#b8324a" strokeWidth={7} /> : <><path d="M26 -276 h44 v48 h-44Z" fill="#dca022" strokeWidth={5} /><path d="M36 -276 v-22 M48 -276 v-18" stroke="#2f6fd0" strokeWidth={8} /></>}
  <path d="M-76 -424 q-7 10 -5 20 M76 -424 q7 10 5 20" strokeWidth={4} fill="none" />{front}</g>} />;
/** the bunch of keys at her waist is the whole house */
export const Ma: React.FC<K & { keys?: boolean }> = ({ fest, keys = true, front, ...p }) => <Person {...p} look={fest ? CAST.maFest : CAST.ma} strap="#8a5a2c" front={<g {...J}>
  <Lashes face={p.face} /><Ears r={9} /><path d="M-70 -400 q-7 9 -5 18 M70 -400 q7 9 5 18" strokeWidth={4} fill="none" />
  {keys && <g transform="translate(52 -178)"><circle r={13} fill="none" strokeWidth={13} /><circle r={13} fill="none" stroke="#cfd6e2" strokeWidth={5} /><Key at={[-9, 24]} s={0.36} r={14} /><Key at={[10, 24]} s={0.36} r={-14} /></g>}{front}</g>} />;
export type Neck = "bare" | "flower" | "gold";
export const Shila: React.FC<K & { neck?: Neck }> = ({ neck = "flower", front, ...p }) => <Person {...p} look={CAST.shila} strap="#ffcf3a" front={<g {...J}>
  <Lashes face={p.face} /><Ears drop /><path d="M0 -518 V-484" stroke="#ffcf3a" strokeWidth={8} /><circle cy={-474} r={13} fill="#ffcf3a" strokeWidth={5} /><circle cy={-474} r={4} fill="#e0304e" stroke="none" />
  {[[-34, -130], [20, -104], [46, -150], [-60, -92], [-12, -80]].map(([x, y]) => <path key={x} transform={`translate(${x} ${y})`} d={star(9)} fill="#ffe08a" stroke="none" />)}
  {neck === "flower" && <g><path d="M-52 -322 Q-50 -232 0 -226 Q50 -232 52 -322" strokeWidth={7} fill="none" />{[[-54, -304], [-50, -276], [-36, -250], [-14, -234], [14, -234], [36, -250], [50, -276], [54, -304]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={15} fill={i % 2 ? "#fff" : "#ff9a2c"} strokeWidth={5} />)}</g>}
  {neck === "gold" && <Gold at={[0, -312]} s={0.86} />}{front}</g>} />;
export const Bhabi: React.FC<K> = ({ front, ...p }) => <Person {...p} look={CAST.bhabi} strap="#e0304e" front={<g {...J}>
  <Lashes face={p.face} lid="#ff7ac0" /><Ears r={19} drop /><circle cy={-474} r={9} fill="#e0304e" strokeWidth={4} /><path d="M-40 -322 Q0 -270 40 -322" strokeWidth={17} fill="none" /><path d="M-40 -322 Q0 -270 40 -322" stroke="#ffd034" strokeWidth={8} strokeDasharray="2 13" fill="none" />{front}</g>} />;
export const Manager: React.FC<K> = ({ front, shoes: _s, strap: _c, point: _p, frame = 30, ...p }) => <Char {...p} frame={frame} look={CAST.manager} front={<g {...J}>
  <path d="M-42 -330 L0 -176 L42 -330 Q0 -344 -42 -330Z" fill="#fff" strokeWidth={6} /><path d="M-12 -322 H12 L8 -300 L20 -214 L0 -184 L-20 -214 L-8 -300Z" fill="#e0304e" strokeWidth={6} /><path d="M-14 -268 L13 -254 M-17 -236 L16 -220" stroke="#ffd034" strokeWidth={7} />
  <path d="M-44 -332 L-66 -270 L-44 -258 L0 -172 M44 -332 L66 -270 L44 -258 L0 -172" strokeWidth={6} fill="#3a4a86" /><path d="M50 -226 h32 M58 -226 v-24 M70 -226 v-20" stroke="#ffd034" strokeWidth={8} />{front}</g>} />;
export const Khalu: React.FC<K> = ({ front, ...p }) => <Person {...p} look={CAST.khalu} strap="#6b4630" front={front} />;
export const Sweat: React.FC<{ n?: number }> = ({ n = 3 }) => <g {...J}>{[[-84, -500], [92, -470], [-108, -420]].slice(0, n).map(([x, y]) => <path key={x} d={`M${x} ${y} q-16 26 0 36 q16 -10 0 -36Z`} fill="#7fd0f5" strokeWidth={5} />)}</g>;
