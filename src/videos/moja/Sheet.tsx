// Design sheets: 1 = the animals, 2 and 3 = eight key frames in the video's own 9:16.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK, LOOKS } from "../dorji/chars";
import { Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import { Card, Txt } from "../babama/Sheet";
import { Animal, J } from "../apon/chars";
import { Bricks, CellBg, Lamp, Sky } from "../apon/set";
import { Porcupine, QuillShadow, Quill, Rooster, Stuck, Tortoise } from "./chars";
import { CottonSun, Gate, Mirror } from "./set";

/* where the quills sit on each of them */
export const InRabbit: React.FC<{ n?: number }> = ({ n = 5 }) => <>{([[[-92, -236], -62], [[98, -214], 66], [[-104, -140], -84], [[104, -128], 88], [[-64, -276], -38]] as [[number, number], number][]).slice(0, n).map(([at, r], i) => <Stuck key={i} at={at} r={r} L={104} />)}</>;
export const InRooster: React.FC<{ n?: number }> = ({ n = 5 }) => <>{([[[-112, -244], -58], [[108, -252], 50], [[-126, -170], -82], [[128, -160], 80], [[-90, -290], -40]] as [[number, number], number][]).slice(0, n).map(([at, r], i) => <Stuck key={i} at={at} r={r} L={110} />)}</>;
export const InTortoise: React.FC<{ n?: number }> = ({ n = 5 }) => <>{([[[-124, -284], -46], [[124, -284], 46], [[-152, -206], -76], [[152, -206], 76], [[-88, -326], -26]] as [[number, number], number][]).slice(0, n).map(([at, r], i) => <Stuck key={i} at={at} r={r} L={108} />)}</>;

const Clip: React.FC<{ h: number; children: React.ReactNode }> = ({ h, children }) => { const id = React.useId(); return <g><clipPath id={id}><path d={`M3 ${h - 98} V28 Q3 3 28 3 H308 Q333 3 333 28 V${h - 98}Z`} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g>; };
const X = 168, Y = 462;
const CAST: [string, string, string, React.ReactNode][] = [
  ["সজারু", "“আমি তো মজা করলাম!”", "#ffe3a3", <Porcupine x={X} y={Y} s={0.59} face="happy" mouth={0.8} l={[-150, -290]} r={[150, -250]} />],
  ["অর্ধেক কাঁটা", "প্রতি মজায় একটা কমে", "#d9d2f3", <Porcupine x={X} y={Y} s={0.59} q={0.4} face="happy" mouth={0.5} />],
  ["ন্যাড়া সজারু", "“ছিলা আলু!”", "#bfe6f5", <Porcupine x={X} y={Y} s={0.74} q={0} face="shock" mouth={0.5} l={[-50, -190]} r={[50, -190]} />],
  ["খরগোশ", "সবার আগে শোনে", "#d5efc0", <Animal kind="rabbit" x={X} y={Y} s={0.7} face="smile" gaze={0.5} seed={2} />],
  ["কান বাঁধা খরগোশ", "রাতে, একা", "#d9d2f3", <Animal kind="rabbit" x={X} y={Y} s={0.78} face="sad" tied seed={2} front={<InRabbit />} />],
  ["মোরগ", "গলা ফাটিয়ে ডাকে", "#bfe6f5", <Rooster x={144} y={Y} s={0.66} face="happy" mouth={0.9} l={[-176, -250]} r={[176, -250]} />],
  ["কচ্ছপ", "রোজ রাতে দরজা লাগায়", "#ffd9d2", <Tortoise x={X} y={Y} s={0.8} face="smile" gaze={-0.5} />],
  ["খোলে লুকানো", "মজার পরে", "#ffe3a3", <Tortoise x={X} y={Y} s={0.7} hide={1} gaze={0.7} front={<InTortoise />} />],
  ["ছাগল আর শেয়াল", "আগের গল্পের দুজন", "#d5efc0", <><Animal kind="goat" x={90} y={Y} s={0.54} face="flat" gaze={0.8} seed={3} /><Animal kind="fox" x={248} y={Y} s={0.54} face="sly" gaze={-0.8} hurt seed={1} /></>],
];
export const MojaSheet1: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <Txt x={540} y={92} size={64}>আমি তো মজা করলাম</Txt>
      {CAST.map(([name, note, bg, el], i) => <Card key={i} x={24 + (i % 3) * 348} y={130 + Math.floor(i / 3) * 592} w={336} h={576} bg={bg} name={name} note={note}><Clip h={576}><ellipse cx={168} cy={466} rx={128} ry={16} fill={INK} opacity={0.16} />{el}</Clip></Card>)}
    </svg>
  </AbsoluteFill>
);

