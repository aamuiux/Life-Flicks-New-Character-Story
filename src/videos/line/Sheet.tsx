// Design sheets: 1 = the cast, 2 and 3 = eight key frames in the video's own 9:16.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, Look, P, POSES } from "../dorji/chars";
import { HIND } from "../dorji/font";
import { Card, Txt } from "../babama/Sheet";
import { BagMan, Bor, Broker, Chacha, CROWD, First, J, Khala, Kone, LINE, Person, Rubina, Shoe, SuitMan, Tx } from "./chars";
import { Country, Dots, Hope, Hut, Legs, Palm, PriceTable, Queue, Shop, Umbrella, WeddingGate } from "./set";

const Clip: React.FC<{ h: number; children: React.ReactNode }> = ({ h, children }) => { const id = React.useId(); return <g><clipPath id={id}><path d={`M3 ${h - 98} V28 Q3 3 28 3 H308 Q333 3 333 28 V${h - 98}Z`} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g>; };
const X = 168, Y = 458, C = { y: Y, s: 0.74 };
const CAST: [string, string, string, React.ReactNode][] = [
  ["রুবিনা", "সব খবরই ব্রেকিং", "#bfe6f5", <Rubina x={X} {...C} face="talk" mouth={0.5} />],
  ["প্রথম লোক", "স্যান্ডেলটা ছিঁড়েছিল", "#d9d2f3", <First x={X - 6} {...C} face="sheepish" />],
  ["দালাল", "লেজে একদম ফ্রি", "#d5efc0", <Broker x={X + 20} y={Y} s={0.68} />],
  ["বাজারের ব্যাগওয়ালা", "সবাই কি বোকা?", "#ffe3a3", <BagMan x={X - 4} y={Y} s={0.7} face="flat" gaze={0.6} pose={{ l: [-112, -170] as P, r: [126, -318] as P, re: [132, -226] as P }} />],
  ["খালা", "পেঁয়াজ নেবেন", "#ffd9d2", <Khala x={X} {...C} face="happy" />],
  ["স্যুটকেসওয়ালা", "বিদেশ যাবেন", "#ffe3a3", <SuitMan x={X - 26} {...C} face="smile" />],
  ["বর", "লাইন ভাঙেনি", "#bfe6f5", <Bor x={X} y={Y} s={0.66} face="happy" />],
  ["কনে", "স্যান্ডেলে সুতলি", "#d5efc0", <Kone x={X} {...C} face="happy" />],
  ["বুড়ো চাচা", "আজ দোকান তুলে দিচ্ছেন", "#d9d2f3", <Chacha x={X - 24} {...C} face="sad" />],
];
export const LineSheet1: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <Txt x={540} y={92} size={64}>কিসের লাইন</Txt>
      {CAST.map(([name, note, bg, el], i) => <Card key={i} x={24 + (i % 3) * 348} y={130 + Math.floor(i / 3) * 592} w={336} h={576} bg={bg} name={name} note={note}><Clip h={576}>{el}</Clip></Card>)}
    </svg>
  </AbsoluteFill>
);
const Big: React.FC<{ y: number; size: number; fill?: string; x?: number; line?: number; children: string }> = ({ y, size, fill = "#ffe14a", x = 540, line = 28, children }) => <text x={x} y={y} fontSize={size} fill={fill} textAnchor="middle" fontFamily={HIND} fontWeight={700} stroke={INK} strokeWidth={line} strokeLinejoin="round" paintOrder="stroke">{children}</text>;
const Live: React.FC = () => <g {...J}><rect x={60} y={600} width={250} height={82} rx={18} fill="#e0304e" strokeWidth={8} /><circle cx={100} cy={641} r={15} fill="#fff" stroke="none" /><Tx x={206} y={659} size={52} fill="#fff">সরাসরি</Tx></g>;
const snake = (z: number) => 560 - (400 * Math.cos(Math.log(z) * 2.9)) / Math.pow(z, 0.16);

