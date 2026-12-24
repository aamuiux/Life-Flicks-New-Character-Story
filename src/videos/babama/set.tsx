// The house in "বাবা-মায়ের অদ্ভুত ঝগড়া": rooms and the bigger props. Wall/floor line at y = FLOOR.
import React from "react";
import { INK } from "../dorji/chars";
import { Floor, FLOOR } from "../dorji/set";
import { HIND } from "../dorji/font";
import { Lid, Star } from "./chars";

const J = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type XY = { x: number; y: number; s?: number };
const at = ({ x, y, s = 1 }: XY) => `translate(${x} ${y}) scale(${s})`;
export type Time = "dawn" | "day" | "evening" | "night";
const SKY: Record<Time, [string, string]> = { dawn: ["#ffc6a0", "#ffe9b8"], day: ["#8fd6f5", "#d9f3fb"], evening: ["#f58a5a", "#ffd08a"], night: ["#1c2656", "#34427c"] };

export const Window: React.FC<XY & { w?: number; h?: number; time?: Time; curtain?: string; children?: React.ReactNode }> = ({ x, y, w = 300, h = 340, time = "day", curtain = "#ef7f6a", children }) => (
  <g transform={`translate(${x} ${y})`} {...J}>
    <clipPath id={`w${x}${y}`}><rect width={w} height={h} /></clipPath>
    <rect width={w} height={h} fill={SKY[time][0]} strokeWidth={14} />
    <g clipPath={`url(#w${x}${y})`}>
      <rect y={h * 0.55} width={w} height={h * 0.45} fill={SKY[time][1]} stroke="none" />
      {time === "night" ? <circle cx={w * 0.7} cy={h * 0.25} r={32} fill="#fff3c0" strokeWidth={5} /> : <circle cx={w * 0.7} cy={h * (time === "day" ? 0.24 : 0.56)} r={38} fill="#ffe27a" strokeWidth={5} />}
      <path d={`M-20 ${h} V${h * 0.8} Q${w * 0.2} ${h * 0.62} ${w * 0.45} ${h * 0.8} T${w + 30} ${h * 0.78} V${h}Z`} fill={time === "night" ? "#28406a" : "#6cbf6a"} strokeWidth={6} />
      {children}
    </g>
    <path d={`M${w / 2} 0 V${h} M0 ${h * 0.5} H${w}`} strokeWidth={8} opacity={children ? 0 : 1} />
    <rect width={w} height={h} fill="none" strokeWidth={14} /><rect x={-24} y={h} width={w + 48} height={26} rx={6} fill="#fff" strokeWidth={7} />
    {[0, 1].map((d) => <path key={d} transform={d ? `translate(${w} 0) scale(-1 1)` : undefined} d={`M-34 -26 H${w * 0.24} Q${w * 0.2} ${h * 0.5} -6 ${h + 14} H-40Z`} fill={curtain} strokeWidth={7} />)}
    <path d={`M-56 -26 H${w + 56}`} strokeWidth={18} /><path d={`M-56 -26 H${w + 56}`} stroke="#c98a4a" strokeWidth={8} />
  </g>
);

export const Wall: React.FC<{ fill: string; low: string; dots?: string; floor?: [string, string] }> = ({ fill, low, dots, floor = ["#efe0c4", "#d8c19b"] }) => (
  <g>
    <rect x={-400} y={-500} width={1880} height={FLOOR + 500} fill={fill} />
    {dots && Array.from({ length: 63 }, (_, i) => <circle key={i} cx={-180 + (i % 9) * 180 + (Math.floor(i / 9) % 2) * 90} cy={-60 + Math.floor(i / 9) * 160} r={9} fill={dots} />)}
    <rect x={-400} y={1090} width={1880} height={FLOOR - 1090} fill={low} /><path d="M-400 1090 H1480" stroke={INK} strokeWidth={6} />
    <Floor fill={floor[0]} grid={floor[1]} />
  </g>
);

