// Design sheets for approval: 1 = the people, 2 = four key frames in the video's own 9:16, 3 = the props and clues.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, CharProps, INK, Look, P, POSES } from "../dorji/chars";
import { HIND } from "../dorji/font";
import { Card, Txt } from "../babama/Sheet";
import { Briefcase, Khunti, MituKit, Sofa } from "../babama/chars";
import { Kitchen, Lap, Table, Wall, Window } from "../babama/set";
import { Handbag, MaKit } from "../chokh/chars";
import { Lamp, Quilt, Room } from "../chokh/set";
import { BagNest, Beam, Bucket, Cooker, DinerCrow, DustRing, Egg, EggFeast, EidCow, Envelope, FoldedUniform, ForeheadCall, KOTHA, LampEyes, Napkin, RiceHill, Ribbon, Slide, Snore, Uniform, WrongCup } from "./chars";

const { mitu, ma, baba } = KOTHA;
const J = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const Fist: React.FC<{ at: P; skin: string; r?: number }> = ({ at, skin, r = 23 }) => <circle cx={at[0]} cy={at[1]} r={r} fill={skin} stroke={INK} strokeWidth={7} />;
const FREEZE = { l: [-150, -300], le: [-128, -220], r: [150, -300], re: [128, -220] } as CharProps["pose"];
const STERN = { l: [-66, -200], le: [-158, -232], r: [150, -372], re: [172, -262] } as CharProps["pose"];
const khunti = <><MaKit /><Khunti at={[152, -404]} r={6} /><Fist at={[150, -372]} skin={ma.skin} /></>;

const Clip: React.FC<{ h: number; children: React.ReactNode }> = ({ h, children }) => { const id = React.useId(); return <g><clipPath id={id}><path d={`M3 ${h - 98} V28 Q3 3 28 3 H308 Q333 3 333 28 V${h - 98}Z`} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g>; };

/* ---------- 1. people ---------- */
type Item = { look: Look; name: string; note: string; bg: string; back?: React.ReactNode; over?: React.ReactNode } & Partial<CharProps>;
const PEOPLE: Item[] = [
  { look: ma, name: "মা", note: "“তোর সাথে কথা আছে!”", bg: "#ffe3a3", face: "angry", mouth: 0.6, pose: STERN, front: khunti },
  { look: mitu, name: "মিতু", note: "এক পা তুলে জমে গেছে", bg: "#d5efc0", s: 0.64, face: "shock", pose: FREEZE, lift: 1, tilt: -5, front: <MituKit /> },
  { look: mitu, name: "মিতু", note: "মাথায় স্লাইড শো চালু", bg: "#d5efc0", s: 0.64, face: "flat", pose: POSES.down, back: <Beam from={[168, 184]} to={[168, 52]} w={290} h={70} />, front: <><MituKit /><LampEyes /></> },
  { look: mitu, name: "মিতু", note: "প্রমাণ খুঁজতে গিয়ে", bg: "#d5efc0", s: 0.64, face: "sheepish", gaze: -1, pose: POSES.chest, front: <MituKit />, over: <BagHeap /> },
  { look: ma, name: "মা", note: "সারাদিন কাজ আর কাজ", bg: "#ffe3a3", face: "smile", gaze: 1, pose: { l: [-112, -190], le: [-150, -250], r: [96, -236], re: [152, -240] }, front: <><MaKit /><Bucket at={[108, -108]} s={0.72} /><Fist at={[92, -238]} skin={ma.skin} /></> },
  { look: baba, name: "বাবা", note: "“তোমার সাথেও কথা আছে।”", bg: "#bfe6f5", face: "shock", gaze: 1, pose: POSES.shrug, front: <Briefcase at={[-128, -44]} s={0.9} r={-24} /> },
  { look: baba, name: "বাবা", note: "তাঁর স্লাইড শো আরও লম্বা", bg: "#bfe6f5", face: "sheepish", pose: POSES.headHold, front: <LampEyes />, over: <Ribbon s={0.62} pts={[[42, 60, -14], [116, 36, -6], [192, 36, 6], [268, 60, 18], [306, 124, 72], [304, 200, 92], [296, 276, 96], [274, 350, 112], [214, 412, 170], [138, 424, 184], [62, 418, 176]]} /> },
  { look: ma, name: "মা", note: "রাতে, সেই কাপে চা", bg: "#d9d2f3", face: "happy", pose: { l: [-104, -196], le: [-150, -250], r: [128, -226], re: [168, -250] }, front: <><MaKit /><FoldedUniform at={[-108, -214]} s={0.74} /><Fist at={[-104, -186]} skin={ma.skin} /><WrongCup at={[132, -224]} s={0.62} /><Fist at={[128, -220]} skin={ma.skin} /></> },
  { look: ma, name: "মা", note: "শেষে তাঁর মাথায় ক্লিক!", bg: "#f9cfe0", face: "sheepish", pose: FREEZE, tilt: 5, front: <><MaKit /><LampEyes /></> },
];
function BagHeap() {
  return <g><BagNest at={[74, 474]} s={0.6} /><BagNest at={[266, 478]} s={0.56} /><BagNest at={[170, 482]} s={0.44} /></g>;
}

