// Design sheets: 1 = the cast, 2 and 3 = eight key frames in the video's own 9:16.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, P } from "../dorji/chars";
import { HIND } from "../dorji/font";
import { Card, Txt } from "../babama/Sheet";
import { Window } from "../babama/set";
import { CROWD } from "../line/chars";
import { Baba, Bhabi, CAST, Held, J, Key, Khalu, Ma, Manager, Packet, PAPERS, Person, Scissors, Scrap, Shila, Slip, Spatula, Sweat, Tin } from "./chars";
import { Almirah, BhabiRoom, Calendar, Hall, Home, Night, OpenBox, Pandal, Showcase, Table, Tray, Tv } from "./set";

const Clip: React.FC<{ h: number; children: React.ReactNode }> = ({ h, children }) => { const id = React.useId(); return <g><clipPath id={id}><path d={`M3 ${h - 98} V28 Q3 3 28 3 H308 Q333 3 333 28 V${h - 98}Z`} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g>; };
const X = 168, Y = 458, C = { x: X, y: Y, s: 0.74 };
const UP = { l: [-60, -214] as P, le: [-150, -226] as P, r: [60, -214] as P, re: [150, -226] as P };
const SHOW: { l: P; r: P; re: P } = { l: [-112, -170], r: [170, -330], re: [144, -240] };
const ROWS: [string, string, string, React.ReactNode][] = [
  ["প্যাকেট, শুরুতে", "একটা কাগজ", "#bfe6f5", <Packet at={[X - 16, 400]} s={0.47} n={1} />],
  ["চার বিয়ে পরে", "চারটা কাগজ", "#ffe3a3", <Packet at={[X - 22, 420]} s={0.47} n={4} mood={0.45} />],
  ["আট বিয়ে পরে", "এখনও কেউ খোলেনি", "#d9d2f3", <Packet at={[X - 30, 440]} s={0.47} n={8} mood={0} />],
  ["হায়দার সাহেব", "এক টাকাও খরচ নাই", "#d5efc0", <Baba {...C} s={0.72} face="happy" pose={{ l: [-66, -200], le: [-158, -232], r: [66, -200], re: [158, -232] }} />],
  ["মা", "ওইটাই দিলা?", "#ffe3a3", <Ma {...C} face="sad" pose={{ l: [-112, -170], r: [30, -272], re: [146, -230] }} />],
  ["শিলা", "গলাটা খালি", "#bfe6f5", <Shila {...C} face="smile" />],
  ["নাসিমা ভাবি", "নিজে পছন্দ করে কিনেছি", "#d5efc0", <Bhabi {...C} face="sly" pose={{ l: [-66, -200], le: [-158, -232], r: [34, -276], re: [150, -230] }} />],
  ["ম্যানেজার সাহেব", "নিজে পছন্দ করে কিনেছি", "#ffd9d2", <Manager {...C} s={0.7} face="smile" />],
  ["খালু", "বিদেশ থেকে আনিয়েছি", "#ffe3a3", <Khalu {...C} face="happy" pose={SHOW} />],
];
export const PacketSheet1: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <Txt x={540} y={92} size={64}>প্যাকেটটা খুলবেন না</Txt>
      {ROWS.map(([name, note, bg, el], i) => <Card key={i} x={24 + (i % 3) * 348} y={130 + Math.floor(i / 3) * 592} w={336} h={576} bg={bg} name={name} note={note}><Clip h={576}>{el}</Clip></Card>)}
    </svg>
  </AbsoluteFill>
);
const Big: React.FC<{ y: number; size: number; fill?: string; x?: number; children: string }> = ({ y, size, fill = "#ffe14a", x = 540, children }) => <text x={x} y={y} fontSize={size} fill={fill} textAnchor="middle" fontFamily={HIND} fontWeight={700} stroke={INK} strokeWidth={28} strokeLinejoin="round" paintOrder="stroke">{children}</text>;
const REACH: { l: P; le: P; r: P; re: P } = { l: [-150, -380], le: [-156, -270], r: [150, -380], re: [156, -270] };

