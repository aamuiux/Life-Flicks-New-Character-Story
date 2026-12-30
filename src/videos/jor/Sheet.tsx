// Design sheets for approval: 1 = the people, 2 = four key frames in the video's own 9:16, 3 = the props and clues.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, CharProps, INK, Look, P, POSES } from "../dorji/chars";
import { HIND } from "../dorji/font";
import { Card, Txt } from "../babama/Sheet";
import { Khunti, Sofa } from "../babama/chars";
import { Kitchen, Lap, Wall, Window } from "../babama/set";
import { Handbag, MaKit, RonirMaKit } from "../chokh/chars";
import { Cup, Room } from "../chokh/set";
import { Remote } from "../humki/chars";
import { Smoke } from "../humki/props";
import { TuliKit, Bolster, BrokenJug, CashShoe, HoleUmbrella, JOR, Kathas, Khichuri, MiniThermo, Orange, Peel, PeelPlate, Ruti, Shawl, SickKit, Soup, Thermo, Will } from "./chars";

const { tuli, ma, baba, ronirMa } = JOR;
const J = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const Fist: React.FC<{ at: P; skin: string; r?: number }> = ({ at, skin, r = 23 }) => <circle cx={at[0]} cy={at[1]} r={r} fill={skin} stroke={INK} strokeWidth={7} />;
const Clip: React.FC<{ h: number; children: React.ReactNode }> = ({ h, children }) => { const id = React.useId(); return <g><clipPath id={id}><path d={`M3 ${h - 98} V28 Q3 3 28 3 H308 Q333 3 333 28 V${h - 98}Z`} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g>; };

type Kit = Pick<CharProps, "pose" | "front">;
/** writing the will: book in the left hand, pencil in the right */
const WRITE: Kit = { pose: { l: [-62, -214], le: [-140, -214], r: [40, -240], re: [140, -210] }, front: <><TuliKit /><Will at={[-26, -206]} s={0.56} r={-6} title={false} /><Fist at={[-86, -192]} skin={tuli.skin} /><g transform="translate(46 -250) rotate(30)" {...J}><path d="M-7 -48 H7 V28 L0 44 L-7 28Z" fill="#ffd034" strokeWidth={5} /></g><Fist at={[50, -232]} skin={tuli.skin} /></> };
const EARS: Kit = { pose: { l: [-104, -424], le: [-186, -330], r: [104, -424], re: [186, -330] }, front: <TuliKit /> };
const SHOWS: Kit = { pose: { l: [-112, -170], r: [142, -372], re: [156, -262] }, front: <><TuliKit /><MiniThermo at={[146, -398]} s={1} r={-80} /><Fist at={[142, -372]} skin={tuli.skin} /></> };
const SOUP: Kit = { pose: { l: [-58, -222], le: [-138, -210], r: [58, -222], re: [138, -210] }, front: <><MaKit /><Shawl /><Soup at={[0, -226]} s={0.8} /><Fist at={[-62, -222]} skin={ma.skin} /><Fist at={[62, -222]} skin={ma.skin} /></> };
const STIR: Kit = { pose: { l: [-112, -176], r: [152, -318], re: [156, -236] }, front: <><MaKit /><Shawl /><Khunti at={[152, -298]} r={184} s={0.9} /><Fist at={[152, -318]} skin={ma.skin} /><Fist at={[-112, -160]} skin={ma.skin} /></> };