export const KothaSheet1: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <Txt x={540} y={92} size={64}>মায়ের অদ্ভুত একটা কথা</Txt>
      {PEOPLE.map(({ look, name, note, bg, back, over, ...p }, i) => (
        <Card key={i} x={24 + (i % 3) * 348} y={130 + Math.floor(i / 3) * 592} w={336} h={576} bg={bg} name={name} note={note}>
          <Clip h={576}>{back}<Char look={look} x={168} y={458} s={0.72} frame={30} seed={i + 1} {...p} />{over}</Clip>
        </Card>
      ))}
    </svg>
  </AbsoluteFill>
);

/* ---------- slides ---------- */
export const CrowSlide = <><rect x={-154} y={-114} width={308} height={228} fill="#9adcf7" stroke="none" /><path d="M-154 66 H154" stroke={INK} strokeWidth={34} /><path d="M-154 66 H154" stroke="#b0763f" strokeWidth={20} /><DinerCrow at={[-62, 54]} s={0.76} /><Napkin at={[-27, 1]} s={0.5} /><path d="M160 -10 H104" stroke={INK} strokeWidth={42} strokeLinecap="round" /><path d="M160 -10 H104" stroke={mitu.skin} strokeWidth={28} strokeLinecap="round" /><Egg at={[84, -22]} s={0.95} /></>;
export const InkSlide = <><rect x={-154} y={-114} width={308} height={228} fill="#ffd9a8" stroke="none" /><Uniform s={1.25} at={[0, 0]} ink /></>;
export const CupSlide = <><rect x={-154} y={-114} width={308} height={228} fill="#d5efc0" stroke="none" /><WrongCup at={[0, 104]} s={0.98} /></>;
const SalamiSlide = <><rect x={-154} y={-114} width={308} height={228} fill="#d9d2f3" stroke="none" /><Envelope at={[-82, 10]} s={0.56} r={-6} full /><path d="M-10 8 H22 M8 -10 L26 8 L8 26" stroke={INK} strokeWidth={11} fill="none" /><Cooker at={[84, 48]} s={0.36} shine={false} /></>;

