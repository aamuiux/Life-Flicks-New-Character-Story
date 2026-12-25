// Cover for "বাবার অদ্ভুত পাঁচ মিনিট": Baba, head full of shampoo, tells the phone he is already on the road; মিতু and the clock know better.
// Clean version (the user, 2026-12-25): no "অদ্ভুত", Baba alone in the middle, মিতু and the marked clock as two round pictures.
// Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK } from "../dorji/chars";
import { Sunburst } from "../dorji/set";
import { HIND as FONT } from "../dorji/font";
import { MituKit } from "../babama/chars";
import { Portrait } from "../babama/Thumb";
import { EarPhone, Fist, Foam, MarkedClock, MINUTE } from "./chars";

const SH = { filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" };
const T: React.FC<{ x?: number; y: number; size: number; fill: string; children: string }> = ({ x = 540, y, size, fill, children }) => (
  <text x={x} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.16} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={SH}>{children}</text>
);

export const MinuteThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#1f8fc4" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs><linearGradient id="mshade" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#0a1f3d" stopOpacity={0.95} /><stop offset="0.3" stopColor="#0d2b52" stopOpacity={0.7} /><stop offset="0.43" stopColor="#0d2b52" stopOpacity={0} /></linearGradient></defs>
      <Sunburst a="#1f8fc4" b="#38a8da" frame={40} cx={380} cy={1060} />
      <rect width={1080} height={1920} fill="url(#mshade)" />
      <Char look={MINUTE.baba} x={540} y={1868} s={1.6} frame={30} seed={2} face="happy" mouth={0.8} gaze={1} pose={{ l: [-66, -200], le: [-158, -232], r: [116, -392], re: [178, -262] }} front={<><Foam neat /><EarPhone at={[112, -414]} r={8} /><Fist at={[122, -388]} skin={MINUTE.baba.skin} /></>} />
      <g transform="translate(212 880) scale(0.82)"><Portrait id="pmitu" x={0} y={0} ring="#fff" bg="#ffd45e">
        <Char look={MINUTE.mitu} x={0} y={428 * 1.24 + 34} s={1.24} frame={30} seed={1} face="flat" gaze={1} front={<MituKit neat />} />
      </Portrait></g>
      <MarkedClock at={[868, 880]} s={1.86} m={5} glow={1} />
      <T y={410} size={150} fill="#fff">বাবার</T>
      <T y={632} size={206} fill="#ffd62e">পাঁচ মিনিট!</T>
      <g transform="rotate(-1.5 540 1556)">
        <rect x={90} y={1496} width={900} height={122} rx={34} fill="#fffaf0" stroke={INK} strokeWidth={10} style={SH} />
        <text x={540} y={1587} fontSize={92} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>এই তো, <tspan fill="#d8222f">রাস্তায় আছি!</tspan></text>
      </g>
    </svg>
  </AbsoluteFill>
);
