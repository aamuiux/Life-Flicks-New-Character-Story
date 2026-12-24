// Character sheets for approval: 1 = the people, 2 = the ludo scene, the props and the wedding house.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, CharProps, INK, Look, POSES } from "../dorji/chars";
import { Phone } from "../dorji/set";
import { Card, Txt } from "../babama/Sheet";
import { MituKit } from "../babama/chars";
import { Lap } from "../babama/set";
import { Ladder, Rickshaw } from "../bondhu/set";
import { Handbag, MaKit } from "../chokh/chars";
import { CupSet, Dice, EarPhone, FacePack, Fist, Foam, Gate, GiftBox, Goti, KoneKit, KonerBabaKit, LetterHo, Ludo, MINUTE, Namta, OnePotato, Pagri, Pajama, RubberClock, SareeHill, Stage } from "./chars";

const { mitu, mituParty, maParty, baba, babaParty, deko, konerBaba, koneMask, kone, bor, rickshaw } = MINUTE;
const CALL = { l: [-66, -200], le: [-158, -232], r: [116, -392], re: [178, -262] } as CharProps["pose"];
const onPhone = (skin: string) => <><Foam /><EarPhone at={[112, -414]} r={8} /><Fist at={[122, -388]} skin={skin} /></>;

type Item = { look: Look; name: string; note: string; bg: string; back?: React.ReactNode } & Partial<CharProps>;
const PEOPLE: Item[] = [
  { look: baba, name: "বাবা", note: "“এই তো, রাস্তায় আছি!”", bg: "#bfe6f5", face: "smile", mouth: 0.5, pose: CALL, front: onPhone(baba.skin) },
  { look: mitu, name: "মিতু", note: "“বাবা, লুডু খেলবে?”", bg: "#d5efc0", s: 0.62, pose: { l: [-62, -222], le: [-140, -216], r: [62, -222], re: [140, -216] }, front: <><MituKit /><Ludo at={[0, -196]} s={0.72} /><Fist at={[-72, -200]} skin={mitu.skin} /><Fist at={[72, -200]} skin={mitu.skin} /></> },
  { look: babaParty, name: "বাবা", note: "দাওয়াতের সাজে", bg: "#bfe6f5", face: "sly", pose: POSES.hipR },
  { look: maParty, name: "মা", note: "বাবার ফোন এখন তাঁর কাছে", bg: "#ffe3a3", face: "flat", gaze: -1, pose: { l: [-138, -330], le: [-165, -232], r: [120, -236], re: [148, -250] }, front: <><MaKit /><Phone x={-140} y={-376} r={-8} s={0.8} /><Fist at={[-138, -326]} skin={maParty.skin} /><Handbag at={[124, -190]} s={1.05} /><Fist at={[122, -238]} skin={maParty.skin} /></> },
  { look: mituParty, name: "মিতু", note: "ব্যাগে ভাঁজ করা বোর্ড", bg: "#d5efc0", s: 0.62, face: "sly", pose: { l: [-150, -400], le: [-160, -290], r: [116, -230], re: [140, -240] }, front: <><MituKit /><path d="M-52 -318 Q20 -250 84 -190" stroke={INK} strokeWidth={14} fill="none" /><path d="M-52 -318 Q20 -250 84 -190" stroke="#a5653a" strokeWidth={6} fill="none" /><g transform="translate(92 -150)"><rect x={-34} y={-66} width={62} height={60} rx={5} fill="#fffdf5" stroke={INK} strokeWidth={6} /><rect x={-26} y={-58} width={20} height={20} fill="#e8434f" /><rect x={2} y={-58} width={20} height={20} fill="#3f9be0" /><rect x={-50} y={-34} width={100} height={78} rx={14} fill="#a5653a" stroke={INK} strokeWidth={7} /><path d="M-50 -10 H50" stroke={INK} strokeWidth={5} /><circle cy={-4} r={8} fill="#ffd34d" stroke={INK} strokeWidth={4} /></g><path d="M-150 -414 V-446" stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d="M-150 -412 V-446" stroke={mitu.skin} strokeWidth={12} strokeLinecap="round" /></> },
  { look: deko, name: "ডেকোরেটরের লোক", note: "“বাঁশ নিয়ে আসছেন?”", bg: "#ffd7bf", s: 0.62, y: 408, face: "flat", mouth: 0, pose: { l: [-112, -170], r: [146, -400], re: [176, -270] }, back: <Ladder x={168} y={474} h={330} />, front: <><LetterHo at={[154, -470]} r={8} s={1.15} /><Fist at={[146, -404]} skin={deko.skin} /></> },
  { look: konerBaba, name: "কনের বাবা", note: "উপহার কিছুই ভোলেন না", bg: "#e6dcf6", s: 0.68, face: "happy", mouth: 0.8, pose: { l: [-50, -216], le: [-140, -210], r: [50, -216], re: [140, -210] }, front: <><KonerBabaKit /><CupSet at={[0, -214]} s={1.14} /><Fist at={[-98, -196]} skin={konerBaba.skin} /><Fist at={[98, -196]} skin={konerBaba.skin} /></> },
  { look: koneMask, name: "কনে", note: "তিন ঘণ্টা আগের অবস্থা", bg: "#f9cfe0", face: "shock", s: 0.68, pose: POSES.raise, front: <FacePack /> },
  { look: bor, name: "বর", note: "“পাঁচ মিনিট!” (রাত ১০টা)", bg: "#f9cfe0", s: 0.66, face: "smile", mouth: 0.5, pose: CALL, back: <Pagri at={[54, 62]} s={0.5} />, front: onPhone(bor.skin) },
];

