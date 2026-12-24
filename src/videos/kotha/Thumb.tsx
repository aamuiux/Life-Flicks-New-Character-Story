// Cover for "মায়ের ভয়ংকর একটা কথা আছে": Ma has said the one sentence, and wide-eyed মিতু already sees the first slide of the day.
// Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK, POSES } from "../dorji/chars";
import { Sunburst } from "../dorji/set";
import { HIND as FONT } from "../dorji/font";
import { MituKit } from "../babama/chars";
import { MaKit } from "../chokh/chars";
import { KOTHA, Slide } from "./chars";
import { CrowSlide } from "./Sheet";

const SH = { filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" };
const T: React.FC<{ x?: number; y: number; size: number; fill: string; children: string }> = ({ x = 540, y, size, fill, children }) => (
  <text x={x} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.16} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={SH}>{children}</text>
);

/** big frightened eyes, looking up at the slide */
const WideEyes = (
  <g transform="translate(0 -430)" stroke={INK}>
    {[-42, 42].map((x) => <g key={x}><circle cx={x} r={35} fill="#fff" strokeWidth={7} /><circle cx={x + 11} cy={-8} r={14} fill={INK} stroke="none" /><circle cx={x + 16} cy={-13} r={5} fill="#fff" stroke="none" /></g>)}
  </g>
);

export const KothaThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#6a3fb0" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs><linearGradient id="kshade" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#1c0f3d" stopOpacity={0.95} /><stop offset="0.3" stopColor="#2a1758" stopOpacity={0.7} /><stop offset="0.43" stopColor="#2a1758" stopOpacity={0} /></linearGradient></defs>
      <Sunburst a="#6a3fb0" b="#7f53c6" frame={40} cx={360} cy={1100} />
      <rect width={1080} height={1920} fill="url(#kshade)" />
      <g fill="#fffdf5" stroke={INK} strokeWidth={8}><circle cx={540} cy={905} r={17} /><circle cx={588} cy={862} r={26} /></g>
      <Slide at={[832, 884]} s={1.12} r={3} n="১">{CrowSlide}</Slide>
      <Char look={KOTHA.ma} x={826} y={1985} s={1.62} frame={30} seed={3} face="glare" mouth={0.7} gaze={-1} tilt={-4} pose={POSES.hips} front={<MaKit />} />
      <Char look={KOTHA.mitu} x={345} y={1985} s={2.08} frame={30} seed={1} face="shock" tilt={0} pose={{ l: [-140, -300], le: [-134, -220], r: [140, -300], re: [134, -220] }} front={<><MituKit />{WideEyes}</>} />
      <T x={300} y={447} size={150} fill="#fff">মায়ের</T>
      <g transform="translate(0 16) rotate(-3 765 380)" style={SH}>
        <rect x={545} y={290} width={440} height={184} rx={36} fill="#e02f3c" stroke={INK} strokeWidth={11} /><text x={765} y={420} fontSize={122} fill="#fff" textAnchor="middle" fontFamily={FONT} fontWeight={700}>ভয়ংকর</text>
      </g>
      <T y={650} size={140} fill="#ffd62e">একটা কথা আছে</T>
      <g transform="rotate(-1.5 540 1556)">
        <rect x={70} y={1496} width={940} height={122} rx={34} fill="#fffaf0" stroke={INK} strokeWidth={10} style={SH} />
        <text x={540} y={1585} fontSize={90} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>ভালো নামে <tspan fill="#d8222f">ডাকছে!</tspan></text>
      </g>
    </svg>
  </AbsoluteFill>
);
