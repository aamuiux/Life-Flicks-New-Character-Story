// Character sheets for approval: 1 = the four people in their moods, 2 = the big moment, the eye dictionary and the props.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, CharProps, INK, Look, POSES } from "../dorji/chars";
import { Card, Txt } from "../babama/Sheet";
import { Biscuit, CHOKH, Cushion, EmptyPot, EyeDrop, Handbag, Khata, LungiPeek, MaKit, Note500, RonirMaKit, SnackPlate, Sofa, TalkingEyes } from "./chars";
import { MituKit } from "../babama/chars";

const { mitu, ma, baba, ronirMa } = CHOKH;
const HIP = { l: [-66, -200], le: [-158, -232] } as const;
type Item = { look: Look; name: string; note: string; bg: string } & Partial<CharProps>;
const PEOPLE: Item[] = [
  { look: mitu, name: "মিতু", note: "নিজেকে খুব চালাক ভাবে", bg: "#bfe6f5", s: 0.6, face: "smile", gaze: 1, pose: { l: [-66, -200], le: [-158, -232], r: [140, -330], re: [150, -230] }, front: <><MituKit /><Biscuit at={[146, -352]} s={0.9} /></> },
  { look: mitu, name: "মিতু", note: "বিস্কুট নিতে গিয়ে ধরা", bg: "#bfe6f5", s: 0.6, face: "sheepish", pose: POSES.shrug, front: <MituKit /> },
  { look: mitu, name: "মিতু", note: "“আজকে আমি শেষ!”", bg: "#bfe6f5", s: 0.6, face: "shock", pose: POSES.headHold, front: <MituKit /> },
  { look: ma, name: "মা", note: "মুখে মধু, চোখে হুকুম", bg: "#ffe3a3", face: "smile", pose: POSES.hold, front: <><MaKit /><TalkingEyes skin={ma.skin} /></> },
  { look: ma, name: "মা", note: "“এদিকে তাকা!”", bg: "#ffe3a3", face: "smile", pose: { l: [-112, -170], r: [66, -200], re: [158, -232] }, front: <><MaKit /><TalkingEyes skin={ma.skin} gx={1} gy={0.3} brow={20} /></> },
  { look: ma, name: "মা", note: "রাতে, এই চোখে হুকুম নাই", bg: "#ffe3a3", face: "smile", pose: POSES.chest, front: <><MaKit /><TalkingEyes skin={ma.skin} soft /></> },
  { look: baba, name: "বাবা", note: "লুঙ্গির উপরেই প্যান্ট", bg: "#d5efc0", face: "flat", gaze: -1, pose: { l: [-40, -350], le: [-150, -240], r: [66, -200], re: [158, -232] }, front: <LungiPeek /> },
  { look: baba, name: "বাবা", note: "“এই নাও, চোখের ড্রপ!”", bg: "#d5efc0", face: "happy", pose: { l: [-112, -170], r: [140, -360], re: [160, -250] }, front: <><LungiPeek /><EyeDrop at={[130, -400]} s={0.85} /></> },
  { look: ronirMa, name: "রনির আম্মু", note: "হাসিখুশি মেহমান", bg: "#f9cfe0", face: "happy", mouth: 0.5, pose: { l: [-112, -170], r: [96, -250], re: [150, -200] }, front: <><RonirMaKit /><Handbag at={[-138, -150]} s={0.85} /></> },
];

export const ChokhSheet1: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <Txt x={540} y={92} size={64}>মায়ের চোখের ভাষা</Txt>
      {PEOPLE.map(({ look, name, note, bg, ...p }, i) => (
        <Card key={i} x={24 + (i % 3) * 348} y={130 + Math.floor(i / 3) * 592} w={336} h={576} bg={bg} name={name} note={note}>
          <Char look={look} x={168} y={458} s={0.72} frame={30} seed={i + 1} {...p} />
        </Card>
      ))}
    </svg>
  </AbsoluteFill>
);

