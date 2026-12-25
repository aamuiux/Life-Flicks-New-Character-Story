// Cover for "মায়ের চোখের ভাষা": a sweet smile, two huge eyes, and মিতু caught reaching for the biscuits.
// Clean version (2026-12-25): no "অদ্ভুত", Ma and her eyes in the middle, মিতু and the snack plate as round portraits.
// The label is the user's own line from the reel. Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK, POSES } from "../dorji/chars";
import { Sunburst } from "../dorji/set";
import { HIND as FONT } from "../dorji/font";
import { MituKit } from "../babama/chars";
import { Portrait } from "../babama/Thumb";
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
      <g transform="translate(212 880) scale(0.82)"><Portrait id="cmitu" x={0} y={0} ring="#fff" bg="#ffd45e">
        <Char look={CHOKH.mitu} x={0} y={428 * 1.24 + 34} s={1.24} frame={30} seed={1} face="shock" gaze={1} front={<MituKit neat />} />
      </Portrait></g>
      <g transform="translate(868 880) scale(0.82)"><Portrait id="cplate" x={0} y={0} ring="#fff" bg="#ffe9c7"><SnackPlate at={[0, 66]} s={1.2} /></Portrait></g>
      <Char look={CHOKH.ma} x={540} y={1880} s={1.64} frame={30} seed={3} face="smile" gaze={0} pose={POSES.hips} front={<><MaKit />{[-1, 1].map((d) => <path key={d} d={`M${d * 62} -472 Q${d * 71} -462 ${d * 77} -448`} stroke="#ffd34d" strokeWidth={11.5} fill="none" />)}<TalkingEyes skin={CHOKH.ma.skin} gx={0} gy={0.15} size={1} brow={16} /></>} />
      <T y={404} size={144} fill="#fff">মায়ের</T>
      <T y={634} size={184} fill="#ffd62e">চোখের ভাষা!</T>
      <g transform="rotate(-2 540 1560)">
        <rect x={150} y={1492} width={780} height={138} rx={34} fill="#fffaf0" stroke={INK} strokeWidth={10} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }} />
        <text x={540} y={1590} fontSize={98} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>হাত দিয়েই <tspan fill="#d8222f">দেখ?</tspan></text>
      </g>
    </svg>
  </AbsoluteFill>
);
