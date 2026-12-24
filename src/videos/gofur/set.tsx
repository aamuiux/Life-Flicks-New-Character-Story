// Sets and props for "গফুর মিয়ার অদ্ভুত এক টাকা": গফুর স্টোর (open, closed, inside), the cash box, the floured floor,
// the night road, the graveyard and the bus.
import React from "react";
import { INK } from "../dorji/chars";
import { txt } from "../nuru/set";
import { Coin } from "./chars";

export const GROUND = 1500;
export const BEHIND = 1400; // Gofur's feet, hidden by the counter
export const FRONT = 1760; // everyone in front of the counter
const S = 7;
const BIG = { x: -500, width: 2080 };

/* ---------- outdoors ---------- */
export const Tree: React.FC<{ x: number; y: number; s?: number; night?: boolean }> = ({ x, y, s = 1, night }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={S} strokeLinejoin="round">
    <path d="M-34 0 Q-18 -200 -40 -380 L40 -380 Q18 -200 38 0Z" fill={night ? "#2b2438" : "#8a5a36"} />
    <path d="M0 -760 Q170 -770 190 -620 Q290 -560 220 -440 Q160 -330 0 -360 Q-160 -330 -220 -440 Q-290 -560 -190 -620 Q-170 -770 0 -760Z" fill={night ? "#1d3140" : "#5fb06a"} />
    <path d="M-110 -600 q40 -40 80 0 M40 -520 q40 -40 80 0 M-60 -460 q30 -30 60 0" fill="none" stroke={night ? "#2c4656" : "#8fd08a"} strokeWidth={9} strokeLinecap="round" />
  </g>
);