const Eye: React.FC<{ x: number; name: string; note: string; children: React.ReactNode }> = ({ x, name, note, children }) => (
  <Card x={x} y={704} w={249} h={336} bg="#ffe3a3" name={name} note={note}>
    <defs><clipPath id={`ck${x}`}><rect x={4} y={4} width={241} height={236} rx={24} /></clipPath></defs>
    <g clipPath={`url(#ck${x})`}><Char look={ma} x={124} y={586} s={1.06} frame={30} seed={4} face="smile" front={<><MaKit />{children}</>} /></g>
  </Card>
);

export const ChokhSheet2: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs><clipPath id="ck1"><rect x={24} y={24} width={1032} height={660} rx={28} /></clipPath></defs>
      <g clipPath="url(#ck1)">
        <rect x={24} y={24} width={1032} height={660} fill="#ffd9a0" /><rect x={24} y={560} width={1032} height={130} fill="#c98a55" stroke={INK} strokeWidth={6} />
        <Sofa at={[540, 630]} w={520} /><Cushion at={[640, 500]} s={0.6} />
        <Char look={mitu} x={530} y={640} s={0.58} frame={30} seed={2} face="shock" pose={POSES.headHold} front={<MituKit />} />
        <Char look={ma} x={200} y={666} s={1.0} frame={30} seed={3} face="smile" pose={{ l: [...HIP.l], le: [...HIP.le], r: [66, -200], re: [158, -232] }} front={<><MaKit /><TalkingEyes skin={ma.skin} gx={1} gy={0.5} /></>} />
        <Char look={ronirMa} x={876} y={666} s={1.0} frame={30} seed={5} face="smile" pose={{ l: [-130, -316], le: [-160, -220], r: [66, -200], re: [158, -232] }} front={<><RonirMaKit /><TalkingEyes skin={ronirMa.skin} gx={-1} gy={0.5} /><Khata at={[-160, -350]} s={0.85} r={-6} /></>} />
      </g>
      <rect x={24} y={24} width={1032} height={660} rx={28} fill="none" stroke={INK} strokeWidth={6} />

      <Eye x={24} name="হাত সরা!" note="বিস্কুটের চোখ"><TalkingEyes skin={ma.skin} gy={0.7} /></Eye>
      <Eye x={285} name="রান্নাঘরে যাও!" note="বাবার চোখ"><TalkingEyes skin={ma.skin} gx={1} /></Eye>
      <Eye x={546} name="কিছু কর!" note="বিপদের চোখ"><TalkingEyes skin={ma.skin} size={1.12} gy={-0.4} brow={-14} /></Eye>
      <Eye x={807} name="???" note="শেষ রাতের চোখ"><TalkingEyes skin={ma.skin} soft /></Eye>

      <Card x={24} y={1060} w={506} h={406} bg="#bfe6f5" name="মেহমানের নাস্তা" note="মিতুর হাত দেওয়া নিষেধ"><SnackPlate at={[253, 170]} s={1.6} /></Card>
      <Card x={550} y={1060} w={506} h={406} bg="#bfe6f5" name="কুশনের নিচের কাগজ" note="খচ শব্দের রহস্য"><Cushion at={[150, 160]} s={1.15} paper /><Khata at={[378, 154]} s={1.2} r={6} /></Card>
      <Card x={24} y={1486} w={336} h={410} bg="#d5efc0" name="পাঁচশো টাকা" note="জমা হয় মায়ের কাছে"><Note500 at={[168, 160]} s={1.6} r={-8} /></Card>
      <Card x={372} y={1486} w={336} h={410} bg="#d5efc0" name="খালি হাঁড়ি" note="একটা মাত্র ভাতের দানা"><EmptyPot at={[168, 140]} s={1.3} /></Card>
      <Card x={720} y={1486} w={336} h={410} bg="#d5efc0" name="চোখের ড্রপ" note="বাবার ভুল অনুবাদ"><EyeDrop at={[168, 178]} s={1.6} r={8} /></Card>
    </svg>
  </AbsoluteFill>
);
