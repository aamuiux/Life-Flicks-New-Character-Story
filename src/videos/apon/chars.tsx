// The animals of "আপন ভেবে বললাম". All drawn here, facing the viewer, feet at y = 0, about 460 tall at s = 1.
import React from "react";
import { INK, P } from "../dorji/chars";

export const J = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export type Kind = "fox" | "hen" | "duck" | "goat" | "rabbit" | "titir" | "quail" | "chick" | "duckling";
export type Mood = "smile" | "happy" | "sly" | "angry" | "shock" | "sad" | "flat";
export type AnimalProps = {
  kind: Kind; x: number; y: number; s?: number; flip?: boolean; frame?: number; seed?: number;
  face?: Mood; mouth?: number; gaze?: number; gazeY?: number; tilt?: number; lean?: number; stride?: number;
  /** hand / wing tips, in the animal's own units */
  l?: P; r?: P;
  /** false = the fox without his shawl, thin and hungry */
  /** draw this arm over the head (a paw at the mouth) */
  over?: "l" | "r";
  shawl?: boolean; hurt?: boolean; cotton?: boolean;
  /** rabbit: degrees each ear leans out (11 = up, 78 = spread like a kite, 132 = hanging); tied = a cloth holds them down */
  ear?: number; tied?: boolean;
  behind?: React.ReactNode; front?: React.ReactNode;
};

export const Rod: React.FC<{ d: string; c: string; w: number }> = ({ d, c, w }) => <><path d={d} fill="none" strokeWidth={w + 13} /><path d={d} fill="none" stroke={c} strokeWidth={w} /></>;

/* ---------- eyes ---------- */
export const Eyes: React.FC<{ face: Mood; gap: number; r: number; y: number; gaze: number; gazeY: number; blink: boolean; lid: string; iris?: string }> = ({ face, gap, r, y, gaze, gazeY, blink, lid, iris = INK }) => (
  <g transform={`translate(0 ${y})`}>
    {[-1, 1].map((d) => {
      if (face === "happy" || blink) return <path key={d} d={face === "happy" ? `M${d * gap - r * 0.8} ${r * 0.3} Q${d * gap} ${-r * 1.1} ${d * gap + r * 0.8} ${r * 0.3}` : `M${d * gap - r * 0.8} 0 Q${d * gap} ${r * 0.5} ${d * gap + r * 0.8} 0`} fill="none" strokeWidth={9} />;
      const id = `${face}${d}${gap}${r}`.replace(/[^\w]/g, "");
      const R = face === "shock" ? r * 1.16 : r;
      const lidY = face === "sly" ? -0.12 : face === "flat" ? -0.2 : face === "angry" ? -0.38 : face === "sad" ? -0.5 : -2;
      const slope = face === "angry" || face === "sly" ? 0.34 * d : face === "sad" ? -0.4 * d : 0;
      return (
        <g key={d} transform={`translate(${d * gap} 0)`}>
          <clipPath id={`e${id}`}><circle r={R} /></clipPath>
          <circle r={R} fill="#fff" stroke="none" />
          <g clipPath={`url(#e${id})`} stroke="none">
            <circle cx={gaze * R * 0.42} cy={gazeY * R * 0.4} r={R * (face === "shock" ? 0.3 : 0.52)} fill={iris} />
            {iris !== INK && <circle cx={gaze * R * 0.42} cy={gazeY * R * 0.4} r={R * 0.28} fill={INK} />}
            <circle cx={gaze * R * 0.42 + R * 0.17} cy={gazeY * R * 0.4 - R * 0.2} r={R * 0.14} fill="#fff" />
            {lidY > -1 && <path d={`M${-R * 1.3} ${-R * 1.5} H${R * 1.3} V${R * (lidY - slope)} L${-R * 1.3} ${R * (lidY + slope)}Z`} fill={lid} stroke={INK} strokeWidth={7} />}
          </g>
          <circle r={R} fill="none" strokeWidth={7} />
          {face === "angry" && <path d={`M${d * R * 1.1} ${-R * 1.5} L${-d * R * 0.8} ${-R * 0.75}`} strokeWidth={12} />}
          {face === "sad" && <path d={`M${d * R * 1.1} ${-R * 0.95} L${-d * R * 0.6} ${-R * 1.5}`} strokeWidth={10} />}
          {face === "sly" && <path d={`M${d * R * 1.2} ${-R * 1.6} Q${d * R * 0.4} ${-R * 1.7} ${-d * R * 0.7} ${-R * 1.0}`} strokeWidth={10} fill="none" />}
        </g>
      );
    })}
  </g>
);
export const Tear: React.FC<{ x: number; y: number }> = ({ x, y }) => <path d={`M${x} ${y} q-15 24 0 34 q15 -10 0 -34Z`} fill="#8fd6ff" strokeWidth={5} />;

