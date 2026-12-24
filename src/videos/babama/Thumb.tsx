// Cover for "বাবা-মায়ের অদ্ভুত ঝগড়া": both parents glare across, মিতু is stuck in the middle.
// The label "সব দোষ আমার!!!" is the user's choice. Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK } from "../dorji/chars";
import { Sunburst } from "../dorji/set";
import { HIND as FONT } from "../dorji/font";
import { BABAMA, Cup, Khunti, MaKit, MituKit, NoseGlasses } from "./chars";

const T: React.FC<{ x?: number; y: number; size: number; fill: string; children: string }> = ({ x = 540, y, size, fill, children }) => (
  <text x={x} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.16} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }}>{children}</text>
);

/** closed pink shoes with a strap, in character units (only on the cover: the sandals' toes looked odd this big) */
export const Shoes: React.FC = () => (
  <g stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 34} 0) scale(${d} 1)`}>
      <path d="M-23 -34 H20 Q22 -24 36 -16 Q44 -10 40 2 H-26 Q-28 -18 -23 -34Z" fill="#ff5f93" /><path d="M-28 0 H42" strokeWidth={15} /><path d="M-26 0 H40" stroke="#fff" strokeWidth={6} />
    </g>)}
  </g>
);

const Ma: React.FC<{ look: typeof BABAMA.ma }> = ({ look }) => (
  <Char look={look} x={225} y={1770} s={1.66} frame={30} seed={3} face="glare" gaze={1} pose={{ l: [-66, -200], le: [-158, -232], r: [126, -430], re: [176, -290] }} front={<><MaKit /><Khunti at={[138, -446]} r={2} s={1.05} /></>} />
);

export const BabaMaThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#e8412f" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="mared" x1={0} y1={0} x2={0} y2={1}><stop offset="0.12" stopColor="#e23a2c" /><stop offset="0.5" stopColor="#e5674a" /><stop offset="0.95" stopColor="#d89f68" /></linearGradient>
        <linearGradient id="bshade" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#2a0a1c" stopOpacity={0.96} /><stop offset="0.3" stopColor="#4a1028" stopOpacity={0.78} /><stop offset="0.43" stopColor="#4a1028" stopOpacity={0} /></linearGradient>
        <clipPath id="bhalf"><path d="M575 -20 L520 1940 H1100 V-20Z" /></clipPath>
      </defs>
      <Sunburst a="#4a45b0" b="#5b56c4" frame={40} cx={150} cy={1200} />
      <g clipPath="url(#bhalf)"><Sunburst a="#ffb52e" b="#ffc75a" frame={40} cx={930} cy={1200} /></g>
      <rect width={1080} height={1920} fill="url(#bshade)" />
      {/* steam out of her ears */}
      {[[78, 838, -1], [366, 838, 1]].map(([x, y, d]) => <g key={x} transform={`translate(${x} ${y}) scale(${d * 0.85} 0.85) rotate(24)`} stroke={INK} strokeWidth={8} strokeLinejoin="round"><path d="M-14 40 Q-52 34 -46 2 Q-56 -40 -14 -44 Q8 -84 44 -58 Q84 -52 74 -14 Q82 24 44 26 Q18 48 -14 40Z" fill="#fff" /></g>)}
      <Ma look={BABAMA.ma} />
      <clipPath id="maface"><ellipse cx={0} cy={-428} rx={107} ry={101} /></clipPath>
      <g transform="translate(225 1770) scale(1.66)"><g clipPath="url(#maface)" opacity={0.999}><g transform="scale(0.6024) translate(-225 -1770)"><Ma look={{ ...BABAMA.ma, skin: "url(#mared)" }} /></g></g></g>
      <Char look={BABAMA.baba} x={872} y={1770} s={1.62} frame={30} seed={2} face="glare" gaze={-1} mouth={0.8} pose={{ l: [-138, -424], le: [-172, -290], r: [66, -200], re: [158, -232] }} front={<><NoseGlasses /><Cup at={[-146, -452]} s={1.15} steam /></>} />
      <Char look={{ ...BABAMA.mitu, barefoot: undefined }} x={540} y={1830} s={1.3} frame={30} seed={1} face="shock" gaze={0} pose={{ l: [-122, -424], le: [-168, -300], r: [122, -424], re: [168, -300] }} front={<><MituKit /><Shoes /></>} />
      <T y={412} size={124} fill="#fff">বাবা-মায়ের</T>
      <g transform="rotate(-5 270 560)" style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }}>
        <rect x={65} y={468} width={400} height={184} rx={36} fill="#e02f3c" stroke={INK} strokeWidth={11} /><text x={265} y={594} fontSize={128} fill="#fff" textAnchor="middle" fontFamily={FONT} fontWeight={700}>অদ্ভুত</text>
      </g>
      <T x={765} y={632} size={190} fill="#ffd62e">ঝগড়া!</T>
      <g transform="rotate(-2 540 1560)">
        <rect x={205} y={1490} width={670} height={136} rx={34} fill="#fffaf0" stroke={INK} strokeWidth={10} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }} />
        <text x={540} y={1586} fontSize={92} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>সব দোষ <tspan fill="#d8222f">আমার!!!</tspan></text>
      </g>
    </svg>
  </AbsoluteFill>
);
