// Cover images (1080x1920). Text stays inside the centre 3:4 crop used by profile grids, and above the bottom button area.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Person } from "../rafi/art";
import { Kitchen } from "./set";
import { ANGRY, BRIDE, CLASP, COOK, FY, MIL, Tear } from "./Video";

const FONT = "Nirmala UI, Noto Sans Bengali, sans-serif";
const Line: React.FC<{ y: number; size: number; fill: string; children: string }> = ({ y, size, fill, children }) => (
  <text x={540} y={y} fontSize={size} fill={fill} stroke="#1d1226" strokeWidth={size * 0.2} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={800}>{children}</text>
);
const Badge: React.FC<{ x: number; y: number; label: string }> = ({ x, y, label }) => (
  <g transform={`translate(${x},${y}) rotate(-6)`}>
    <rect x={-120} y={-52} width={240} height={104} rx={52} fill="#e0243c" stroke="#1d1226" strokeWidth={8} />
    <text x={0} y={22} fontSize={64} fill="#fff" textAnchor="middle" fontFamily={FONT} fontWeight={800}>{label}</text>
  </g>
);
const Shade: React.FC = () => (
  <>
    <defs>
      <linearGradient id="tt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12081e" stopOpacity={0.85} /><stop offset="1" stopColor="#12081e" stopOpacity={0} /></linearGradient>
      <linearGradient id="tb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#12081e" stopOpacity={0.7} /><stop offset="1" stopColor="#12081e" stopOpacity={0} /></linearGradient>
    </defs>
    <rect width={1080} height={760} fill="url(#tt)" />
    <rect y={1400} width={1080} height={520} fill="url(#tb)" />
  </>
);

/** YouTube: the confrontation */
export const KitchenThumbYT: React.FC = () => (
  <AbsoluteFill style={{ background: "#14101c" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <g transform="translate(540,1070) scale(1.32) translate(-545,-1180)">
        <Kitchen t={2} glow={1.2} />
        <Person id="yb" x={330} y={FY} look={BRIDE} pose={CLASP} tilt={7} face={{ turn: 0.5, lookX: 0.7, lookY: 0.6, sad: 1, smile: -0.5, wet: 1, blush: 0.6, open: 0.95 }} />
        <Tear x={380} y={1196} p={0.55} len={95} />
        <Person id="ym" x={790} y={FY} look={MIL} flip lean={-5} tilt={-3}
          pose={{ armL: [[-190, -450], [-290, -520]], armR: [[190, -392], [112, -304]] }}
          face={{ ...ANGRY, sad: -1, turn: -0.4, lookX: -0.8, mouth: 0.8 }} />
      </g>
      <Shade />
      <Line y={330} size={118} fill="#ffffff">গোসল না করেই</Line>
      <Line y={470} size={118} fill="#ffd53d">রান্নাঘরে কেন?!</Line>
      <Badge x={880} y={610} label="পর্ব ১" />
    </svg>
  </AbsoluteFill>
);

/** Facebook: the question */
export const KitchenThumbFB: React.FC = () => (
  <AbsoluteFill style={{ background: "#14101c" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <g transform="translate(540,1090) scale(2.0) translate(-560,-1200)">
        <g style={{ filter: "blur(10px)" }}><Kitchen t={2} glow={0.9} /></g>
        <Person id="fb" x={560} y={FY} look={BRIDE} pose={COOK} tilt={-4} face={{ turn: 0.3, lookX: 0.4, lookY: 0.4, sad: 1, smile: -0.4, wet: 1, open: 0.95 }} />
        <Tear x={627} y={1196} p={0.5} len={95} />
        <Tear x={500} y={1202} p={0.3} len={95} />
      </g>
      <rect width={1080} height={1920} fill="rgba(60,80,150,0.1)" />
      <Shade />
      <Line y={300} size={128} fill="#ffffff">স্বামীর জন্য</Line>
      <Line y={450} size={128} fill="#ffffff">রান্না করাই কি</Line>
      <Line y={610} size={170} fill="#ffd53d">অপরাধ?</Line>
      <Badge x={880} y={830} label="পর্ব ১" />
    </svg>
  </AbsoluteFill>
);