const Big: React.FC<{ y: number; size: number; fill?: string; x?: number; children: string }> = ({ y, size, fill = "#ffe14a", x = 540, children }) => <text x={x} y={y} fontSize={size} fill={fill} textAnchor="middle" fontFamily={HIND} fontWeight={700} stroke={INK} strokeWidth={26} strokeLinejoin="round" paintOrder="stroke">{children}</text>;
/** the home yard: brick wall, the gate in it */
const Home: React.FC<{ time?: "day" | "dusk" | "night"; open?: number; gx?: number; wall?: number }> = ({ time = "day", open = 0, gx = 800, wall = 760 }) => {
  const n = time === "night";
  return <g><Sky time={time} h={wall + 60} /><Bricks x={-60} y={wall} w={1200} h={520} k={1.25} c={n ? "#8a5468" : undefined} line={n ? "#643a50" : undefined} />{n && <rect x={-75} y={wall - 25} width={1230} height={40} rx={9} fill="#a9647a" {...J} strokeWidth={9} />}<Gate at={[gx, 1284]} open={open} night={n} /><rect x={-300} y={1280} width={1700} height={900} fill={n ? "#48618c" : time === "dusk" ? "#c39a86" : "#cfe08a"} /><path d="M-300 1280 H1400" stroke={INK} strokeWidth={9} /></g>;
};
const Hook: React.FC = () => (
  <g><Home time="night" gx={540} open={1} /><Lamp x={960} y={960} s={1.1} />
    <Animal kind="goat" x={540} y={1400} s={0.92} face="flat" gaze={0} seed={3} />
    <Animal kind="rabbit" x={190} y={1560} s={1.0} face="sad" gaze={0.6} seed={2} front={<InRabbit />} /><Rooster x={870} y={1590} s={0.98} face="sad" gaze={-0.6} front={<InRooster />} />
    <Tortoise x={205} y={1890} s={0.72} face="sad" gaze={0.7} front={<InTortoise />} /><Porcupine x={570} y={1870} s={1.22} q={0} face="shock" l={[-50, -190]} r={[50, -190]} />
    <Big y={300} size={134} fill="#fff">আমি তো</Big><Big y={490} size={176}>মজা করলাম</Big></g>
);
const Kite: React.FC = () => (
  <g><Home gx={200} /><path d="M360 1230 Q430 900 560 660" stroke={INK} strokeWidth={8} fill="none" /><g transform="rotate(-10 600 640)"><Animal kind="rabbit" x={600} y={900} s={1.05} ear={80} face="shock" mouth={0.7} seed={2} l={[-170, -260]} r={[170, -260]} /></g>
    {[[250, 560], [820, 700], [300, 760]].map(([x, y]) => <path key={x} d={`M${x} ${y} h150 q40 0 34 -34`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" />)}
    <Porcupine x={330} y={1840} s={1.35} face="happy" mouth={0.9} r={[150, -360]} l={[-130, -150]} /><Rooster x={840} y={1830} s={1.1} face="happy" mouth={0.5} gaze={-0.5} /><Big y={400} size={132}>উড়ে যাবি তো!</Big></g>
);
const Sun: React.FC = () => (
  <g><Sunburst a="#ffb84a" b="#ffc765" frame={20} cy={700} /><rect x={-100} y={1440} width={1300} height={800} fill="#cfe08a" /><path d="M-100 1440 H1200" stroke={INK} strokeWidth={9} /><CottonSun at={[620, 800]} s={1.3} />
    <Rooster x={290} y={1800} s={1.4} face="shock" mouth={0.5} gaze={0.8} gazeY={-0.6} front={<InRooster n={1} />} /><Porcupine x={830} y={1840} s={1.1} q={0.9} face="happy" mouth={0.8} l={[-150, -300]} /><Big y={300} size={128}>সূর্যের কানেও তুলা!</Big></g>
);
const Ask: React.FC = () => (
  <g><Home gx={860} /><Animal kind="goat" x={275} y={1780} s={1.5} face="flat" gaze={0.9} mouth={0.5} seed={3} l={[-118, -150]} r={[118, -150]} /><Porcupine x={800} y={1800} s={1.02} q={0.8} face="shock" gaze={-0.9} />
    <g {...J}><Quill x={590} y={960} r={55} L={210} w={24} /><path d="M510 930 l30 -50 M530 980 l56 14 M470 900 l4 -56" stroke="#ffe14a" strokeWidth={15} /></g><Big y={410} size={146}>মজাটা কোথায়?</Big></g>
);
const Night: React.FC = () => (
  <g><defs><linearGradient id="mn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2a66" /><stop offset="1" stopColor="#4f4c96" /></linearGradient></defs><rect x={-100} y={-100} width={1300} height={2200} fill="url(#mn)" /><rect x={-100} y={1500} width={1300} height={700} fill="#3b2f5c" /><path d="M-100 1500 H1200" stroke={INK} strokeWidth={9} />
    <g {...J}><rect x={110} y={250} width={360} height={430} rx={14} fill="#18204f" strokeWidth={34} stroke={INK} /><rect x={110} y={250} width={360} height={430} rx={14} fill="none" stroke="#a8683a" strokeWidth={18} /><path d="M370 330 A62 62 0 1 1 318 412 A56 56 0 0 0 370 330Z" fill="#fff3c4" stroke="none" /><path d="M290 250 V680 M110 465 H470" strokeWidth={26} /><path d="M290 250 V680 M110 465 H470" stroke="#a8683a" strokeWidth={12} />{[[170, 330], [230, 400], [180, 580], [400, 570]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={6} fill="#fff" stroke="none" />)}</g><Lamp x={800} y={430} s={1.5} /><Mirror at={[780, 1560]} s={1.25}><Animal kind="rabbit" x={0} y={-20} s={1.02} tied face="sad" seed={2} gaze={-0.4} /></Mirror>
    <Animal kind="rabbit" x={300} y={1800} s={1.65} tied face="sad" gaze={0.9} seed={2} l={[-70, -250]} r={[70, -250]} front={<InRabbit n={3} />} /></g>
);
const Ring: React.FC = () => (
  <g><Home time="night" gx={800} open={1} /><Animal kind="fox" x={800} y={1380} s={1.15} face="shock" mouth={0.8} hurt seed={1} l={[-150, -400]} r={[150, -400]} front={<><Stuck at={[-26, -290]} r={-100} L={120} /><Stuck at={[26, -290]} r={100} L={120} /><Stuck at={[0, -276]} r={180} L={90} /></>} />
    <Porcupine x={520} y={1690} s={1.05} q={0} face="shock" gaze={0.8} l={[-50, -190]} r={[50, -190]} />
    <Animal kind="rabbit" x={190} y={1800} s={1.05} face="angry" gaze={0.9} seed={2} front={<InRabbit />} /><Rooster x={860} y={1870} s={0.88} face="angry" mouth={0.8} gaze={0.5} front={<InRooster />} /><Tortoise x={520} y={1900} s={0.72} face="angry" gaze={0.8} front={<InTortoise />} /><Big y={300} size={140}>তারই কাঁটা!</Big></g>
);
const Saved: React.FC = () => (
  <g><CellBg time="night" hut={2} /><Lamp x={880} y={900} s={1.5} /><Porcupine x={790} y={1790} s={1.55} q={0} face="sad" gaze={-0.7} gazeY={0.6} l={[-50, -190]} r={[50, -190]} /><Animal kind="rabbit" x={290} y={1800} s={1.55} face="smile" mouth={0.4} gaze={0.9} seed={2} front={<InRabbit n={4} />} r={[150, -250]} /><Big y={430} size={150}>মজা করলাম!</Big></g>
);
const Life: React.FC = () => (
  <g><defs><radialGradient id="ml"><stop offset="0" stopColor="#f0a860" /><stop offset="1" stopColor="#a8522e" /></radialGradient></defs><rect x={-100} y={-100} width={1300} height={2200} fill="url(#ml)" /><QuillShadow x={770} y={1000} s={1.75} fill="#5a2418" />
    <Char look={LOOKS.extra1} x={250} y={1760} s={1.7} frame={30} seed={1} face="sad" gaze={0.8} /><Char look={LOOKS.cust3} x={780} y={1760} s={1.72} frame={30} seed={2} face="happy" mouth={0.8} gaze={-1} pose={{ l: [-170, -320], le: [-165, -240], r: [120, -170] }} />
    <g {...J}><rect x={-60} y={1560} width={1200} height={60} fill="#fff6e0" strokeWidth={10} /><path d="M-60 1620 H1140 V2100 H-60Z" fill="#e0574a" strokeWidth={10} /><path d="M-60 1700 H1140" stroke="#ffd45e" strokeWidth={16} />{[260, 780].map((x) => <g key={x}><ellipse cx={x} cy={1560} rx={150} ry={34} fill="#fff" strokeWidth={9} /><path d={`M${x - 92} 1556 Q${x} 1440 ${x + 92} 1556Z`} fill="#ffe9a8" strokeWidth={8} /><path d={`M${x - 34} 1520 q26 -36 60 -10 q20 30 -14 38 q-44 6 -46 -28Z`} fill="#b8612c" strokeWidth={7} /></g>)}</g>
    <Big y={270} size={112} fill="#fff">“মজাটা কোথায়,</Big><Big y={410} size={112}>বুঝিয়ে বলেন!”</Big></g>
);
const Grid: React.FC<{ frames: [string, React.FC][]; id: string }> = ({ frames, id }) => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      {frames.map(([name, F], i) => { const x = 22 + (i % 2) * 524, y = 18 + Math.floor(i / 2) * 946, k = 512 / 1080; return <g key={name}><clipPath id={`${id}${i}`}><rect x={x} y={y} width={512} height={910} rx={26} /></clipPath><g clipPath={`url(#${id}${i})`}><g transform={`translate(${x} ${y}) scale(${k}) translate(0 -110)`}><F /></g><rect x={x} y={y + 852} width={512} height={58} fill="#fffaf0" stroke={INK} strokeWidth={6} /><Txt x={x + 256} y={y + 894} size={36}>{name}</Txt></g><rect x={x} y={y} width={512} height={910} rx={26} fill="none" stroke={INK} strokeWidth={7} /></g>; })}
    </svg>
  </AbsoluteFill>
);
export const MojaSheet2: React.FC = () => <Grid id="mj" frames={[["শুরু", Hook], ["প্রথম মজা", Kite], ["দ্বিতীয় মজা", Sun], ["যে প্রশ্ন করে", Ask]]} />;
export const MojaSheet3: React.FC = () => <Grid id="mk" frames={[["রাতে, একা", Night], ["তারই ছোড়া কাঁটার দেয়াল", Ring], ["“এমনি।”", Saved], ["আমাদের জীবনে", Life]]} />;
