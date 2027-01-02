// Places of "কিসের লাইন": the open country the queue crosses, the queue itself in perspective, the shut shop, the broker's stand, the wedding gate, a long row of feet.
import React from "react";
import { Face, INK, Look, P, Pose } from "../dorji/chars";
import { CROWD, J, Person, Shoe, Tx } from "./chars";

export type Sky = "day" | "dusk";
const SKY = { day: ["#4fb3ee", "#c9efff"], dusk: ["#4a2f7a", "#ffae6a"] };
const LAND = { day: ["#9fd873", "#6fbd57", "#4d9e4a", "#ecd0a0"], dusk: ["#a7794f", "#7f5f45", "#5d4a3e", "#d9a070"] };
/** open country; `h` is the horizon */
export const Country: React.FC<{ sky?: Sky; h?: number; road?: boolean; river?: boolean; /** high clouds and birds; off where a title stands */ top?: boolean; sun?: boolean }> = ({ sky = "day", h = 820, road = true, river = true, top = true, sun = true }) => {
  const id = `ksky-${sky}`, [a, b, c, r] = LAND[sky];
  return (
    <g {...J}>
      <defs><linearGradient id={id} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor={SKY[sky][0]} /><stop offset="1" stopColor={SKY[sky][1]} /></linearGradient></defs>
      <rect x={-60} y={-60} width={1200} height={h + 80} fill={`url(#${id})`} stroke="none" />
      {sun && <circle cx={sky === "day" ? 860 : 540} cy={sky === "day" ? 560 : h - 60} r={sky === "day" ? 74 : 150} fill={sky === "day" ? "#ffe14a" : "#ffe08a"} strokeWidth={sky === "day" ? 9 : 0} stroke={sky === "day" ? INK : "none"} />}
      {(sky === "day" ? [[640, 690, 0.7], [960, 330, 0.62]] : [[120, 640, 0.7], [960, 590, 0.62]]).map(([x, y, s]) => <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M-96 20 Q-104 -22 -62 -24 Q-44 -66 0 -50 Q44 -74 62 -28 Q108 -26 98 20Z" fill={sky === "day" ? "#fff" : "#ffc9a0"} strokeWidth={8} />)}
      {top && <>{([[210, 330, 1.25], [700, 190, 0.95]] as const).map(([x, y, s]) => <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M-130 24 Q-142 -18 -96 -26 Q-78 -74 -24 -62 Q14 -98 58 -62 Q112 -70 118 -22 Q150 -12 138 24Z" fill={sky === "day" ? "#fff" : "#c98aa0"} strokeWidth={8} />)}{[[470, 400], [560, 450], [420, 480]].map(([x, y]) => <path key={x} d={`M${x - 34} ${y - 12} Q${x - 14} ${y - 26} ${x} ${y} Q${x + 14} ${y - 26} ${x + 34} ${y - 12}`} strokeWidth={9} fill="none" />)}</>}
      <path d={`M-60 ${h + 30} Q90 ${h - 150} 260 ${h - 40} Q400 ${h - 190} 590 ${h - 50} Q760 ${h - 170} 900 ${h - 40} Q1010 ${h - 120} 1140 ${h - 10} V${h + 60} H-60Z`} fill={c} strokeWidth={8} />
      <rect x={-60} y={h} width={1200} height={2100 - h} fill={a} stroke="none" /><path d={`M-60 ${h} H1140`} strokeWidth={8} />
      <path d={`M-60 ${h + 130} Q300 ${h + 90} 1140 ${h + 180} V2100 H-60Z`} fill={b} stroke="none" opacity={0.55} />
      {river && <><path d={`M-60 ${h + 64} Q240 ${h + 36} 520 ${h + 62} Q820 ${h + 88} 1140 ${h + 54} V${h + 100} Q820 ${h + 130} 520 ${h + 106} Q240 ${h + 80} -60 ${h + 110}Z`} fill={sky === "day" ? "#58bce8" : "#c98a8f"} strokeWidth={7} /><path d={`M80 ${h + 74} h70 M640 ${h + 94} h90 M900 ${h + 84} h60`} stroke="#fff" strokeWidth={6} opacity={0.7} /></>}
      {road && <path d={`M-60 1560 Q540 1500 1140 1560 V2100 H-60Z`} fill={r} strokeWidth={8} />}
    </g>
  );
};
export const Hut: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#e8b070" }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...J}><path d="M-110 0 V-120 H110 V0Z" fill={c} strokeWidth={9} /><path d="M-30 0 V-78 H30 V0Z" fill="#7a4a34" strokeWidth={8} /><path d="M-150 -104 Q-60 -236 0 -240 Q60 -236 150 -104Z" fill="#c9893e" strokeWidth={9} /><path d="M-80 -130 L-36 -206 M-20 -128 L-8 -216 M40 -130 L24 -212 M92 -128 L50 -196" stroke="#8f5c24" strokeWidth={6} /></g>;
export const Palm: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...J}><path d="M0 0 Q-18 -170 14 -330" strokeWidth={40} fill="none" /><path d="M0 0 Q-18 -170 14 -330" stroke="#a8743f" strokeWidth={24} fill="none" />{[-100, -62, -20, 24, 66, 104].map((a) => <path key={a} transform={`translate(14 -330) rotate(${a})`} d="M0 0 Q-34 -84 0 -176 Q34 -84 0 0Z" fill="#3f9a4a" strokeWidth={8} />)}</g>;

/* ---------- the queue ---------- */
const TOPS = ["#4f8fd6", "#e0304e", "#3bb273", "#f0a83c", "#8a5ad0", "#ff8a5c", "#1fa8a0", "#ffd34a", "#f4f4f4"], BOT = ["#363c4c", "#f2ede0", "#c9573a", "#4d8a6a", "#8a5ad0"], SKN = ["#c98b55", "#dca36c", "#b97c4a", "#e6ae78"];
/** someone far away; `s` is the height in px */
const Mini: React.FC<{ x: number; y: number; s: number; i: number; frame?: number; wow?: boolean }> = ({ x, y, s, i, frame = 0, wow }) => {
  const k = s / 100, c = TOPS[(i * 5) % 9], sk = SKN[(i * 3) % 4], woman = i % 3 === 1, w = s > 34 ? 5 : s > 16 ? 7 : 9;
  return (
    <g transform={`translate(${x} ${y}) rotate(${Math.sin(frame / 34 + i * 1.7) * 2.2}) scale(${k} ${k * (wow ? 1.08 : 1)})`} {...J} strokeWidth={w}>
      {woman ? <path d="M-16 -58 L-21 0 H21 L16 -58Z" fill={c} /> : <path d="M-15 -34 V0 H-2 V-26 H2 V0 H15 V-34Z" fill={BOT[i % 5]} />}
      <path d="M-18 -60 Q0 -68 18 -60 L17 -28 H-17Z" fill={c} /><circle cy={-79} r={20} fill={woman ? c : sk} />
      {woman ? <circle cy={-77} r={13} fill={sk} strokeWidth={s > 34 ? 3 : 0} /> : <path d="M-20 -80 Q-16 -102 0 -101 Q16 -102 20 -80 Q0 -92 -20 -80Z" fill="#2a2630" strokeWidth={3} />}
      {s > 60 && <path d="M-6 -77 v2 M7 -77 v2 M-5 -69 q6 4 11 0" strokeWidth={4} fill="none" />}
    </g>
  );
};
/** people standing on a curve that runs to the horizon. z = 1 is nearest. `at(z)` gives the x; size and y follow from z */
export const Queue: React.FC<{ h: number; near: number; size: number; at: (z: number) => number; z0?: number; z1?: number; gap?: number; far?: number; frame?: number; rigFrom?: number; seed?: number; gaze?: number; max?: number; face?: Face; children?: React.ReactNode }> = ({ h, near, size, at, z0 = 1, z1 = 60, gap = 0.34, far = 1, frame = 30, rigFrom = 230, seed = 0, gaze = 0.6, max = 260, face }) => {
  const L: { x: number; y: number; s: number }[] = []; let z = z0, px = -1e6, py = 0;
  while (z < z1 && L.length < max) { const s = size / Math.pow(z, far), x = at(z), y = h + (near - h) / z; if (Math.hypot(x - px, (y - py) * 1.4) >= Math.max(3.4, s * gap)) { L.push({ x, y, s }); px = x; py = y; } z *= 1.006; }
  return <g>{L.map((q, i) => ({ ...q, i })).reverse().map(({ x, y, s, i }) => s > rigFrom ? <Person key={i} look={CROWD[(i + seed) % CROWD.length]} x={x} y={y} s={s / 545} seed={i + seed + 3} frame={frame} gaze={gaze} face={face ?? (["flat", "smile", "sleepy", "flat", "smile"] as const)[(i + seed) % 5]} /> : <Mini key={i} x={x} y={y} s={s} i={i + seed} frame={frame} wow={face === "shock"} />)}</g>;
};

/** the queue going on over the hills: tiny heads along a path */
export const Dots: React.FC<{ pts: P[]; r?: number }> = ({ pts, r = 7 }) => <g>{pts.slice(1).flatMap((b, j) => { const a = pts[j], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / (r * 1.75)); return Array.from({ length: n }, (_, i) => { const u = i / n, x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u; return <g key={`${j}-${i}`}><path d={`M${x - r * 0.7} ${y + r * 2} V${y + r * 0.4} H${x + r * 0.7} V${y + r * 2}Z`} fill={TOPS[(i * 5 + j) % 9]} stroke={INK} strokeWidth={2.5} /><circle cx={x} cy={y} r={r * 0.72} fill="#3a2a2a" /></g>; }); })}</g>;

/* ---------- the head of the queue ---------- */
export const Web: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.85}><path d="M0 0 L150 0 M0 0 L138 62 M0 0 L98 112 M0 0 L40 146 M0 0 L0 152 M50 0 Q50 20 46 21 Q40 36 33 37 Q24 46 13 48 Q6 50 0 50 M100 0 Q100 36 92 42 Q82 66 65 75 Q46 92 27 97 Q12 100 0 101 M146 2 Q146 50 134 60 Q120 96 96 109 Q66 136 40 142 Q16 148 0 148" /></g>;
/** the old shop. open 0..1; web: the sign is still hidden */
export const Shop: React.FC<{ x?: number; y?: number; open?: number; web?: boolean; children?: React.ReactNode }> = ({ x = 540, y = 1560, open = 0, web = true, children }) => (
  <g transform={`translate(${x} ${y})`} {...J}>
    <path d="M-400 0 V-760 H400 V0Z" fill="#c98f62" strokeWidth={11} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-400 + i * 100} -760 V0`} stroke="#a8704a" strokeWidth={6} />)}
    <path d="M-470 -740 L-410 -880 H410 L470 -740Z" fill="#8d97a8" strokeWidth={11} />{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${-400 + i * 80} -876 L${-440 + i * 88} -744`} stroke="#6a7486" strokeWidth={7} />)}
    {/* inside, with the back door standing open */}
    <rect x={-170} y={-560} width={340} height={560} fill="#33202a" strokeWidth={11} />
    {open > 0 && <><path d="M36 -400 H130 V-90 H36Z" fill="#ffd79a" strokeWidth={7} /><path d="M130 -400 L160 -380 V-60 L130 -90Z" fill="#7a4a34" strokeWidth={6} /><path d="M-170 0 L-40 -90 H170 V0Z" fill="#4a3038" stroke="none" /><path d="M-160 -330 H-60 M-160 -220 H-60" stroke="#6b4630" strokeWidth={13} /><path d="M-148 -338 q16 -22 40 -4 M-110 -228 q14 -20 36 -4" stroke="#8a5a3c" strokeWidth={15} fill="none" /></>}
    {children}
    {[-1, 1].map((d) => { const w = 170 * (1 - open * 0.62); return <g key={d} transform={`translate(${d * 170} 0) scale(${-d} 1)`}><path d={`M0 -560 L${w} ${-560 + open * 26} V${-open * 26} L0 0Z`} fill="#5f8f86" strokeWidth={10} /><path d={`M${w * 0.16} -520 H${w * 0.82} V-310 H${w * 0.16}Z M${w * 0.16} -260 H${w * 0.82} V-50 H${w * 0.16}Z`} fill="#4a756d" strokeWidth={6} />{open === 0 && <circle cx={w - 20} cy={-285} r={11} fill="#ffd034" strokeWidth={6} />}</g>; })}
    <path d="M-206 0 H206 V26 H-206Z" fill="#8a5a3c" strokeWidth={9} />
    {/* the sign */}
    <g transform={`translate(0 -652) rotate(${web ? -4 : -2})`}><path d="M-250 -70 H250 V66 H-250Z" fill={web ? "#9b8a72" : "#fff3d0"} strokeWidth={10} />{web ? <><path d="M-170 -6 h60 M-80 8 h90 M50 -4 h100" stroke="#7f6f5a" strokeWidth={20} opacity={0.6} /><Web x={-246} y={-66} s={1.5} /><Web x={246} y={-66} s={1.5} r={90} /></> : <><Web x={-246} y={66} s={0.62} /><Tx y={30} size={88} fill="#c61f2c">জুতা সেলাই</Tx></>}</g>
  </g>
);