/** wedding photo: the two of them already looking away from each other */
const Wedding: React.FC<XY> = (p) => (
  <g transform={at(p)} {...J}>
    <rect x={-100} y={-120} width={200} height={240} rx={8} fill="#c98a4a" strokeWidth={8} /><rect x={-78} y={-98} width={156} height={196} fill="#ffe9c4" strokeWidth={6} />
    <path d="M-72 98 V40 Q-38 10 -4 40 V98Z" fill="#fff" strokeWidth={5} /><path d="M4 98 V44 Q38 6 72 44 V98Z" fill="#e8434f" strokeWidth={5} />
    <circle cx={-38} cy={-6} r={32} fill="#c98b55" strokeWidth={5} /><path d="M-72 -12 Q-38 -66 -4 -12 Q-38 -30 -72 -12Z" fill="#fff" strokeWidth={5} />
    <circle cx={38} cy={-2} r={31} fill="#d89f68" strokeWidth={5} /><path d="M2 30 Q0 -56 38 -52 Q76 -56 74 30 Q66 -22 38 -24 Q10 -22 2 30Z" fill="#e8434f" strokeWidth={5} />
    <path d="M-56 -4 h.1 M-40 -4 h.1 M42 0 h.1 M58 0 h.1" strokeWidth={9} /><path d="M-56 14 q9 -7 18 0 M40 16 q9 -7 18 0" strokeWidth={4} fill="none" />
  </g>
);

export const Living: React.FC<{ time?: Time; frame: number; fan?: boolean }> = ({ time = "day", frame, fan = true }) => (
  <g>
    <Wall fill="#9fd9cb" low="#7cc4b4" dots="#b3e4d8" />
    <Window x={730} y={560} time={time} />
    <Wedding x={250} y={730} s={1.15} />
    {fan && <Fan x={540} y={250} frame={frame} />}
  </g>
);

export const Fan: React.FC<XY & { frame: number }> = ({ frame, ...p }) => (
  <g transform={at(p)} {...J}>
    <path d="M0 -700 V-20" strokeWidth={14} />
    {[0, 1, 2].map((i) => { const a = Math.cos(frame * 0.33 + (i * Math.PI * 2) / 3); return <path key={i} d={`M0 0 L${a * 300} ${-12 + Math.abs(a) * 4} L${a * 300} ${16} L0 14Z`} fill="#e8d9b8" strokeWidth={6} />; })}
    <ellipse rx={58} ry={28} fill="#c98a4a" strokeWidth={7} />
  </g>
);

export const Flame: React.FC<XY & { frame: number; k?: number }> = ({ x, y, s = 1, k = 1, frame }) => {
  const f = (i: number) => Math.sin(frame * 0.32 + i * 2) * 12;
  const tongue = (w: number, h: number, i: number) => `M${-w} 0 Q${-w * 1.25 + f(i)} ${-h * 0.45} ${-w * 0.45} ${-h * 0.62} Q${-w * 0.3} ${-h * 0.4} ${-w * 0.12} ${-h * 0.5} Q${f(i + 1)} ${-h * 0.8} ${f(i + 2) * 1.4} ${-h} Q${w * 0.55} ${-h * 0.72} ${w * 0.48} ${-h * 0.42} Q${w * 0.72} ${-h * 0.5} ${w * 0.7} ${-h * 0.66} Q${w * 1.3 + f(i)} ${-h * 0.3} ${w} 0Z`;
  return <g transform={`translate(${x} ${y}) scale(${s} ${s * k})`} strokeLinejoin="round"><path d={tongue(92, 250, 0)} fill="#f0502e" stroke={INK} strokeWidth={7} /><path d={tongue(62, 170, 1)} fill="#ffa22e" /><path d={tongue(34, 100, 2)} fill="#ffe46b" /></g>;
};

export const Stove: React.FC<XY & { frame: number; k?: number; pan?: boolean }> = ({ frame, k = 0.35, pan, ...p }) => (
  <g transform={at(p)} {...J}>
    <Flame x={0} y={-36} s={0.8} k={k} frame={frame} />
    <path d="M-130 0 H130 V-30 H-130Z" fill="#5b5f6e" strokeWidth={7} /><path d="M-70 -30 h140 v-14 h-140Z" fill="#33333f" strokeWidth={6} /><circle cx={-86} cy={-14} r={9} fill="#e8434f" strokeWidth={4} /><circle cx={86} cy={-14} r={9} fill="#e8434f" strokeWidth={4} />
    {pan && <g><path d="M-86 -140 H86 L74 -64 Q0 -48 -74 -64Z" fill="#c9ced8" strokeWidth={8} /><path d="M-86 -128 h-34 M86 -128 h34" strokeWidth={14} /></g>}
  </g>
);