/* ---------- 2. key frames, each 1080 × 1920 ---------- */
const Title: React.FC = () => (
  <g fontFamily={HIND} fontWeight={700} textAnchor="middle" stroke={INK} strokeWidth={26} strokeLinejoin="round" paintOrder="stroke"><text x={540} y={214} fontSize={128} fill="#ffe14a">মায়ের অদ্ভুত</text><text x={540} y={376} fontSize={128} fill="#fff">একটা কথা</text></g>
);
const Hook: React.FC = () => (
  <g>
    <Kitchen frame={30} lids={false} stove={0.2} />
    <Cooker at={[740, 784]} s={1} />
    <Beam from={[262, 1086]} to={[296, 640]} w={480} h={340} />
    <Slide at={[296, 620]} s={1.38} n="১">{CrowSlide}</Slide>
    <Char look={ma} x={764} y={1690} s={1.54} frame={30} seed={3} face="angry" gaze={-1} mouth={0.6} pose={STERN} front={khunti} />
    <Char look={mitu} x={258} y={1740} s={1.32} frame={30} seed={1} face="flat" lift={1} tilt={-5} pose={FREEZE} front={<><MituKit /><LampEyes /></>} />
    <Title />
  </g>
);
const LAP = { mitu: { cloth: "#ffd45e", w: 78, feet: "#ff8fb3" }, baba: { cloth: baba.legs, w: 80, feet: "#5b4334" }, ma: { cloth: "#d23a78", hem: "#ffd34d", w: 92, feet: "#5b4334" } };
const Sit: React.FC<{ id: string; who: keyof typeof LAP } & Omit<CharProps, "frame"> & { s: number }> = ({ id, who, ...p }) => (
  <g><clipPath id={id}><rect x={p.x - 700} y={p.y - 1300} width={1400} height={1300 - 108 * p.s} /></clipPath><g clipPath={`url(#${id})`}><Char {...p} y={p.y + 48 * p.s} frame={30} /></g><Lap x={p.x} y={p.y} s={p.s} {...LAP[who]} /></g>
);
const Evening: React.FC = () => (
  <g>
    <Room plain time="evening" />
    <Window x={70} y={300} w={250} h={290} time="evening" curtain="#ff9a6b" />
    <Beam from={[256, 950]} to={[620, 470]} w={440} h={330} />
    <Slide at={[640, 470]} s={1.3} n="৯৯" bg="#ffe3a3"><Char look={KOTHA.babaHome} x={-30} y={150} s={0.5} frame={30} seed={4} face="sly" gaze={-1} pose={{ l: [-112, -170], r: [176, -250], re: [150, -300] }} /><g transform="translate(66 -34) rotate(12)" {...J}><rect x={-30} y={-18} width={60} height={40} rx={4} fill="#8fd8a6" strokeWidth={5} /><circle r={9} cy={2} fill="#dff5e4" strokeWidth={4} /></g><Handbag at={[92, 44]} s={0.95} /></Slide>
    <Sofa at={[400, 1560]} s={1.3} w={620} />
    <Sit id="kb" who="baba" look={baba} x={254} y={1520} s={1.16} seed={2} face="sheepish" pose={POSES.headHold} front={<LampEyes />} />
    <Sit id="km" who="mitu" look={mitu} x={546} y={1540} s={1.02} seed={1} face="shock" gaze={-1} pose={POSES.hold} front={<MituKit />} />
    <Ribbon s={1.15} pts={[[950, 590, 62], [1000, 710, 78], [1000, 845, 94], [975, 975, 106]]} />
    <Char look={ma} x={880} y={1770} s={1.42} frame={30} seed={3} face="flat" gaze={-1} pose={POSES.hips} front={<MaKit />} />
    <Ribbon s={1.15} pts={[[70, 1700, -8], [206, 1690, 4], [340, 1712, 12], [474, 1734, 4], [606, 1728, -8], [120, 1836, 6], [256, 1846, 0], [392, 1840, -6]]} />
  </g>
);
const NightTalk: React.FC = () => (
  <g>
    <Wall fill="#3b4a8c" low="#33407c" dots="#46559a" floor={["#4a3f6b", "#3c3359"]} />
    <circle cx={560} cy={960} r={620} fill="#5d5296" /><circle cx={600} cy={980} r={430} fill="#8a679a" />
    <Window x={80} y={270} w={280} h={330} time="night" curtain="#7a5bb0" />
    <g transform="translate(0 -210)">
    <g {...J}><path d="M-60 1500 V900 Q540 760 1140 900 V1500Z" fill="#8a4f2c" strokeWidth={12} /><path d="M0 1480 V950 Q540 822 1080 950 V1480Z" fill="#a8683a" strokeWidth={7} /><path d="M60 1290 Q50 1070 180 1080 H420 Q500 1080 490 1290Z M590 1290 Q580 1080 690 1080 H920 Q1030 1070 1020 1290Z" fill="#fff" strokeWidth={9} /></g>
    <Char look={mitu} x={316} y={1640} s={1.3} frame={30} seed={1} face="happy" mouth={0.9} gaze={1} pose={{ l: [-160, -400], le: [-156, -290], r: [120, -250], re: [150, -220] }} front={<MituKit />} />
    <Char look={ma} x={742} y={1690} s={1.5} frame={30} seed={3} face="sleepy" mouth={0.3} tilt={-13} pose={{ l: [-112, -210], le: [-150, -260], r: [66, -268], re: [156, -222] }} front={<><MaKit /><WrongCup at={[70, -262]} s={0.66} /><Fist at={[66, -258]} skin={ma.skin} /></>} />
    <Snore at={[850, 850]} s={1.15} />
    <Quilt y={1400} />
    <FoldedUniform at={[770, 1440]} s={1.5} r={3} />
    </g>
    <g {...J}><rect x={-40} y={1700} width={330} height={300} fill="#8a4f2c" strokeWidth={10} /><rect x={-60} y={1672} width={370} height={44} rx={10} fill="#b87040" strokeWidth={10} /></g><g transform="translate(300 0) scale(-1 1)"><Lamp x={150} y={1676} s={0.86} on /></g>
  </g>
);
const Morning: React.FC = () => (
  <g>
    <Kitchen frame={30} lids={false} stove={0} />
    <DinerCrow at={[196, 706]} s={1.15} /><Napkin at={[250, 626]} s={0.72} />
    <Beam from={[770, 1010]} to={[690, 520]} w={520} h={390} />
    <Slide at={[690, 500]} s={1.5}>{SalamiSlide}</Slide>
    <Char look={ma} x={770} y={1640} s={1.5} frame={30} seed={3} face="sheepish" tilt={5} pose={FREEZE} front={<><MaKit /><LampEyes /></>} />
    <Char look={mitu} x={300} y={1640} s={1.24} frame={30} seed={1} face="sly" gaze={1} pose={POSES.hips} front={<MituKit />} />
    <Table y={1500} x={540} w={1010} cloth="#8fd8b6" />
    <EggFeast at={[380, 1486]} s={1.16} /><Cooker at={[850, 1508]} s={0.95} />
  </g>
);
const FRAMES: [string, React.FC][] = [["শুরু", Hook], ["সন্ধ্যা", Evening], ["রাত", NightTalk], ["পরদিন সকাল", Morning]];

