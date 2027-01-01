// New animals of "আমি তো মজা করলাম": porcupine, rooster, tortoise. The rabbit, goat and fox come from ../apon/chars.
// Same rules: facing the viewer, feet at y = 0, about 460 tall at s = 1.
import React from "react";
import { INK, P } from "../dorji/chars";
import { Bill, Eyes, J, Mood, Rod, Tear, Wing } from "../apon/chars";

export type PalProps = {
  x: number; y: number; s?: number; flip?: boolean; frame?: number; seed?: number;
  face?: Mood; mouth?: number; gaze?: number; gazeY?: number; tilt?: number; lean?: number; stride?: number;
  l?: P; r?: P; front?: React.ReactNode;
};
const Body: React.FC<PalProps & { children: (t: number, blink: boolean) => React.ReactNode }> = ({ x, y, s = 1, flip, frame = 30, seed = 0, lean = 0, face, children }) => {
  const t = frame / 60, br = 1 + Math.sin(t * 2.6 + seed * 1.7) * 0.008;
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s * br}) rotate(${lean})`} {...J}>{children(t, face !== "shock" && face !== "happy" && (frame + seed * 61) % 210 > 201)}</g>;
};

/* ---------- quills ---------- */
/** one quill growing from (x, y), pointing along r (0 = up) */
export const Quill: React.FC<{ x: number; y: number; r: number; L?: number; w?: number }> = ({ x, y, r, L = 130, w = 15 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d={`M${-w / 2} 0 L${-w / 2} ${-L * 0.45} L0 ${-L} L${w / 2} ${-L * 0.45} L${w / 2} 0Z`} fill="#fff7e6" strokeWidth={6} />
    <path d={`M${-w / 2} ${-L * 0.3} H${w / 2} V${-L * 0.48} H${-w / 2}Z M${-w * 0.3} ${-L * 0.68} L0 ${-L} L${w * 0.3} ${-L * 0.68}Z`} fill="#4a2c22" stroke="none" />
  </g>
);
/** a quill stuck in somebody: the sharp end is inside, the blunt end sticks out along r */
export const Stuck: React.FC<{ at: P; r: number; L?: number }> = ({ at, r, L = 96 }) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(${r})`} {...J}>
    <path d={`M0 14 L-9 ${-L * 0.5} V${-L + 8} Q0 ${-L - 6} 9 ${-L + 8} V${-L * 0.5}Z`} fill="#fff7e6" strokeWidth={6} /><path d={`M-9 ${-L * 0.46} H9 V${-L * 0.68} H-9Z M-5 ${-L * 0.16} L0 14 L5 ${-L * 0.16}Z`} fill="#4a2c22" stroke="none" />
    <path d="M-15 4 L-24 -12 M15 4 L24 -12" strokeWidth={6} />
  </g>
);
/* where the quills sit on each of them */
export const InRabbit: React.FC<{ n?: number }> = ({ n = 5 }) => <>{([[[-92, -236], -62], [[98, -214], 66], [[-104, -140], -84], [[104, -128], 88], [[-64, -276], -38]] as [[number, number], number][]).slice(0, n).map(([at, r], i) => <Stuck key={i} at={at} r={r} L={104} />)}</>;
export const InRooster: React.FC<{ n?: number }> = ({ n = 5 }) => <>{([[[-112, -244], -58], [[108, -252], 50], [[-126, -170], -82], [[128, -160], 80], [[-90, -290], -40]] as [[number, number], number][]).slice(0, n).map(([at, r], i) => <Stuck key={i} at={at} r={r} L={110} />)}</>;
export const InTortoise: React.FC<{ n?: number }> = ({ n = 5 }) => <>{([[[-124, -284], -46], [[124, -284], 46], [[-152, -206], -76], [[152, -206], 76], [[-88, -326], -26]] as [[number, number], number][]).slice(0, n).map(([at, r], i) => <Stuck key={i} at={at} r={r} L={108} />)}</>;

