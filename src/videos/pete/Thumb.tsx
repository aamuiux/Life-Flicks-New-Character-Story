// Cover for "পেটে কে কথা বলে" (v2): one picture, the owl alone and close up, staring down at its own belly, and somebody in there looking straight back up.
// Drawn for this size, not enlarged from the reel rig. No hands; the wings are folded at the sides.
// Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";

const W = 13;
/** rows of overlapping feathers, lowest row first so each one lies over the next */
const Feathers: React.FC<{ x: number; y: number; w: number; rows: number; dx: number; dy: number; c: string[]; edge: string; o?: number }> = ({ x, y, w, rows, dx, dy, c, edge, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: rows }, (_, k) => rows - 1 - k).map((j) => Array.from({ length: Math.ceil(w / dx) + 2 }, (_, i) => {
    const X = x + (i - 1) * dx + (j % 2 ? dx / 2 : 0), Y = y + j * dy, r = dx * 0.56;
    return <path key={`${j}-${i}`} d={`M${X - r} ${Y - dy} V${Y} Q${X - r} ${Y + dy * 0.95} ${X} ${Y + dy * 1.1} Q${X + r} ${Y + dy * 0.95} ${X + r} ${Y} V${Y - dy}Z`} fill={c[(i + j) % c.length]} stroke={edge} strokeWidth={6} />;
  }))}</g>
);
const BODY = "M540 760 C880 760 1096 1050 1104 1420 C1110 1740 1000 1990 540 2000 C80 1990 -30 1740 -24 1420 C-16 1050 200 760 540 760Z";
const BELLY = "M540 1060 C790 1060 930 1230 934 1480 C938 1760 800 1960 540 1960 C280 1960 142 1760 146 1480 C150 1230 290 1060 540 1060Z";
const HEAD = "M540 590 C670 590 770 590 884 500 C900 620 958 690 956 830 C952 1010 770 1122 540 1122 C310 1122 128 1010 124 830 C122 690 180 620 196 500 C310 590 410 590 540 590Z";
const DISC = "M540 742 C572 640 690 612 790 650 C900 694 920 820 876 920 C828 1024 690 1078 540 1078 C390 1078 252 1024 204 920 C160 820 180 694 290 650 C390 612 508 640 540 742Z";

