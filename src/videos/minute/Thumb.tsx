// Cover for "বাবার অদ্ভুত পাঁচ মিনিট": Baba, head full of shampoo, tells the phone he is already on the road; মিতু and the clock know better.
// Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK } from "../dorji/chars";
import { Sunburst } from "../dorji/set";
import { HIND as FONT } from "../dorji/font";
import { MituKit } from "../babama/chars";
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
      <g stroke={INK} strokeWidth={6} fill="#e8f8ff">{[[70, 900, 30], [120, 830, 18], [48, 1420, 36], [660, 1420, 26], [1020, 1250, 20], [640, 860, 20]].map(([x, y, r]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={r} /><path d={`M${x - r * 0.5} ${y - r * 0.1} q${r * 0.1} ${-r * 0.4} ${r * 0.5} ${-r * 0.45}`} stroke="#fff" fill="none" /></g>)}</g>
      <MarkedClock at={[872, 938]} s={1.72} m={5} glow={1} />
      <Char look={MINUTE.mitu} x={865} y={1958} s={1.45} frame={30} seed={1} face="flat" gaze={-1} pose={{ l: [-112, -170], r: [112, -170] }} front={<MituKit />} />
      <Char look={MINUTE.baba} x={365} y={1975} s={2.14} frame={30} seed={2} face="happy" mouth={0.8} gaze={1} tilt={-3} pose={{ l: [-66, -200], le: [-158, -232], r: [116, -392], re: [178, -262] }} front={<><Foam /><EarPhone at={[112, -414]} r={8} /><Fist at={[122, -388]} skin={MINUTE.baba.skin} /></>} />
      <T x={300} y={447} size={150} fill="#fff">বাবার</T>
      <g transform="translate(0 16) rotate(-3 765 380)" style={SH}>
        <rect x={545} y={290} width={440} height={184} rx={36} fill="#e02f3c" stroke={INK} strokeWidth={11} /><text x={765} y={408} fontSize={126} fill="#fff" textAnchor="middle" fontFamily={FONT} fontWeight={700}>অদ্ভুত</text>
      </g>
      <T y={690} size={196} fill="#ffd62e">পাঁচ মিনিট</T>
      <g transform="rotate(-1.5 540 1556)">
        <rect x={90} y={1496} width={900} height={122} rx={34} fill="#fffaf0" stroke={INK} strokeWidth={10} style={SH} />
        <text x={540} y={1587} fontSize={92} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>এই তো, <tspan fill="#d8222f">রাস্তায় আছি!</tspan></text>
      </g>
    </svg>
  </AbsoluteFill>
);