/* ---------- 1. people ---------- */
type Item = { look: Look; name: string; note: string; bg: string; back?: React.ReactNode; over?: React.ReactNode } & Partial<CharProps>;
const PEOPLE: Item[] = [
  { look: tuli, name: "তুলি", note: "উইলের খুদে মুহুরি", bg: "#d5efc0", s: 0.72, face: "smile", ...WRITE },
  { look: tuli, name: "তুলি", note: "জগ ভেঙে বকার অপেক্ষায়", bg: "#d5efc0", s: 0.72, face: "sleepy", mouth: 0.2, ...EARS, over: <BrokenJug at={[90, 450]} s={0.5} /> },
  { look: tuli, name: "তুলি", note: "“কোলবালিশেরও জ্বর!”", bg: "#d5efc0", s: 0.72, face: "shock", ...SHOWS },
  { look: baba, name: "বাবা", note: "“আমি উইল লিখব!”", bg: "#bfe6f5", face: "sad", mouth: 0.5, pose: { l: [-44, -228], le: [-132, -220], r: [138, -470], re: [172, -330] }, front: <><SickKit /><path d="M138 -490 L146 -540" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M138 -490 L146 -540" stroke={baba.skin} strokeWidth={20} strokeLinecap="round" /></>, over: <Kathas y={270} x={168} w={330} h={260} /> },
  { look: baba, name: "বাবা", note: "এক হাঁচিতেই মাপতে বসা", bg: "#bfe6f5", face: "shock", gaze: -1, pose: { l: [-90, -250], le: [-150, -226], r: [112, -170] }, front: <><MiniThermo at={[-116, -276]} s={0.95} r={16} /><Fist at={[-84, -250]} skin={baba.skin} /></> },
  { look: baba, name: "বাবা", note: "“মুখে একদম রুচি নাই!”", bg: "#bfe6f5", face: "sad", mouth: 0.8, pose: POSES.hold, front: <><SickKit /><Khichuri at={[0, -216]} s={0.72} /><Fist at={[-66, -212]} skin={baba.skin} /><Fist at={[66, -212]} skin={baba.skin} /></>, over: <><Khichuri at={[82, 452]} s={0.5} empty /><Khichuri at={[82, 440]} s={0.5} empty /></> },
  { look: ma, name: "মা", note: "আজ একবারও বকেনি", bg: "#ffe3a3", face: "smile", ...SOUP },
  { look: ma, name: "মা", note: "পরদিন: আবার আগের মতো!", bg: "#ffe3a3", face: "angry", mouth: 0.9, pose: POSES.hips, front: <MaKit /> },
  { look: ronirMa, name: "রনির আম্মু", note: "রোগীর কমলা নিজেই খান", bg: "#d9d2f3", face: "happy", pose: { l: [-112, -190], r: [52, -368], re: [152, -256] }, front: <><RonirMaKit /><Orange at={[40, -378]} s={0.8} /><Fist at={[72, -356]} skin={ronirMa.skin} /><Handbag at={[-120, -160]} s={0.9} /></>, over: <><Peel at={[86, 452]} s={0.66} /><Peel at={[258, 460]} s={0.6} r={20} /></> },
];
export const JorSheet1: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <Txt x={540} y={92} size={64}>বাবার একশো তিন জ্বর</Txt>
      {PEOPLE.map(({ look, name, note, bg, back, over, ...p }, i) => (
        <Card key={i} x={24 + (i % 3) * 348} y={130 + Math.floor(i / 3) * 592} w={336} h={576} bg={bg} name={name} note={note}>
          <Clip h={576}>{back}<Char look={look} x={168} y={458} s={0.72} frame={30} seed={i + 1} {...p} />{over}</Clip>
        </Card>
      ))}
    </svg>
  </AbsoluteFill>
);