/* ---------- birds ---------- */
type BirdCfg = { c: string; low: string; belly: string; leg: string; bill: string; head: string; hr: number; hy: number; bw: number; by: number; wing: string };
const BIRDS: Record<"hen" | "duck" | "titir" | "quail" | "chick" | "duckling", BirdCfg> = {
  hen: { c: "#d9662f", low: "#b84d22", belly: "#f6b26b", head: "#d9662f", leg: "#ffb52e", bill: "#ffc83a", hr: 88, hy: -372, bw: 138, by: -150, wing: "#b84d22" },
  duck: { c: "#fdfbf2", low: "#d8dbe6", belly: "#ffffff", head: "#fdfbf2", leg: "#ff8a24", bill: "#ff9a2e", hr: 82, hy: -388, bw: 128, by: -146, wing: "#e6e8f0" },
  titir: { c: "#5d6680", low: "#454c63", belly: "#8c95b0", head: "#6fc3dd", leg: "#e0913a", bill: "#f0604d", hr: 72, hy: -330, bw: 140, by: -142, wing: "#454c63" },
  quail: { c: "#a9794c", low: "#855a34", belly: "#efd3a2", head: "#a9794c", leg: "#d98a4a", bill: "#6b4a30", hr: 80, hy: -246, bw: 112, by: -118, wing: "#855a34" },
  chick: { c: "#ffd23f", low: "#efb01e", belly: "#ffe88c", head: "#ffd23f", leg: "#f08a2c", bill: "#f58a2c", hr: 84, hy: -206, bw: 92, by: -92, wing: "#efb01e" },
  duckling: { c: "#fff0b8", low: "#ecd482", belly: "#fffbe6", head: "#fff0b8", leg: "#ff8a24", bill: "#ff8a24", hr: 82, hy: -212, bw: 90, by: -92, wing: "#ecd482" },
};
export const Wing: React.FC<{ from: P; to: P; c: string; w: number }> = ({ from, to, c, w }) => {
  const dx = to[0] - from[0], dy = to[1] - from[1], L = Math.hypot(dx, dy) || 1, a = (Math.atan2(dy, dx) * 180) / Math.PI;
  return (
    <g transform={`translate(${from[0]} ${from[1]}) rotate(${a})`}>
      <path d={`M-8 ${-w * 0.42} Q${L * 0.5} ${-w * 0.86} ${L} ${-w * 0.3} Q${L + 26} ${-w * 0.02} ${L - 4} ${w * 0.16} Q${L + 6} ${w * 0.46} ${L - 34} ${w * 0.42} Q${L - 34} ${w * 0.74} ${L * 0.5} ${w * 0.62} Q${L * 0.2} ${w * 0.7} -8 ${w * 0.42}Z`} fill={c} strokeWidth={8} />
      <path d={`M${L * 0.42} ${w * 0.1} H${L * 0.74}`} strokeWidth={6} opacity={0.5} />
    </g>
  );
};
export const Bill: React.FC<{ kind: Kind; c: string; m: number; y: number; face: Mood }> = ({ kind, c, m, y, face }) => {
  const o = m * 30;
  if (kind === "duck" || kind === "duckling") {
    const k = kind === "duck" ? 1 : 0.8;
    return <g transform={`translate(0 ${y}) scale(${k})`}>{o > 2 && <path d={`M-40 8 Q0 ${26 + o * 1.7} 40 8Z`} fill="#8e2436" strokeWidth={7} />}<path d="M-60 6 Q-66 -14 -34 -20 Q-16 -36 0 -34 Q16 -36 34 -20 Q66 -14 60 6 Q30 22 0 16 Q-30 22 -60 6Z" fill={c} strokeWidth={8} /><path d="M-12 -16 v3 M12 -16 v3" strokeWidth={7} /></g>;
  }
  const k = kind === "quail" ? 0.62 : kind === "chick" ? 0.66 : 1;
  return <g transform={`translate(0 ${y}) scale(${k})`}>{o > 2 ? <path d={`M-24 4 Q0 ${20 + o * 1.9} 24 4Z`} fill="#8e2436" strokeWidth={7} /> : <path d={face === "sad" || face === "angry" ? "M-20 26 Q0 16 20 26" : "M-20 20 Q0 34 20 20"} fill="none" strokeWidth={6} />}<path d="M-32 0 Q-20 -30 0 -32 Q20 -30 32 0 Q14 6 0 26 Q-14 6 -32 0Z" fill={c} strokeWidth={8} /></g>;
};

