// The yard of six homes, seen from the front in two rows of three: open, fenced or walled; day, dusk or night; each home has its own lamp.
import React from "react";
import { INK, P } from "../dorji/chars";
import { J } from "./chars";

export type Time = "day" | "dusk" | "night";
const PAL: Record<Time, { sky: [string, string]; tree: string; tree2: string; ground: string; low: string; veil: string; v: number }> = {
  day: { sky: ["#6fd0f5", "#d6f3ee"], tree: "#4fae5b", tree2: "#3b9150", ground: "#cfe08a", low: "#b4cc6c", veil: "#fff", v: 0 },
  dusk: { sky: ["#6b3f8f", "#f3926d"], tree: "#5a3a72", tree2: "#472c60", ground: "#c39a86", low: "#ab8074", veil: "#5a2a78", v: 0.2 },
  night: { sky: ["#0f1440", "#2f3f8c"], tree: "#16224f", tree2: "#101a40", ground: "#5b76a0", low: "#48618c", veil: "#101650", v: 0.42 },
};
export const Sky: React.FC<{ time: Time; h?: number }> = ({ time, h = 560 }) => {
  const c = PAL[time];
  return (
    <g>
      <defs><linearGradient id={`sk${time}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c.sky[0]} /><stop offset="1" stopColor={c.sky[1]} /></linearGradient></defs>
      <rect x={-300} y={-300} width={1700} height={h + 320} fill={`url(#sk${time})`} />
      {time === "night" && <><path d="M960 128 A62 62 0 1 1 908 210 A56 56 0 0 0 960 128Z" fill="#fff3c4" />{[[90, 90], [230, 210], [420, 70], [610, 150], [730, 60], [1010, 330], [60, 330], [330, 340]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={5} fill="#fff" />)}</>}
      {time === "day" && <><circle cx={900} cy={160} r={74} fill="#ffe14a" stroke={INK} strokeWidth={8} /><path d="M120 190 q10 -50 66 -40 q30 -50 84 -14 q56 -8 50 54Z" fill="#fff" /></>}
      {time === "dusk" && <circle cx={540} cy={h - 60} r={120} fill="#ffd27a" />}
      {[-60, 90, 250, 420, 600, 770, 930, 1090].map((x, i) => <g key={x}><path d={`M${x - 14} ${h + 10} V${h - 120} h28 V${h + 10}Z`} fill={c.tree2} /><path d={`M${x - 120} ${h - 70} Q${x - 130} ${h - 180 - (i % 3) * 34} ${x} ${h - 230 - (i % 3) * 34} Q${x + 130} ${h - 180 - (i % 3) * 34} ${x + 120} ${h - 70} Q${x} ${h - 30} ${x - 120} ${h - 70}Z`} fill={i % 2 ? c.tree : c.tree2} /></g>)}
    </g>
  );
};

/** brick texture inside a box */
export const Bricks: React.FC<{ x: number; y: number; w: number; h: number; k?: number; c?: string; line?: string; cap?: boolean }> = ({ x, y, w, h, k = 1, c = "#c96a48", line = "#9c4a30", cap = true }) => {
  const rows = Math.max(1, Math.round(h / (46 * k))), rh = h / rows, bw = 104 * k; let d = "";
  for (let i = 0; i < rows; i++) { if (i) d += `M${x} ${y + i * rh}H${x + w}`; for (let bx = x + (i % 2 ? bw / 2 : bw); bx < x + w - 6; bx += bw) d += `M${bx} ${y + i * rh}v${rh}`; }
  return <g {...J}><rect x={x} y={y} width={w} height={h} fill={c} strokeWidth={9 * Math.sqrt(k)} /><path d={d} stroke={line} strokeWidth={6 * k} fill="none" />{cap && <rect x={x - 12 * k} y={y - 20 * k} width={w + 24 * k} height={32 * k} rx={7 * k} fill="#e08a62" strokeWidth={8 * Math.sqrt(k)} />}</g>;
};

export const Lamp: React.FC<{ x: number; y: number; s?: number; on?: boolean }> = ({ x, y, s = 1, on = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...J}>
    {on && <><circle r={120} fill="#ffdf6b" opacity={0.25} stroke="none" /><circle r={76} fill="#ffdf6b" opacity={0.35} stroke="none" /></>}
    <path d="M-26 -36 Q0 -84 26 -36" fill="none" strokeWidth={8} /><path d="M-28 -36 H28 L22 -22 H-22Z" fill="#8a8fa3" strokeWidth={7} />
    <path d="M-22 -22 Q-42 6 -22 34 H22 Q42 6 22 -22Z" fill={on ? "#fff3b0" : "#5b6484"} strokeWidth={7} /><path d="M-28 34 H28 V48 H-28Z" fill="#8a8fa3" strokeWidth={7} />
    {on ? <path d="M0 26 Q-20 8 0 -14 Q20 8 0 26Z" fill="#ff9a2e" strokeWidth={5} /> : <path d="M0 -92 q-16 -20 0 -38 q16 -18 0 -36" stroke="#c9cede" strokeWidth={8} fill="none" opacity={0.7} />}
  </g>
);

const ROOFS = ["#e0a43c", "#d77f4a", "#c9973f", "#d9a95a", "#c98448", "#e3b04e"];
/** a hut; its ground line is y = 0, about 250 wide and 300 tall */
export const Hut: React.FC<{ x: number; y: number; s?: number; i?: number; lit?: boolean; lamp?: boolean }> = ({ x, y, s = 1, i = 0, lit = true, lamp = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...J}>
    <path d="M-106 0 V-150 H106 V0Z" fill="#f0d4a0" strokeWidth={9} /><path d="M-106 -26 H106" stroke="#c99a62" strokeWidth={12} />
    <path d="M-38 0 V-98 Q0 -134 38 -98 V0Z" fill={lit ? "#ffd766" : "#2a2347"} strokeWidth={8} />
    <path d="M-150 -132 Q-60 -250 0 -276 Q60 -250 150 -132 Q0 -166 -150 -132Z" fill={ROOFS[i % 6]} strokeWidth={9} />
    <path d="M-96 -164 l12 -26 M-46 -180 l8 -34 M46 -180 l-8 -34 M96 -164 l-12 -26 M0 -186 v-36" strokeWidth={6} opacity={0.55} />
    {lamp && <Lamp x={78} y={-88} s={0.6} on={lit} />}
  </g>
);

export const CELLS: P[] = [[186, 930], [540, 930], [894, 930], [186, 1470], [540, 1470], [894, 1470]];
type Walls = "none" | "rope" | "fence" | "brick";
const Divider: React.FC<{ kind: Walls; a: P; b: P }> = ({ kind, a, b }) => {
  const vert = a[0] === b[0];
  if (kind === "none") return null;
  if (kind === "brick") return vert ? <Bricks x={a[0] - 24} y={a[1]} w={48} h={b[1] - a[1]} k={0.62} /> : <Bricks x={a[0]} y={a[1] - 84} w={b[0] - a[0]} h={96} k={0.62} />;
  const n = vert ? 4 : 9, pts = Array.from({ length: n + 1 }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n] as P);
  const H = kind === "rope" ? 74 : 112;
  return <g {...J}>{pts.slice(1).map((q, i) => { const o = pts[i], sag = kind === "rope" ? 26 : 0; return <g key={i}>{(kind === "rope" ? [0.86] : [0.8, 0.42]).map((f) => <g key={f}><path d={`M${o[0]} ${o[1] - H * f} Q${(o[0] + q[0]) / 2} ${(o[1] + q[1]) / 2 - H * f + sag} ${q[0]} ${q[1] - H * f}`} strokeWidth={kind === "rope" ? 15 : 24} fill="none" /><path d={`M${o[0]} ${o[1] - H * f} Q${(o[0] + q[0]) / 2} ${(o[1] + q[1]) / 2 - H * f + sag} ${q[0]} ${q[1] - H * f}`} stroke={kind === "rope" ? "#f3dfa8" : "#c98a4a"} strokeWidth={kind === "rope" ? 6 : 12} fill="none" /></g>)}</g>; })}{pts.map((q, i) => <rect key={i} x={q[0] - 9} y={q[1] - H} width={18} height={H + 6} rx={5} fill="#a8683a" strokeWidth={6} />)}</g>;
};
/** children = one node per home, drawn in front of its hut and behind the nearer walls */
export const Yard: React.FC<{ time?: Time; walls?: Walls; lit?: boolean[]; lamp?: boolean; middle?: React.ReactNode; top?: React.ReactNode; bottom?: React.ReactNode }> = ({ time = "day", walls = "none", lit = [true, true, true, true, true, true], lamp = true, middle, top, bottom }) => {
  const c = PAL[time], row = (r: number) => (
    <g>{[0, 1, 2].map((i) => { const n = r * 3 + i; return <Hut key={n} x={CELLS[n][0]} y={CELLS[n][1]} i={n} lit={lit[n]} lamp={lamp} />; })}</g>
  );
  const V = (y0: number, y1: number) => [363, 717].map((x) => <Divider key={x} kind={walls} a={[x, y0]} b={[x, y1]} />);
  return (
    <g>
      <Sky time={time} />
      <rect x={-300} y={556} width={1700} height={1600} fill={c.ground} /><path d="M-300 556 H1400" stroke={INK} strokeWidth={8} />
      {[[80, 1060], [470, 1090], [1000, 1040], [260, 1640], [700, 1700], [980, 1600], [420, 1810]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={70} ry={14} fill={c.low} />)}
      {walls === "brick" && <Bricks x={8} y={580} w={1064} h={80} k={0.62} />}
      {row(0)}{V(620, 1070)}{top}
      <Divider kind={walls} a={[8, 1130]} b={[1072, 1130]} />
      {row(1)}{V(1170, 1620)}{middle}
      {walls === "brick" && <><Bricks x={-16} y={600} w={40} h={1120} k={0.62} /><Bricks x={1056} y={600} w={40} h={1120} k={0.62} /></>}
      {c.v > 0 && <rect x={-300} y={556} width={1700} height={1600} fill={c.veil} opacity={c.v} />}
      {time === "night" && lamp && CELLS.map(([x, y], n) => lit[n] && <g key={n}><circle cx={x + 78} cy={y - 88} r={130} fill="#ffdf6b" opacity={0.22} /><path d={`M${x - 38} ${y} V${y - 98} Q${x} ${y - 134} ${x + 38} ${y - 98} V${y}Z`} fill="#ffd766" stroke={INK} strokeWidth={8} /><Lamp x={x + 78} y={y - 88} s={0.6} /></g>)}
      {bottom}
    </g>
  );
};

/** inside one walled cell, for close talk */
export const CellBg: React.FC<{ time?: Time; wall?: boolean; hut?: number }> = ({ time = "day", hut = 0, wall = true }) => {
  const c = PAL[time];
  return <g><Sky time={time} h={wall ? 700 : 900} />{wall ? <Bricks x={-60} y={640} w={1200} h={640} k={1.25} /> : <><rect x={-300} y={896} width={1700} height={400} fill={c.low} /><path d="M-300 896 H1400" stroke={INK} strokeWidth={8} /><Hut x={860} y={1080} s={1.1} i={hut + 2} lamp={false} /></>}<Hut x={220} y={1330} s={2} i={hut} lamp={false} lit={time !== "night"} /><rect x={-300} y={1280} width={1700} height={900} fill={c.ground} /><path d="M-300 1280 H1400" stroke={INK} strokeWidth={9} />{c.v > 0 && <rect x={-300} y={600} width={1700} height={1500} fill={c.veil} opacity={c.v} />}</g>;
};

/* ---------- props ---------- */
/** the one big lamp they all shared; ground at y = 0 */
export const BigLamp: React.FC<{ x: number; y: number; s?: number; on?: boolean }> = ({ x, y, s = 1, on = true }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...J}><path d="M0 0 V-230" strokeWidth={30} /><path d="M0 0 V-230" stroke="#a8683a" strokeWidth={16} /><path d="M-46 0 H46" strokeWidth={26} /><Lamp x={0} y={-290} s={1.5} on={on} /></g>;
type At = { at?: P; s?: number; r?: number };
const tf = ({ at = [0, 0], s = 1, r = 0 }: At) => `translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`;
export const SweetPot: React.FC<At> = (p) => <g transform={tf(p)} {...J}><path d="M-70 -40 Q-104 20 -56 62 Q0 82 56 62 Q104 20 70 -40Z" fill="#c4683a" strokeWidth={9} /><path d="M-78 -44 Q0 -84 78 -44 Q0 -14 -78 -44Z" fill="#fffaf0" strokeWidth={8} /><path d="M-78 -44 Q0 -6 78 -44" fill="none" stroke="#e23d3d" strokeWidth={10} /><path d="M-22 -58 q22 -30 44 0" fill="none" stroke="#e23d3d" strokeWidth={9} /></g>;
export const BrickCart: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M150 -60 L250 -120" strokeWidth={26} /><path d="M150 -60 L250 -120" stroke="#a8683a" strokeWidth={13} />
    {[[-120, -110], [-40, -110], [40, -110], [-80, -154], [0, -154], [-40, -198]].map(([x, y]) => <g key={`${x}${y}`}><rect x={x} y={y} width={78} height={44} rx={5} fill="#c96a48" strokeWidth={7} /><path d={`M${x + 14} ${y + 13} h28`} stroke="#e79a78" strokeWidth={7} /></g>)}
    <path d="M-150 -66 H160 L136 0 H-126Z" fill="#c98a4a" strokeWidth={9} /><path d="M-140 -34 H148" strokeWidth={6} />
    {[-76, 76].map((x) => <g key={x}><circle cx={x} cy={18} r={42} fill="#8a5a34" strokeWidth={9} /><path d={`M${x - 40} 18 H${x + 40} M${x} -22 V58`} strokeWidth={7} /><circle cx={x} cy={18} r={11} fill="#ffd034" strokeWidth={6} /></g>)}
  </g>
);
/** the little door at the back, towards the jungle; ground at y = 0 */
export const BackDoor: React.FC<At & { open?: number }> = ({ open = 0, ...p }) => (
  <g transform={tf(p)} {...J}><path d="M-86 0 V-196 Q0 -262 86 -196 V0Z" fill={open ? "#1a2a3c" : "#8a5a34"} strokeWidth={10} />{open > 0 && <path d="M-40 0 Q-50 -70 -20 -110 Q20 -90 10 0Z M30 0 Q24 -50 50 -80 Q70 -50 66 0Z" fill="#23506a" stroke="none" />}<g transform={`translate(-86 0) skewY(${open * -14}) scale(${1 - open * 0.66} 1)`}><path d="M0 0 V-196 Q86 -262 172 -196 V0Z" fill="#a8683a" strokeWidth={9} /><path d="M44 -4 V-222 M86 -4 V-230 M128 -4 V-222" strokeWidth={5} opacity={0.6} /><path d="M6 -60 H166 M6 -160 H166" stroke="#7a4a28" strokeWidth={14} /><circle cx={142} cy={-108} r={10} fill="#ffd034" strokeWidth={6} /></g></g>
);
export const Broom: React.FC<At> = (p) => <g transform={tf(p)} {...J}><path d="M0 140 V-60" strokeWidth={26} /><path d="M0 140 V-60" stroke="#d9a95a" strokeWidth={13} /><path d="M-20 -56 L-58 -178 Q0 -206 58 -178 L20 -56Z" fill="#e8c56a" strokeWidth={8} /><path d="M-10 -66 L-26 -176 M10 -66 L26 -176 M0 -66 V-184" strokeWidth={5} opacity={0.6} /><path d="M-24 -66 H24" stroke="#e23d3d" strokeWidth={14} /></g>;
export const Bundle: React.FC<At> = (p) => <g transform={tf(p)} {...J}><path d="M-120 60 L60 -60" strokeWidth={22} /><path d="M-120 60 L60 -60" stroke="#a8683a" strokeWidth={11} /><path d="M20 -50 Q-20 10 30 46 Q90 66 120 16 Q124 -40 74 -56Z" fill="#3f8fd0" strokeWidth={8} /><path d="M36 -56 q-8 -34 22 -30 q34 -8 30 30Z" fill="#3f8fd0" strokeWidth={8} /><circle cx={58} cy={0} r={8} fill="#fff" stroke="none" /><circle cx={90} cy={-14} r={8} fill="#fff" stroke="none" /><circle cx={78} cy={26} r={8} fill="#fff" stroke="none" /></g>;