/** small plasters where the quills came out */
export const Patches: React.FC<{ at: P[] }> = ({ at }) => <>{at.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i % 2 ? -28 : 32})`} {...J}><rect x={-30} y={-11} width={60} height={22} rx={10} fill="#ffe0bd" strokeWidth={6} /><rect x={-10} y={-11} width={20} height={22} fill="#fff" strokeWidth={4} /></g>)}</>;
const fan = (cx: number, cy: number, r0: number, L: number, a0: number, a1: number, n: number) => Array.from({ length: n }, (_, i) => { const a = a0 + ((a1 - a0) * i) / (n - 1), q = (a * Math.PI) / 180; return { x: cx + Math.sin(q) * r0, y: cy - Math.cos(q) * r0, r: a, L: L * (0.92 + 0.16 * ((i * 7) % 3) / 2) }; });
const QUILLS = [...fan(0, -190, 92, 186, -128, 128, 25), ...fan(0, -190, 78, 146, -120, 120, 20), ...fan(0, -352, 70, 118, -70, 70, 13)];
/** how many he still has is q (1 = all, 0 = bald); they leave in a fixed, scattered order */
const ORDER = QUILLS.map((_, i) => ((i * 37 + 11) % QUILLS.length) / QUILLS.length);
export const QUILL_COUNT = QUILLS.length;

export const Porcupine: React.FC<PalProps & { q?: number; puff?: number; over?: boolean }> = (p) => {
  const { q = 1, puff = 0, face = "smile", mouth = 0, gaze = 0, gazeY = 0, tilt = 0, stride = 0 } = p, bald = q <= 0;
  const l: P = p.l ?? [-126, -148], r: P = p.r ?? [126, -148], skin = bald ? "#f4a795" : "#7d5846", o = mouth * 34;
  const arm = (d: 1 | -1, to: P) => { const e: P = [(d * 78 + to[0]) / 2 + d * 30, (-226 + to[1]) / 2 + 26]; return <><Rod d={`M${d * 78} -226 Q${e[0]} ${e[1]} ${to[0]} ${to[1]}`} c={skin} w={32} /><circle cx={to[0]} cy={to[1]} r={24} fill={bald ? "#f7bba9" : "#4f342a"} strokeWidth={8} /></>; };
  return (
    <Body {...p}>{(t, blink) => (
      <>
        <g transform={`translate(0 -190) scale(${1 + puff * 0.1}) translate(0 190)`}>{QUILLS.map((z, i) => ORDER[i] < q && <Quill key={i} {...z} r={z.r + Math.sin(t * 2.2 + i) * 1.6} />)}</g>
        {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 46} -70) rotate(${d * Math.sin(t * 9) * stride})`}><Rod d="M0 -20 V46" c={skin} w={34} /><path d="M-34 70 Q-36 38 0 38 Q36 38 34 70Z" fill={bald ? "#f7bba9" : "#4f342a"} strokeWidth={8} /></g>)}
        <path d="M-66 -286 Q-122 -240 -124 -140 Q-120 -44 0 -44 Q120 -44 124 -140 Q122 -240 66 -286Z" fill={skin} strokeWidth={10} />
        <ellipse cx={0} cy={-142} rx={76} ry={82} fill={bald ? "#fbd0c0" : "#f3d2a8"} stroke="none" />
        {bald && <g fill="#dc8776" stroke="none">{[[-104, -150], [-96, -196], [-90, -104], [104, -150], [96, -196], [90, -104], [-60, -64], [60, -64]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={6} />)}</g>}
        {arm(-1, l)}{!p.over && arm(1, r)}
        <g transform={`rotate(${tilt} 0 -290)`}>
          {[-1, 1].map((d) => <g key={d}><circle cx={d * 96} cy={-408} r={28} fill={skin} strokeWidth={9} /><circle cx={d * 96} cy={-406} r={13} fill="#f6b9a8" stroke="none" /></g>)}
          <path d="M0 -466 C84 -466 118 -416 116 -360 C114 -296 64 -258 0 -258 C-64 -258 -114 -296 -116 -360 C-118 -416 -84 -466 0 -466Z" fill={bald ? "#f7b5a3" : "#f0c594"} strokeWidth={10} />
          {/* the crown: dark fur with a widow's peak, or a shining bald head */}
          {bald ? <><path d="M-58 -440 Q-34 -456 -4 -456" stroke="#fff" strokeWidth={12} fill="none" opacity={0.9} /><path d="M18 -466 q-4 -26 12 -34 M30 -464 q8 -18 26 -18" fill="none" strokeWidth={6} /></> : <path d="M-112 -388 C-106 -440 -66 -466 0 -466 C66 -466 106 -440 112 -388 Q72 -424 34 -414 Q12 -410 0 -388 Q-12 -410 -34 -414 Q-72 -424 -112 -388Z" fill="#7d5846" strokeWidth={9} />}
          {[-1, 1].map((d) => <ellipse key={d} cx={d * 80} cy={-322} rx={17} ry={11} fill="#f0605f" opacity={0.5} stroke="none" />)}
          <Eyes face={face} gap={46} r={29} y={-362} gaze={gaze} gazeY={gazeY} blink={blink} lid={bald ? "#e99a88" : "#d9a870"} />
          <path d="M-30 -326 Q0 -350 30 -326 Q26 -298 0 -294 Q-26 -298 -30 -326Z" fill="#3a2620" strokeWidth={7} /><path d="M-12 -326 q8 -7 17 -4" stroke="#fff" strokeWidth={6} fill="none" />
          {o > 3 ? <><path d={`M-42 -288 Q0 -276 42 -288 Q36 ${-266 + o} 0 ${-264 + o} Q-36 ${-266 + o} -42 -288Z`} fill="#8e2436" strokeWidth={8} /><path d="M-14 -282 h28 v15 h-28Z M0 -282 v15" fill="#fff" strokeWidth={5} /></> : <path d={face === "sad" || face === "shock" ? "M-28 -270 Q0 -288 28 -270" : "M-38 -286 Q0 -262 38 -286"} fill="none" strokeWidth={8} />}
          {face === "sad" && <Tear x={62} y={-336} />}
        </g>
        {/* his bow tie stays with him when the quills are gone */}
        <path d="M0 -240 L-50 -266 Q-58 -238 -50 -212Z M0 -240 L50 -266 Q58 -238 50 -212Z" fill="#ffcf3a" strokeWidth={8} /><circle cx={0} cy={-240} r={14} fill="#f09a1c" strokeWidth={7} />{[[-36, -248], [-32, -230], [36, -248], [32, -230]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill="#e23d3d" stroke="none" />)}
        {p.over && arm(1, r)}{p.front}
      </>
    )}</Body>
  );
};
/** a man's shadow with quills on it: chin at y = 0 */
export const QuillShadow: React.FC<{ x: number; y: number; s?: number; fill?: string; eyes?: boolean }> = ({ x, y, s = 1, fill = "#15102b", eyes = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[...fan(0, -110, 84, 170, -116, 116, 21), ...fan(0, 190, 180, 150, -84, 84, 17)].map((z, i) => <path key={i} d={`M-13 0 L0 ${-z.L} L13 0Z`} transform={`translate(${z.x} ${z.y}) rotate(${z.r})`} fill={fill} />)}
    <circle cx={0} cy={-110} r={118} fill={fill} /><path d="M-60 -10 Q-210 30 -236 160 L-250 420 H250 L236 160 Q210 30 60 -10Z" fill={fill} />
    {eyes && <g>{[-1, 1].map((d) => <path key={d} d={`M${d * 22} -118 Q${d * 50} -152 ${d * 82} -138 Q${d * 74} -102 ${d * 44} -102 Q${d * 28} -104 ${d * 22} -118Z`} fill="#ffd034" />)}<path d="M-64 -66 Q0 -18 64 -66 Q40 -28 0 -26 Q-40 -28 -64 -66Z" fill="#ffd034" /></g>}
  </g>
);