export const Kitchen: React.FC<{ time?: Time; frame: number; lids?: boolean; stove?: number }> = ({ time = "day", frame, lids = true, stove = 0.35 }) => (
  <g>
    <Wall fill="#ffdf9a" low="#fff4da" floor={["#d9e6e2", "#b4c9c3"]} />
    {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${-400 + i * 75} 860 V1330`} stroke="#e8c98a" strokeWidth={4} />)}
    <path d="M-400 940 H1480 M-400 1015 H1480" stroke="#e8c98a" strokeWidth={4} />
    <Window x={70} y={420} w={260} h={290} time={time} curtain="#6fbf8f" />
    {[600, 800].map((y, r) => (
      <g key={y}>
        <path d={`M440 ${y} H1200`} stroke={INK} strokeWidth={30} /><path d={`M440 ${y} H1200`} stroke="#b0763f" strokeWidth={17} />
        {lids && [0, 1, 2, 3, 4].map((i) => <Lid key={i} at={[520 + i * 150, y - 24]} s={0.92 + ((i + r) % 2) * 0.14} />)}
      </g>
    ))}
    <rect x={-400} y={1130} width={1880} height={270} fill="#c98a55" stroke={INK} strokeWidth={8} /><rect x={-400} y={1108} width={1880} height={36} fill="#f4efe4" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 7 }, (_, i) => <g key={i}><path d={`M${-120 + i * 240} 1146 V1400`} stroke={INK} strokeWidth={6} /><circle cx={-80 + i * 240} cy={1240} r={10} fill="#ffd23c" stroke={INK} strokeWidth={5} /></g>)}
    <Stove x={860} y={1108} frame={frame} k={stove} pan />
  </g>
);

/** the bed from its foot end; `skew` pulls one corner of the sheet up; `lying` is drawn between pillow and blanket */
export const Bedroom: React.FC<{ time?: Time; skew?: number; blanket?: number; lying?: React.ReactNode; bird?: React.ReactNode }> = ({ time = "day", skew = 0, blanket, lying, bird }) => (
  <g>
    <Wall fill="#cdbdf0" low="#b09be0" dots="#dacdf6" />
    <Window x={690} y={400} w={330} h={360} time={time} curtain="#ffb74a">{bird}</Window>
    <g {...J}>
      <path d="M150 1300 V880 Q540 760 930 880 V1300Z" fill="#a8683a" strokeWidth={9} /><path d="M200 1280 V920 Q540 816 880 920 V1280Z" fill="#c98a4a" strokeWidth={6} />
      <path d="M130 1480 V1690 M950 1480 V1690" strokeWidth={48} /><path d="M130 1480 V1690 M950 1480 V1690" stroke="#a8683a" strokeWidth={32} />
      <path d="M200 1170 H880 L990 1420 H90Z" fill="#fdf6e6" strokeWidth={8} /><path d="M90 1420 H990 V1560 H90Z" fill="#a8683a" strokeWidth={9} />
      <path d={`M196 1168 H884 L994 1420 V${1530} L994 ${1530 + skew * 16} L86 ${1530 - skew * 84} V1420Z`} fill="#7fd0e8" strokeWidth={8} />
      <path d={`M90 1420 H990 M330 1172 L262 ${1526 - skew * 80} M540 1172 V${1528 - skew * 60} M750 1172 L818 1528`} stroke="#fff" strokeWidth={13} fill="none" />
      <path d="M340 1100 Q540 1060 740 1100 Q776 1180 740 1240 Q540 1270 340 1240 Q304 1180 340 1100Z" fill="#fff" strokeWidth={8} />
    </g>
    {lying}
    {blanket !== undefined && <g {...J} transform={`translate(0 ${blanket})`}><path d="M170 1330 Q540 1240 910 1330 L1010 1570 Q540 1620 70 1570Z" fill="#ff8fb3" strokeWidth={9} /><path d="M160 1356 Q540 1270 920 1356" stroke="#fff" strokeWidth={22} fill="none" /><path d="M330 1420 h.1 M540 1400 h.1 M750 1420 h.1 M260 1510 h.1 M440 1500 h.1 M640 1500 h.1 M820 1510 h.1" stroke="#ffd45e" strokeWidth={34} /></g>}
  </g>
);

/** an alarm clock nobody needs: a spider has moved in */
export const Alarm: React.FC<XY & { r?: number }> = ({ r = 0, ...p }) => (
  <g transform={`${at(p)} rotate(${r})`} {...J}>
    <path d="M-44 62 L-62 90 M44 62 L62 90" strokeWidth={16} /><circle cx={-48} cy={-66} r={26} fill="#ffd23c" strokeWidth={7} /><circle cx={48} cy={-66} r={26} fill="#ffd23c" strokeWidth={7} />
    <circle r={78} fill="#e8434f" strokeWidth={9} /><circle r={56} fill="#fff" strokeWidth={6} /><path d="M0 0 V-34 M0 0 L24 14" strokeWidth={9} />
    <g stroke="#8a8794" strokeWidth={4} fill="none"><path d="M-78 -30 L-150 60 M-60 40 L-150 60 M-20 74 L-150 60 M-92 -8 Q-88 20 -62 58 M-114 16 Q-104 36 -92 60" /></g>
    <circle cx={-128} cy={92} r={13} fill="#3a3540" strokeWidth={3} /><path d="M-128 60 V80" strokeWidth={3} />
  </g>
);

/** wooden stairs seen from below; small muddy prints lead down to a pair of sandals */
export const Stairs: React.FC = () => {
  const n = 8, y = (i: number) => 1620 - i * 98, w = (i: number) => 420 - i * 21;
  return (
    <g>
      <Wall fill="#ffc9a3" low="#f0a981" dots="#ffd8bb" floor={["#e6d3b0", "#c9b083"]} />
      <Wedding x={960} y={520} s={0.8} />
      <g {...J}>
        <path d={`M${540 - w(0)} 1620 L${540 - w(n)} ${y(n)} V640 H${540 + w(n)} V${y(n)} L${540 + w(0)} 1620Z`} fill="#8a5a36" strokeWidth={8} />
        {Array.from({ length: n }, (_, i) => n - 1 - i).map((i) => <g key={i}><rect x={540 - w(i)} y={y(i) - 98} width={w(i) * 2} height={98} fill="#b87a48" strokeWidth={7} /><path d={`M${540 - w(i + 1)} ${y(i) - 98} H${540 + w(i + 1)} L${540 + w(i) + 8} ${y(i) - 62} H${540 - w(i) - 8}Z`} fill="#e0a468" strokeWidth={7} /></g>)}
        {Array.from({ length: n }, (_, i) => { const k = 1 - i * 0.055, x = 540 + (i % 2 ? 46 : -46) * k; return <g key={i} transform={`translate(${x} ${y(i) - 80}) scale(${k})`} fill="#5f3a1c" strokeWidth={0} stroke="none"><ellipse rx={36} ry={13} /><ellipse cx={0} cy={18} rx={20} ry={8} /><circle cx={-42} cy={-12} r={7} /><circle cx={44} cy={10} r={6} /></g>; })}
      </g>
    </g>
  );
};

/** front door of the flat; `open` 0..1 swings it; `outside` is seen through it */
export const FrontDoor: React.FC<{ open: number; outside?: React.ReactNode; time?: Time; wall?: [string, string, string] }> = ({ open, outside, time = "evening", wall = ["#9fd9cb", "#7cc4b4", "#b3e4d8"] }) => (
  <g>
    <Wall fill={wall[0]} low={wall[1]} dots={wall[2]} />
    <clipPath id="fdoor"><rect x={420} y={640} width={500} height={960} /></clipPath>
    <rect x={384} y={604} width={572} height={1000} fill="#a8683a" stroke={INK} strokeWidth={9} /><rect x={420} y={640} width={500} height={960} fill={SKY[time][0]} stroke={INK} strokeWidth={7} />
    <g clipPath="url(#fdoor)"><rect x={420} y={1180} width={500} height={420} fill={SKY[time][1]} /><circle cx={820} cy={840} r={56} fill="#ffe27a" stroke={INK} strokeWidth={6} /><path d="M400 1330 Q520 1230 660 1320 T940 1290 V1610 H400Z" fill="#7a9a5a" stroke={INK} strokeWidth={7} /><rect x={420} y={1480} width={500} height={130} fill="#d8c19b" stroke={INK} strokeWidth={6} />{outside}</g>
    <g {...J}><path d={`M920 640 L${420 + 500 * open * 0.86} ${640 - 40 * open} V${1600 + 50 * open} L920 1600Z`} fill="#c98a4a" strokeWidth={9} />
      {open < 0.5 && <g><rect x={480} y={710} width={380} height={330} fill="#b87a48" strokeWidth={6} /><rect x={480} y={1110} width={380} height={400} fill="#b87a48" strokeWidth={6} /><circle cx={466} cy={1080} r={20} fill="#ffd23c" strokeWidth={6} /></g>}
      <rect x={306} y={980} width={50} height={78} rx={8} fill="#fff" strokeWidth={6} /><circle cx={331} cy={1018} r={13} fill="#e8434f" strokeWidth={4} /></g>
  </g>
);

export const Clock: React.FC<XY & { h: number; m: number }> = ({ h, m, ...p }) => (
  <g transform={at(p)} {...J}><circle r={92} fill="#e8434f" strokeWidth={9} /><circle r={70} fill="#fff" strokeWidth={6} />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -60 V-50" strokeWidth={7} />)}<path transform={`rotate(${h * 30 + m / 2})`} d="M0 6 V-32" strokeWidth={12} /><path transform={`rotate(${m * 6})`} d="M0 8 V-50" strokeWidth={8} /></g>
);

/** brass mortar with ginger; `hit` 0..1 is how far the pestle is lifted */
export const Mortar: React.FC<XY & { lift?: number }> = ({ lift = 0, ...p }) => (
  <g transform={at(p)} {...J}>
    <g transform={`translate(0 ${-lift * 70}) rotate(8)`}><rect x={-16} y={-250} width={32} height={210} rx={14} fill="#e0a92e" strokeWidth={7} /><circle cy={-256} r={24} fill="#ffd23c" strokeWidth={7} /></g>
    <path d="M-84 -96 H84 Q74 -20 40 0 H-40 Q-74 -20 -84 -96Z" fill="#e8b53a" strokeWidth={8} /><path d="M-60 0 H60 L70 24 H-70Z" fill="#c98f22" strokeWidth={7} /><path d="M-70 -74 Q-60 -34 -40 -16" stroke="#fff3b8" strokeWidth={9} fill="none" />
  </g>
);
export const Ginger: React.FC<XY & { r?: number }> = ({ r = 0, ...p }) => (
  <g transform={`${at(p)} rotate(${r})`} {...J}><path d="M-64 6 Q-80 -26 -48 -30 Q-34 -62 -8 -34 Q20 -46 30 -24 Q62 -50 74 -18 Q82 10 50 14 Q40 40 12 24 Q-14 44 -30 20 Q-52 34 -64 6Z" fill="#dcae6a" strokeWidth={7} /><path d="M-40 -14 q10 8 4 20 M-4 -20 q10 10 2 26 M36 -16 q8 8 0 18" strokeWidth={4} fill="none" /></g>
);

export const Table: React.FC<{ y: number; x?: number; w?: number; cloth?: string }> = ({ y, x = 540, w = 1000, cloth }) => (
  <g {...J}><path d={`M${x - w / 2 + 60} ${y + 40} V${y + 400} M${x + w / 2 - 60} ${y + 40} V${y + 400}`} strokeWidth={44} /><path d={`M${x - w / 2 + 60} ${y + 40} V${y + 400} M${x + w / 2 - 60} ${y + 40} V${y + 400}`} stroke="#a8683a" strokeWidth={28} /><rect x={x - w / 2} y={y} width={w} height={48} rx={10} fill="#c98a4a" strokeWidth={9} />{cloth && <path d={`M${x - w / 2 + 90} ${y} H${x + w / 2 - 90} V${y + 110} ${Array.from({ length: 8 }, (_, i) => `q${-(w - 180) / 16} 40 ${-(w - 180) / 8} 0`).join(" ")}Z`} fill={cloth} strokeWidth={8} />}</g>
);

/** lap and feet of someone sitting, drawn over a Char that is cut at the hips; same x, y, s as the Char */
export const Lap: React.FC<XY & { w: number; cloth: string; hem?: string; feet: string }> = ({ w, cloth, hem, feet, ...p }) => (
  <g transform={at(p)} {...J}>
    {[-1, 1].map((d) => <ellipse key={d} cx={d * 40} cy={44} rx={32} ry={16} fill={feet} strokeWidth={7} />)}
    <path d={`M${-w + 6} -78 L${-w + 14} 34 Q0 48 ${w - 14} 34 L${w - 6} -78Z`} fill={cloth} strokeWidth={7} />
    <path d={`M${-w} -122 Q0 -148 ${w} -122 Q${w + 34} -92 ${w + 14} -58 Q${w * 0.5} -44 0 -60 Q${-w * 0.5} -44 ${-w - 14} -58 Q${-w - 34} -92 ${-w} -122Z`} fill={cloth} strokeWidth={7} />
    {hem ? <path d={`M${-w + 18} 22 Q0 36 ${w - 18} 22`} stroke={hem} strokeWidth={16} fill="none" /> : <path d="M0 -56 V40" strokeWidth={6} />}
  </g>
);

export const TV: React.FC<{ children: React.ReactNode; live: number }> = ({ children, live }) => (
  <g {...J}>
    <rect x={-400} y={-500} width={1880} height={2900} fill="#f7b84b" stroke="none" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-300 + i * 200} -500 V2400`} stroke="#f9c56b" strokeWidth={90} />)}
    <path d="M540 420 L330 150 M540 420 L760 130" strokeWidth={20} /><circle cx={330} cy={150} r={22} fill="#e8434f" strokeWidth={6} /><circle cx={760} cy={130} r={22} fill="#e8434f" strokeWidth={6} />
    <path d="M270 1420 L200 1600 M810 1420 L880 1600" strokeWidth={44} /><rect x={10} y={390} width={1060} height={1050} rx={90} fill="#8a4a2c" strokeWidth={12} />
    <clipPath id="tvs"><rect x={60} y={440} width={960} height={860} rx={90} /></clipPath>
    <g clipPath="url(#tvs)">{children}<path d="M60 440 H420 L60 960Z" fill="#fff" opacity={0.13} stroke="none" /></g>
    <rect x={60} y={440} width={960} height={860} rx={90} fill="none" strokeWidth={12} />
    {[0, 1, 2].map((i) => <circle key={i} cx={760 + i * 96} cy={1370} r={28} fill="#ffd23c" strokeWidth={7} />)}
    <path d="M120 1350 H520 M120 1390 H520" strokeWidth={10} />
    <g opacity={live}><rect x={110} y={490} width={230} height={86} rx={16} fill="#e02f3c" strokeWidth={7} /><circle cx={154} cy={533} r={15} fill="#fff" stroke="none" /><text x={246} y={555} fontSize={62} fontWeight={700} fill="#fff" stroke="none" textAnchor="middle" fontFamily={HIND}>লাইভ</text></g>
  </g>
);

