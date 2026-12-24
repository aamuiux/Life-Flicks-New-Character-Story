// Cover images (1080x1920) for the sandal story. Text sits in the centre crop and above the bottom button area.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Person, Pose } from "../rafi/art";
import { ANGRY, BRIDE, FY, MIL, Tear } from "../kitchen/Video";
import { Home, Sandal } from "./set";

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
const HOLD: Pose = { armL: [[-132, -378], [-136, -280]], armR: [[150, -420], [150, -400]] };

/** YouTube: the confrontation over the sandal */
export const SandalThumbYT: React.FC = () => (
  <AbsoluteFill style={{ background: "#14101c" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <g transform="translate(540,1070) scale(1.32) translate(-600,-1180)">
        <Home t={2} glow={1.2} />
        <Person id="yb" x={400} y={FY} look={BRIDE} pose={HOLD} tilt={7} face={{ turn: 0.5, lookX: 0.7, lookY: 0.6, sad: 1, smile: -0.5, wet: 1, blush: 0.6, open: 0.95 }} />
        <Sandal x={550} y={FY - 392} s={0.95} rot={8} fresh />
        <Tear x={452} y={1196} p={0.55} len={95} />
        <Person id="ym" x={820} y={FY} look={MIL} flip lean={-5} tilt={-3}
          pose={{ armL: [[-190, -450], [-290, -520]], armR: [[190, -392], [112, -304]] }}
          face={{ ...ANGRY, sad: -1, turn: -0.4, lookX: -0.8, mouth: 0.8 }} />
      </g>
      <Shade />
      <Line y={330} size={92} fill="#ffffff">দেড়শ টাকার স্যান্ডেল</Line>
      <Line y={460} size={118} fill="#ffd53d">কেনাও অপরাধ?!</Line>
      <Badge x={880} y={610} label="পর্ব ২" />
    </svg>
  </AbsoluteFill>
);

/** Facebook: the question, close on her */
export const SandalThumbFB: React.FC = () => (
  <AbsoluteFill style={{ background: "#14101c" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <g transform="translate(540,1090) scale(2.0) translate(-560,-1200)">
        <g style={{ filter: "blur(10px)" }}><Home t={2} glow={0.9} sandals={false} /></g>
        <Person id="fb" x={560} y={FY} look={BRIDE} pose={{ armL: [[-150, -380], [-100, -410]], armR: [[104, -372], [24, -312]] }} tilt={-4} face={{ turn: 0.3, lookX: 0.4, lookY: 0.4, sad: 1, smile: -0.4, wet: 1, open: 0.95 }} />
        <Sandal x={460} y={FY - 404} s={0.9} rot={-12} torn />
        <Tear x={627} y={1196} p={0.5} len={95} />
        <Tear x={500} y={1202} p={0.3} len={95} />
      </g>
      <rect width={1080} height={1920} fill="rgba(60,80,150,0.1)" />
      <Shade />
      <Line y={300} size={100} fill="#ffffff">নিজের জন্য একটা</Line>
      <Line y={430} size={100} fill="#ffffff">স্যান্ডেল কিনলেই</Line>
      <Line y={610} size={160} fill="#ffd53d">এত কথা?</Line>
      <Badge x={880} y={830} label="পর্ব ২" />
    </svg>
  </AbsoluteFill>
);