/* ---------- 2. key frames, each 1080 x 1920 ---------- */
const Title: React.FC = () => (
  <g fontFamily={HIND} fontWeight={700} textAnchor="middle" stroke={INK} strokeWidth={26} strokeLinejoin="round" paintOrder="stroke"><text x={540} y={230} fontSize={128} fill="#fff">বাবার একশো তিন</text><text x={540} y={430} fontSize={196} fill="#ffe14a">জ্বর!</text></g>
);
const Bed: React.FC = () => (
  <g {...J}><path d="M90 1500 V900 Q540 730 990 900 V1500Z" fill="#a8683a" strokeWidth={11} /><path d="M146 1480 V946 Q540 794 934 946 V1480Z" fill="#c98a4a" strokeWidth={7} /><path d="M250 1230 Q230 1010 380 1000 H700 Q850 1010 830 1230Z" fill="#fff" strokeWidth={9} /><path d="M110 1560 V1800 M970 1560 V1800" strokeWidth={56} /><path d="M110 1560 V1800 M970 1560 V1800" stroke="#a8683a" strokeWidth={38} /></g>
);
const Cut: React.FC<{ id: string; y: number; children: React.ReactNode }> = ({ id, y, children }) => <g><clipPath id={id}><rect x={-400} y={-400} width={1900} height={y + 400} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g>;
const Hook: React.FC = () => (
  <g>
    <Wall fill="#8f7fe0" low="#7565c8" dots="#a294ea" floor={["#f3dfc0", "#d9bf97"]} />
    <Bed />
    <Cut id="jh" y={1500}><Char look={baba} x={520} y={1652} s={1.32} frame={30} seed={2} face="sad" mouth={0.6} gaze={1} pose={{ l: [-60, -190], r: [168, -452], re: [176, -330] }} front={<><SickKit /><path d="M174 -474 L182 -528" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M174 -474 L182 -528" stroke={baba.skin} strokeWidth={20} strokeLinecap="round" /></>} /></Cut>
    <Kathas y={1250} w={900} h={450} />
    <Thermo at={[300, 1560]} s={1.2} r={-9} />
    <Char look={tuli} x={850} y={1840} s={1.2} frame={30} seed={1} face="shock" gaze={-1} {...WRITE} />
    <Title />
  </g>
);
const Sit: React.FC<{ id: string; w: number; cloth: string; feet: string } & Omit<CharProps, "frame"> & { s: number }> = ({ id, w, cloth, feet, ...p }) => (
  <g><Cut id={id} y={p.y - 108 * p.s}><Char {...p} y={p.y + 48 * p.s} frame={30} /></Cut><Lap x={p.x} y={p.y} s={p.s} w={w} cloth={cloth} feet={feet} /></g>
);
const Evening: React.FC = () => (
  <g>
    <Room plain time="evening" />
    <Sofa at={[390, 1570]} s={1.36} w={620} />
    <Sit id="je" look={baba} x={210} y={1530} s={1.24} seed={2} w={82} cloth={baba.legs} feet={baba.skin} face="shock" gaze={1} pose={POSES.down} front={<SickKit />} />
    <Bolster at={[512, 1470]} s={1.7} />
    <Kathas y={1370} x={362} w={640} h={330} />
    <Char look={tuli} x={850} y={1790} s={1.38} frame={30} seed={1} face="shock" gaze={-1} pose={{ l: [-150, -400], le: [-158, -280], r: [150, -300], re: [130, -215] }} front={<><TuliKit /><Fist at={[-150, -400]} skin={tuli.skin} /></>} />
    <Thermo at={[540, 560]} s={2.1} r={-5} />
  </g>
);
const Stove: React.FC = () => (
  <g>
    <g transform="translate(300 0)"><Kitchen time="evening" frame={30} stove={0} /></g><rect x={-400} y={1330} width={420} height={800} fill="#d9e6e2" />
    <rect x={-400} y={-500} width={1880} height={3000} fill="#5a3f9a" opacity={0.16} />
    {[880, 930].map((x) => <path key={x} d={`M${x} 1100 q-22 -30 0 -60 q22 -28 0 -58`} stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.85} />)}
    <Char look={baba} x={176} y={1640} s={1.36} frame={30} seed={2} face="sad" gaze={1} pose={POSES.chest} />
    <Char look={ma} x={664} y={1690} s={1.5} frame={30} seed={3} face="sleepy" tilt={-9} {...STIR} />
    <g {...J}><ellipse cx={612} cy={1086} rx={27} ry={16} fill="#f0605f" opacity={0.55} stroke="none" /><ellipse cx={742} cy={1072} rx={27} ry={16} fill="#f0605f" opacity={0.55} stroke="none" /></g>
    <g {...J} transform="translate(0 64)"><path d="M790 1560 V1790 M1040 1560 V1790" strokeWidth={42} /><path d="M790 1560 V1790 M1040 1560 V1790" stroke="#a8683a" strokeWidth={26} /><rect x={740} y={1530} width={400} height={46} rx={10} fill="#c98a4a" strokeWidth={9} /><rect x={790} y={1486} width={270} height={44} rx={8} fill="#5b5f6e" strokeWidth={8} /><path d="M850 1484 q-8 -26 12 -40 q8 18 22 -4 q18 14 26 -6 q14 18 26 6 q20 18 8 44Z" fill="#ffa22e" strokeWidth={6} /><path d="M786 1260 H1074 L1050 1424 Q930 1456 810 1424Z" fill="#c9ced8" strokeWidth={10} /><path d="M786 1284 h-44 M1074 1284 h44" strokeWidth={22} /><path d="M826 1300 L838 1392" stroke="#fff" strokeWidth={13} /></g>
    <Char look={tuli} x={404} y={1800} s={1.2} frame={30} seed={1} face="shock" gaze={1} pose={{ l: [-112, -170], r: [106, -270], re: [130, -230] }} front={<TuliKit />} />
    <Fist at={[506, 1452]} skin={ma.skin} r={34} /><Fist at={[532, 1476]} skin={tuli.skin} r={28} />
  </g>
);
const Morning: React.FC = () => (
  <g>
    <Kitchen frame={30} lids={false} stove={0.7} />
    <Ruti at={[620, 330]} s={1.4} r={-12} />
    <Ruti at={[950, 560]} s={1} r={24} /><Soup at={[560, 742]} s={0.8} r={14} /><Smoke x={860} y={960} d={0.3} t={1.2} />
    <g {...J}><path d="M120 1110 Q190 1040 270 1090 T440 1106 V1130 H110Z" fill="#fff" strokeWidth={7} /><path d="M400 1146 q-6 90 14 130 q22 -30 14 -130Z M300 1146 q-4 60 12 84 q14 -30 10 -84Z" fill="#f2a03c" strokeWidth={6} /></g>
    <Char look={ma} x={820} y={1720} s={1.46} frame={30} seed={3} face="angry" mouth={1} gaze={-1} pose={POSES.hips} front={<MaKit />} />
    <Char look={baba} x={236} y={1590} s={1.3} frame={30} seed={2} face="happy" mouth={0.9} tilt={8} stride={14} pose={{ l: [-160, -430], le: [-156, -300], r: [150, -250], re: [150, -300] }} />
    <Char look={tuli} x={412} y={1660} s={1.08} frame={30} seed={1} face="happy" mouth={0.9} stride={16} pose={{ l: [-118, -250], le: [-120, -290], r: [128, -430], re: [150, -300] }} front={<TuliKit />} />
    <g {...J} fill="none"><path d="M120 1690 q50 30 110 6 M380 1748 q40 26 96 4" strokeWidth={10} /></g>
  </g>
);
const FRAMES: [string, React.FC][] = [["শুরু", Hook], ["সন্ধ্যা", Evening], ["জ্বরটা আসলে কার", () => <g transform="translate(0 -150)"><Stove /></g>], ["পরদিন", () => <g transform="translate(0 -150)"><Morning /></g>]];
export const JorSheet2: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      {FRAMES.map(([name, F], i) => {
        const x = 22 + (i % 2) * 524, y = 18 + Math.floor(i / 2) * 946, k = 512 / 1080;
        return <g key={name}><clipPath id={`jf${i}`}><rect x={x} y={y} width={512} height={910} rx={26} /></clipPath><g clipPath={`url(#jf${i})`}><g transform={`translate(${x} ${y}) scale(${k})`}><F /></g><rect x={x} y={y + 852} width={512} height={58} fill="#fffaf0" stroke={INK} strokeWidth={6} /><Txt x={x + 256} y={y + 894} size={36}>{name}</Txt></g><rect x={x} y={y} width={512} height={910} rx={26} fill="none" stroke={INK} strokeWidth={7} /></g>;
      })}
    </svg>
  </AbsoluteFill>
);