export const Bill: React.FC<XY & { len: number }> = ({ len, ...p }) => (
  <g transform={at(p)} {...J}>
    <path d={`M-110 0 H110 V${len} l-22 22 l-22 -22 l-22 22 l-22 -22 l-22 22 l-22 -22 l-22 22 l-22 -22 l-22 22 l-22 -22Z`} fill="#fffdf2" strokeWidth={7} />
    <text y={56} textAnchor="middle" fontSize={44} fontWeight={700} fill="#c61f2c" stroke="none" fontFamily={HIND}>বিদ্যুৎ বিল</text>
    {Array.from({ length: Math.max(0, Math.floor((len - 90) / 44)) }, (_, i) => <path key={i} d={`M-84 ${96 + i * 44} H${-10 + (i % 3) * 14} M40 ${96 + i * 44} H86`} stroke={i % 4 === 3 ? "#c61f2c" : "#8a8794"} strokeWidth={9} />)}
  </g>
);

export const Confetti: React.FC<{ t: number }> = ({ t }) => (
  <g>{Array.from({ length: 60 }, (_, i) => { const u = (i * 0.618) % 1, v = (i * 0.382 + (i % 7) * 0.143 + t * (0.3 + (i % 5) * 0.03)) % 1; return <rect key={i} x={-14} y={-9} width={28} height={18} fill={["#ff4f7b", "#2fb5a4", "#6d7fe0", "#fff", "#68b95a"][i % 5]} stroke={INK} strokeWidth={4} transform={`translate(${-60 + u * 1200 + Math.sin(t * 3 + i) * 30} ${-200 + v * 2150}) rotate(${t * 200 + i * 50})`} />; })}</g>
);