export type Sky = "day" | "dawn" | "night";
const SKY = { day: "#a9def2", dawn: "#ffd9a8", night: "#1a2048" };
export const Outdoors: React.FC<{ sky: Sky; moon?: [number, number] }> = ({ sky, moon = [860, 260] }) => (
  <g>
    <rect {...BIG} y={-500} height={3200} fill={SKY[sky]} />
    {sky === "night" ? (
      <g>
        <circle cx={moon[0]} cy={moon[1]} r={170} fill="#fff3c4" opacity={0.12} />
        <circle cx={moon[0]} cy={moon[1]} r={92} fill="#fff3c4" />
        {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 211) % 1500 - 200} cy={(i * 137) % 800 - 60} r={3 + (i % 3)} fill="#fff" opacity={0.75} />)}
      </g>
    ) : (
      <g>
        <circle cx={900} cy={sky === "dawn" ? 760 : 190} r={90} fill={sky === "dawn" ? "#ff9d5c" : "#fff0a8"} />
        <g fill="#fff" opacity={0.9}><ellipse cx={180} cy={200} rx={110} ry={36} /><ellipse cx={240} cy={176} rx={70} ry={40} /></g>
      </g>
    )}
    <path d="M-500 1180 Q-200 1060 120 1130 T800 1100 T1580 1150 V1560 H-500Z" fill={sky === "night" ? "#1b3a40" : "#8ccf7a"} stroke={INK} strokeWidth={5} />
    <rect {...BIG} y={GROUND} height={1200} fill={sky === "night" ? "#39344e" : "#d9b67c"} />
    <path d={`M-500 ${GROUND} H1580`} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-460 + (i * 283) % 2000} ${GROUND + 60 + (i * 97) % 520} h${50 + (i % 3) * 24}`} stroke={sky === "night" ? "#2d2940" : "#c29c62"} strokeWidth={7} strokeLinecap="round" />)}
  </g>
);

/* ---------- the shop ---------- */
const Jar: React.FC<{ x: number; y: number; lid: string; dot: string }> = ({ x, y, lid, dot }) => (
  <g transform={`translate(${x} ${y})`} stroke={INK}>
    <rect x={-36} y={-92} width={72} height={92} rx={12} fill="#eef6fa" strokeWidth={5} />
    {[[-14, -20], [14, -22], [0, -46], [-16, -62], [16, -60]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={12} fill={dot} strokeWidth={3} />)}
    <rect x={-40} y={-110} width={80} height={24} rx={7} fill={lid} strokeWidth={5} />
  </g>
);
export const Sack: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 0 Q-92 -100 -60 -160 L60 -160 Q92 -100 70 0Z" fill="#e3cfa0" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
    <path d="M-60 -160 Q0 -196 60 -160 Q0 -140 -60 -160Z" fill="#fff8e6" stroke={INK} strokeWidth={5} />
    {label && <text x={0} y={-62} {...txt(44, "#8a5a25")}>{label}</text>}
  </g>
);
/** the "বাকি নাই" board; wipe 0..1 rubs the words out from the left */
export const Board: React.FC<{ x: number; y: number; s?: number; wipe?: number }> = ({ x, y, s = 1, wipe = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(-3) scale(${s})`}>
    <path d="M-90 -64 L0 -120 L90 -64" fill="none" stroke={INK} strokeWidth={5} />
    <rect x={-125} y={-66} width={250} height={132} rx={8} fill="#26433a" stroke="#a8683a" strokeWidth={14} />
    <rect x={-132} y={-73} width={264} height={146} rx={12} fill="none" stroke={INK} strokeWidth={5} />
    <clipPath id="boardWipe"><rect x={-125 + 250 * wipe} y={-70} width={250} height={140} /></clipPath>
    <g clipPath="url(#boardWipe)"><text x={0} y={24} {...txt(66, "#fff")}>বাকি নাই</text></g>
    {wipe > 0 && <path d={`M-105 ${-20} q${100 * wipe} -24 ${210 * wipe} 0 M-105 20 q${100 * wipe} 24 ${210 * wipe} 0`} stroke="#fff" strokeWidth={16} opacity={0.14} fill="none" strokeLinecap="round" />}
  </g>
);
export const Padlock: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK}>
    <path d="M-34 0 V-46 Q-34 -84 0 -84 Q34 -84 34 -46 V0" fill="none" strokeWidth={30} />
    <path d="M-34 0 V-46 Q-34 -84 0 -84 Q34 -84 34 -46 V0" fill="none" stroke="#c9d1da" strokeWidth={17} />
    <rect x={-62} y={-8} width={124} height={104} rx={16} fill="#e9b23a" strokeWidth={S} />
    <path d="M-44 10 V74" stroke="#ffe08a" strokeWidth={9} strokeLinecap="round" />
    <circle cx={4} cy={36} r={13} fill={INK} /><path d="M4 38 V64" strokeWidth={12} strokeLinecap="round" />
  </g>
);
/** wooden shutters across the front, chained and locked */
export const Shutters: React.FC<{ night?: boolean }> = ({ night }) => (
  <g>
    <rect x={70} y={440} width={700} height={1060} fill={night ? "#54402f" : "#a8703f"} stroke={INK} strokeWidth={S} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${170 + i * 100} 444 V1496`} stroke={INK} strokeWidth={i === 2 ? 9 : 4} opacity={i === 2 ? 1 : 0.55} />)}
    {[620, 1300].map((y) => <rect key={y} x={70} y={y} width={700} height={46} fill={night ? "#463425" : "#8f5c32"} stroke={INK} strokeWidth={5} />)}
    <path d="M250 1056 H490" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M250 1056 H490" stroke="#9aa5b2" strokeWidth={14} strokeDasharray="20 9" />
  </g>
);

export const ShopBack: React.FC<{ sky: Sky; wipe?: number }> = ({ sky, wipe = 0 }) => {
  const night = sky === "night";
  return (
    <g>
      <Outdoors sky={sky} />
      <Tree x={960} y={1510} s={1.15} night={night} />
      <rect x={60} y={430} width={720} height={1080} fill={night ? "#2b4a4a" : "#5fa59a"} stroke={INK} strokeWidth={S} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M64 ${520 + i * 90} H776`} stroke={night ? "#234040" : "#4f9287"} strokeWidth={5} />)}
      {[700, 880].map((y) => <rect key={y} x={390} y={y} width={360} height={18} fill="#c8954f" stroke={INK} strokeWidth={5} />)}
      <Jar x={440} y={700} lid="#e8333f" dot="#f2c06b" /><Jar x={535} y={700} lid="#3a6fd6" dot="#e89a5a" /><Jar x={630} y={700} lid="#f6b83c" dot="#7fd36a" /><Jar x={715} y={700} lid="#9a5bd6" dot="#f6d34a" />
      {["#e8333f", "#3a8fd6", "#f6b83c"].map((c, i) => <rect key={c} x={600 + i * 48} y={790} width={42} height={90} rx={5} fill={c} stroke={INK} strokeWidth={4} />)}
      <Board x={220} y={690} wipe={wipe} />
      <rect x={60} y={430} width={28} height={1080} fill="#c8954f" stroke={INK} strokeWidth={5} /><rect x={752} y={430} width={28} height={1080} fill="#c8954f" stroke={INK} strokeWidth={5} />
      <path d="M10 450 L70 330 L770 330 L830 450Z" fill={night ? "#6d3a3a" : "#c9593f"} stroke={INK} strokeWidth={S} strokeLinejoin="round" />
      {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${90 + i * 55} 334 L${46 + i * 62} 446`} stroke={night ? "#57302f" : "#a84730"} strokeWidth={6} />)}
      <rect x={190} y={206} width={460} height={130} rx={12} fill="#f3c84b" stroke={INK} strokeWidth={S} />
      <text x={420} y={298} {...txt(84, "#a3242e")}>গফুর স্টোর</text>
    </g>
  );
};
export const ShopCounter: React.FC<{ night?: boolean; box?: boolean; open?: number }> = ({ night, box = true, open = 0 }) => (
  <g>
    {box && <SmallBox x={620} y={1142} open={open} />}
    <rect x={40} y={1140} width={760} height={42} rx={8} fill="#d8a45c" stroke={INK} strokeWidth={S} />
    <rect x={60} y={1180} width={720} height={325} fill={night ? "#5a3f2b" : "#b5763f"} stroke={INK} strokeWidth={S} />
    {[0, 1, 2].map((i) => <rect key={i} x={84 + i * 232} y={1212} width={208} height={262} rx={8} fill={night ? "#4c3524" : "#a2662f"} stroke={INK} strokeWidth={5} />)}
    <Sack x={186} y={1498} s={1.1} label="চাল" /><Sack x={340} y={1502} s={0.95} label="ডাল" />
  </g>
);
export const SmallBox: React.FC<{ x: number; y: number; open?: number }> = ({ x, y, open = 0 }) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5}>
    {open > 0 && <path d={`M-74 -62 L${-66} ${-62 - 62 * open} H66 L74 -62Z`} fill="#b83232" />}
    <rect x={-74} y={-66} width={148} height={66} rx={7} fill="#d8433f" />
    <rect x={-20} y={-44} width={40} height={22} rx={5} fill="#f4c74a" />
  </g>
);

/* ---------- inserts ---------- */
const Note: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-150} y={-74} width={300} height={148} rx={8} fill="#9ccfae" stroke={INK} strokeWidth={6} />
    <rect x={-132} y={-56} width={264} height={112} rx={6} fill="none" stroke="#4f8f6a" strokeWidth={5} />
    <circle cx={-76} cy={0} r={36} fill="#d8efd9" stroke="#4f8f6a" strokeWidth={5} />
    <text x={52} y={26} {...txt(80, "#23543a")}>৫০০</text>
  </g>
);
/** the cash box seen close; lid 0..1, coins left in the tray */
export const CashBox: React.FC<{ x: number; y: number; s?: number; lid?: number; coins?: number; slot?: boolean }> = ({ x, y, s = 1, lid = 1, coins = 4, slot }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M-400 -150 L${-370} ${-150 - 330 * lid} H370 L400 -150Z`} fill="#a92c2c" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d={`M-340 -170 L${-318} ${-150 - 290 * lid} H318 L340 -170Z`} fill="#8a2020" />
    <rect x={-400} y={-160} width={800} height={190} fill="#4a1c1c" stroke={INK} strokeWidth={8} />
    <Note x={-215} y={-108} r={-4} /><Note x={-190} y={-84} r={3} /><Note x={-205} y={-60} r={-1} />
    <path d="M-20 -156 V30" stroke={INK} strokeWidth={14} />
    {Array.from({ length: coins }, (_, i) => <Coin key={i} at={[70 + i * 84, -44 - (i % 2) * 14]} r={44} />)}
    {slot && <g transform={`translate(${70 + coins * 84} -50)`}><circle r={42} fill="none" stroke="#ffd62e" strokeWidth={7} strokeDasharray="13 10" /><text y={20} {...txt(56, "#ffd62e")}>?</text></g>}
    <path d="M-410 0 H410 L396 250 H-396Z" fill="#d8433f" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-380 30 H380" stroke="#f0736a" strokeWidth={12} />
    <rect x={-70} y={90} width={140} height={80} rx={12} fill="#f4c74a" stroke={INK} strokeWidth={7} /><circle cx={0} cy={122} r={12} fill={INK} /><path d="M0 124 V150" stroke={INK} strokeWidth={11} strokeLinecap="round" />
  </g>
);
/** a hand reaching down, palm side; tip of the pinch is at 0,0 */
export const PinchHand: React.FC<{ x: number; y: number; s?: number; r?: number; skin: string; sleeve: string; line?: string }> = ({ x, y, s = 1, r = 0, skin, sleeve, line = INK }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={line} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
    <path d="M40 -190 L20 -760 L210 -760 L180 -190Z" fill={sleeve} />
    <path d="M34 -200 Q-20 -130 -26 -60 L-14 2 Q6 14 18 -4 L30 -70 L52 -8 Q74 10 88 -12 L92 -80 L120 -30 Q142 -22 150 -46 L190 -200Z" fill={skin} />
    <path d="M30 -70 L44 -130 M92 -80 L96 -130" fill="none" />
  </g>
);
/** bare foot from the side, heel at 0,0, toes to the right (420 long) */
export const Foot: React.FC<{ x: number; y: number; s?: number; skin: string; cloth: string; mud?: number }> = ({ x, y, s = 1, skin, cloth, mud = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={9} strokeLinejoin="round">
    <path d="M10 -420 L10 -120 Q-20 -60 0 -16 Q20 4 80 0 L390 0 Q424 -6 420 -40 Q400 -74 340 -84 Q230 -110 190 -200 L190 -420Z" fill={skin} />
    <path d="M330 -84 Q340 -50 330 -34 M360 -78 Q372 -52 364 -34 M388 -66 Q398 -48 392 -34" fill="none" strokeWidth={6} />
    {mud > 0 && <path opacity={mud} d="M-2 -20 Q-14 -60 14 -96 Q60 -60 100 -92 Q150 -50 210 -70 Q270 -40 330 -58 Q400 -60 420 -36 Q420 -4 390 0 L60 0 Q10 0 -2 -20Z" fill="#6b4527" strokeWidth={6} />}
    <path d="M-20 -640 H220 L206 -330 Q100 -300 -6 -330Z" fill={cloth} />
  </g>
);
export const TapeLine: React.FC<{ x: number; y: number; w: number; h?: number }> = ({ x, y, w, h = 58 }) => (
  <g>
    <rect x={x} y={y} width={Math.max(w, 1)} height={h} fill="#ffd23c" stroke={INK} strokeWidth={8} />
    {Array.from({ length: Math.floor(w / 34) }, (_, i) => <path key={i} d={`M${x + 17 + i * 34} ${y + 4} v${i % 5 === 0 ? h * 0.6 : h * 0.34}`} stroke={INK} strokeWidth={5} />)}
  </g>
);
/** a brass water pot, tipped; the water falls from its spout */
export const Bodna: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={S} strokeLinejoin="round">
    <path d="M-60 -20 Q-140 -50 -150 -130 L-126 -136 Q-110 -80 -50 -70Z" fill="#d79b3a" />
    <path d="M-70 40 Q-100 -70 -30 -100 L30 -100 Q100 -70 70 40Z" fill="#e9b23a" />
    <path d="M-44 -100 H44 L34 -136 H-34Z" fill="#d79b3a" /><path d="M56 -80 Q130 -70 74 10" fill="none" strokeWidth={14} />
  </g>
);