/* ---------- 3. props ---------- */
const THINGS: [string, string, string, React.ReactNode][] = [
  ["থার্মোমিটার", "বাবার জ্বর... তাই তো?", "#ffd9d2", <Thermo at={[166, 226]} s={0.68} r={-8} />],
  ["ঝাঁকানোর পর", "আসল মাপ", "#d5efc0", <Thermo at={[166, 226]} s={0.68} r={-8} v={98} />],
  ["কোলবালিশ", "রোগী নম্বর দুই", "#bfe6f5", <Bolster at={[160, 344]} s={0.9} />],
  ["বাবার উইল", "ছবি এঁকে লেখা", "#ffe3a3", <Will at={[168, 184]} s={1.12} r={-4} />],
  ["ছাতাটা তোর", "সাতটা ফুটা", "#d9d2f3", <HoleUmbrella at={[168, 176]} s={0.98} />],
  ["টিভির রিমোট", "বারো বছরে প্রথম হাতছাড়া", "#ffe3a3", <Remote at={[168, 184]} s={1.45} r={14} />],
  ["জুতার ব্যাংক", "দুই হাজার টাকা", "#d5efc0", <CashShoe at={[166, 250]} s={1.05} />],
  ["রোগীর ভাগ", "কমলা নাই, শুধু খোসা", "#ffd9b8", <PeelPlate at={[168, 214]} s={0.98} />],
  ["শেষ ইচ্ছা", "তিন প্লেট", "#bfe6f5", <><Khichuri at={[168, 316]} s={1.02} empty /><Khichuri at={[168, 284]} s={1.02} empty /><Khichuri at={[168, 250]} s={1.02} /></>],
  ["ভাঙা জগ", "মা শুধু বলল, “থাক”", "#ffe3a3", <BrokenJug at={[170, 212]} s={0.92} />],
  ["মায়ের চা", "সূত্র: ঠান্ডা, ছোঁয়াও হয়নি", "#ffd9d2", <><Cup x={128} y={206} s={1.5} /><MiniThermo at={[244, 262]} s={1} r={-14} /></>],
  ["বাবার স্যুপ", "জ্বর নিয়েই রান্না", "#d9d2f3", <Soup at={[168, 252]} s={1.4} />],
];
export const JorSheet3: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      {THINGS.map(([name, note, bg, node], i) => <Card key={name} x={24 + (i % 3) * 348} y={24 + Math.floor(i / 3) * 471} w={336} h={457} bg={bg} name={name} note={note}><Clip h={457}>{node}</Clip></Card>)}
    </svg>
  </AbsoluteFill>
);