const Bird: React.FC<AnimalProps & { t: number; blink: boolean }> = (p) => {
  const { face = "smile", mouth = 0, gaze = 0, gazeY = 0, tilt = 0, stride = 0, blink, t } = p;
  const k = p.kind as keyof typeof BIRDS, b = BIRDS[k], { hr, hy, bw, by } = b;
  const l: P = p.l ?? [-bw - 16, by + 54], r: P = p.r ?? [bw + 16, by + 54];
  const sy = by - 66 * (bw / 138), ww = bw * 0.62, foot = bw * 0.36;
  const nk = hr * 0.8, neckY = hy + hr * 0.55;
  const swing = Math.sin(t * 9) * stride;
  return (
    <g {...J}>
      {k === "hen" && <path d="M92 -150 Q196 -190 204 -300 Q176 -290 164 -262 Q160 -312 128 -330 Q112 -262 84 -226Z" fill="#7d3320" strokeWidth={9} />}
      {k === "duck" && <path d="M90 -130 Q170 -140 190 -214 Q150 -214 92 -190Z" fill={b.low} strokeWidth={9} />}
      {k === "titir" && <path d="M96 -96 Q176 -92 196 -40 Q136 -30 84 -56Z" fill={b.low} strokeWidth={9} />}
      {[-1, 1].map((d) => <g key={d} transform={`translate(${d * foot} -44) rotate(${d * swing})`}><Rod d="M0 -10 V34" c={b.leg} w={12} /><path d={k === "duck" || k === "duckling" ? "M0 30 L-36 46 Q0 56 36 46Z" : "M0 32 L-30 46 M0 32 V48 M0 32 L30 46"} fill={b.leg} strokeWidth={k === "duck" || k === "duckling" ? 7 : 18} /><path d="M0 32 L-30 46 M0 32 V48 M0 32 L30 46" stroke={b.leg} strokeWidth={8} fill="none" /></g>)}
      <path d={`M${-nk} ${neckY} C${-nk - 6} ${neckY + 60} ${-bw} ${by - 80 * (bw / 138)} ${-bw} ${by} C${-bw} ${by + 108 * (bw / 138)} ${bw} ${by + 108 * (bw / 138)} ${bw} ${by} C${bw} ${by - 80 * (bw / 138)} ${nk + 6} ${neckY + 60} ${nk} ${neckY}Z`} fill={b.c} strokeWidth={10} />
      <ellipse cx={0} cy={by - bw * 0.04} rx={bw * 0.6} ry={bw * 0.48} fill={b.belly} stroke="none" />
      {k === "titir" && [[-104, -170], [-112, -116], [104, -170], [112, -116], [-84, -206], [84, -206], [-66, -72], [66, -72], [-40, -226], [40, -226], [0, -206]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={8} fill="#fff" stroke="none" />)}
      {k === "quail" && <path d="M-58 -132 q12 14 24 0 M34 -132 q12 14 24 0 M-12 -104 q12 14 24 0 M-46 -78 q12 14 24 0 M22 -78 q12 14 24 0" stroke="#a9794c" strokeWidth={7} fill="none" />}
      {k === "hen" && <path d="M-58 -168 l10 12 l10 -12 M-10 -168 l10 12 l10 -12 M38 -168 l10 12 l10 -12 M-34 -136 l10 12 l10 -12 M14 -136 l10 12 l10 -12" stroke="#d9662f" strokeWidth={8} fill="none" />}
      {p.behind}
      <g transform={`rotate(${tilt} 0 ${hy + hr})`}>
        {k === "hen" && <path d={`M-46 ${hy - 70} Q-66 ${hy - 122} -34 ${hy - 122} Q-24 ${hy - 160} 4 ${hy - 142} Q36 ${hy - 164} 40 ${hy - 120} Q72 ${hy - 114} 48 ${hy - 66}Z`} fill="#e5343f" strokeWidth={9} />}
        {k === "quail" && <><path d={`M0 ${hy - 72} Q-6 ${hy - 116} 26 ${hy - 128}`} fill="none" strokeWidth={10} /><path d={`M18 ${hy - 142} q34 -12 34 20 q-30 16 -38 -4Z`} fill={b.low} strokeWidth={7} /></>}
        {k === "titir" && <path d={`M-26 ${hy - 58} Q-10 ${hy - 120} 16 ${hy - 114} Q8 ${hy - 90} 30 ${hy - 58}Z`} fill="#c98a4a" strokeWidth={8} />}
        {k === "chick" && <path d={`M-14 ${hy - 76} Q-24 ${hy - 112} -4 ${hy - 108} Q6 ${hy - 130} 18 ${hy - 104} Q34 ${hy - 96} 18 ${hy - 74}Z`} fill="#ef5548" strokeWidth={7} />}
        {k === "duckling" && <path d={`M-4 ${hy - 76} q-14 -34 6 -46 M6 ${hy - 76} q6 -26 26 -32`} fill="none" strokeWidth={8} />}
        <ellipse cx={0} cy={hy} rx={hr} ry={hr * 0.96} fill={b.head} stroke="none" />
        <path d={`M${-nk} ${neckY} C${-hr * 1.2} ${hy + 10} ${-hr * 1.1} ${hy - hr * 0.96} 0 ${hy - hr * 0.96} C${hr * 1.1} ${hy - hr * 0.96} ${hr * 1.2} ${hy + 10} ${nk} ${neckY}`} fill={b.head} strokeWidth={10} />
        {k === "quail" && <path d={`M${-hr * 0.9} ${hy - 34} Q${-hr * 0.4} ${hy - 62} -12 ${hy - 40} M${hr * 0.9} ${hy - 34} Q${hr * 0.4} ${hy - 62} 12 ${hy - 40}`} stroke="#f7e6c4" strokeWidth={12} fill="none" />}
        {k !== "titir" && [-1, 1].map((d) => <ellipse key={d} cx={d * hr * 0.66} cy={hy + hr * 0.34} rx={hr * 0.17} ry={hr * 0.11} fill="#f0605f" opacity={0.5} stroke="none" />)}
        {k === "hen" && <path d={`M-16 ${hy + 46} Q-30 ${hy + 92} -8 ${hy + 90} Q0 ${hy + 84} 0 ${hy + 70} Q0 ${hy + 84} 8 ${hy + 90} Q30 ${hy + 92} 16 ${hy + 46}Z`} fill="#e5343f" strokeWidth={7} />}
        <Eyes face={face} gap={hr * 0.42} r={hr * 0.29} y={hy - hr * 0.2} gaze={gaze} gazeY={gazeY} blink={blink} lid={b.head} />
        <Bill kind={k} c={b.bill} m={mouth} y={hy + hr * 0.36} face={face} />
        {face === "sad" && <Tear x={hr * 0.6} y={hy + hr * 0.12} />}
        {p.cotton && [-1, 1].map((d) => <path key={d} d={`M${d * (hr - 4)} ${hy - 26} q${d * 22} -22 ${d * 36} 0 q${d * 20} 10 ${d * 4} 28 q${d * -8} 22 ${d * -30} 12Z`} fill="#fff" strokeWidth={7} />)}
      </g>
      {/* what tells each of them apart */}
      {k === "hen" && <g><path d={`M-84 ${neckY + 38} Q0 ${neckY + 84} 84 ${neckY + 38} L92 ${neckY + 66} Q0 ${neckY + 118} -92 ${neckY + 66}Z`} fill="#2f6fd0" strokeWidth={7} />{[-54, -18, 18, 54].map((x) => <circle key={x} cx={x} cy={neckY + 82 - Math.abs(x) * 0.28} r={6} fill="#fff" stroke="none" />)}</g>}
      {k === "duck" && <g><path d={`M-76 ${neckY + 38} Q0 ${neckY + 80} 76 ${neckY + 38} L84 ${neckY + 66} Q0 ${neckY + 114} -84 ${neckY + 66}Z`} fill="#28a66a" strokeWidth={7} /><path d={`M34 ${neckY + 88} L20 ${neckY + 154} L50 ${neckY + 146} L74 ${neckY + 160} L62 ${neckY + 82}Z`} fill="#28a66a" strokeWidth={7} /></g>}
      {k === "chick" && <path d={`M-70 ${neckY + 14} Q0 ${neckY + 46} 70 ${neckY + 14} L74 ${neckY + 34} Q0 ${neckY + 70} -74 ${neckY + 34}Z`} fill="#2f6fd0" strokeWidth={6} />}
      {k === "duckling" && <path d={`M-68 ${neckY + 14} Q0 ${neckY + 46} 68 ${neckY + 14} L72 ${neckY + 34} Q0 ${neckY + 70} -72 ${neckY + 34}Z`} fill="#28a66a" strokeWidth={6} />}
      <Wing from={[-bw + 14, sy]} to={l} c={b.wing} w={ww} /><g transform="scale(-1 1)"><Wing from={[-bw + 14, sy]} to={[-r[0], r[1]]} c={b.wing} w={ww} /></g>
      {p.front}
    </g>
  );
};

