// Cover for "মায়ের হুমকি": Ma with one finger up, and a pair of scissors that has already heard the threat.
// Clean version (2026-12-25): no "অদ্ভুত", Ma in the middle, মিতু and the scissors as round portraits; the reel opens on the same picture.
// The label is the threat itself, cut short as in the reel. Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK } from "../dorji/chars";
import { Sunburst } from "../dorji/set";
import { HIND as FONT } from "../dorji/font";
import { MaKit, TalkingEyes } from "../chokh/chars";
import { HUMKI, Scissors } from "./chars";
import { MituKit } from "../babama/chars";
import { Portrait } from "../babama/Thumb";

const SH = { filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" };
const T: React.FC<{ x?: number; y: number; size: number; fill: string; children: string }> = ({ x = 540, y, size, fill, children }) => (
  <text x={x} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.16} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={SH}>{children}</text>
);

/** the cover's people, shared with the opening of the reel. `up` 0..1 raises her finger, `k` is the jolt of a hit */
export const Cast: React.FC<{ y: number; up?: number; k?: number; t?: number }> = ({ y, up = 1, k = 0, t = 0 }) => {
  const mix = (a: number, b: number) => a + (b - a) * up;
  const fx = mix(70, 142), fy = mix(-205, -400);
  return (
    <g>
      <g transform={`translate(212 ${y - k * 12}) rotate(${-k * 5}) scale(0.82)`}><Portrait id="cmitu" x={0} y={0} ring="#fff" bg="#ffd45e">
        <Char look={HUMKI.mitu} x={0} y={428 * 1.24 + 34} s={1.24} frame={30} seed={1} face="shock" gaze={1} front={<MituKit neat />} />
      </Portrait></g>
      <g transform={`translate(868 ${y - k * 12}) rotate(${k * 5}) scale(0.82)`}><Portrait id="cscis" x={0} y={0} ring="#fff" bg="#bfe6ff">
        <Scissors at={[Math.sin(t * 60) * 3, 176 - k * 22]} s={1.2} gx={-0.9} gy={0.5} walk={6} sweat />
      </Portrait></g>
      <Char look={HUMKI.ma} x={540} y={1868} s={1.6 + 0.05 * k} frame={30} seed={3} face="flat" gaze={0} pose={{ l: [-66, -200], le: [-158, -232], r: [fx, fy], re: [mix(158, 164), mix(-232, -285)] }} front={<>
        <MaKit />{[-1, 1].map((d) => <path key={d} d={`M${d * 58} -474 Q${d * 71} -462 ${d * 77} -448`} stroke="#ffd34d" strokeWidth={11.5} fill="none" />)}
        <path d="M-23 -391 H23 V-352 H-23Z" fill={HUMKI.ma.skin} />
        <TalkingEyes skin={HUMKI.ma.skin} gx={0} gy={0.1} size={1} brow={20} />
        <path d="M-24 -358 Q0 -380 24 -358" stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none" />
        {up > 0.5 && <g strokeLinecap="round"><path d={`M${fx} ${fy - 16} V${fy - 66}`} stroke={INK} strokeWidth={31} /><path d={`M${fx} ${fy - 12} V${fy - 66}`} stroke={HUMKI.ma.skin} strokeWidth={19} /></g>}
      </>} />
    </g>
  );
};

export const HumkiThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#2f9e5b" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="hshade" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#0b2a2a" stopOpacity={0.95} /><stop offset="0.3" stopColor="#0f3a38" stopOpacity={0.7} /><stop offset="0.42" stopColor="#0f3a38" stopOpacity={0} /></linearGradient>
      </defs>
      <Sunburst a="#2f9e5b" b="#45b872" frame={40} cx={380} cy={1010} />
      <rect width={1080} height={1920} fill="url(#hshade)" />
      <Cast y={880} />
      <T y={408} size={140} fill="#fff">মায়ের</T>
      <T y={664} size={214} fill="#ffd62e">হুমকি!</T>
      <g transform="rotate(-1.5 540 1556)">
        <rect x={110} y={1496} width={860} height={122} rx={34} fill="#fffaf0" stroke={INK} strokeWidth={10} style={SH} />
        <text x={540} y={1587} fontSize={92} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>আমি এসে <tspan fill="#d8222f">যদি পাই...!</tspan></text>
      </g>
    </svg>
  </AbsoluteFill>
);
