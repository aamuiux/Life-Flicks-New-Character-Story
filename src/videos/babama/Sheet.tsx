// Character sheets for approval: 1 = the three people in their moods, 2 = the big moment, the lid scene, the clues and the props.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, CharProps, INK, Look, POSES } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { BABAMA, Bottle, Bowl, Briefcase, Charger, Cup, Elach, Jug, Khunti, Lid, MaKit, MituKit, MudSandals, NoseGlasses, OfficeKit, Phone, Porota, Sandesh, Slapped, Sofa, Star, SugarJar, TeaTray, Trophy } from "./chars";

export const Txt: React.FC<{ x: number; y: number; size: number; fill?: string; children: string }> = ({ x, y, size, fill = INK, children }) => (
  <text x={x} y={y} fontSize={size} fill={fill} textAnchor="middle" fontFamily={FONT} fontWeight={700}>{children}</text>
);
export const Card: React.FC<{ x: number; y: number; w: number; h: number; bg: string; name: string; note: string; children: React.ReactNode }> = ({ x, y, w, h, bg, name, note, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} rx={28} fill={bg} stroke={INK} strokeWidth={6} />
    {children}
    <path d={`M3 ${h - 96} H${w - 3} V${h - 28} Q${w - 3} ${h - 3} ${w - 28} ${h - 3} H28 Q3 ${h - 3} 3 ${h - 28}Z`} fill="#fffaf0" />
    <path d={`M3 ${h - 96} H${w - 3}`} stroke={INK} strokeWidth={6} />
    <Txt x={w / 2} y={h - 52} size={38}>{name}</Txt>
    <Txt x={w / 2} y={h - 17} size={25} fill="#6a5f55">{note}</Txt>
  </g>
);

type Item = { look: Look; name: string; note: string; bg: string } & Partial<CharProps>;
const { mitu, baba, babaOffice, ma } = BABAMA;
const PEOPLE: Item[] = [
  { look: mitu, name: "মিতু", note: "ঝগড়া দেখে মজা পায়", bg: "#cdeee6", face: "sly", gaze: 1, pose: { l: [-66, -200], le: [-150, -232], r: [112, -300], re: [140, -214] }, front: <><MituKit /><Phone at={[122, -326]} r={10} /></> },
  { look: mitu, name: "মিতু", note: "ঠাস-এর পরে", bg: "#cdeee6", face: "sad", pose: POSES.down, front: <><MituKit /><Slapped /></> },
  { look: mitu, name: "মিতু", note: "ধরা পড়ার পরে", bg: "#cdeee6", face: "sheepish", pose: POSES.shrug, front: <MituKit /> },
  { look: baba, name: "বাবা", note: "চায়ের গোয়েন্দা", bg: "#ffe08a", face: "flat", pose: { l: [-112, -170], r: [96, -262], re: [150, -190] }, front: <><NoseGlasses /><Cup at={[110, -290]} /></> },
  { look: baba, name: "বাবা", note: "আগুনে ঘি ঢালার সময়", bg: "#ffe08a", face: "sly", gaze: -1, pose: { l: [-160, -396], le: [-160, -270], r: [66, -200], re: [158, -232] }, front: <NoseGlasses /> },
  { look: babaOffice, name: "বাবা", note: "অফিসে পালানোর সময়", bg: "#ffe08a", face: "shock", gaze: -1, pose: { l: [-112, -170], r: [118, -176] }, front: <><OfficeKit /><NoseGlasses /><Briefcase at={[122, -158]} s={0.95} /></> },
  { look: ma, name: "মা", note: "হাতে খুন্তি, আঁচল গোঁজা", bg: "#ffc3a8", face: "angry", pose: { l: [-150, -380], le: [-160, -270], r: [66, -200], re: [158, -232] }, front: <><MaKit /><Khunti at={[-150, -396]} r={-10} /></> },
  { look: ma, name: "মা", note: "“বিরিয়ানির এলাচ!” বলার পর", bg: "#ffc3a8", face: "happy", pose: { l: [-66, -200], le: [-158, -232], r: [142, -372], re: [160, -270] }, front: <><MaKit /><Trophy at={[140, -412]} s={0.8} /></> },
  { look: ma, name: "মা", note: "রাগ শেষ, আদা চা", bg: "#ffc3a8", face: "smile", gaze: -1, pose: { l: [-96, -224], le: [-150, -230], r: [96, -224], re: [150, -230] }, front: <><MaKit /><TeaTray at={[0, -220]} /></> },
];