/* ---------- the floor inside, with the flour ---------- */
const Print: React.FC<{ x: number; y: number; s: number; left?: boolean }> = ({ x, y, s, left }) => (
  <g transform={`translate(${x} ${y}) scale(${left ? s : -s} ${s * 0.8}) rotate(6)`} fill="#8a6242">
    <path d="M-22 -40 Q-30 10 -14 60 Q4 84 20 58 Q18 20 28 -30 Q20 -60 -22 -40Z" />
    {[[-24, -66, 12], [-6, -76, 10], [9, -74, 9], [22, -66, 8], [32, -54, 7]].map(([cx, cy, r], i) => <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 1.3} />)}
  </g>
);
export const PRINTS: [number, number, number][] = [[400, 1740, 1.25], [560, 1640, 1.12], [440, 1545, 1.0], [570, 1460, 0.9], [480, 1385, 0.8], [580, 1318, 0.72], [515, 1262, 0.64]];
export const Floor: React.FC<{ night?: boolean; flour: number; prints?: number; coin?: boolean }> = ({ night, flour, prints = 0, coin }) => (
  <g>
    <rect {...BIG} y={-500} height={3200} fill={night ? "#243f42" : "#5fa59a"} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M-500 ${200 + i * 90} H1580`} stroke={night ? "#1d3437" : "#4f9287"} strokeWidth={5} />)}
    <rect x={360} y={480} width={380} height={690} fill={night ? "#141a3c" : "#ffd9a8"} stroke={INK} strokeWidth={9} />
    {night ? <circle cx={640} cy={600} r={44} fill="#fff3c4" /> : <circle cx={560} cy={900} r={84} fill="#ff9d5c" />}
    <path d="M364 1010 Q540 950 736 1010 V1166 H364Z" fill={night ? "#1b3a40" : "#8ccf7a"} />
    <path d="M360 480 L230 430 V1230 L360 1170Z" fill="#a8703f" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={345} y={455} width={410} height={34} fill="#c8954f" stroke={INK} strokeWidth={6} />
    <rect {...BIG} y={1170} height={1500} fill={night ? "#4b3a35" : "#b98c5e"} />
    <path d="M-500 1170 H1580" stroke={INK} strokeWidth={7} />
    <Sack x={90} y={1300} s={1.3} label="চাল" /><Sack x={930} y={1290} s={1.2} label="আটা" />
    {!night && <path d="M364 1174 H736 L960 2100 H140Z" fill="#ffe9b8" opacity={0.35} />}
    <g transform={`translate(0 1190) scale(1 ${Math.max(flour, 0.02)}) translate(0 -1190)`}>
      <path d="M330 1200 Q540 1176 770 1204 Q860 1330 900 1500 Q980 1700 940 1900 Q540 1990 150 1900 Q110 1700 210 1500 Q250 1320 330 1200Z" fill={night ? "#c9ccda" : "#fffaf0"} />
      {Array.from({ length: 18 }, (_, i) => <circle key={i} cx={180 + (i * 173) % 760} cy={1230 + (i * 97) % 640} r={8 + (i % 3) * 5} fill={night ? "#b5b9ca" : "#f0e6d2"} />)}
    </g>
    {PRINTS.slice(0, prints).map(([x, y, s], i) => <Print key={i} x={x} y={y} s={s} left={i % 2 === 0} />)}
    {coin && <Coin at={[640, 1236]} r={24} />}
  </g>
);

/* ---------- night road and graveyard ---------- */
/** the white shape, seen from behind: a cloth over a dark body, no face */
export const WhiteFigure: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(t * 4)) * 8 * s}) scale(${s}) rotate(${Math.sin(t * 4) * 1.6})`} strokeLinejoin="round">
    <ellipse cx={0} cy={-280} rx={210} ry={340} fill="#eaf2ff" opacity={0.1} />
    <path d="M-52 0 V-150 H-14 V0Z M14 0 V-150 H52 V0Z" fill="#23203a" stroke={INK} strokeWidth={6} />
    <path d="M-84 -90 L-74 -330 H74 L84 -90Z" fill="#3a3656" stroke={INK} strokeWidth={6} />
    <path d="M-150 -240 C-190 -640 190 -640 150 -240 Q100 -216 60 -244 Q0 -214 -60 -244 Q-100 -216 -150 -240Z" fill="#f7f6f0" stroke={INK} strokeWidth={7} />
    <path d="M-60 -300 Q-70 -420 -40 -500 M50 -290 Q64 -400 40 -490" stroke="#c9d3e2" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);