const Hook: React.FC = () => (
  <g><Hall low={-240} /><Person look={CROWD[2]} x={338} y={1390} s={1.12} seed={4} face="shock" gaze={0.3} pose={REACH} /><Person look={CROWD[1]} x={742} y={1390} s={1.12} seed={6} face="shock" gaze={-0.3} pose={REACH} />
    <Bhabi x={130} y={1650} s={1.34} face="shock" gaze={0.9} mouth={0.9} pose={{ l: [-120, -380], le: [-150, -270], r: [150, -390], re: [160, -270] }} front={<Sweat n={2} />} /><Manager x={955} y={1650} s={1.34} face="shock" gaze={-0.9} mouth={0.9} pose={{ r: [110, -380], re: [150, -270], l: [-140, -390], le: [-160, -270] }} front={<Sweat n={2} />} />
    <Shila x={540} y={1560} s={1.34} face="happy" pose={{ l: [-112, -170], r: [104, -262], re: [150, -200] }} front={<Held look={CAST.shila} hand={[104, -262]}><Scissors at={[0, -40]} s={0.8} r={10} /></Held>} />
    <Packet at={[490, 1880]} s={0.9} n={8} mood={0.9} /><Big y={300} size={150} fill="#fff">প্যাকেটটা</Big><Big y={500} size={180}>খুলবেন না</Big></g>
);
const Gave: React.FC = () => (
  <g><Home /><Window x={700} y={470} w={270} h={330} curtain="#ef7f6a" /><Almirah at={[240, 1440]} s={1.14} dust />
    <Baba x={470} y={1800} s={1.5} face="happy" mouth={0.5} pose={{ l: [-66, -200], le: [-158, -232], r: [66, -200], re: [158, -232] }} /><Ma x={850} y={1840} s={1.44} face="shock" gaze={-0.7} pose={{ l: [-112, -262], le: [-150, -210], r: [112, -262], re: [150, -210] }} /><Spatula at={[660, 1800]} s={0.9} r={-72} /><g {...J} strokeWidth={10} fill="none"><path d="M596 1740 l-22 -30 M650 1716 l-4 -38 M706 1728 l20 -32" /></g></g>
);
const Lie: React.FC = () => (
  <g><BhabiRoom><Person look={CAST.uncle} x={440} y={690} s={0.98} face="sheepish" gaze={-0.8} stride={12} pose={{ l: [-70, -270], le: [-140, -220], r: [70, -270], re: [140, -220] }} /><Packet at={[428, 436]} s={0.6} n={2} mood={0.3} /></BhabiRoom>
    <Ma x={285} y={1830} s={1.5} face="sad" gaze={0.9} pose={{ l: [-112, -170], r: [20, -262], re: [150, -230] }} /><Bhabi x={770} y={1830} s={1.5} face="happy" mouth={0.6} pose={{ l: [-160, -300], le: [-150, -215], r: [26, -276], re: [150, -230] }} /></g>
);
const TwoNight: React.FC = () => (
  <g><Night /><Pandal at={[258, 1440]} c={["#e0304e", "#ffd34a"]} s={1.02}><Person look={CROWD[1]} x={0} y={0} s={0.72} face="happy" seed={3} /></Pandal><Pandal at={[822, 1440]} c={["#16a3a8", "#fff3d8"]} s={1.02}><Person look={CROWD[6]} x={0} y={0} s={0.72} face="happy" seed={5} /></Pandal>
    <Person look={CAST.uncle} x={560} y={1800} s={1.3} face="sly" gaze={0.7} stride={13} pose={UP} /><Packet at={[545, 1560]} s={0.72} n={5} mood={0.1} />
    <Person look={CROWD[0]} x={150} y={1850} s={1.16} seed={8} face="smile" gaze={-0.9} pose={{ l: [-50, -214], le: [-140, -220], r: [50, -214], re: [140, -220] }} /><Tray at={[150, 1590]} s={0.9} /></g>
);
const TvTable: React.FC = () => (
  <g><Wallpaper /><Window x={80} y={330} w={230} h={330} time="evening" curtain="#8a5ad0" /><Calendar at={[915, 560]} s={1.05} />
    <Packet at={[520, 1560]} s={1.12} n={6} mood={0} bow={false} /><g {...J}><path d="M250 1092 H830 L790 1180 L740 1140 L690 1186 L640 1140 L590 1186 L540 1140 L490 1186 L440 1140 L390 1186 L340 1140 L290 1180Z" fill="#fff" strokeWidth={9} />{[340, 440, 540, 640, 740].map((x) => <circle key={x} cx={x} cy={1124} r={9} fill="#f0609c" strokeWidth={4} />)}</g><Tv at={[545, 1116]} s={1.2} />
    <Person look={CROWD[3]} x={165} y={1850} s={1.24} seed={2} face="happy" gaze={0.9} /><Person look={CROWD[4]} x={925} y={1850} s={1.24} seed={5} face="smile" gaze={-0.9} /></g>
);
const Wallpaper: React.FC = () => <g><rect x={-60} y={-60} width={1200} height={1400} fill="#bfe0f2" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-30 + i * 136} y={-60} width={58} height={1400} fill="#aad2e9" />)}<rect x={-60} y={1240} width={1200} height={90} fill="#8a6a4a" stroke={INK} strokeWidth={8} /><rect x={-60} y={1330} width={1200} height={800} fill="#d9a46c" stroke={INK} strokeWidth={9} />{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M-60 ${1440 + i * 120} H1140`} stroke="#bd8550" strokeWidth={8} />)}</g>;
const Peel: React.FC = () => (
  <g><Hall low={-240} /><Bhabi x={185} y={1610} s={1.4} face="shock" gaze={0.8} pose={{ l: [-112, -170], r: [44, -366], re: [150, -250] }} front={<Sweat n={2} />} /><Manager x={905} y={1610} s={1.4} face="sheepish" gaze={-0.8} pose={{ l: [-112, -170], r: [26, -322], re: [146, -236] }} front={<Sweat />} /><Shila x={545} y={1560} s={1.4} face="shock" pose={{ l: [-130, -250], le: [-150, -200], r: [130, -250], re: [150, -200] }} />
    <Packet at={[520, 1800]} s={1.16} n={2} mood={1} rip />{[[150, 1740, 7, -14], [330, 1845, 6, 20], [780, 1850, 5, -8], [930, 1750, 3, 24], [555, 1865, 4, 6]].map(([x, y, i, r]) => <Scrap key={x} at={[x, y]} i={i} r={r} s={1.06} />)}<Scrap at={[215, 720]} i={2} r={-30} /><Scrap at={[890, 660]} i={2} r={24} s={0.9} /><Slip at={[545, 560]} r={-9} s={2.1} c={PAPERS[1].c}>নাসিমা</Slip><Slip at={[200, 1830]} r={14} s={0.9} c={PAPERS[7].c} /><Slip at={[915, 1835]} r={-16} s={0.9} c={PAPERS[3].c} /></g>
);
const Tears: React.FC = () => <g {...J}>{[-46, 46].map((x) => <path key={x} d={`M${x} -412 q-13 22 0 31 q13 -9 0 -31Z`} fill="#4fb3ee" strokeWidth={5} />)}</g>;
const Necklace: React.FC = () => (
  <g><Hall cloth={["#a8485a", "#94394d"]} soft /><circle cx={560} cy={1000} r={470} fill="#ffcf8a" opacity={0.32} /><Baba x={955} y={1330} s={1.08} fest face="sad" gaze={-0.9} /><Shila x={655} y={1660} s={1.8} neck="gold" face="smile" gaze={-0.9} front={<Tears />} /><Ma x={235} y={1680} s={1.76} fest face="smile" gaze={0.9} pose={{ l: [-112, -170], r: [150, -300], re: [136, -214] }} front={<Tears />} /><OpenBox at={[745, 1880]} s={0.95} /><Tin at={[345, 1835]} s={1.1} open empty /></g>
);
const Glass: React.FC = () => (
  <g><Home /><Showcase at={[540, 1500]} s={1.1} /><Ma x={250} y={1850} s={1.42} face="angry" gaze={0.9} mouth={0.5} pose={{ l: [-66, -200], le: [-158, -232], r: [140, -360], re: [150, -250] }} keys={false} front={<Held look={CAST.ma} hand={[140, -360]}><Key at={[0, -44]} s={0.9} r={180} /></Held>} /><Baba x={820} y={1850} s={1.42} face="sad" gaze={-0.6} pose={{ l: [-50, -228], le: [-140, -220], r: [50, -228], re: [140, -220] }} front={<g transform="translate(0 -236)" {...J}><ellipse rx={92} ry={24} fill="#aeb6c4" strokeWidth={8} /><path d="M-60 -4 Q-46 -62 0 -66 Q46 -62 60 -4 Q0 14 -60 -4Z" fill="#fffdf5" strokeWidth={7} /></g>} /></g>
);
const Grid: React.FC<{ frames: [string, React.FC][]; id: string }> = ({ frames, id }) => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      {frames.map(([name, F], i) => { const x = 22 + (i % 2) * 524, y = 18 + Math.floor(i / 2) * 946, k = 512 / 1080; return <g key={name}><clipPath id={`${id}${i}`}><rect x={x} y={y} width={512} height={910} rx={26} /></clipPath><g clipPath={`url(#${id}${i})`}><g transform={`translate(${x} ${y}) scale(${k}) translate(0 -110)`}><F /></g><rect x={x} y={y + 852} width={512} height={58} fill="#fffaf0" stroke={INK} strokeWidth={6} /><Txt x={x + 256} y={y + 894} size={36}>{name}</Txt></g><rect x={x} y={y} width={512} height={910} rx={26} fill="none" stroke={INK} strokeWidth={7} /></g>; })}
    </svg>
  </AbsoluteFill>
);
export const PacketSheet2: React.FC = () => <Grid id="pa" frames={[["শুরু", Hook], ["ওইটাই দিলা?", Gave], ["ভাবির মিথ্যা", Lie], ["এক রাতে দুই বিয়ে", TwoNight]]} />;
export const PacketSheet3: React.FC = () => <Grid id="pb" frames={[["টিভির টেবিল", TvTable], ["কাগজের নিচে কাগজ", Peel], ["মায়ের হার", Necklace], ["মেহমান আসলে", Glass]]} />;
