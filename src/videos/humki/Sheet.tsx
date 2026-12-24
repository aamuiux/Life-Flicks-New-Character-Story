// Character sheets for approval: 1 = the people, 2 = the flooded room, the lost things and the props.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, CharProps, INK, Look, POSES } from "../dorji/chars";
import { Card, Txt } from "../babama/Sheet";
import { MituKit } from "../babama/chars";
import { MaKit } from "../chokh/chars";
import { Umbrella } from "../idris/chars";
import { Alna, Cat, ChorKit, GaanKhata, HalimGoat, HalimKit, HUMKI, HumkiPhone, LoneSandal, Mike, Nyakra, OldTV, RafiqKit, Remote, SaltPack, Scissors, Tiffin } from "./chars";

const { mitu, ma, baba, halim, chor, rafiq } = HUMKI;
type Item = { look: Look; name: string; note: string; bg: string; back?: React.ReactNode } & Partial<CharProps>;
const PEOPLE: Item[] = [
  { look: mitu, name: "মিতু", note: "হুমকি চালায়, টাকা নেয়", bg: "#bfe6f5", s: 0.6, face: "sly", pose: { l: [-150, -330], le: [-160, -230], r: [66, -200], re: [158, -232] }, front: <><MituKit /><HumkiPhone at={[-152, -392]} s={0.8} waves="left" /></> },
  { look: ma, name: "মা", note: "“আমি এসে যদি পাই...!”", bg: "#ffe3a3", face: "angry", mouth: 0.7, pose: { l: [-66, -200], le: [-158, -232], r: [150, -410], re: [172, -290] }, front: <><MaKit /><path d="M150 -424 V-452" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M150 -424 V-452" stroke={ma.skin} strokeWidth={13} strokeLinecap="round" /></> },
  { look: ma, name: "মা", note: "চোর এলেও অবাক হন না", bg: "#ffe3a3", face: "flat", gaze: 1, pose: { l: [-66, -200], le: [-158, -232], r: [116, -230], re: [146, -240] }, front: <><MaKit /><Nyakra at={[120, -214]} /></> },
  { look: ma, name: "মা", note: "গান ধরলে", bg: "#ffe3a3", face: "happy", mouth: 1, pose: { l: [-44, -236], le: [-140, -220], r: [156, -360], re: [160, -250] }, front: <><MaKit /><GaanKhata at={[-44, -226]} s={0.6} r={-8} /></> },
  { look: baba, name: "বাবা", note: "আলমারি কেন আগলান?", bg: "#d5efc0", s: 0.66, face: "sheepish", gaze: -1, pose: { l: [-172, -300], le: [-130, -310], r: [172, -300], re: [130, -310] }, back: <Alna at={[168, 452]} s={0.78} /> },
  { look: halim, name: "হালিম চাচা", note: "তিন মাস ধরে ছাগল নাই", bg: "#ffd7bf", face: "sad", pose: { l: [-112, -170], r: [120, -280], re: [150, -210] }, front: <><HalimKit /><path d="M120 -280 q34 30 6 70 q-34 44 10 90" stroke={INK} strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M120 -280 q34 30 6 70 q-34 44 10 90" stroke="#e0b56a" strokeWidth={8} fill="none" strokeLinecap="round" /></> },
  { look: chor, name: "চোর", note: "“আপা, আর ডাইকেন না!”", bg: "#d9d3ee", s: 0.6, face: "sheepish", pose: { l: [-116, -566], le: [-176, -420], r: [116, -566], re: [176, -420] }, front: <><ChorKit /><OldTV at={[0, -604]} s={0.95} /></> },
  { look: rafiq, name: "রফিক ভাই", note: "৩ বছর আগে লবণ আনতে যান", bg: "#d9d3ee", face: "sad", pose: { l: [-112, -170], r: [136, -270], re: [156, -210] }, front: <><RafiqKit /><SaltPack at={[138, -300]} s={0.9} /></> },
];

const Frame: React.FC<{ id: string; w: number; h: number; children: React.ReactNode }> = ({ id, w, h, children }) => (
  <><clipPath id={id}><rect x={4} y={4} width={w - 8} height={h - 100} rx={24} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></>
);

export const HumkiSheet1: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <Txt x={540} y={92} size={64}>মায়ের অদ্ভুত হুমকি</Txt>
      {PEOPLE.map(({ look, name, note, bg, back, ...p }, i) => (
        <Card key={i} x={24 + (i % 3) * 348} y={130 + Math.floor(i / 3) * 592} w={336} h={576} bg={bg} name={name} note={note}>
          {back}<Char look={look} x={168} y={458} s={0.72} frame={30} seed={i + 1} {...p} />
        </Card>
      ))}
      <Card x={720} y={1314} w={336} h={576} bg="#ffd7bf" name="ছাগল আর দুই বাচ্চা" note="হারিয়েছিল একটা!">
        <HalimGoat at={[142, 300]} s={0.86} sorry /><HalimGoat at={[84, 440]} s={0.5} kid /><HalimGoat at={[232, 452]} s={0.5} kid />
      </Card>
    </svg>
  </AbsoluteFill>
);

const PILE: [number, number, number, string, string][] = [
  [470, 520, -1, "#4aa3d8", "#ffd34d"],
  [620, 520, 3, "#e8434f", "#6a4fc4"],
  [420, 552, -10, "#68b95a", "#6a4fc4"],
  [545, 552, 9, "#9b6bd1", "#ffd34d"],
  [670, 552, 14, "#ffb62e", "#fff"],
  [375, 588, -7, "#ff7ba8", "#fff"],
  [488, 588, -11, "#4aa3d8", "#ffd34d"],
  [602, 588, -12, "#e8434f", "#6a4fc4"],
  [715, 588, -15, "#68b95a", "#ffd34d"],
  [350, 626, 9, "#9b6bd1", "#ffd34d"],
  [480, 626, 2, "#ffb62e", "#fff"],
  [610, 626, -13, "#ff7ba8", "#ffd34d"],
  [740, 626, -2, "#4aa3d8", "#6a4fc4"],
  [325, 664, 7, "#e8434f", "#6a4fc4"],
  [435, 664, 1, "#68b95a", "#ffd34d"],
  [545, 664, -5, "#9b6bd1", "#fff"],
  [655, 664, -10, "#ffb62e", "#ffd34d"],
  [765, 664, 0, "#ff7ba8", "#6a4fc4"],
  [310, 704, -3, "#4aa3d8", "#6a4fc4"],
  [428, 704, -15, "#e8434f", "#ffd34d"],
  [545, 704, 0, "#68b95a", "#fff"],
  [662, 704, 1, "#9b6bd1", "#ffd34d"],
  [780, 704, -4, "#ffb62e", "#6a4fc4"],
];
export const HumkiSheet2: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs><clipPath id="hk1"><rect x={24} y={24} width={1032} height={690} rx={28} /></clipPath></defs>
      <g clipPath="url(#hk1)">
        <rect x={24} y={24} width={1032} height={690} fill="#a9d4f5" /><rect x={24} y={540} width={1032} height={180} fill="#f3dfc0" stroke={INK} strokeWidth={6} />
        <Char look={mitu} x={545} y={800} s={0.95} frame={30} seed={2} face="shock" pose={{ l: [-160, -420], le: [-150, -310], r: [160, -420], re: [150, -310] }} front={<MituKit />} />
        <path d="M285 730 Q360 560 470 505 Q545 480 620 505 Q730 560 805 730Z" fill="#8a6a52" stroke={INK} strokeWidth={7} />
        {PILE.map(([x, y, r, c, st], i) => <LoneSandal key={i} at={[x, y]} r={r} c={c} strap={st} s={0.95} plain />)}
        <Char look={ma} x={208} y={690} s={0.98} frame={30} seed={3} face="angry" mouth={0.5} gaze={1} pose={{ l: [-66, -200], le: [-158, -232], r: [136, -290], re: [160, -230] }} front={<><MaKit /><Nyakra at={[138, -276]} s={0.95} /></>} />
        <Char look={chor} x={880} y={696} s={0.86} frame={30} seed={5} face="sheepish" gaze={-1} pose={{ l: [-116, -566], le: [-176, -420], r: [116, -566], re: [176, -420] }} front={<><ChorKit /><OldTV at={[0, -604]} s={0.95} /></>} />
      </g>
      <rect x={24} y={24} width={1032} height={690} rx={28} fill="none" stroke={INK} strokeWidth={6} />

      <Card x={24} y={734} w={336} h={380} bg="#ffe3a3" name="কাঁচি" note="মায়ের পায়ের শব্দ শুনে"><Scissors at={[168, 268]} s={0.92} walk={14} gx={-0.8} sweat /></Card>
      <Card x={372} y={734} w={336} h={380} bg="#ffe3a3" name="কাঁচি" note="ড্রয়ারে ভদ্র হয়ে শোয়া"><rect x={34} y={56} width={268} height={196} rx={14} fill="#c98a55" stroke={INK} strokeWidth={7} /><rect x={52} y={74} width={232} height={160} rx={8} fill="#8a5a36" stroke={INK} strokeWidth={5} /><Scissors at={[272, 154]} s={0.82} r={-90} plain /></Card>
      <Card x={720} y={734} w={336} h={380} bg="#ffe3a3" name="কাঁচি" note="পরদিন আবার পালাচ্ছে"><Scissors at={[146, 268]} s={0.9} walk={10} gx={0.9} bundle /></Card>

      <Card x={24} y={1130} w={336} h={380} bg="#d5efc0" name="বিড়াল" note="মা গুনগুন করলেই বাসা ছাড়ে"><Cat at={[158, 262]} s={0.98} bundle walk={10} /></Card>
      <Card x={372} y={1130} w={336} h={380} bg="#d5efc0" name="স্যান্ডেলের মিছিল" note="এক পায়েরই তেতাল্লিশটা"><Frame id="hk2" w={336} h={380}>{[[230, 130, "#e8434f", "#fff"], [96, 142, "#68b95a", "#ffd34d"], [250, 204, "#4aa3d8", "#ffd34d"], [110, 216, "#9b6bd1", "#ffd34d"], [220, 274, "#ffb62e", "#e8434f"], [76, 276, "#ff7ba8", "#6a4fc4"]].map(([x, y, c, st], i) => <LoneSandal key={i} at={[x as number, y as number]} c={c as string} strap={st as string} s={0.82} walk={i % 2 ? 16 : -16} />)}</Frame></Card>
      <Card x={720} y={1130} w={336} h={380} bg="#d5efc0" name="রিমোট ও টিফিন" note="বক্সটা ক্লাস টু থেকে নিখোঁজ"><Remote at={[84, 144]} s={1.1} r={-10} /><Tiffin at={[222, 176]} s={1.0} /></Card>

      <Card x={24} y={1526} w={336} h={370} bg="#f9cfe0" name="বিয়েবাড়ির মাইক" note="লোভের ফল"><Mike at={[150, 270]} s={0.74} />{[0, 1, 2].map((i) => <path key={i} d={`M${236 + i * 26} ${46 - i * 12} q${18 + i * 5} ${30 + i * 12} 0 ${60 + i * 24}`} stroke="#e8434f" strokeWidth={9} fill="none" strokeLinecap="round" />)}</Card>
      <Card x={372} y={1526} w={336} h={370} bg="#f9cfe0" name="গানের খাতা" note="যেটা কোনোদিন হারায়ই নাই"><GaanKhata at={[104, 144]} s={0.98} r={-6} /><GaanKhata at={[238, 176]} s={0.84} r={8} wrapped /></Card>
      <Card x={720} y={1526} w={336} h={370} bg="#f9cfe0" name="হারানো ছাতা" note="সাথে লবণের প্যাকেট"><Umbrella at={[110, 20]} s={0.76} r={-14} /><SaltPack at={[226, 160]} s={1.25} r={6} /></Card>
    </svg>
  </AbsoluteFill>
);