/* ---------- rooster ---------- */
export const Rooster: React.FC<PalProps & { shut?: boolean }> = (p) => {
  const { face = "smile", mouth = 0, gaze = 0, gazeY = 0, tilt = 0, stride = 0 } = p, l: P = p.l ?? [-150, -96], r: P = p.r ?? [150, -96];
  return (
    <Body {...p}>{(t, blink) => (
      <>
        <g transform={`rotate(${Math.sin(t * 2) * 3} 90 -140)`}>{[["M70 -110 Q250 -120 262 -260 Q218 -214 160 -204Z", "#2a5f8f"], ["M76 -140 Q250 -190 236 -344 Q194 -262 130 -226Z", "#1f9a8a"], ["M70 -170 Q212 -250 176 -396 Q150 -300 92 -240Z", "#36b56e"]].map(([d, c]) => <path key={c} d={d} fill={c} strokeWidth={9} />)}</g>
        {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 48} -48) rotate(${d * Math.sin(t * 9) * stride})`}><Rod d="M0 -10 V38" c="#ffb52e" w={13} /><path d="M0 34 L-32 48 M0 34 V50 M0 34 L32 48" strokeWidth={21} /><path d="M0 34 L-32 48 M0 34 V50 M0 34 L32 48" stroke="#ffb52e" strokeWidth={9} /></g>)}
        <path d="M-62 -330 C-80 -270 -132 -230 -132 -146 C-132 -40 132 -40 132 -146 C132 -230 80 -270 62 -330Z" fill="#a82f38" strokeWidth={10} />
        <path d="M-52 -128 q13 14 26 0 M-12 -128 q13 14 26 0 M28 -128 q13 14 26 0 M-32 -98 q13 14 26 0 M8 -98 q13 14 26 0" stroke="#e0686a" strokeWidth={7} fill="none" />
        <g transform={`rotate(${tilt} 0 -300)`}>
          <path d="M-52 -462 Q-84 -524 -44 -520 Q-40 -576 -4 -552 Q30 -588 44 -536 Q84 -540 58 -460Z" fill="#e5343f" strokeWidth={9} />
          <path d="M-78 -400 C-82 -330 -104 -290 -118 -232 L-84 -248 L-70 -208 L-40 -240 L-18 -196 L0 -234 L18 -196 L40 -240 L70 -208 L84 -248 L118 -232 C104 -290 82 -330 78 -400Z" fill="#f2a52e" strokeWidth={9} />
          <path d="M-60 -300 L-68 -264 M-22 -290 L-24 -250 M22 -290 L24 -250 M60 -300 L68 -264" stroke="#c9761a" strokeWidth={7} />
          <ellipse cx={0} cy={-398} rx={86} ry={82} fill="#f2a52e" strokeWidth={10} />
          <Eyes face={face} gap={37} r={26} y={-416} gaze={gaze} gazeY={gazeY} blink={blink} lid="#c9761a" />
          <path d="M-18 -346 Q-38 -288 -10 -286 Q0 -294 0 -312 Q0 -294 10 -286 Q38 -288 18 -346Z" fill="#e5343f" strokeWidth={8} />
          <Bill kind="hen" c="#ffd65a" m={mouth} y={-366} face={face} />
          {face === "sad" && <Tear x={56} y={-392} />}
        </g>
        <Wing from={[-116, -206]} to={l} c="#7d1f2c" w={86} /><g transform="scale(-1 1)"><Wing from={[-116, -206]} to={[-r[0], r[1]]} c="#7d1f2c" w={86} /></g>
        {p.front}
      </>
    )}</Body>
  );
};

/* ---------- tortoise: keeper of the gate, the key hangs on his neck ---------- */
export const Key: React.FC<{ at: P; s?: number; r?: number }> = ({ at, s = 1, r = 0 }) => <g transform={`translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`} {...J}><path d="M0 18 V74 M0 56 H20 M0 72 H24" strokeWidth={19} fill="none" /><path d="M0 18 V74 M0 56 H20 M0 72 H24" stroke="#ffcf3a" strokeWidth={8} fill="none" /><circle r={19} fill="none" strokeWidth={19} /><circle r={19} fill="none" stroke="#ffcf3a" strokeWidth={8} /></g>;
export const Tortoise: React.FC<PalProps & { hide?: number; keyless?: boolean }> = (p) => {
  const { hide = 0, face = "smile", mouth = 0, gaze = 0, gazeY = 0, tilt = 0, stride = 0 } = p, o = mouth * 30;
  const l: P = p.l ?? [-150, -120], r: P = p.r ?? [150, -120], c = "#9ccb5a";
  const shell = "M-158 -150 C-170 -290 -96 -352 0 -352 C96 -352 170 -290 158 -150 C150 -60 90 -34 0 -34 C-90 -34 -150 -60 -158 -150Z";
  return (
    <Body {...p}>{(t, blink) => (
      <>
        {hide < 0.9 && [-1, 1].map((d) => <g key={d} transform={`translate(${d * 62} -56) rotate(${d * Math.sin(t * 5) * stride})`}><Rod d="M0 -10 V28" c={c} w={44} /><path d="M-32 52 Q-36 18 0 18 Q36 18 32 52Z" fill="#7fae43" strokeWidth={8} /></g>)}
        <path d={shell} fill="#7a5a34" strokeWidth={10} />
        <path d="M-138 -156 C-148 -276 -84 -332 0 -332 C84 -332 148 -276 138 -156 C130 -78 78 -54 0 -54 C-78 -54 -130 -78 -138 -156Z" fill="#b98a48" stroke="none" />
        <path d="M-96 -306 L-74 -250 M96 -306 L74 -250 M-146 -214 L-108 -196 M146 -214 L108 -196 M-136 -106 L-102 -120 M136 -106 L102 -120" stroke="#7a5a34" strokeWidth={10} />
        {hide < 0.9 && <><Rod d={`M-104 -212 Q-150 -190 ${l[0]} ${l[1]}`} c={c} w={36} /><Rod d={`M104 -212 Q150 -190 ${r[0]} ${r[1]}`} c={c} w={36} /></>}
        <path d="M-104 -160 C-110 -250 -66 -286 0 -286 C66 -286 110 -250 104 -160 C98 -88 60 -64 0 -64 C-60 -64 -98 -88 -104 -160Z" fill={hide > 0.9 ? "#2b2028" : "#f4dd92"} strokeWidth={9} />
        {hide > 0.9 ? <g>{[-1, 1].map((d) => <g key={d}><circle cx={d * 34} cy={-176} r={22} fill="#fff" stroke="none" /><circle cx={d * 34 + gaze * 8} cy={-172} r={10} fill={INK} stroke="none" /><path d={`M${d * 56} -196 L${d * 12} -206`} stroke="#9ccb5a" strokeWidth={13} /></g>)}</g> : <path d="M0 -270 V-70 M-96 -198 H96 M-96 -128 H96" stroke="#d8b65c" strokeWidth={7} />}
        {hide < 0.9 && <g transform={`translate(0 ${hide * 150}) rotate(${tilt} 0 -290)`}>
          <path d="M-36 -340 Q-46 -290 -52 -262 Q0 -236 52 -262 Q46 -290 36 -340Z" fill={c} strokeWidth={9} />
          <path d="M0 -474 C66 -474 92 -436 90 -396 C88 -346 52 -318 0 -318 C-52 -318 -88 -346 -90 -396 C-92 -436 -66 -474 0 -474Z" fill={c} strokeWidth={10} />
          <path d="M-30 -462 q12 10 26 2 M8 -464 q12 10 24 0" stroke="#7fae43" strokeWidth={8} fill="none" />
          <Eyes face={face} gap={38} r={27} y={-404} gaze={gaze} gazeY={gazeY} blink={blink} lid="#7fae43" />
          <path d="M-8 -368 v5 M8 -368 v5" strokeWidth={6} />
          {o > 3 ? <path d={`M-38 -350 Q0 -340 38 -350 Q32 ${-330 + o} 0 ${-328 + o} Q-32 ${-330 + o} -38 -350Z`} fill="#8e2436" strokeWidth={7} /> : <path d={face === "sad" || face === "shock" ? "M-30 -338 Q0 -354 30 -338" : "M-40 -350 Q0 -326 40 -350"} fill="none" strokeWidth={8} />}
          {face === "sad" && <Tear x={56} y={-380} />}
          {!p.keyless && <><path d="M-46 -276 Q0 -226 46 -276" fill="none" stroke="#e23d3d" strokeWidth={9} /><Key at={[0, -236]} s={0.8} /></>}
        </g>}
        {p.front}
      </>
    )}</Body>
  );
};