type Row = [string, number, number, string];
type Look = { rows: Row[]; bg: string[]; glow: string; shut?: boolean; many?: boolean };
const Y = "#ffe03a", DUSK = ["#120c3e", "#2a1670", "#c2476a", "#ff9a3c"];
/** main = the cover in use; 1-3 = choices offered to the user */
const LOOKS: Record<string, Look> = {
  main: { rows: [["কথা গিলে", 486, 198, "#fff"], ["ফেলেছি!", 709, 226, Y]], bg: DUSK, glow: "#ff9f45" },
  "1": { rows: [["এটা বলা", 486, 198, "#fff"], ["যাবে না!", 709, 226, Y]], bg: ["#2a0620", "#6d0f3a", "#d8324a", "#ff8a3c"], glow: "#ff8a4a", shut: true },
  "2": { rows: [["গেলা কথা", 486, 198, "#fff"], ["পেটে যায়!", 709, 212, Y]], bg: ["#04203a", "#07506e", "#12a08e", "#8fe07a"], glow: "#6fe0b0", many: true },
  "3": { rows: [["পেটে কথা", 486, 198, "#fff"], ["জমে গেছে!", 709, 196, Y]], bg: DUSK, glow: "#ff9f45", many: true, shut: true },
};
/** one swallowed word looking up */
const Peek: React.FC<{ x: number; y: number; s: number; m: number }> = ({ x, y, s, m }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="none">
    {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 66} 0)`}><ellipse rx={56} ry={60} fill="url(#pinner)" /><circle cy={-22} r={27} fill="#22092e" /><circle cx={10} cy={-34} r={10} fill="#fff" /></g>)}
    {m === 0 ? <><path d="M-76 84 Q0 108 76 84 Q66 166 0 168 Q-66 166 -76 84Z" fill="#ff4d5e" /><path d="M-56 90 Q0 108 56 90 L52 110 Q0 124 -52 110Z" fill="#fff" /></> : m === 1 ? <ellipse cy={116} rx={34} ry={42} fill="#ff4d5e" /> : <path d="M-52 96 Q0 142 52 96" stroke="#ff6a78" strokeWidth={18} fill="none" strokeLinecap="round" />}
  </g>
);

export const PeteThumb: React.FC<{ v?: string }> = ({ v = "main" }) => { const L = LOOKS[v]; return (
  <AbsoluteFill style={{ background: "#1a1150" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="pbg" x1={0} y1={0} x2={0} y2={1}>{L.bg.map((c, i) => <stop key={c} offset={[0, 0.26, 0.5, 0.75][i]} stopColor={c} />)}</linearGradient>
        <radialGradient id="pglow"><stop offset="0" stopColor="#ffd76a" /><stop offset="0.45" stopColor={L.glow} stopOpacity={0.75} /><stop offset="1" stopColor={v === "main" ? "#ff7a4a" : L.glow} stopOpacity={0} /></radialGradient>
        <linearGradient id="pbody" x1={0} y1={760} x2={0} y2={1800} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#8a55d6" /><stop offset="1" stopColor="#4b2692" /></linearGradient>
        <radialGradient id="phead" cx={540} cy={700} r={480} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#b184f2" /><stop offset="0.6" stopColor="#8a56d8" /><stop offset="1" stopColor="#6535ae" /></radialGradient>
        <radialGradient id="pdisc" cx={540} cy={800} r={400} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fffaf0" /><stop offset="0.65" stopColor="#ffe9c6" /><stop offset="1" stopColor="#f3c48e" /></radialGradient>
        <radialGradient id="pbelly" cx={540} cy={1370} r={520} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffe27a" /><stop offset="0.5" stopColor="#ffc860" /><stop offset="1" stopColor="#f09a4a" /></radialGradient>
        <radialGradient id="plit" cx={540} cy={1370} r={430} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff3a0" stopOpacity={0.95} /><stop offset="0.6" stopColor="#ffe27a" stopOpacity={0.55} /><stop offset="1" stopColor="#ffe27a" stopOpacity={0} /></radialGradient>
        <radialGradient id="pshade" cx={540} cy={1340} r={L.many ? 385 : 290} gradientUnits="userSpaceOnUse" gradientTransform="translate(0 0)"><stop offset="0" stopColor="#2a0f3c" /><stop offset="0.72" stopColor="#3a1548" /><stop offset="0.86" stopColor="#6a2a4a" stopOpacity={0.75} /><stop offset="1" stopColor="#b0562f" stopOpacity={0} /></radialGradient>
        <radialGradient id="pwhite" cx="0.45" cy="0.35" r="0.75"><stop offset="0" stopColor="#fff" /><stop offset="0.75" stopColor="#fdfdff" /><stop offset="1" stopColor="#cdd2ee" /></radialGradient>
        <radialGradient id="piris" cx="0.5" cy="0.65" r="0.62"><stop offset="0" stopColor="#ffe95a" /><stop offset="0.6" stopColor="#ffb31f" /><stop offset="1" stopColor="#e06a0c" /></radialGradient>
        <radialGradient id="pinner" cx="0.5" cy="0.5" r="0.55"><stop offset="0" stopColor="#fffde0" /><stop offset="0.7" stopColor="#fff07a" /><stop offset="1" stopColor="#ffc531" /></radialGradient>
        <linearGradient id="pbill" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#ffdf5a" /><stop offset="0.55" stopColor="#ffad26" /><stop offset="1" stopColor="#e8780f" /></linearGradient>
        <linearGradient id="pdrop" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#e6f8ff" /><stop offset="1" stopColor="#4fb4f2" /></linearGradient>
        <clipPath id="cb"><path d={BODY} /></clipPath><clipPath id="cy"><path d={BELLY} /></clipPath><clipPath id="ch"><path d={HEAD} /></clipPath>
      </defs>
      <rect width={1080} height={1920} fill="url(#pbg)" />
      {[[80, 120, 6], [250, 210, 5], [430, 90, 7], [650, 170, 5], [860, 80, 6], [1000, 230, 7], [140, 330, 4], [980, 400, 4]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#fff" />)}
      <circle cx={540} cy={960} r={760} fill="url(#pglow)" />

      <g transform="translate(82 284) scale(0.848) translate(0 44)" strokeLinejoin="round" strokeLinecap="round" stroke={INK} strokeWidth={W}>
        {/* body with folded wings */}
        <path d={BODY} fill="url(#pbody)" />
        <g clipPath="url(#cb)"><Feathers x={0} y={960} w={1080} rows={14} dx={124} dy={74} c={["#7a46c6", "#6c3ab6", "#8450d0"]} edge="#4a2590" /></g>
        <path d={BODY} fill="none" />
        {/* the belly, lit up from inside */}
        <path d={BELLY} fill="url(#pbelly)" /><g clipPath="url(#cy)" stroke="none"><g stroke="#dd8434" strokeWidth={9} fill="none" opacity={0.55}>{Array.from({ length: 9 }, (_, j) => Array.from({ length: 8 }, (_, i) => <path key={`${j}-${i}`} d={`M${150 + i * 116 + (j % 2) * 58} ${1180 + j * 88} q24 30 48 0`} />))}</g><circle cx={540} cy={1370} r={430} fill="url(#plit)" />
          {/* somebody in there */}
          <ellipse cx={540} cy={1340} rx={L.many ? 385 : 290} ry={L.many ? 340 : 262} fill="url(#pshade)" />
        </g>
        <path d={BELLY} fill="none" />
        {L.many ? <><Peek x={540} y={1216} s={0.9} m={0} /><Peek x={408} y={1412} s={0.8} m={1} /><Peek x={672} y={1412} s={0.8} m={2} /></> : <g stroke="none">
          {[-1, 1].map((d) => <g key={d} transform={`translate(${540 + d * 98} 1290)`}><ellipse rx={80} ry={86} fill="url(#pinner)" /><circle cx={0} cy={-34} r={38} fill="#22092e" /><circle cx={14} cy={-50} r={13} fill="#fff" /></g>)}
          <g transform="translate(0 -54)"><path d="M424 1468 Q540 1506 656 1468 Q640 1590 540 1592 Q440 1590 424 1468Z" fill="#ff4d5e" /><path d="M452 1476 Q540 1502 628 1476 L622 1506 Q540 1526 458 1506Z" fill="#fff" /><path d="M478 1570 Q540 1520 602 1570 Q574 1591 540 1592 Q506 1591 478 1570Z" fill="#ffa0a4" /></g>
        </g>}

        {/* head */}
        <g clipPath="url(#cb)"><path d="M100 1000 Q300 1172 540 1172 Q780 1172 980 1000 L940 900 H140Z" fill="#2c1060" opacity={0.3} stroke="none" /></g>
        <path d={HEAD} fill="url(#phead)" />
        <g clipPath="url(#ch)" stroke="none"><path d="M196 500 C226 590 250 640 300 664 L150 800 Z M884 500 C854 590 830 640 780 664 L930 800Z" fill="#5a2da0" /><path d="M236 590 Q262 640 314 652 M844 590 Q818 640 766 652" stroke="#c9a2ff" strokeWidth={14} fill="none" opacity={0.7} /></g>
        <path d={HEAD} fill="none" />
        <path d="M470 622 l35 40 l35 -40 l35 40 l35 -40" stroke="#e0c6ff" strokeWidth={15} fill="none" />
        <path d={DISC} fill="url(#pdisc)" strokeWidth={9} stroke="#7a3f2a" />
        {[-1, 1].map((d) => <ellipse key={d} cx={540 + d * 252} cy={978} rx={L.shut ? 60 : 48} ry={L.shut ? 38 : 27} fill="#ff5f5f" opacity={0.42} stroke="none" />)}

        {/* eyes: huge, rolled down to the belly */}
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${540 + d * 166} 812)`}>
            <clipPath id={`pe${d}`}><circle r={148} /></clipPath>
            <circle r={148} fill="url(#pwhite)" />
            <g clipPath={`url(#pe${d})`}>
              <circle cx={d * -22} cy={58} r={88} fill="url(#piris)" strokeWidth={10} />
              <g stroke="#b85408" strokeWidth={6} opacity={0.55}>{Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * Math.PI * 2; return <path key={i} d={`M${d * -22 + Math.cos(a) * 62} ${58 + Math.sin(a) * 62} L${d * -22 + Math.cos(a) * 80} ${58 + Math.sin(a) * 80}`} />; })}</g>
              <circle cx={d * -22} cy={66} r={50} fill="#17101a" stroke="none" /><circle cx={d * -22 + 26} cy={36} r={21} fill="#fff" stroke="none" /><circle cx={d * -22 - 24} cy={92} r={10} fill="#fff" stroke="none" opacity={0.85} />
              <path d="M-160 -160 H160 V-70 Q0 -150 -160 -70Z" fill="#9a66e2" strokeWidth={10} />
            </g>
            <circle r={148} fill="none" strokeWidth={W + 2} />
          </g>
        ))}
        {/* worried brows */}
        {[-1, 1].map((d) => <path key={d} d={`M${540 + d * 96} 622 Q${540 + d * 196} 606 ${540 + d * 292} 684`} fill="none" stroke="#3b1c70" strokeWidth={26} />)}

        {/* beak: open just a crack */}
        {L.shut ? <path d="M486 980 Q540 1046 594 980" fill="url(#pbill)" strokeWidth={11} /> : <><path d="M484 976 Q540 1000 596 976 Q588 1052 540 1060 Q492 1052 484 976Z" fill="#7c1c2e" strokeWidth={11} /><path d="M506 1034 Q540 1012 574 1034 Q562 1066 540 1070 Q518 1066 506 1034Z" fill="url(#pbill)" strokeWidth={9} /></>}
        <path d="M540 868 C594 876 618 926 610 972 C590 992 566 990 552 1008 Q540 1026 528 1008 C514 990 490 992 470 972 C462 926 486 876 540 868Z" fill="url(#pbill)" /><path d="M516 898 Q498 916 496 944" stroke="#fff6c8" strokeWidth={13} fill="none" /><path d="M520 926 v10 M560 926 v10" strokeWidth={9} />

        {/* sweat */}
        <path d="M988 690 q-44 70 0 96 q44 -26 0 -96Z" fill="url(#pdrop)" strokeWidth={10} /><path d="M90 740 q-34 56 0 78 q34 -22 0 -78Z" fill="url(#pdrop)" strokeWidth={10} />
      </g>

      {/* all outlines first, then all fills, so no row's outline covers the other row */}
      {[0, 1].map((top) => L.rows.map(([w, y, z, c]) => <text key={w + top} x={540} y={y} fontSize={z} fill={top ? c : "#0e0733"} stroke={top ? "none" : "#0e0733"} strokeWidth={40} strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={top ? undefined : { filter: "drop-shadow(0 13px 0 rgba(8,4,35,0.65))" }}>{w}</text>))}
    </svg>
  </AbsoluteFill>
); };