/** cartoon impact: a jagged burst with stars flying out; q 0..1 */
export const Impact: React.FC<XY & { q: number }> = ({ x, y, s = 1, q }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...J}>
    <path transform={`scale(${0.7 + Math.min(1, q * 5) * 0.4}) rotate(${q * 20})`} d={Array.from({ length: 28 }, (_, i) => { const a = (i * Math.PI) / 14, r = i % 2 ? 150 : 270 + (i % 4) * 24; return `${i ? "L" : "M"}${Math.cos(a) * r} ${Math.sin(a) * r}`; }).join(" ") + "Z"} fill="#fff" strokeWidth={9} />
    {Array.from({ length: 9 }, (_, i) => { const a = i * 0.7 + 0.3, r = 200 + q * 420; return <Star key={i} at={[Math.cos(a) * r, Math.sin(a) * r]} s={1.7 - q * 0.7} r={q * 300 + i * 30} />; })}
  </g>
);

export const Curtain: React.FC<{ bulge: number }> = ({ bulge }) => (
  <g {...J}>
    <path d={`M330 480 H850 Q${870 + bulge * 60} 1100 850 1600 q-30 26 -60 0 t-60 0 t-60 0 t-70 0 t-70 0 t-60 0 t-60 0 t-50 0 Q${316 - bulge * 60} 1100 330 480Z`} fill="#e56b82" strokeWidth={9} />
    {[400, 480, 700, 780].map((x) => <path key={x} d={`M${x} 500 Q${x + (x < 590 ? -1 : 1) * bulge * 50} 1080 ${x} 1590`} strokeWidth={6} opacity={0.5} fill="none" />)}
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={390 + (i % 4) * 130 + (Math.floor(i / 4) % 2) * 40} cy={640 + Math.floor(i / 4) * 330} r={20} fill="#ffd45e" strokeWidth={5} />)}
    <path d="M280 470 H900" strokeWidth={30} /><path d="M280 470 H900" stroke="#c98a4a" strokeWidth={16} />
  </g>
);

export const Foam: React.FC<XY & { frame: number }> = ({ frame, ...p }) => (
  <g transform={at(p)} {...J}>{[[-150, 0, 40], [-96, -26, 48], [-36, -10, 44], [26, -30, 50], [88, -12, 44], [142, 2, 36]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y + Math.sin(frame / 14 + i) * 5} r={r} fill="#fff" strokeWidth={6} />)}{[0, 1, 2, 3, 4].map((i) => { const q = (frame / 150 + i / 5) % 1; return <circle key={i} cx={-160 + i * 80 + Math.sin(q * 6 + i) * 20} cy={-40 - q * 330} r={13 + (i % 3) * 7} fill="#e6f8ff" opacity={(1 - q) * 0.95} strokeWidth={4} />; })}</g>
);