/* ---------- fox, goat, rabbit ---------- */
const MAM = {
  fox: { c: "#ee7a26", low: "#c65c14", belly: "#fff3dd", hand: "#3a2620" },
  goat: { c: "#f4efe4", low: "#cfc6b4", belly: "#fffdf6", hand: "#6b5a4c" },
  rabbit: { c: "#b9bccb", low: "#989cb0", belly: "#f4f5fa", hand: "#b9bccb" },
};
const elbow = (a: P, b: P, d: number): P => [(a[0] + b[0]) / 2 + d * 30, (a[1] + b[1]) / 2 + 26];
const Arm: React.FC<{ d: 1 | -1; to: P; c: string; hand: string }> = ({ d, to, c, hand }) => { const a: P = [d * 76, -236], e = elbow(a, to, d); return <><Rod d={`M${a[0]} ${a[1]} Q${e[0]} ${e[1]} ${to[0]} ${to[1]}`} c={c} w={34} /><circle cx={to[0]} cy={to[1]} r={25} fill={hand} strokeWidth={8} /></>; };

const Mammal: React.FC<AnimalProps & { t: number; blink: boolean }> = (p) => {
  const { face = "smile", mouth = 0, gaze = 0, gazeY = 0, tilt = 0, stride = 0, blink, t, shawl = true } = p;
  const k = p.kind as keyof typeof MAM, b = MAM[k], thin = k === "fox" && !shawl;
  const l: P = p.l ?? [-122, -150], r: P = p.r ?? [122, -150], sw = Math.sin(t * 9) * stride, o = mouth * 34, wag = Math.sin(t * 2.2) * 7;
  const W = thin ? 78 : 104;
  return (
    <g {...J}>
      {k === "fox" && <g transform={`rotate(${wag} 70 -90)`}><path d="M60 -70 Q210 -50 226 -190 Q240 -300 176 -352 Q180 -270 140 -230 Q100 -190 60 -150Z" fill={b.c} strokeWidth={10} /><path d="M226 -210 Q236 -300 176 -352 Q180 -296 160 -256 Q186 -258 192 -228 Q206 -238 226 -210Z" fill="#fff3dd" strokeWidth={8} /></g>}
      {k === "rabbit" && <circle cx={100} cy={-84} r={34} fill="#fff" strokeWidth={8} />}
      {k === "goat" && <path d="M88 -120 Q140 -150 146 -196 Q112 -190 84 -160Z" fill={b.c} strokeWidth={8} />}
      {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 44} -84) rotate(${d * sw})`}><Rod d="M0 -20 V58" c={k === "fox" ? "#3a2620" : b.c} w={32} /><path d="M-32 84 Q-34 50 0 50 Q34 50 32 84Z" fill={b.hand} strokeWidth={8} /></g>)}
      <path d={`M-62 -290 Q${-W} -250 ${-W - 6} -140 Q${-W - 4} -56 0 -56 Q${W + 4} -56 ${W + 6} -140 Q${W} -250 62 -290Z`} fill={b.c} strokeWidth={10} />
      <path d={`M-34 -270 Q${-W * 0.62} -200 ${-W * 0.62} -136 Q${-W * 0.5} -76 0 -76 Q${W * 0.5} -76 ${W * 0.62} -136 Q${W * 0.62} -200 34 -270Z`} fill={b.belly} stroke="none" />
      {thin && <path d="M-34 -196 Q0 -184 34 -196 M-38 -170 Q0 -158 38 -170 M-36 -144 Q0 -132 36 -144" stroke="#d9b98e" strokeWidth={7} fill="none" />}
      {k === "rabbit" && <><path d="M-66 -286 Q-106 -240 -108 -110 Q-60 -96 -30 -110 Q-20 -210 -40 -280Z M66 -286 Q106 -240 108 -110 Q60 -96 30 -110 Q20 -210 40 -280Z" fill="#8a5bc7" strokeWidth={8} /><circle cx={-42} cy={-190} r={7} fill="#ffd034" strokeWidth={5} /><circle cx={-40} cy={-150} r={7} fill="#ffd034" strokeWidth={5} /></>}
      {p.behind}
      {k !== "fox" && <><Arm d={-1} to={l} c={k === "rabbit" ? "#8a5bc7" : b.c} hand={b.hand} /><Arm d={1} to={r} c={k === "rabbit" ? "#8a5bc7" : b.c} hand={b.hand} /></>}
      {k === "goat" && <g><path d="M-80 -286 Q0 -236 80 -286 L88 -250 Q0 -196 -88 -250Z" fill="#e23d3d" strokeWidth={8} /><path d="M-60 -262 L-52 -236 M-24 -246 L-20 -218 M24 -246 L20 -218 M60 -262 L52 -236" stroke="#fff" strokeWidth={7} /><path d="M-50 -238 L-70 -140 L-34 -146 L-16 -224Z" fill="#e23d3d" strokeWidth={8} /><path d="M-56 -200 L-28 -196 M-62 -168 L-34 -164" stroke="#fff" strokeWidth={7} /></g>}
      {k === "fox" && <>{shawl && <><path d="M-60 -300 Q-134 -256 -142 -96 Q-70 -70 -16 -92 Q0 -200 40 -286Z M60 -300 Q134 -256 142 -96 Q104 -76 66 -80 Q50 -200 -30 -286Z" fill="#7d2248" strokeWidth={10} /><path d="M-138 -120 Q-72 -94 -14 -116 M140 -120 Q104 -102 64 -104" stroke="#ffcf4a" strokeWidth={12} fill="none" /><path d="M-40 -286 Q36 -210 64 -90" strokeWidth={9} fill="none" /><path d="M-28 -286 Q48 -214 76 -92" stroke="#ffcf4a" strokeWidth={9} fill="none" /></>}{p.over !== "l" && <Arm d={-1} to={l} c={shawl ? "#7d2248" : b.c} hand={b.hand} />}{p.over !== "r" && <Arm d={1} to={r} c={shawl ? "#7d2248" : b.c} hand={b.hand} />}</>}
      <g transform={`rotate(${tilt} 0 -300)`}>
        {k === "fox" && <>
          {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`}><path d="M36 -432 Q70 -520 112 -536 Q136 -470 112 -396Z" fill={b.c} strokeWidth={10} /><path d="M92 -500 Q104 -526 112 -536 Q124 -508 124 -478 Q108 -492 92 -500Z" fill="#3a2620" strokeWidth={6} /><path d="M66 -436 Q84 -478 104 -482 Q110 -446 100 -418Z" fill="#ffd9b0" stroke="none" /></g>)}
          <path d="M0 -458 C76 -458 118 -424 120 -384 L158 -348 L118 -336 Q96 -290 44 -266 Q0 -246 -44 -266 Q-96 -290 -118 -336 L-158 -348 L-120 -384 C-118 -424 -76 -458 0 -458Z" fill={b.c} strokeWidth={10} />
          <path d="M-150 -347 Q-72 -372 -30 -334 Q0 -350 30 -334 Q72 -372 150 -347 L114 -340 Q92 -294 44 -272 Q0 -254 -44 -272 Q-92 -294 -114 -340Z" fill="#fff6e6" stroke="none" />
          <Eyes face={face} gap={50} r={29} y={-386} gaze={gaze} gazeY={gazeY} blink={blink} lid={b.low} iris="#e2a400" />
          {o > 3 ? <><path d={`M-50 -304 Q0 -290 50 -304 Q44 ${-280 + o} 0 ${-278 + o} Q-44 ${-280 + o} -50 -304Z`} fill="#8e2436" strokeWidth={8} /><path d="M-40 -300 l9 17 l9 -14 M40 -300 l-9 17 l-9 -14" fill="#fff" strokeWidth={4} /></> : <path d={face === "sad" || face === "shock" ? "M-34 -286 Q0 -304 34 -286" : face === "sly" ? "M-56 -312 Q-10 -274 62 -318 M58 -328 q12 6 10 16" : "M-46 -308 Q0 -276 46 -308"} fill="none" strokeWidth={8} />}
          <path d="M-22 -346 Q0 -360 22 -346 Q18 -324 0 -318 Q-18 -324 -22 -346Z" fill={INK} strokeWidth={5} /><path d="M-8 -345 q6 -5 12 -3" stroke="#fff" strokeWidth={5} fill="none" />
          {p.hurt && <><g transform="translate(78 -430) rotate(38)"><rect x={-40} y={-13} width={80} height={26} rx={12} fill="#ffe0bd" strokeWidth={6} /><rect x={-13} y={-13} width={26} height={26} fill="#fff" strokeWidth={5} /></g><g transform="translate(-92 -312) rotate(-24)"><rect x={-32} y={-11} width={64} height={22} rx={10} fill="#ffe0bd" strokeWidth={6} /></g></>}
        </>}
        {k === "goat" && <>
          {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`}><path d="M30 -450 Q38 -540 100 -560 Q128 -560 132 -536 Q92 -530 76 -440Z" fill="#a08a6c" strokeWidth={9} /><path d="M52 -508 L74 -496 M68 -536 L88 -520" strokeWidth={6} /><path d="M78 -420 Q150 -446 182 -396 Q150 -364 82 -380Z" fill={b.c} strokeWidth={9} /><path d="M100 -408 Q136 -416 158 -396 Q132 -388 100 -394Z" fill="#f3b9a8" stroke="none" /></g>)}
          <path d="M-18 -262 Q-24 -206 6 -186 Q26 -214 20 -262Z" fill="#cfc6b4" strokeWidth={8} />
          <path d="M0 -470 C70 -470 98 -430 92 -380 Q84 -330 66 -290 Q48 -250 0 -250 Q-48 -250 -66 -290 Q-84 -330 -92 -380 C-98 -430 -70 -470 0 -470Z" fill={b.c} strokeWidth={10} />
          <path d="M-32 -464 Q-18 -432 0 -444 Q18 -430 34 -464 Q0 -482 -32 -464Z" fill="#a08a6c" strokeWidth={7} />
          <path d="M-56 -314 Q0 -340 56 -314 Q52 -262 0 -260 Q-52 -262 -56 -314Z" fill="#f7d9c6" stroke="none" />
          <Eyes face={face} gap={44} r={28} y={-388} gaze={gaze} gazeY={gazeY} blink={blink} lid={b.low} />
          <path d="M-20 -316 l9 7 M20 -316 l-9 7" strokeWidth={8} />
          {o > 3 ? <path d={`M-32 -292 Q0 -284 32 -292 Q28 ${-272 + o} 0 ${-270 + o} Q-28 ${-272 + o} -32 -292Z`} fill="#8e2436" strokeWidth={7} /> : <path d={face === "sad" || face === "angry" || face === "shock" ? "M-26 -276 Q0 -292 26 -276" : "M-28 -290 Q0 -270 28 -290"} fill="none" strokeWidth={8} />}
          {face === "sad" && <Tear x={58} y={-362} />}
        </>}
        {k === "rabbit" && <>
          {[-1, 1].map((d) => <g key={d} transform={`rotate(${d * (p.tied ? 134 : p.ear ?? 11)} 0 -400)`}><path d={`M${d * 14} -430 Q${d * -2} -590 ${d * 44} -598 Q${d * 92} -590 ${d * 72} -424Z`} fill={b.c} strokeWidth={9} /><path d={`M${d * 30} -440 Q${d * 22} -558 ${d * 46} -566 Q${d * 70} -558 ${d * 58} -436Z`} fill="#f6b9c4" stroke="none" /></g>)}
          <ellipse cx={0} cy={-368} rx={100} ry={90} fill={b.c} strokeWidth={10} />
          <ellipse cx={0} cy={-328} rx={54} ry={38} fill="#fff" stroke="none" />
          <Eyes face={face} gap={44} r={28} y={-388} gaze={gaze} gazeY={gazeY} blink={blink} lid={b.low} />
          <path d="M-13 -346 Q0 -354 13 -346 Q8 -332 0 -330 Q-8 -332 -13 -346Z" fill="#f0788a" strokeWidth={6} />
          {o > 3 ? <path d={`M-24 -316 H24 Q20 ${-296 + o} 0 ${-294 + o} Q-20 ${-296 + o} -24 -316Z`} fill="#8e2436" strokeWidth={7} /> : <path d={face === "sad" || face === "shock" ? "M-22 -306 Q0 -320 22 -306" : "M-26 -322 Q-12 -304 0 -320 Q12 -304 26 -322"} fill="none" strokeWidth={7} />}
          <path d="M-12 -316 h24 v18 h-24Z M0 -316 v18" fill="#fff" strokeWidth={5} />
          {p.tied && <><path d="M-98 -404 Q0 -520 98 -404 L112 -372 Q0 -486 -112 -372Z" fill="#f2b632" strokeWidth={8} /><path d="M-104 -376 Q-112 -286 -22 -262 L-16 -282 Q-86 -302 -84 -376Z M104 -376 Q112 -286 22 -262 L16 -282 Q86 -302 84 -376Z" fill="#f2b632" strokeWidth={8} /><path d="M0 -268 L-44 -292 L-46 -240Z M0 -268 L44 -292 L46 -240Z" fill="#f2b632" strokeWidth={8} /><circle cx={0} cy={-267} r={12} fill="#d9951c" strokeWidth={7} />{[[-50, -430], [0, -446], [50, -430]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={7} fill="#fff" stroke="none" />)}</>}
        </>}
      </g>
      {p.over && <Arm d={p.over === "l" ? -1 : 1} to={p.over === "l" ? l : r} c={shawl ? "#7d2248" : b.c} hand={b.hand} />}
      {p.front}
    </g>
  );
};

export const Animal: React.FC<AnimalProps> = (p) => {
  const { x, y, s = 1, flip, frame = 30, seed = 0, lean = 0, kind } = p;
  const t = frame / 60, br = 1 + Math.sin(t * 2.6 + seed * 1.7) * 0.008, blink = p.face !== "shock" && p.face !== "happy" && (frame + seed * 61) % 210 > 201;
  const mammal = kind === "fox" || kind === "goat" || kind === "rabbit";
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s * br}) rotate(${lean})`}>{mammal ? <Mammal {...p} t={t} blink={blink} /> : <Bird {...p} t={t} blink={blink} />}</g>;
};

