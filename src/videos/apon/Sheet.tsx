// Design sheets for approval: 1 = the animals, 2 and 3 = eight key frames in the video's own 9:16.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK, Look, LOOKS } from "../dorji/chars";
import { HIND } from "../dorji/font";
import { Card, Txt } from "../babama/Sheet";
import { Animal, AnimalProps, FoxShadow, J } from "./chars";
import { BackDoor, BigLamp, BrickCart, Bricks, Broom, Bundle, CellBg, Sky, SweetPot, Yard } from "./set";

const Clip: React.FC<{ h: number; children: React.ReactNode }> = ({ h, children }) => { const id = React.useId(); return <g><clipPath id={id}><path d={`M3 ${h - 98} V28 Q3 3 28 3 H308 Q333 3 333 28 V${h - 98}Z`} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g>; };
type Item = { name: string; note: string; bg: string; over?: React.ReactNode } & Omit<AnimalProps, "x" | "y" | "over"> & { x?: number };
const CAST: Item[] = [
  { kind: "fox", name: "শেয়াল", note: "সবার “আপন”", bg: "#ffe3a3", s: 0.8, x: 150, face: "sly", gaze: 0.5, l: [-60, -200], r: [70, -200], front: <SweetPot at={[4, -180]} s={0.8} /> },
  { kind: "fox", name: "আসল শেয়াল", note: "রোগা, ক্ষুধার্ত", bg: "#d9d2f3", s: 0.8, x: 150, face: "sad", shawl: false },
  { kind: "goat", name: "ছাগল", note: "“কে বলেছে?”", bg: "#d5efc0", s: 0.78, face: "angry", mouth: 0.7, r: [150, -290], l: [-110, -170] },
  { kind: "hen", name: "মুরগি", note: "চট করে রেগে যায়", bg: "#bfe6f5", s: 0.8, face: "angry", mouth: 0.6, l: [-170, -110], r: [170, -110] },
  { kind: "duck", name: "হাঁস", note: "নিজের হাঁটা নিয়ে লজ্জা", bg: "#ffd9d2", s: 0.84, face: "sad", gazeY: 0.9 },
  { kind: "chick", name: "মুরগির ছানা", note: "ফুটোর বন্ধু", bg: "#d5efc0", s: 1.15, face: "happy", mouth: 0.7, l: [-130, -170], r: [130, -170] },
  { kind: "duckling", name: "হাঁসের ছানা", note: "ফাঁদটা তারই বুদ্ধি", bg: "#bfe6f5", s: 1.15, face: "smile", gaze: -0.7, gazeY: -0.3 },
  { kind: "rabbit", name: "খরগোশ", note: "“নাটক করছে!”", bg: "#ffe3a3", s: 0.72, face: "flat", gaze: 0.8 },
  { kind: "titir", name: "তিতির আর কোয়েল", note: "কানে তুলা দেওয়া পাশের ঘর", bg: "#ffd9d2", s: 0.62, x: 106, face: "flat", gaze: -0.8, cotton: true, over: <Animal kind="quail" x={250} y={466} s={0.6} face="shock" mouth={0.8} seed={4} /> },
];
export const AponSheet1: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <Txt x={540} y={92} size={64}>আপন ভেবে বললাম</Txt>
      {CAST.map(({ name, note, bg, over, ...p }, i) => <Card key={i} x={24 + (i % 3) * 348} y={130 + Math.floor(i / 3) * 592} w={336} h={576} bg={bg} name={name} note={note}><Clip h={576}><ellipse cx={168} cy={470} rx={128} ry={16} fill={INK} opacity={0.16} /><Animal x={168} y={466} seed={i} {...p} />{over}</Clip></Card>)}
    </svg>
  </AbsoluteFill>
);

const Big: React.FC<{ y: number; size: number; fill?: string; x?: number; children: string }> = ({ y, size, fill = "#ffe14a", x = 540, children }) => <text x={x} y={y} fontSize={size} fill={fill} textAnchor="middle" fontFamily={HIND} fontWeight={700} stroke={INK} strokeWidth={26} strokeLinejoin="round" paintOrder="stroke">{children}</text>;