export const NightRoad: React.FC = () => (
  <g>
    <Outdoors sky="night" moon={[540, 420]} />
    <path d="M470 1190 L610 1190 L1240 2300 L-160 2300Z" fill="#5a5270" stroke={INK} strokeWidth={6} />
    <Tree x={120} y={1500} s={1.0} night /><Tree x={980} y={1460} s={0.95} night />
    <Tree x={330} y={1240} s={0.42} night /><Tree x={760} y={1235} s={0.4} night />
  </g>
);
export const Fence: React.FC<{ y: number; h?: number }> = ({ y, h = 150 }) => (
  <g stroke={INK} strokeWidth={5}>
    {Array.from({ length: 18 }, (_, i) => <path key={i} d={`M${-480 + i * 118} ${y} v${-h} l14 -20 l14 20 v${h}Z`} fill="#6f6450" />)}
    {[0.3, 0.72].map((k) => <rect key={k} {...BIG} y={y - h * k} height={18} fill="#857860" />)}
  </g>
);
export const COINS: [number, number][] = [[262, 1432], [330, 1444], [398, 1452], [466, 1456], [534, 1458]];
/** Kashem Chacha's grave: a plain earth mound with grass; coins sit at the head (left) */
export const Graveyard: React.FC<{ coins?: number; sky?: Sky }> = ({ coins = 0, sky = "night" }) => (
  <g>
    <Outdoors sky={sky} moon={[830, 330]} />
    <Tree x={70} y={1300} s={0.95} night={sky === "night"} />
    <Fence y={1330} />
    <rect {...BIG} y={1330} height={1300} fill="#27473f" /><path d="M-500 1330 H1580" stroke={INK} strokeWidth={6} />
    <path d="M190 1580 Q170 1400 420 1384 Q760 1350 960 1440 Q1080 1510 1030 1590 Q620 1650 190 1580Z" fill="#7a5a42" stroke={INK} strokeWidth={8} />
    <path d="M250 1540 Q300 1420 460 1410 M560 1400 Q760 1386 900 1450" stroke="#957055" strokeWidth={10} fill="none" strokeLinecap="round" />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${200 + i * 62} ${1588 + (i % 3) * 14} q-8 -26 -16 -34 M${200 + i * 62} ${1588 + (i % 3) * 14} q4 -30 12 -40`} stroke="#5fa56b" strokeWidth={7} fill="none" strokeLinecap="round" />)}
    <path d="M128 1590 V1350 Q128 1310 160 1310 Q192 1310 192 1350 V1590Z" fill="#cfd4dc" stroke={INK} strokeWidth={7} />
    {COINS.slice(0, coins).map((c, i) => <Coin key={i} at={c} r={28} />)}
  </g>
);
export const Mist: React.FC<{ t: number }> = ({ t }) => (
  <g fill="#dfe8ff" opacity={0.13}>
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 460 + t * 40) % 2000) - 400} cy={1420 + i * 110} rx={420} ry={46} />)}
  </g>
);

/* ---------- the bus ---------- */
export const Bus: React.FC<{ x: number; y: number; t: number; children?: React.ReactNode }> = ({ x, y, t, children }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 16) * 3})`} stroke={INK}>
    <rect x={-520} y={-620} width={1040} height={560} rx={50} fill="#e8483f" strokeWidth={9} />
    <rect x={-520} y={-250} width={1040} height={60} fill="#ffd23c" strokeWidth={6} />
    <clipPath id="busWin"><rect x={-200} y={-560} width={330} height={280} rx={18} /></clipPath>
    {[-450, 170].map((wx) => <rect key={wx} x={wx} y={-560} width={210} height={250} rx={18} fill="#bfe6f5" strokeWidth={7} />)}
    <rect x={-200} y={-560} width={330} height={280} rx={18} fill="#d9f1fa" strokeWidth={7} />
    <g clipPath="url(#busWin)">{children}</g>
    <rect x={-200} y={-560} width={330} height={280} rx={18} fill="none" strokeWidth={9} />
    <text x={0} y={-120} {...txt(70, "#fff")} strokeWidth={0}>গ্রামবাংলা পরিবহন</text>
    {[-300, 300].map((wx) => <g key={wx} transform={`translate(${wx} -50) rotate(${t * 300})`}><circle r={86} fill="#2b2a36" strokeWidth={8} /><circle r={40} fill="#c9d1da" strokeWidth={6} /><path d="M-36 0 H36 M0 -36 V36" strokeWidth={6} /></g>)}
    <rect x={490} y={-210} width={44} height={50} rx={10} fill="#fff3b0" strokeWidth={6} />
  </g>
);
