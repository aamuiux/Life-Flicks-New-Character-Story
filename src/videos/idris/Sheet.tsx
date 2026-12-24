// Character sheets for approval: 1 = the people, 2 = the crows, the goat, the props and the hook moment.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, CharProps, INK, Look, P, POSES } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { AmmaAge, Brick, Crow, Crown, Goat, IDRIS, Pillow, PostmanKit, Sandals, Shine, Umbrella, Wig } from "./chars";

const Txt: React.FC<{ x: number; y: number; size: number; fill?: string; children: string }> = ({ x, y, size, fill = INK, children }) => (
  <text x={x} y={y} fontSize={size} fill={fill} textAnchor="middle" fontFamily={FONT} fontWeight={700}>{children}</text>
);

const Card: React.FC<{ x: number; y: number; w: number; h: number; bg: string; name: string; note: string; children: React.ReactNode }> = ({ x, y, w, h, bg, name, note, children }) => (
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
const PEOPLE: Item[] = [
  { look: IDRIS.ratan, name: "রতন", note: "ঘরজামাই, গল্প বলে", bg: "#ffe08a", face: "sheepish", pose: POSES.shrug },
  { look: IDRIS.idris, name: "ইদ্রিস পিয়ন", note: "কাকের ওস্তাদ", bg: "#bfe3c8", face: "smile", pose: POSES.pointR, front: <PostmanKit /> },
  { look: IDRIS.kadam, name: "কদম আলী", note: "শ্বশুর, রোজ খোঁটা দেন", bg: "#ffc3a8", face: "angry", pose: POSES.hips },
  { look: IDRIS.amma, name: "আম্মা", note: "রতনের মা", bg: "#cfe0f5", face: "smile", pose: POSES.hold, front: <AmmaAge /> },
  { look: IDRIS.parul, name: "পারুল", note: "রতনের বউ", bg: "#fbe3a0", face: "shock", pose: POSES.pointR },
  { look: IDRIS.dokandar, name: "চা দোকানদার", note: "“আমার না!”", bg: "#cdeee6", face: "shock", pose: POSES.raise },
  { look: IDRIS.chairman, name: "চেয়ারম্যান", note: "ভাষণের আগে", bg: "#f7cfe0", face: "happy", pose: POSES.pointR },
  { look: IDRIS.chairmanBald, name: "চেয়ারম্যান", note: "ভাষণের পরে", bg: "#f7cfe0", face: "shock", pose: POSES.headHold, front: <Shine /> },
  { look: IDRIS.king, name: "যাত্রার রাজা", note: "ছয় মাস টাক মাথায়", bg: "#d9cdf5", face: "sad", pose: POSES.hips, front: <Crown /> },
];

export const IdrisSheet1: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <Txt x={540} y={92} size={64}>ইদ্রিস পিয়নের অদ্ভুত কাক</Txt>
      {PEOPLE.map(({ look, name, note, bg, ...p }, i) => (
        <Card key={i} x={24 + (i % 3) * 348} y={130 + Math.floor(i / 3) * 592} w={336} h={576} bg={bg} name={name} note={note}>
          <Char look={look} x={168} y={458} s={0.72} frame={30} seed={i + 1} {...p} />
        </Card>
      ))}
    </svg>
  </AbsoluteFill>
);