/** the fox as a shadow: head and shoulders, yellow eyes, a smile. Chin at y = 0. */
export const FoxShadow: React.FC<{ x: number; y: number; s?: number; fill?: string; eyes?: boolean }> = ({ x, y, s = 1, fill = "#15102b", eyes = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-44 0 Q-96 -26 -118 -72 L-158 -84 L-120 -120 Q-126 -150 -116 -176 Q-134 -226 -112 -276 Q-70 -258 -40 -192 Q0 -200 40 -192 Q70 -258 112 -276 Q134 -226 116 -176 Q126 -150 120 -120 L158 -84 L118 -72 Q96 -26 60 -4 Q170 20 230 140 L250 420 H-250 L-230 140 Q-170 20 -60 -4Z" fill={fill} />
    {eyes && <g>{[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`}><path d="M24 -116 Q46 -146 84 -144 Q78 -104 48 -102 Q32 -102 24 -116Z" fill="#ffd034" /><ellipse cx={54} cy={-121} rx={8} ry={16} fill={fill} /></g>)}<path d="M-70 -66 Q0 -8 74 -72 Q44 -24 0 -20 Q-44 -24 -70 -66Z" fill="#ffd034" /><path d="M-40 -42 v14 M-14 -34 v14 M14 -34 v14 M40 -44 v14" stroke={fill} strokeWidth={6} /></g>}
  </g>
);