const Hook: React.FC = () => (
  <g><Country h={800} road={false} top={false} /><Queue h={800} near={1800} size={560} at={snake} z0={1.12} z1={16} far={1.22} gap={0.36} /><Dots pts={[[330, 862], [620, 842], [760, 816], [560, 796], [440, 744], [385, 716], [405, 690]]} r={6} /><Rubina x={800} y={1900} s={1.42} face="shock" mouth={0.8} gaze={-0.3} /><Big y={290} size={150} fill="#fff">কিসের</Big><Big y={520} size={216}>লাইন</Big><Big y={290} size={150} fill="#fff" line={0}>কিসের</Big><Live /></g>
);
const Tail: React.FC = () => (
  <g><Country h={880} river={false} /><Hut x={170} y={1010} s={0.8} /><Palm x={350} y={1000} s={0.72} /><Queue h={880} near={1800} size={760} at={(z) => 1180 - 640 / z} z0={1.45} z1={60} gap={0.3} seed={2} /><BagMan x={600} y={1800} s={1.4} face="flat" gaze={-0.7} /><Rubina x={205} y={1870} s={1.3} face="talk" mouth={0.4} gaze={0.9} /></g>
);
const Rumour: React.FC = () => (
  <g><Country h={900} river={false} /><Palm x={980} y={1040} s={0.8} /><Queue h={900} near={1640} size={560} at={(z) => 1230 - 300 / z} z0={1.0} z1={50} gap={0.32} seed={5} /><Hope x={272} y={560} s={1.27} kind="onion" tail={-1} /><Hope x={806} y={520} s={1.27} kind="plane" /><Khala x={285} y={1830} s={1.5} face="happy" gaze={0.6} /><SuitMan x={745} y={1830} s={1.52} face="smile" mouth={0.5} gaze={-0.4} /></g>
);
const Dalal: React.FC = () => (
  <g><Country h={900} river={false} /><Queue h={900} near={1520} size={470} at={(z) => -40 + 760 * (1 - 1 / z) * 1.5} z0={1} z1={40} gap={0.33} seed={1} /><Umbrella x={580} y={800} s={1.12} /><Broker x={580} y={1690} s={1.5} gaze={-0.5} /><PriceTable x={590} y={1850} s={1.2} /></g>
);
const mid = (x: number, i: number): React.ReactNode => <Person key={i} look={CROWD[i]} x={x} y={1700} s={1.12} seed={i} gaze={0.5} face="smile" />;
const Wedding: React.FC = () => (
  <g><Country h={900} river={false} /><Hut x={900} y={1020} s={0.8} c="#9fc9e8" />{mid(40, 6)}{mid(1050, 0)}<WeddingGate x={545} y={1760} w={860} h={1210} /><Kone x={350} y={1810} s={1.5} face="happy" gaze={0.9} /><Bor x={745} y={1810} s={1.46} face="sheepish" gaze={-0.8} /><Big y={350} size={160}>তিন দিনে!</Big></g>
);
const NEAR = { r: { l: [-112, -170] as P, r: [146, -286] as P, re: [134, -206] as P }, l: { r: [112, -170] as P, l: [-146, -286] as P, le: [-134, -206] as P } };
const Fingers: React.FC = () => (
  <g><Country sky="dusk" h={760} road={false} river={false} />
    {[0, 4, 2, 1, 3].map((i) => <Person key={`a${i}`} look={CROWD[(i * 3 + 1) % 8]} x={90 + i * 225} y={1290} s={0.95} seed={i} face="glare" mouth={0.6} {...(i === 1 ? { point: "r" as const, pose: NEAR.r } : i === 3 ? { point: "l" as const, pose: NEAR.l } : { pose: POSES.down })} />)}
    <Person look={CROWD[2]} x={110} y={1600} s={1.28} seed={7} face="angry" mouth={0.8} point="r" pose={NEAR.r} /><Person look={CROWD[3]} x={970} y={1600} s={1.28} seed={9} face="angry" mouth={0.8} point="l" pose={NEAR.l} />
    <First x={540} y={1840} s={1.62} face="shock" gaze={0.2} lift={0.5} pose={{ l: [-96, -250] as P, le: [-150, -200] as P, r: [118, -262] as P, re: [150, -200] as P }} /><Big y={310} size={150} fill="#fff">লাইন</Big><Big y={500} size={156}>ভাঙবেন না!</Big><Big y={310} size={150} fill="#fff" line={0}>লাইন</Big></g>
);
const Door: React.FC = () => (
  <g><Country sky="dusk" h={1060} river={false} /><Shop x={540} y={1600} open={1} web={false}><Chacha x={-8} y={-4} s={0.92} face="shock" gaze={0.2} /></Shop><First x={185} y={1870} s={1.2} face="shock" gaze={0.9} /><Rubina x={900} y={1870} s={1.2} face="shock" gaze={-0.9} /></g>
);
const ROWS: [Look, Shoe, Shoe, string][][] = [
  [[LINE.first, "ok", "bare", "#c9442e"], [LINE.kone, "ok", "string", "#ffcf3a"], [CROWD[0], "torn", "ok", "#2f9e63"]],
  [[LINE.bag, "bare", "torn", "#3f6fe0"], [CROWD[5], "string", "pin", "#c9442e"], [LINE.khala, "torn", "ok", "#8a4fd0"]],
  [[LINE.rubina, "pin", "ok", "#3f6fe0"], [CROWD[6], "ok", "torn", "#ffcf3a"], [CROWD[3], "bare", "bare", "#c9442e"]],
];
const Feet: React.FC = () => (
  <g><rect x={-60} y={-60} width={1200} height={2100} fill={INK} />{ROWS.map((r, i) => { const y = 110 + i * 614; return <g key={i}><clipPath id={`feet${i}`}><rect x={-10} y={y} width={1100} height={596} /></clipPath><g clipPath={`url(#feet${i})`}><rect x={-10} y={y} width={1100} height={596} fill={["#ffc27a", "#f3a06a", "#d98a78"][i]} /><rect x={-10} y={y + 400} width={1100} height={200} fill={["#c98a54", "#b87850", "#9c6450"][i]} />{r.map(([look, a, b, c], k) => <Legs key={k} at={[180 + k * 360, y + 500]} s={0.9} len={700} look={look} shoes={[a, b]} strap={c} />)}</g></g>; })}</g>
);
const Grid: React.FC<{ frames: [string, React.FC][]; id: string }> = ({ frames, id }) => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      {frames.map(([name, F], i) => { const x = 22 + (i % 2) * 524, y = 18 + Math.floor(i / 2) * 946, k = 512 / 1080; return <g key={name}><clipPath id={`${id}${i}`}><rect x={x} y={y} width={512} height={910} rx={26} /></clipPath><g clipPath={`url(#${id}${i})`}><g transform={`translate(${x} ${y}) scale(${k}) translate(0 -110)`}><F /></g><rect x={x} y={y + 852} width={512} height={58} fill="#fffaf0" stroke={INK} strokeWidth={6} /><Txt x={x + 256} y={y + 894} size={36}>{name}</Txt></g><rect x={x} y={y} width={512} height={910} rx={26} fill="none" stroke={INK} strokeWidth={7} /></g>; })}
    </svg>
  </AbsoluteFill>
);
export const LineSheet2: React.FC = () => <Grid id="la" frames={[["শুরু", Hook], ["লাইনের লেজ", Tail], ["পেঁয়াজ, না বিদেশ?", Rumour], ["দালালের দোকান", Dalal]]} />;
export const LineSheet3: React.FC = () => <Grid id="lb" frames={[["লাইনের ভেতরে বিয়ে", Wedding], ["লাইন শুরুর গল্প", Fingers], ["দরজা খুলল", Door], ["তিন দিন দাঁড়িয়ে", Feet]]} />;