export const MinuteSheet1: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <Txt x={540} y={92} size={64}>বাবার অদ্ভুত পাঁচ মিনিট</Txt>
      {PEOPLE.map(({ look, name, note, bg, back, ...p }, i) => (
        <Card key={i} x={24 + (i % 3) * 348} y={130 + Math.floor(i / 3) * 592} w={336} h={576} bg={bg} name={name} note={note}>
          {back}<Char look={look} x={168} y={458} s={0.72} frame={30} seed={i + 1} {...p} />
        </Card>
      ))}
    </svg>
  </AbsoluteFill>
);

const LAP: Record<string, { cloth: string; hem?: string; w: number; feet: string }> = {
  baba: { cloth: "#ffffff", w: 80, feet: "#5b4334" }, mitu: { cloth: "#ffd45e", w: 78, feet: "#ff8fb3" }, ma: { cloth: "#2458b8", hem: "#ffd34d", w: 92, feet: "#5b4334" },
};
const Sit: React.FC<{ id: string; who: keyof typeof LAP } & Omit<CharProps, "frame"> & { s: number }> = ({ id, who, ...p }) => (
  <g><clipPath id={id}><rect x={p.x - 700} y={p.y - 1300} width={1400} height={1300 - 108 * p.s} /></clipPath><g clipPath={`url(#${id})`}><Char {...p} y={p.y + 48 * p.s} frame={30} /></g><Lap x={p.x} y={p.y} s={p.s} {...LAP[who]} /></g>
);