/** twelve crows hauling রতন by the lungi; `at` = his feet */
export const Haul: React.FC<{ at: P; frame: number; s?: number; run?: boolean; mouth?: number; face?: CharProps["face"]; gaze?: number }> = ({ at, frame, s: size = 1, run, mouth = 0, face = "shock", gaze = 1 }) => {
  const leg = run ? Math.sin(frame * 0.3) * 38 : 34, hop = run ? -Math.abs(Math.cos(frame * 0.3)) * 22 : 0;
  const crows: [number, number, number][] = [
    [300, -470, 0.52], [290, -335, 0.52], [310, -205, 0.52], [290, -80, 0.52],
    [470, -520, 0.52], [470, -395, 0.52], [480, -265, 0.52], [465, -135, 0.52],
    [650, -480, 0.52], [655, -345, 0.52], [655, -215, 0.52], [640, -85, 0.52],
  ];
  const grab = (i: number): P => [82, -152 + (i % 5) * 26];
  return (
    <g transform={`translate(${at[0]} ${at[1] + hop}) scale(${size})`}>
      <g transform="rotate(9)">
        <Char look={IDRIS.ratanBare} x={0} y={0} s={1.02} frame={frame} seed={4} face={face} mouth={mouth} gaze={gaze} tilt={-10} stride={leg} pose={{ l: [-150, -400], le: [-150, -290], r: [30, -190], re: [130, -240] }} />
      </g>
      {crows.map(([x, y, s], i) => {
        const g = grab(i);
        return <path key={i} d={`M${g} Q${(g[0] + x) / 2} ${(g[1] + y) / 2 + 22} ${x} ${y + 50 * s}`} stroke="#8a5a2c" strokeWidth={5} fill="none" />;
      })}
      <path d="M50 -188 L150 -196 L138 -160 L160 -138 L136 -112 L156 -84 L44 -52Z" fill="#2f6fb5" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M52 -150 L140 -154 M50 -100 L142 -106 M96 -188 L94 -66" stroke="#cfe8cf" strokeWidth={4} opacity={0.75} />
      {crows.map(([x, y, s], i) => <Crow key={i} x={x} y={y} s={s} frame={frame} seed={i * 3.1} fly lean={-8} open={i % 3 === 0 ? 1 : 0} />)}
    </g>
  );
};

export const IdrisSheet2: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff3d6" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs><clipPath id="hookclip"><rect x={24} y={24} width={1032} height={650} rx={28} /></clipPath></defs>
      <g clipPath="url(#hookclip)">
        <rect x={24} y={24} width={1032} height={650} fill="#8fd3f0" />
        <path d="M0 520 Q260 420 540 500 T1080 470 V700 H0Z" fill="#7cc46a" stroke={INK} strokeWidth={6} />
        <path d="M0 600 Q400 570 1080 590 V700 H0Z" fill="#e6bd7c" stroke={INK} strokeWidth={6} />
        <Haul at={[200, 632]} frame={34} />
        <g stroke={INK} strokeWidth={7} strokeLinecap="round" opacity={0.7}><path d="M50 420 h70 M44 480 h50 M52 540 h64" /></g>
      </g>
      <rect x={24} y={24} width={1032} height={650} rx={28} fill="none" stroke={INK} strokeWidth={6} />

      <Card x={24} y={694} w={1032} h={400} bg="#d5e9c9" name="ইদ্রিসের কাক" note="গলায় ছোট খাকি ব্যাগ">
        <Crow x={140} y={270} s={0.95} frame={20} seed={1} />
        <Crow x={424} y={270} s={0.95} frame={20} seed={2} tilt={-26} />
        <Crow x={704} y={270} s={0.95} frame={20} seed={3} open={1} flip />
        <Crow x={902} y={170} s={0.72} frame={5} seed={0} fly />
      </Card>
      <Card x={24} y={1114} w={506} h={390} bg="#ffe08a" name="ইশকুলের ছাগল" note="নিয়মিত ক্লাস করে"><Goat x={200} y={284} s={0.86} frame={10} book /></Card>
      <Card x={550} y={1114} w={506} h={390} bg="#f0c9b8" name="দেয়াল পুরা হওয়ার পর" note="লেখাপড়া বন্ধ"><Goat x={230} y={284} s={0.86} frame={10} sad /></Card>

      <Card x={24} y={1524} w={336} h={372} bg="#f7cfe0" name="চুল" note="ঠিকানা: যাত্রাদল"><Crow x={158} y={146} s={0.74} frame={5} seed={0} fly bag carry={<Wig at={[0, 44]} s={0.95} />} /></Card>
      <Card x={372} y={1524} w={336} h={372} bg="#cfe0f5" name="ইট" note="ঠিকানা: ইশকুল"><Crow x={158} y={146} s={0.74} frame={5} seed={0} fly carry={<Brick at={[0, 24]} s={1.1} />} /></Card>
      <Card x={720} y={1524} w={336} h={372} bg="#cdeee6" name="হারানো জিনিস" note="ছাতাটা ইদ্রিসের">
        <Pillow at={[112, 78]} s={0.88} r={-8} />
        <Sandals at={[104, 200]} s={0.95} />
        <Umbrella at={[262, 24]} s={0.72} />
      </Card>
    </svg>
  </AbsoluteFill>
);