export const KothaSheet2: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      {FRAMES.map(([name, F], i) => {
        const x = 22 + (i % 2) * 524, y = 18 + Math.floor(i / 2) * 946, k = 512 / 1080;
        return <g key={name}><clipPath id={`kf${i}`}><rect x={x} y={y} width={512} height={910} rx={26} /></clipPath><g clipPath={`url(#kf${i})`}><g transform={`translate(${x} ${y}) scale(${k})`}><F /></g><rect x={x} y={y + 846} width={512} height={64} fill="#fffaf0" stroke={INK} strokeWidth={6} /><Txt x={x + 256} y={y + 892} size={40}>{name}</Txt></g><rect x={x} y={y} width={512} height={910} rx={26} fill="none" stroke={INK} strokeWidth={7} /></g>;
      })}
    </svg>
  </AbsoluteFill>
);

/* ---------- 3. props ---------- */
const THINGS: [string, string, string, React.ReactNode][] = [
  ["স্লাইড ১", "ডিম খায় কাক", "#bfe6f5", <Slide key="a" at={[172, 186]} s={0.8} n="১">{CrowSlide}</Slide>],
  ["স্লাইড ২", "স্কুলের জামায় কালি", "#bfe6f5", <Slide key="b" at={[172, 186]} s={0.8} n="২">{InkSlide}</Slide>],
  ["স্লাইড ৩", "হাতল ভেতরের দিকে!", "#bfe6f5", <Slide key="c" at={[172, 186]} s={0.8} n="৩">{CupSlide}</Slide>],
  ["একটু ভাত", "চূড়ায় বড় রান", "#ffe3a3", <RiceHill key="d" at={[164, 306]} s={0.78} />],
  ["কোরবানির গরু", "মিতুর দিকে তাকায়", "#ffe3a3", <EidCow key="e" at={[146, 312]} s={0.75} />],
  ["প্যাকেট", "ভেতরে প্যাকেট, তার ভেতরে...", "#ffe3a3", <BagNest key="f" at={[168, 332]} s={0.7} />],
  ["কাপ গায়েব", "শুধু ধুলার দাগ", "#d5efc0", <DustRing key="g" at={[168, 280]} s={1.02} />],
  ["ভিডিও কল", "মা আর খালার কপাল", "#d5efc0", <ForeheadCall key="h" at={[168, 178]} s={0.58} />],
  ["কাপড়ের বালতি", "সূত্র: সাদা হাতা", "#d5efc0", <Bucket key="i" at={[168, 306]} s={1.08} />],
  ["খালি ঈদের খাম", "সূত্র: টাকা গেল কই?", "#f9cfe0", <Envelope key="j" at={[168, 190]} s={1.2} r={-6} />],
  ["প্রেশার কুকার", "শুরু থেকেই চকচক করে", "#f9cfe0", <Cooker key="k" at={[146, 280]} s={0.86} />],
  ["পরদিনের নাস্তা", "“তাহলে ডিম?”-এর উত্তর", "#f9cfe0", <g key="l"><DinerCrow at={[158, 196]} s={0.92} /><Napkin at={[201, 132]} s={0.6} /><EggFeast at={[168, 276]} s={0.62} /></g>],
];
export const KothaSheet3: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      {THINGS.map(([name, note, bg, node], i) => <Card key={name} x={24 + (i % 3) * 348} y={24 + Math.floor(i / 3) * 471} w={336} h={457} bg={bg} name={name} note={note}><Clip h={457}>{node}</Clip></Card>)}
    </svg>
  </AbsoluteFill>
);