export const BabaMaSheet1: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <Txt x={540} y={92} size={64}>বাবা-মায়ের অদ্ভুত ঝগড়া</Txt>
      {PEOPLE.map(({ look, name, note, bg, ...p }, i) => (
        <Card key={i} x={24 + (i % 3) * 348} y={130 + Math.floor(i / 3) * 592} w={336} h={576} bg={bg} name={name} note={note}>
          <Char look={look} x={168} y={458} s={0.72} frame={30} seed={i + 1} {...p} />
        </Card>
      ))}
    </svg>
  </AbsoluteFill>
);

export const BabaMaSheet2: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs><clipPath id="bm1"><rect x={24} y={24} width={1032} height={640} rx={28} /></clipPath><clipPath id="bm2"><rect x={24} y={684} width={1032} height={500} rx={28} /></clipPath></defs>
      <g clipPath="url(#bm1)">
        <rect x={24} y={24} width={1032} height={640} fill="#9fd6c8" /><rect x={24} y={540} width={1032} height={130} fill="#d99a5e" stroke={INK} strokeWidth={6} />
        <Sofa at={[540, 610]} w={520} />
        <Char look={mitu} x={540} y={610} s={0.62} frame={30} seed={2} face="sheepish" pose={POSES.hold} front={<MituKit />} />
        <Char look={ma} x={200} y={646} s={1.0} frame={30} seed={3} face="glare" gaze={1} pose={{ l: [-66, -200], le: [-158, -232], r: [214, -286], re: [140, -276] }} front={<MaKit />} />
        <Char look={babaOffice} x={880} y={646} s={1.0} frame={30} seed={5} face="glare" gaze={-1} pose={{ l: [-222, -286], le: [-140, -276], r: [66, -200], re: [158, -232] }} front={<><OfficeKit /><NoseGlasses /></>} />
      </g>
      <rect x={24} y={24} width={1032} height={640} rx={28} fill="none" stroke={INK} strokeWidth={6} />
      <g clipPath="url(#bm2)">
        <rect x={24} y={684} width={1032} height={500} fill="#ffd9a0" />
        <path d="M610 800 H1060" stroke={INK} strokeWidth={20} /><path d="M610 800 H1060" stroke="#a5653a" strokeWidth={9} />
        {[690, 830, 970].map((x) => <Lid key={x} at={[x, 780]} s={0.95} />)}
        <Char look={ma} x={190} y={1230} s={0.98} frame={30} seed={3} face="glare" gaze={1} mouth={0.8} pose={{ l: [-66, -200], le: [-158, -232], r: [196, -316], re: [136, -286] }} front={<MaKit />} />
        <Char look={mitu} x={520} y={1230} s={0.88} frame={30} seed={2} face="shock" gaze={-1} pose={{ l: [-112, -170], r: [130, -300], re: [146, -210] }} front={<><MituKit /><Lid at={[136, -316]} s={0.9} r={12} /></>} />
        <rect x={690} y={1096} width={380} height={110} fill="#c98a55" stroke={INK} strokeWidth={7} />
        <Jug at={[762, 1030]} s={0.86} /><Bottle at={[866, 1030]} s={0.86} /><Bowl at={[974, 1050]} s={0.88} />
      </g>
      <rect x={24} y={684} width={1032} height={500} rx={28} fill="none" stroke={INK} strokeWidth={6} />

      <Card x={24} y={1204} w={336} h={336} bg="#cfe0f5" name="মামলা ১: চিনি" note="মিতুর হাতে বয়াম"><SugarJar at={[168, 132]} s={1.15} /></Card>
      <Card x={372} y={1204} w={336} h={336} bg="#cfe0f5" name="মামলা ২: চাদর" note="নিচে মিতুর চার্জার"><Charger at={[160, 118]} s={1.25} /></Card>
      <Card x={720} y={1204} w={336} h={336} bg="#cfe0f5" name="মামলা ৩: সিঁড়ি" note="মিতুর স্যান্ডেলে কাদা"><MudSandals at={[168, 116]} s={1.25} /></Card>
      <Card x={24} y={1560} w={506} h={336} bg="#fbe3a0" name="মিটমাটের খাবার" note="সন্দেশ আর পরোটা"><Sandesh at={[140, 150]} s={1.15} /><Porota at={[372, 158]} s={1.15} /></Card>
      <Card x={550} y={1560} w={506} h={336} bg="#f7cfe0" name="খোঁচা আর জয়" note="এলাচ, ট্রফি, খুন্তি"><Elach at={[104, 122]} s={1.25} /><Trophy at={[256, 146]} s={1.2} /><Khunti at={[404, 172]} s={0.95} r={10} /><Star at={[166, 60]} s={0.8} /><Star at={[346, 60]} s={0.8} /></Card>
    </svg>
  </AbsoluteFill>
);
