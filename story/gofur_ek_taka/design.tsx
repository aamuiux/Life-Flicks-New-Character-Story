// Character design sheet. Run from the repo root:
//   npx remotion still story/gofur_ek_taka/design.tsx GofurSheet out/gofur/characters.png
import React from "react";
import { registerRoot, Still } from "remotion";
import { HIND } from "../../src/videos/dorji/font";
import { Char, CharProps, POSES, Pose } from "../../src/videos/dorji/chars";
import { Biscuit, Coin, GOFUR, Keys, NightCloth, Tape } from "../../src/videos/gofur/chars";

type Shot = { label: string; look?: keyof typeof GOFUR } & Omit<CharProps, "x" | "y" | "frame" | "look">;
const eat: Pose = { l: [-112, -170], r: [46, -356], re: [142, -246] };
const count: Pose = { l: [-44, -228], le: [-132, -220], r: [44, -262], re: [136, -228] };
const reach: Pose = { l: [-104, -176], r: [176, -286], re: [136, -262] };
const measure: Pose = { l: [-150, -250], le: [-150, -212], r: [150, -250], re: [150, -212] };

const ROWS: { name: string; role: string; look: keyof typeof GOFUR; shots: Shot[] }[] = [
  {
    name: "গফুর মিয়া", role: "হাড়কিপটা দোকানদার", look: "gofur",
    shots: [
      { label: "টাকা গোনা", pose: count, face: "sly", front: <><Keys /><Coin at={[44, -282]} /></> },
      { label: "“এক টাকা কম!”", pose: POSES.headHold, face: "shock", front: <Keys /> },
      { label: "রাতে, ঘুমের মধ্যে", look: "gofurNight", pose: reach, face: "sleepy", front: <><NightCloth /><Keys /><Coin at={[163, -314]} /></> },
    ],
  },
  {
    name: "পলাশ", role: "দোকানের ছেলে, কথক", look: "palash",
    shots: [
      { label: "বিস্কুট", pose: eat, face: "happy", front: <Biscuit at={[46, -368]} /> },
      { label: "ভয়", pose: POSES.raise, face: "shock" },
      { label: "জেরার মুখে", pose: POSES.chest, face: "sheepish" },
    ],
  },
  {
    name: "হারু মাস্টার", role: "অবসরপ্রাপ্ত অঙ্কের মাস্টার", look: "haru",
    shots: [
      { label: "মাপ নেওয়া", pose: measure, face: "flat", front: <Tape a={[-150, -250]} b={[150, -250]} /> },
      { label: "“চোরের পা আছে”", pose: POSES.pointR, face: "angry" },
      { label: "সন্দেহ", pose: POSES.hips, face: "sly" },
    ],
  },
];

const W = 1500, ROW = 600;
const body = ROWS.map((r, i) => (
  <g key={r.name} transform={`translate(0 ${i * ROW})`}>
    <rect x={16} y={16} width={W - 32} height={ROW - 32} rx={28} fill={["#fde9c8", "#d9ecf7", "#e4f1d8"][i]} />
    <text x={52} y={96} fontSize={60} fontWeight={700} fill="#1d1a24">{r.name}</text>
    <text x={52} y={142} fontSize={30} fontWeight={600} fill="#5a5466">{r.role}</text>
    {r.shots.map((s, j) => (
      <g key={s.label}>
        <Char {...s} look={GOFUR[s.look ?? r.look]} x={400 + j * 390} y={506} s={r.look === "palash" ? 0.6 : 0.68} frame={40} seed={i * 3 + j} />
        <text x={400 + j * 390} y={556} fontSize={30} fontWeight={600} textAnchor="middle" fill="#1d1a24">{s.label}</text>
      </g>
    ))}
  </g>
));

const Sheet: React.FC = () => (
  <svg width={W} height={ROW * ROWS.length} fontFamily={HIND} style={{ background: "#fff" }}>{body}</svg>
);
registerRoot(() => <Still id="GofurSheet" component={Sheet} width={W} height={ROW * ROWS.length} />);
