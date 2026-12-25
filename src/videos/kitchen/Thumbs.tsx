// Cover images (1080x1920). Clean version (2026-12-25): no "পর্ব ১" badge, a plain background instead of the kitchen, nobody cut by the edge.
// Text stays inside the centre 3:4 crop used by profile grids, and above the bottom button area.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Person } from "../rafi/art";
import { HIND as FONT } from "../dorji/font";
import { ANGRY, BRIDE, CLASP, FY, MIL, Tear } from "./Video";

const Line: React.FC<{ y: number; size: number; fill: string; children: string }> = ({ y, size, fill, children }) => (
  <text x={540} y={y} fontSize={size} fill={fill} stroke="#1d1226" strokeWidth={size * 0.17} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700}>{children}</text>
);
const Plain: React.FC = () => (
  <>
    <defs>
      <radialGradient id="kbg" cx={540} cy={1180} r={1150} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#4fb3ac" /><stop offset="0.45" stopColor="#2b827f" /><stop offset="1" stopColor="#0f3440" /></radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#kbg)" />
  </>
);

/** YouTube: the confrontation */
export const KitchenThumbYT: React.FC = () => (
  <AbsoluteFill style={{ background: "#14101c" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <Plain />
      <ellipse cx={540} cy={1852} rx={500} ry={36} fill="#000" opacity={0.18} />
      <g transform={`translate(540,1850) scale(1.18) translate(-545,${-FY})`}>
        <Person id="yb" x={312} y={FY} look={BRIDE} pose={CLASP} tilt={7} face={{ turn: 0.5, lookX: 0.7, lookY: 0.6, sad: 1, smile: -0.5, wet: 1, blush: 0.6, open: 0.95 }} />
        <Tear x={380} y={1196} p={0.55} len={95} />
        <Person id="ym" x={746} y={FY} look={MIL} flip lean={-5} tilt={-3}
          pose={{ armL: [[-190, -392], [-112, -304]], armR: [[190, -392], [112, -304]] }}
          face={{ ...ANGRY, sad: -1, turn: -0.4, lookX: -0.8, mouth: 0.8 }} />
      </g>
      <Line y={430} size={140} fill="#ffffff">গোসল না করেই</Line>
      <Line y={640} size={164} fill="#ffd53d">রান্নাঘরে কেন?!</Line>
    </svg>
  </AbsoluteFill>
);

/** Facebook: the question */
export const KitchenThumbFB: React.FC = () => (
  <AbsoluteFill style={{ background: "#14101c" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <Plain />
      <g transform="translate(540,800) scale(1.8) translate(-560,-950)">
        <Person id="fb" x={560} y={FY} look={BRIDE} pose={CLASP} tilt={-4} face={{ turn: 0.3, lookX: 0.4, lookY: 0.4, sad: 1, smile: -0.4, wet: 1, open: 0.95 }} />
        <Tear x={627} y={1196} p={0.5} len={95} />
        <Tear x={500} y={1202} p={0.3} len={95} />
      </g>
      <Line y={380} size={120} fill="#ffffff">স্বামীর জন্য</Line>
      <Line y={525} size={120} fill="#ffffff">রান্না করাই কি</Line>
      <Line y={715} size={190} fill="#ffd53d">অপরাধ?</Line>
    </svg>
  </AbsoluteFill>
);