const Hook: React.FC = () => (
  <Yard time="night" walls="brick" lit={[false, true, false, false, true, false]} bottom={<>
    <path d="M-20 1700 H1100 V2000 H-20Z" fill="#1a1f4e" /><FoxShadow x={540} y={1700} s={1.5} />
    <Big y={250} size={134} fill="#fff">আপন ভেবে</Big><Big y={440} size={186}>বললাম</Big></>} />
);
const Before: React.FC = () => (
  <Yard time="day" lamp={false} top={<BigLamp x={540} y={1168} s={0.9} />} bottom={<>
    <Animal kind="fox" x={880} y={1850} s={0.8} shawl={false} face="shock" mouth={0.7} gaze={-1} lean={14} stride={26} frame={10} l={[-150, -330]} r={[150, -330]} />
    <Animal kind="titir" x={90} y={1610} s={0.6} face="angry" mouth={0.7} gaze={1} seed={1} /><Animal kind="rabbit" x={300} y={1610} s={0.62} face="angry" mouth={0.7} gaze={1} r={[150, -330]} seed={2} /><Animal kind="goat" x={530} y={1640} s={0.72} face="angry" mouth={0.8} gaze={1} r={[160, -330]} seed={3} />
    <Animal kind="quail" x={90} y={1840} s={0.66} face="angry" mouth={0.7} gaze={1} seed={6} /><Animal kind="hen" x={290} y={1870} s={0.74} face="angry" mouth={0.8} gaze={1} l={[-190, -230]} r={[190, -260]} seed={4} /><Animal kind="duck" x={560} y={1890} s={0.74} face="angry" mouth={0.8} gaze={1} l={[-180, -230]} r={[180, -260]} seed={5} /></>} />
);
const Whisper: React.FC = () => (
  <g><CellBg hut={1} wall={false} /><Animal kind="hen" x={290} y={1760} s={1.6} face="angry" gaze={0.9} seed={2} l={[-176, -120]} /><Animal kind="fox" x={800} y={1790} s={1.62} face="sly" gaze={-0.9} tilt={-9} lean={-5} over="l" l={[-112, -290]} r={[84, -190]} front={<SweetPot at={[80, -150]} s={0.72} />} /><Big y={270} size={128}>ভাঙা হাঁড়ি!</Big></g>
);
const Building: React.FC = () => (
  <Yard time="dusk" walls="brick" bottom={<><BrickCart at={[330, 1810]} s={1.25} /><Animal kind="fox" x={800} y={1880} s={1.08} face="happy" lean={-8} stride={20} frame={12} l={[-140, -160]} r={[-110, -170]} /></>} middle={<><Animal kind="hen" x={180} y={1600} s={0.6} face="angry" gaze={-1} /><Animal kind="duck" x={540} y={1600} s={0.6} face="angry" gaze={1} /></>} top={<Animal kind="goat" x={540} y={1066} s={0.62} face="sad" gaze={1} />} />
);
const Ask: React.FC = () => (
  <g><CellBg time="dusk" hut={3} /><Bricks x={-60} y={1180} w={1200} h={900} k={1.25} />
    <Animal kind="goat" x={540} y={1250} s={1.5} face="angry" mouth={0.9} l={[-150, -90]} r={[160, -330]} front={null} />
    <Bricks x={-60} y={1180} w={1200} h={560} k={1.25} /><rect x={-300} y={1740} width={1700} height={500} fill="#c39a86" /><path d="M-300 1740 H1400" stroke={INK} strokeWidth={9} />
    <Animal kind="hen" x={190} y={1850} s={1.06} face="flat" gaze={-1} tilt={-6} /><Animal kind="rabbit" x={545} y={1870} s={0.98} face="flat" gaze={-1} l={[-20, -200]} r={[30, -180]} /><Animal kind="duck" x={890} y={1850} s={1.06} face="flat" gaze={1} tilt={6} />
    <Big y={250} size={150}>কে বলেছে?</Big></g>
);
const Hole: React.FC = () => (
  <g><Sky time="day" h={760} /><rect x={-300} y={750} width={1700} height={1400} fill="#cfe08a" /><path d="M-300 750 H1400" stroke={INK} strokeWidth={9} />
    <Bricks x={394} y={480} w={292} h={1190} k={1.1} /><path d="M458 1670 V1500 Q540 1330 622 1500 V1670Z" fill="#8fbf6a" {...J} strokeWidth={10} /><path d="M464 1664 V1500 Q500 1424 536 1418 Q500 1470 500 1664Z" fill="#7d3d28" stroke="none" />
    <Animal kind="chick" x={206} y={1760} s={1.72} face="shock" mouth={0.6} gaze={1} seed={1} r={[112, -120]} /><Animal kind="duckling" x={874} y={1760} s={1.72} face="shock" mouth={0.6} gaze={-1} seed={2} l={[-112, -120]} />
    <Big y={230} size={104}>“আপন ভেবে</Big><Big y={370} size={104}>বলেছে!”</Big></g>
);
const Trap: React.FC = () => (
  <g><Sky time="night" h={620} /><Animal kind="goat" x={790} y={796} s={1.12} face="happy" /><Bricks x={-60} y={520} w={1200} h={860} k={1.25} c="#8a5468" line="#643a50" /><rect x={-300} y={1380} width={1700} height={900} fill="#48618c" /><path d="M-300 1380 H1400" stroke={INK} strokeWidth={9} />
    <BackDoor at={[830, 1384]} s={1.7} />
    <g {...J}><path d="M660 1000 l-46 -30 M650 1130 h-60 M1000 1000 l46 -30" stroke="#ffe14a" strokeWidth={14} /></g>
    <Animal kind="fox" x={440} y={1590} s={1.5} face="shock" mouth={0.8} gaze={0.9} l={[-150, -380]} r={[150, -380]} />
    <Animal kind="hen" x={170} y={1860} s={1.22} face="sly" gaze={0.9} seed={3} /><Animal kind="duck" x={890} y={1870} s={1.22} face="angry" gaze={-0.9} seed={4} l={[-150, -230]} front={<Broom at={[-152, -250]} s={1.1} r={8} />} />
    <Big x={400} y={300} size={170}>ধড়াম!</Big></g>
);
const bro = (l: Look): Look => l;
const Life: React.FC = () => (
  <g><defs><radialGradient id="lf"><stop offset="0" stopColor="#8f78d8" /><stop offset="1" stopColor="#41307e" /></radialGradient></defs><rect x={-100} y={-100} width={1300} height={2200} fill="url(#lf)" />
    <FoxShadow x={780} y={1010} s={1.95} fill="#241a55" eyes={false} />
    <rect x={-100} y={1560} width={1300} height={600} fill="#5f4aa6" /><path d="M-100 1560 H1200" stroke={INK} strokeWidth={9} />
    <Bricks x={440} y={1290} w={150} h={300} k={1} /><Char look={bro(LOOKS.extra1)} x={215} y={1780} s={1.7} frame={30} seed={1} face="shock" gaze={1} />
    <Char look={bro(LOOKS.cust1)} x={790} y={1800} s={1.75} frame={30} seed={2} face="sly" gaze={-1} tilt={-6} pose={{ l: [-112, -372], le: [-160, -262], r: [112, -170] }} />
    <Big y={260} size={116} fill="#fff">“চলেন, ওর</Big><Big y={410} size={116}>সামনে বলি!”</Big></g>
);
const Grid: React.FC<{ frames: [string, React.FC][]; id: string }> = ({ frames, id }) => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      {frames.map(([name, F], i) => { const x = 22 + (i % 2) * 524, y = 18 + Math.floor(i / 2) * 946, k = 512 / 1080; return <g key={name}><clipPath id={`${id}${i}`}><rect x={x} y={y} width={512} height={910} rx={26} /></clipPath><g clipPath={`url(#${id}${i})`}><g transform={`translate(${x} ${y}) scale(${k})`}><F /></g><rect x={x} y={y + 852 + 0} width={512} height={58} fill="#fffaf0" stroke={INK} strokeWidth={6} /><Txt x={x + 256} y={y + 894} size={36}>{name}</Txt></g><rect x={x} y={y} width={512} height={910} rx={26} fill="none" stroke={INK} strokeWidth={7} /></g>; })}
    </svg>
  </AbsoluteFill>
);
const Up: React.FC<{ children: React.ReactNode }> = ({ children }) => <g transform="translate(0 -100)">{children}</g>;
export const AponSheet2: React.FC = () => <Grid id="ap" frames={[["শুরু", Hook], ["আগে সবাই এক ছিল", () => <Up><Before /></Up>], ["কানকথা", () => <Up><Whisper /></Up>], ["ইট আনে শেয়াল নিজেই", () => <Up><Building /></Up>]]} />;
export const AponSheet3: React.FC = () => <Grid id="aq" frames={[["যে প্রশ্ন করে", () => <Up><Ask /></Up>], ["দেয়ালের ফুটো", () => <Up><Hole /></Up>], ["ফাঁদ", () => <Up><Trap /></Up>], ["আমাদের জীবনে", () => <Up><Life /></Up>]]} />;
