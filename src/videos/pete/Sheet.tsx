// Design sheets: 1 = the cast, 2 and 3 = eight key frames in the video's own 9:16.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "../dorji/chars";
import { Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import { Card, Txt } from "../babama/Sheet";
import { J } from "../apon/chars";
import { Tortoise } from "../moja/chars";
import { Frog, Heron, LeafCone, Owl, Stool, owlAt, Parrot, SareeHen, Suitcase, Word } from "./chars";
import { Bed, Clinic, Desert, Poster, Round } from "./set";

const Clip: React.FC<{ h: number; children: React.ReactNode }> = ({ h, children }) => { const id = React.useId(); return <g><clipPath id={id}><path d={`M3 ${h - 98} V28 Q3 3 28 3 H308 Q333 3 333 28 V${h - 98}Z`} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g>; };
const X = 168, Y = 462, KN = [{ a: -62, h: 46 }, { a: 70, h: 34 }];
const CAST: [string, string, string, React.ReactNode][] = [
  ["পেঁচা", "আসলে এমন চিকন", "#ffe3a3", <Owl x={X} y={Y} s={0.78} gaze={0.3} />],
  ["ফোলা পেঁচা", "পেটে কারা যেন নড়ে", "#bfe6f5", <Owl x={X} y={Y} s={0.5} fat={1} face="shock" knocks={KN} words={5} />],
  ["গিলে ফেলা কথা", "ঢেঁকুরে বের হয়", "#ffd9d2", <><Word at={[X, 170]} s={0.62} gaze={0.4}>ট্যাগ!</Word><Word at={[X, 350]} s={0.62} r={-5} c="#ffe9a8" gaze={-0.5}>লবণ!</Word></>],
  ["ডাক্তার বক", "যন্ত্র আছে, কানে নেই", "#d5efc0", <Heron x={150} y={Y} s={0.56} />],
  ["ব্যাঙ", "সব কথা চেঁচিয়ে বলে", "#ffe3a3", <Frog x={X} y={Y} s={0.86} mouth={0.9} l={[-150, -270]} r={[150, -270]} />],
  ["গলা ফোলা ব্যাঙ", "কিছু একটা আটকে আছে", "#d9d2f3", <Frog x={X} y={Y} s={0.86} gola={1} gaze={0.7} />],
  ["তোতা", "হারায়নি, বেড়াতে গিয়েছিল", "#ffd9d2", <Parrot x={X} y={Y - 16} s={0.84} mouth={0.5} r={[150, -250]} />],
  ["মুরগি আপা", "ঈদের শাড়ি, ট্যাগসহ", "#bfe6f5", <SareeHen x={150} y={Y} s={0.78} face="smile" tag={1} />],
  ["কচ্ছপ ভাই", "বাজারে যাচ্ছে, দুই বছর", "#d5efc0", <Tortoise x={130} y={Y} s={0.72} keyless face="smile" gaze={0.5} r={[156, -150]} front={<Suitcase at={[168, -126]} s={0.9} />} />],
];
export const PeteSheet1: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <Txt x={540} y={92} size={64}>পেটে কে কথা বলে</Txt>
      {CAST.map(([name, note, bg, el], i) => <Card key={i} x={24 + (i % 3) * 348} y={130 + Math.floor(i / 3) * 592} w={336} h={576} bg={bg} name={name} note={note}><Clip h={576}>{i !== 2 && <ellipse cx={168} cy={466} rx={128} ry={16} fill={INK} opacity={0.16} />}{el}</Clip></Card>)}
    </svg>
  </AbsoluteFill>
);
const Big: React.FC<{ y: number; size: number; fill?: string; x?: number; children: string }> = ({ y, size, fill = "#ffe14a", x = 540, children }) => <text x={x} y={y} fontSize={size} fill={fill} textAnchor="middle" fontFamily={HIND} fontWeight={700} stroke={INK} strokeWidth={26} strokeLinejoin="round" paintOrder="stroke">{children}</text>;
const Hook: React.FC = () => (
  <g><Clinic shelf={null} window={[900, 760]} ws={0.8} lamp={[160, 820]} cord={false} dark={0.14} /><Bed at={[560, 1560]} w={900} /><Owl x={600} y={1575} s={1.28} fat={1} face="shock" gaze={-0.5} gazeY={0.6} knocks={[{ a: 62, h: 50 }, { a: 118, h: 34 }]} words={5} feet={false} />
    <g stroke="#ffe14a" strokeWidth={17} strokeLinecap="round"><path d="M968 1100 l54 -40 M990 1200 h58 M960 1300 l50 34" /></g>
    <Frog x={205} y={1850} s={1.2} face="shock" mouth={0.9} gaze={0.7} l={[-120, -330]} r={[150, -240]} /><Big y={310} size={124} fill="#fff">পেটে কে</Big><Big y={500} size={176}>কথা বলে</Big></g>
);
const Exam: React.FC = () => (
  <g><Clinic window={null} shelf={[820, 560]} lamp={[130, 560]} cord={false} /><Bed at={[700, 1640]} w={760} /><Owl x={740} y={1655} s={1.0} fat={1} face="sad" gaze={-0.7} gazeY={-0.4} words={5} feet={false} />
    <Heron x={250} y={1800} s={1.3} face="flat" gaze={0.9} r={[238, -396]} /><Frog x={900} y={1900} s={0.72} mouth={0.9} gaze={-0.5} l={[-150, -290]} r={[150, -290]} /><Big y={300} size={170}>খিচুড়ি?</Big></g>
);
const Lost: React.FC = () => (
  <g><Clinic window={[330, 700]} ws={1.3} shelf={null} lamp={[640, 300]} outside={<Parrot x={10} y={270} s={0.98} mouth={0.7} gaze={1} l={[-150, -270]} r={[120, -140]} />} /><Poster at={[850, 760]} s={1.1} r={4} />
    <Frog x={520} y={1830} s={1.5} bucket face="shock" gaze={-0.9} gazeY={-0.4} l={[-120, -130]} r={[120, -130]} /></g>
);
const Burp: React.FC = () => (
  <g><Sunburst a="#3c8fa8" b="#4ba3bb" frame={20} cy={1200} /><Round at={[740, 700]} s={1.2} id="hen" lit><SareeHen x={0} y={330} s={1.02} face="shock" gaze={-0.9} tag={1} /></Round>
    <Owl x={330} y={1810} s={1.3} fat={0.72} face="shock" mouth={1} gaze={0.8} gazeY={-0.5} words={4} /><Word at={[780, 1190]} s={0.95} r={-10} gaze={0.9} w={400}>দামের ট্যাগ!</Word><Big y={330} size={190}>ঢেঁকুর!</Big></g>
);
const Far: React.FC = () => (
  <g><Desert /><Tortoise x={430} y={1800} s={1.65} keyless face="shock" mouth={0.4} gaze={0.8} gazeY={-0.6} r={[170, -130]} front={<Suitcase at={[186, -118]} s={1} />} /><Word at={[735, 900]} s={1.15} r={6} w={360} gaze={-0.9}>উল্টো দিকে!</Word><Big y={380} size={150}>দুই বছর ধরে!</Big></g>
);
const Stuck: React.FC = () => (
  <g><Clinic lamp={[130, 620]} window={[880, 1180]} ws={0.8} shelf={null} floor={1640} /><rect x={-60} y={-60} width={1200} height={250} fill="#4a2a20" stroke={INK} strokeWidth={10} /><Owl x={540} y={1180} s={1.42} fat={1} face="shock" gaze={-0.9} gazeY={0.8} knocks={[{ a: 100, h: 54 }, { a: -110, h: 44 }]} big l={[-70, owlAt(1).hy + 60]} r={[70, owlAt(1).hy + 60]} over />
    <Frog x={545} y={1625} s={0.95} face="shock" mouth={0.8} gazeY={-0.8} l={[-116, -440]} r={[108, -440]} /><Heron x={170} y={1880} s={0.86} face="flat" gaze={0.4} gazeY={-0.8} /></g>
);
const Truth: React.FC = () => (
  <g><Clinic lamp={[920, 760]} cord={false} window={null} shelf={null} floor={1560} /><Heron x={320} y={1850} s={1.55} face="shock" gaze={0.9} hold={false} over l={[-20, -250]} r={[160, -210]} /><Owl x={880} y={1800} s={1.0} face="sad" gaze={-0.8} gazeY={-0.5} /><Frog x={610} y={1900} s={0.72} face="sad" gaze={0.2} gazeY={0.8} gola={0.45} /><Big y={290} size={140} fill="#fff">কানে</Big><Big y={440} size={140}>শোনেন না!</Big></g>
);
const Cone: React.FC = () => (
  <g><Clinic lamp={[700, 420]} window={[840, 760]} ws={0.8} shelf={null} dark={0.22} floor={1560} /><Heron x={385} y={1840} s={1.4} flip pop hold={false} face="smile" gaze={-0.9} gazeY={0.3} /><Stool at={[865, 1560]} s={1.1} /><Owl x={865} y={1565} s={1.25} face="smile" mouth={0.5} gaze={-0.9} gazeY={-0.4} over l={[-165, -250]} /><LeafCone at={[476, 935]} s={1.15} r={38} /></g>
);
const Grid: React.FC<{ frames: [string, React.FC][]; id: string }> = ({ frames, id }) => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      {frames.map(([name, F], i) => { const x = 22 + (i % 2) * 524, y = 18 + Math.floor(i / 2) * 946, k = 512 / 1080; return <g key={name}><clipPath id={`${id}${i}`}><rect x={x} y={y} width={512} height={910} rx={26} /></clipPath><g clipPath={`url(#${id}${i})`}><g transform={`translate(${x} ${y}) scale(${k}) translate(0 -110)`}><F /></g><rect x={x} y={y + 852} width={512} height={58} fill="#fffaf0" stroke={INK} strokeWidth={6} /><Txt x={x + 256} y={y + 894} size={36}>{name}</Txt></g><rect x={x} y={y} width={512} height={910} rx={26} fill="none" stroke={INK} strokeWidth={7} /></g>; })}
    </svg>
  </AbsoluteFill>
);
export const PeteSheet2: React.FC = () => <Grid id="pa" frames={[["শুরু", Hook], ["পরীক্ষা", Exam], ["ভুল সন্দেহ", Lost], ["প্রথম কথা বের হয়", Burp]]} />;
export const PeteSheet3: React.FC = () => <Grid id="pb" frames={[["মরুভূমির কচ্ছপ", Far], ["একটা আটকে আছে", Stuck], ["সবচেয়ে বড় কথা", Truth], ["কলাপাতার চোঙা", Cone]]} />;
