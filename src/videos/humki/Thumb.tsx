// Cover for "মায়ের অদ্ভুত হুমকি": Ma with one finger up, and a pair of scissors that has already heard the threat.
// The label is the threat itself, cut short as in the reel. Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK } from "../dorji/chars";
import { Sunburst } from "../dorji/set";
import { HIND as FONT } from "../dorji/font";
import { MaKit, TalkingEyes } from "../chokh/chars";
import { HUMKI, Scissors } from "./chars";
import { Keys, Sock, Wallet } from "./props";

const SH = { filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" };
const T: React.FC<{ x?: number; y: number; size: number; fill: string; children: string }> = ({ x = 540, y, size, fill, children }) => (
  <text x={x} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.16} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={SH}>{children}</text>
);

export const HumkiThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#2f9e5b" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="hshade" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#0b2a2a" stopOpacity={0.95} /><stop offset="0.3" stopColor="#0f3a38" stopOpacity={0.7} /><stop offset="0.42" stopColor="#0f3a38" stopOpacity={0} /></linearGradient>
      </defs>
      <Sunburst a="#2f9e5b" b="#45b872" frame={40} cx={380} cy={1010} />
      <rect width={1080} height={1920} fill="url(#hshade)" />
      <Char look={HUMKI.ma} x={345} y={1990} s={2.24} frame={30} seed={3} face="flat" gaze={1} pose={{ l: [-66, -200], le: [-158, -232], r: [142, -400], re: [164, -285] }} front={<>
        <MaKit />{[-1, 1].map((d) => <path key={d} d={`M${d * 58} -474 Q${d * 71} -462 ${d * 77} -448`} stroke="#ffd34d" strokeWidth={11.5} fill="none" />)}
        <path d="M-23 -391 H23 V-352 H-23Z" fill={HUMKI.ma.skin} />
        <TalkingEyes skin={HUMKI.ma.skin} gx={0.95} gy={0.35} size={1} brow={20} />
        <path d="M-24 -358 Q0 -380 24 -358" stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none" />
        <g strokeLinecap="round"><path d="M142 -416 V-466" stroke={INK} strokeWidth={31} /><path d="M142 -412 V-466" stroke={HUMKI.ma.skin} strokeWidth={19} /></g>
      </>} />
      <path d="M-20 1470 H1100 V1940 H-20Z" fill="#b87040" stroke={INK} strokeWidth={11} /><path d="M-20 1506 H1100" stroke="#8a4f2c" strokeWidth={13} />
      <Scissors at={[900, 1484]} s={1.5} gx={-0.9} gy={-0.6} walk={6} sweat />
      <Wallet at={[250, 1785]} s={1.35} r={-8} />
      <Keys at={[545, 1770]} s={1.25} r={12} />
      <Sock at={[835, 1782]} s={1.25} r={14} />
      <T x={300} y={447} size={150} fill="#fff">মায়ের</T>
      <g transform="translate(0 16) rotate(-3 765 380)" style={SH}>
        <rect x={545} y={290} width={440} height={184} rx={36} fill="#e02f3c" stroke={INK} strokeWidth={11} /><text x={765} y={408} fontSize={126} fill="#fff" textAnchor="middle" fontFamily={FONT} fontWeight={700}>অদ্ভুত</text>
      </g>
      <T y={712} size={210} fill="#ffd62e">হুমকি</T>
      <g transform="rotate(-1.5 540 1556)">
        <rect x={110} y={1496} width={860} height={122} rx={34} fill="#fffaf0" stroke={INK} strokeWidth={10} style={SH} />
        <text x={540} y={1587} fontSize={92} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>আমি এসে <tspan fill="#d8222f">যদি পাই...!</tspan></text>
      </g>
    </svg>
  </AbsoluteFill>
);
