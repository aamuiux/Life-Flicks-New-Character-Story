// Things only this story needs; the yard, huts, walls and lamps come from ../apon/set.
import React from "react";
import { INK, P } from "../dorji/chars";
import { Eyes, J } from "../apon/chars";
import { Bricks, Sky } from "../apon/set";

/** the yard gate: two leaves, ground at y = 0, about 300 wide; open 0..1 */
export const Gate: React.FC<{ at: P; s?: number; open?: number; night?: boolean; through?: React.ReactNode }> = ({ at, s = 1, open = 0, night, through }) => (
  <g transform={`translate(${at[0]} ${at[1]}) scale(${s})`} {...J}>
    <path d="M-176 0 V-430 Q0 -560 176 -430 V0Z" fill={night ? "#a9647a" : "#e08a62"} strokeWidth={10} /><path d="M-140 0 V-404 Q0 -510 140 -404 V0Z" fill={night ? "#101a40" : "#7fb86a"} strokeWidth={8} />
    {open > 0 && <path d="M-60 0 Q-76 -120 -24 -180 Q40 -130 24 0Z M40 0 Q30 -90 84 -140 Q120 -80 112 0Z" fill={night ? "#1f2f66" : "#4fae5b"} stroke="none" />}
    {through && <><clipPath id="mojag"><path d="M-136 0 V-402 Q0 -506 136 -402 V0Z" /></clipPath><g clipPath="url(#mojag)">{through}</g></>}
    {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1) translate(140 0) skewY(${open * 12}) scale(${1 - open * 0.68} 1) translate(-140 0)`}><path d="M2 0 V-470 Q80 -454 140 -404 V0Z" fill={night ? "#7d5140" : "#a8683a"} strokeWidth={9} /><path d="M48 0 V-460 M94 0 V-436" strokeWidth={5} opacity={0.55} /><path d="M6 -90 H136 M6 -330 H136" stroke={night ? "#5a382c" : "#7a4a28"} strokeWidth={18} /><circle cx={26} cy={-210} r={13} fill="#ffd034" strokeWidth={7} /></g>)}
  </g>
);
/** the sun with cotton in both ears */
export const CottonSun: React.FC<{ at: P; s?: number; turn?: number; cotton?: [number, number] }> = ({ at, s = 1, turn = 0, cotton = [1, 1] }) => (
  <g transform={`translate(${at[0]} ${at[1]}) scale(${s})`} {...J}>
    <g transform={`rotate(${turn})`}>{Array.from({ length: 14 }, (_, i) => ![3, 4, 10, 11].includes(i) && <path key={i} d="M-26 -218 L0 -296 L26 -218Z" transform={`rotate(${(i * 360) / 14})`} fill="#ff9a2e" strokeWidth={8} />)}</g>
    <circle r={206} fill="#ffe14a" strokeWidth={11} />
    {[-1, 1].map((d) => <g key={d}><path d={`M${d * 190} -56 q${d * 72} -8 ${d * 66} 56 q${d * -8} 54 ${d * -72} 46Z`} fill="#ffcf3a" strokeWidth={9} /><path transform={`translate(${d * 250} 0) scale(${cotton[d < 0 ? 0 : 1]}) translate(${d * -250} 0)`} d={`M${d * 200} -34 q${d * 20} -46 ${d * 58} -22 q${d * 52} -4 ${d * 38} 40 q${d * 14} 44 ${d * -36} 44 q${d * -40} 24 ${d * -58} -14 q${d * -20} -24 ${d * -2} -48Z`} fill="#fff" strokeWidth={9} /></g>)}
    {[-1, 1].map((d) => <circle key={d} cx={d * 130} cy={56} r={28} fill="#ff8a5a" opacity={0.6} stroke="none" />)}
    <Eyes face="flat" gap={70} r={42} y={-26} gaze={0.9} gazeY={0} blink={false} lid="#f2b632" /><path d="M-40 92 Q0 66 40 92" fill="none" strokeWidth={12} />
  </g>
);
/** a standing mirror; children are drawn inside it with their feet near y = 0 */
export const Mirror: React.FC<{ at: P; s?: number; children?: React.ReactNode }> = ({ at, s = 1, children }) => (
  <g transform={`translate(${at[0]} ${at[1]}) scale(${s})`} {...J}>
    <path d="M-150 30 L-176 90 M150 30 L176 90" strokeWidth={26} /><path d="M-184 -20 V-470 Q-184 -700 0 -700 Q184 -700 184 -470 V-20 Q184 40 0 40 Q-184 40 -184 -20Z" fill="#c98a4a" strokeWidth={10} />
    <clipPath id="mojam"><path d="M-150 -24 V-466 Q-150 -664 0 -664 Q150 -664 150 -466 V-24 Q150 8 0 8 Q-150 8 -150 -24Z" /></clipPath>
    <g clipPath="url(#mojam)"><rect x={-200} y={-720} width={400} height={800} fill="#a9c4ee" stroke="none" />{children}<path d="M-130 -360 L30 -640 M-120 -250 L90 -610" stroke="#fff" strokeWidth={20} opacity={0.45} /></g>
    <path d="M-150 -24 V-466 Q-150 -664 0 -664 Q150 -664 150 -466 V-24 Q150 8 0 8 Q-150 8 -150 -24Z" fill="none" strokeWidth={8} stroke={INK} />
  </g>
);
/** the home yard: brick wall, the gate in it */
export const Home: React.FC<{ time?: "day" | "dusk" | "night"; open?: number; gx?: number; gs?: number; wall?: number; through?: React.ReactNode }> = ({ time = "day", open = 0, gx = 800, gs = 1, wall = 760, through }) => {
  const n = time === "night";
  return <g><Sky time={time} h={wall + 60} /><Bricks x={-60} y={wall} w={1200} h={520} k={1.25} c={n ? "#8a5468" : undefined} line={n ? "#643a50" : undefined} />{n && <rect x={-75} y={wall - 25} width={1230} height={40} rx={9} fill="#a9647a" {...J} strokeWidth={9} />}<Gate at={[gx, 1284]} s={gs} open={open} night={n} through={through} /><rect x={-300} y={1280} width={1700} height={900} fill={n ? "#48618c" : time === "dusk" ? "#c39a86" : "#cfe08a"} /><path d="M-300 1280 H1400" stroke={INK} strokeWidth={9} /></g>;
};