/* ---------- stops on the way ---------- */
export const Umbrella: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...J}><path d="M0 -60 V700" strokeWidth={34} /><path d="M0 -60 V700" stroke="#c98a4c" strokeWidth={16} /><path d="M-420 40 Q-360 -230 0 -250 Q360 -230 420 40 Q350 -14 280 40 Q210 -14 140 40 Q70 -14 0 40 Q-70 -14 -140 40 Q-210 -14 -280 40 Q-350 -14 -420 40Z" fill="#e0304e" strokeWidth={11} /><path d="M-280 40 Q-230 -170 0 -250 Q-100 -150 -140 40 Q-210 -14 -280 40Z M140 40 Q100 -150 0 -250 Q230 -170 280 40 Q210 -14 140 40Z" fill="#fff3d0" strokeWidth={8} /></g>;
/** the broker's table and its price board */
export const PriceTable: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...J}>
    <path d="M-330 -290 H330 V-246 H-330Z" fill="#c98a4c" strokeWidth={10} /><path d="M-290 -246 V0 M290 -246 V0" strokeWidth={42} /><path d="M-290 -246 V0 M290 -246 V0" stroke="#a8683a" strokeWidth={24} />
    <path d="M-250 -262 H250 V26 H-250Z" fill="#26433a" strokeWidth={12} /><path d="M-236 -248 H236 V12 H-236Z" stroke="#c98a4c" strokeWidth={8} fill="none" />
    {([["মাথা", "৫০০"], ["মাঝখান", "২০০"], ["লেজ", "ফ্রি"]] as const).map(([a, b], i) => <g key={a}><text x={-214} y={-172 + i * 82} fontSize={66} fontWeight={700} fill="#fff" stroke="none" fontFamily="'Hind Siliguri'">{a}</text><text x={214} y={-172 + i * 82} textAnchor="end" fontSize={66} fontWeight={700} fill={i === 2 ? "#8ff0a0" : "#ffe14a"} stroke="none" fontFamily="'Hind Siliguri'">{b}</text></g>)}
  </g>
);
export const WeddingGate: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => {
  const d = `M${-w / 2} 0 V${-h * 0.62} Q${-w / 2} ${-h} 0 ${-h} Q${w / 2} ${-h} ${w / 2} ${-h * 0.62} V0`;
  return <g transform={`translate(${x} ${y})`} {...J}><path d={d} strokeWidth={74} fill="none" /><path d={d} stroke="#e0408a" strokeWidth={52} fill="none" /><path d={d} stroke="#ffd34a" strokeWidth={52} strokeDasharray="38 62" strokeLinecap="butt" fill="none" />
    {Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (1 - i / 10), px = Math.cos(a) * w * 0.47, py = -h * 0.6 - Math.sin(a) * h * 0.38; return <g key={i} transform={`translate(${px} ${py})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} transform={`rotate(${r})`} cy={-17} rx={13} ry={18} fill={i % 2 ? "#fff" : "#ffb62e"} strokeWidth={5} />)}<circle r={11} fill="#e0304e" strokeWidth={5} /></g>; })}
  </g>;
};
/** what somebody hopes the queue is for */
export const Hope: React.FC<{ x: number; y: number; s?: number; kind: "onion" | "plane"; tail?: 1 | -1 }> = ({ x, y, s = 1, kind, tail = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...J}><circle cx={tail * 50} cy={176} r={17} fill="#fff" strokeWidth={8} /><circle cx={tail * 26} cy={138} r={27} fill="#fff" strokeWidth={8} /><path d="M-150 54 Q-206 -8 -142 -58 Q-122 -128 -44 -106 Q20 -150 78 -102 Q154 -108 156 -36 Q202 24 142 62 Q96 116 24 92 Q-44 128 -88 88 Q-136 92 -150 54Z" fill="#fff" strokeWidth={10} />
    {kind === "onion" ? <>{[[-52, 14, 1], [50, 18, 0.92], [0, -22, 1.08]].map(([a, b, k]) => <g key={a} transform={`translate(${a} ${b}) scale(${k})`}><path d="M0 -50 Q-6 -34 -30 -18 Q-60 10 -34 40 Q0 58 34 40 Q60 10 30 -18 Q6 -34 0 -50Z" fill="#d8577f" strokeWidth={7} /><path d="M-4 -30 Q-32 4 -14 42 M6 -30 Q34 4 16 42" stroke="#f3a9c0" strokeWidth={6} fill="none" /><path d="M0 -48 q-10 -16 -4 -26 M0 -48 q10 -12 12 -24" stroke="#5aa04a" strokeWidth={8} fill="none" /></g>)}</>
      : <g transform="rotate(-14)"><path d="M-116 10 Q-110 -22 -60 -22 H78 Q118 -18 124 6 Q110 30 70 28 H-84 Q-112 28 -116 10Z" fill="#f4f8ff" strokeWidth={8} /><path d="M-110 -6 L-134 -62 H-96 L-62 -20Z" fill="#2f8fc9" strokeWidth={8} /><path d="M-22 10 L-58 74 H-16 L44 12Z" fill="#2f8fc9" strokeWidth={8} />{[-50, -18, 14, 46].map((q) => <circle key={q} cx={q} cy={-4} r={8} fill="#3a4a6a" stroke="none" />)}<path d="M80 -14 H108 L114 0 H80Z" fill="#8fd0f0" strokeWidth={5} /></g>}
  </g>
);

/* ---------- three days of standing ---------- */
const Leg: React.FC<{ look: Look; shoe: Shoe; d: 1 | -1; strap: string; len: number }> = ({ look, shoe, d, strap, len }) => {
  const sk = look.skin, cloth = look.legs, hem = look.saree ? -96 : look.lungi ? -150 : -110;
  return (
    <g transform={`scale(${d} 1)`} {...J}>
      <path d="M-44 -420 V-40 H44 V-420Z" fill={sk} strokeWidth={10} />
      {shoe !== "bare" && <path d="M-84 6 Q-96 52 -50 54 H66 Q116 52 104 0Z" fill="#4a3226" strokeWidth={10} />}
      <path d="M-44 -76 Q-84 -20 -76 14 Q-70 34 -40 32 H64 Q100 30 92 -6 Q82 -42 44 -76Z" fill={sk} strokeWidth={10} />
      {[-58, -32, -4, 24, 54].map((x, i) => <g key={x}><ellipse cx={x} cy={22 - Math.abs(i - 3) * 2} rx={i === 4 ? 21 : 16} ry={i === 4 ? 21 : 17} fill={sk} strokeWidth={8} /><path d={`M${x - 7} ${24 - Math.abs(i - 3) * 2} q7 6 14 0`} stroke="#fff2e0" strokeWidth={6} fill="none" /></g>)}
      {shoe === "ok" || shoe === "string" || shoe === "pin" ? <><path d="M-76 -6 Q-10 -56 38 6 Q52 -40 92 -12" strokeWidth={28} fill="none" /><path d="M-76 -6 Q-10 -56 38 6 Q52 -40 92 -12" stroke={strap} strokeWidth={15} fill="none" /></> : null}
      {shoe === "torn" && <><path d="M-76 -6 Q-10 -56 38 6 M104 20 q52 -30 74 6 q6 22 -20 30" strokeWidth={28} fill="none" /><path d="M-76 -6 Q-10 -56 38 6 M104 20 q52 -30 74 6 q6 22 -20 30" stroke={strap} strokeWidth={15} fill="none" /></>}
      {shoe === "string" && <><path d="M-92 24 L102 -34 M-90 -26 L104 30 M-88 0 H100" strokeWidth={19} /><path d="M-92 24 L102 -34 M-90 -26 L104 30 M-88 0 H100" stroke="#f3dfae" strokeWidth={9} /><path d="M6 -14 q-40 -50 -56 -22 q4 24 56 22 q40 -52 58 -22 q-6 26 -58 22" fill="none" stroke="#f3dfae" strokeWidth={9} /></>}
      {shoe === "pin" && <g transform="translate(46 -20) rotate(-12)"><path d="M-36 0 H50 q20 14 0 28 H-26 q-20 -4 -10 -28" strokeWidth={22} fill="none" /><path d="M-36 0 H50 q20 14 0 28 H-26 q-20 -4 -10 -28" stroke="#e4ebf6" strokeWidth={10} fill="none" /></g>}
      {!look.saree && !look.lungi && <path d={`M-62 ${-len} V${hem} Q0 ${hem + 20} 62 ${hem} V${-len}Z`} fill={cloth} strokeWidth={10} />}
    </g>
  );
};
/** one person from the knees down, `len` high */
export const Legs: React.FC<{ at: P; s?: number; look: Look; shoes: [Shoe, Shoe]; strap?: string; len?: number }> = ({ at, s = 1, look, shoes, strap = "#c9442e", len = 440 }) => <g transform={`translate(${at[0]} ${at[1]}) scale(${s})`}><ellipse cx={0} cy={44} rx={230} ry={24} fill="#000" opacity={0.16} />{([-1, 1] as const).map((d, i) => <g key={d} transform={`translate(${d * 84} 0)`}><Leg look={look} shoe={shoes[i]} d={d} strap={strap} len={len} /></g>)}{(look.saree || look.lungi) && <g {...J}><path d={`M-170 ${-len} L-186 -96 Q0 -58 186 -96 L170 ${-len}Z`} fill={look.saree?.cloth ?? look.legs} strokeWidth={10} />{look.saree ? <><path d="M-184 -150 Q0 -112 184 -150 L186 -96 Q0 -58 -186 -96Z" fill={look.saree.border} strokeWidth={8} /><path d={`M-70 ${-len} L-84 -132 M0 ${-len} V-124 M70 ${-len} L84 -132`} strokeWidth={6} opacity={0.4} fill="none" /></> : <path d={`M-90 ${-len} L-98 -86 M0 ${-len} V-78 M90 ${-len} L98 -86 M-180 -230 H180 M-178 -400 H178`} stroke="#fff" strokeWidth={8} opacity={0.5} />}</g>}</g>;
export type { Pose };