export const MinuteSheet2: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs><clipPath id="mn1"><rect x={24} y={24} width={1032} height={690} rx={28} /></clipPath></defs>
      <g clipPath="url(#mn1)">
        <rect x={24} y={24} width={1032} height={690} fill="#f7e2b0" /><rect x={24} y={560} width={1032} height={160} fill="#d98f5e" stroke={INK} strokeWidth={6} />
        <Stage at={[410, 500]} s={0.98} />
        <Sit id="sb" who="baba" look={babaParty} x={196} y={560} s={0.74} seed={2} face="happy" mouth={1} pose={POSES.raise} />
        <Sit id="sm" who="mitu" look={mituParty} x={410} y={566} s={0.66} seed={1} face="happy" mouth={0.8} pose={{ l: [-112, -210], r: [96, -300], re: [150, -230] }} front={<MituKit />} />
        <Sit id="sa" who="ma" look={maParty} x={622} y={560} s={0.74} seed={3} face="sly" gaze={-1} pose={{ l: [-130, -176], le: [-140, -250], r: [84, -190], re: [146, -230] }} front={<MaKit />} />
        <ellipse cx={410} cy={648} rx={196} ry={46} fill="#a8683a" stroke={INK} strokeWidth={8} /><path d="M330 690 V730 M490 690 V730" stroke={INK} strokeWidth={26} />
        <Ludo at={[410, 640]} s={0.98} flat /><Goti at={[350, 640]} c="#e8434f" /><Goti at={[402, 662]} c="#45b35c" /><Goti at={[470, 630]} c="#ffd034" /><Dice at={[548, 638]} s={0.8} r={12} />
        <Char look={kone} x={912} y={700} s={0.9} frame={30} seed={5} face="flat" gaze={-1} pose={{ l: [-18, -214], le: [-126, -222], r: [18, -222], re: [126, -222] }} front={<KoneKit />} />
      </g>
      <rect x={24} y={24} width={1032} height={690} rx={28} fill="none" stroke={INK} strokeWidth={6} />

      <Card x={24} y={734} w={336} h={380} bg="#bfe6f5" name="দেয়ালঘড়ি" note="বাবার পাঁচ মিনিটে লম্বা হয়"><RubberClock at={[122, 128]} s={1.02} /></Card>
      <Card x={372} y={734} w={336} h={380} bg="#bfe6f5" name="মিতুর খাতা" note="সবার হিসাব লেখা"><Namta at={[168, 142]} s={0.98} /></Card>
      <Card x={720} y={734} w={336} h={380} bg="#bfe6f5" name="গত বিয়ের খাবার" note="একটা আলু, তিনটা চামচ"><OnePotato at={[168, 156]} s={0.74} /></Card>

      <Card x={24} y={1130} w={336} h={380} bg="#ffe3a3" name="শাড়ির পাহাড়" note="“পরার মতো একটাও নাই!”"><SareeHill at={[166, 268]} s={0.86} arm /></Card>
      <Card x={372} y={1130} w={336} h={380} bg="#ffe3a3" name="পায়জামার ফিতা" note="কলম দিয়ে অপারেশন"><Pajama at={[164, 160]} s={1} /></Card>
      <Card x={720} y={1130} w={336} h={380} bg="#ffe3a3" name="কাপের সেট" note="ধুলা ঝেড়ে নতুন কাগজ"><GiftBox at={[106, 126]} s={0.86} r={-5} dusty /><GiftBox at={[226, 204]} s={0.92} r={4} /></Card>

      <Card x={24} y={1526} w={336} h={370} bg="#f9cfe0" name="বিয়েবাড়ির গেট" note="বিকাল পাঁচটায়"><Gate at={[168, 270]} s={0.35} /></Card>
      <Card x={372} y={1526} w={336} h={370} bg="#f9cfe0" name="রিকশা" note="মাঝখানে চাপা মিতু"><Rickshaw x={168} y={272} s={0.36} frame={10} /><Sit id="rb" who="baba" look={babaParty} x={116} y={176} s={0.32} seed={2} face="sheepish" pose={POSES.down} /><Sit id="ra" who="ma" look={maParty} x={222} y={176} s={0.32} seed={3} pose={POSES.down} front={<MaKit />} /><Sit id="rm" who="mitu" look={mituParty} x={169} y={204} s={0.28} seed={1} face="shock" pose={POSES.hold} front={<><MituKit /><GiftBox at={[0, -190]} s={0.9} /></>} /></Card>
      <Card x={720} y={1526} w={336} h={370} bg="#f9cfe0" name="রিকশাওয়ালা" note="মায়ের দৌড় দেখে হাই তোলেন"><Char look={rickshaw} x={164} y={262} s={0.41} frame={30} seed={4} face="sleepy" mouth={1} pose={POSES.yawn} /></Card>
    </svg>
  </AbsoluteFill>
);
