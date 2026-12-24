// Cover for "মায়ের অদ্ভুত চোখের ভাষা": a sweet smile, two huge eyes, and মিতু caught reaching for the biscuits.
// The label is the user's own line from the reel. Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK, POSES } from "../dorji/chars";
import { Sunburst } from "../dorji/set";
import { HIND as FONT } from "../dorji/font";
import { MituKit } from "../babama/chars";
import { Shoes } from "../babama/Thumb";
import { CHOKH, MaKit, SnackPlate, TalkingEyes } from "./chars";

const T: React.FC<{ x?: number; y: number; size: number; fill: string; children: string }> = ({ x = 540, y, size, fill, children }) => (
  <text x={x} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.16} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }}>{children}</text>
);

export const ChokhThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#3f7fd0" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="cshade" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#0d1436" stopOpacity={0.95} /><stop offset="0.3" stopColor="#14204e" stopOpacity={0.7} /><stop offset="0.42" stopColor="#14204e" stopOpacity={0} /></linearGradient>
      </defs>
      <Sunburst a="#1f9aa0" b="#33b0b4" frame={40} cx={430} cy={980} />
      <rect width={1080} height={1920} fill="url(#cshade)" />
      <Char look={CHOKH.ma} x={430} y={2075} s={2.55} frame={30} seed={3} face="smile" gaze={0} pose={POSES.hips} front={<><MaKit />{[-1, 1].map((d) => <path key={d} d={`M${d * 62} -472 Q${d * 71} -462 ${d * 77} -448`} stroke="#ffd34d" strokeWidth={11.5} fill="none" />)}<TalkingEyes skin={CHOKH.ma.skin} gx={0.6} gy={0.75} size={1.04} brow={13} /></>} />
      <path d="M-20 1470 H1100 V1940 H-20Z" fill="#b87040" stroke={INK} strokeWidth={11} /><path d="M-20 1506 H1100" stroke="#8a4f2c" strokeWidth={13} />
      <Char look={{ ...CHOKH.mitu, barefoot: undefined }} x={850} y={1890} s={1.36} frame={30} seed={1} face="shock" gaze={-1} pose={{ l: [-222, -392], le: [-118, -322], r: [112, -170] }} front={<><MituKit /><Shoes /></>} />
      <SnackPlate at={[355, 1420]} s={1.75} />
      <T x={300} y={447} size={150} fill="#fff">মায়ের</T>
      <g transform="translate(0 16) rotate(-3 765 380)" style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }}>
        <rect x={545} y={290} width={440} height={184} rx={36} fill="#e02f3c" stroke={INK} strokeWidth={11} /><text x={765} y={408} fontSize={126} fill="#fff" textAnchor="middle" fontFamily={FONT} fontWeight={700}>অদ্ভুত</text>
      </g>
      <T y={666} size={176} fill="#ffd62e">চোখের ভাষা</T>
      <g transform="rotate(-2 540 1560)">
        <rect x={150} y={1492} width={780} height={138} rx={34} fill="#fffaf0" stroke={INK} strokeWidth={10} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }} />
        <text x={540} y={1590} fontSize={98} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>হাত দিয়েই <tspan fill="#d8222f">দেখ?</tspan></text>
      </g>
    </svg>
  </AbsoluteFill>
);
