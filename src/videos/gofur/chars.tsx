// Characters of "গফুর মিয়ার অদ্ভুত এক টাকা": looks plus their hand props, drawn with the shared <Char>.
import React from "react";
import { INK, Look, P } from "../dorji/chars";

const gofur: Look = { skin: "#b97c4a", hair: "#3a343a", style: "balding", top: "#8f9a6b", trim: "#5d6644", outfit: "panjabi", legs: "#7a4a5a", lungi: true, mustache: true, patches: true, fat: 0.8 };

export const GOFUR: Record<"gofur" | "gofurNight" | "palash" | "haru", Look> = {
  // miser shopkeeper: thin, bald, faded patched panjabi he will not replace
  gofur,
  // the same man on the night walk: muddy bare feet
  gofurNight: { ...gofur, barefoot: "#8a5f3c" },
  // shop boy: scared, always eating biscuits
  palash: { skin: "#dca36c", hair: "#1f1c24", style: "kid", top: "#f2b63c", outfit: "shirt", legs: "#3d5a8a", sleeve: 0.45, towel: "#d8434f", fat: 0.88 },
  // retired maths teacher: measures everything
  haru: { skin: "#e6ae78", hair: "#c9c6cf", style: "short", top: "#d9e6ef", trim: "#3f5f8a", outfit: "panjabi", legs: "#5b5a64", glasses: true, mustache: true, tape: true, fat: 1.05 },
};

/** the key bunch tied at গফুর's waist */
export const Keys: React.FC = () => (
  <g stroke={INK} strokeWidth={4}>
    <path d="M40 -182 q10 14 6 30" fill="none" />
    <circle cx={47} cy={-146} r={13} fill="none" stroke="#d9a62e" strokeWidth={7} />
    {[-22, 2, 26].map((a) => (
      <g key={a} transform={`rotate(${a} 47 -134)`}>
        <path d="M43 -134 h8 v34 h10 v8 h-10 v6 h-8Z" fill="#f0c23c" strokeLinejoin="round" />
      </g>
    ))}
  </g>
);

export const Coin: React.FC<{ at: P; r?: number }> = ({ at, r = 24 }) => (
  <g transform={`translate(${at[0]} ${at[1]})`}>
    <circle r={r} fill="#f4c74a" stroke={INK} strokeWidth={6} />
    <circle r={r * 0.68} fill="none" stroke="#a97a1c" strokeWidth={3} />
    <text y={r * 0.38} textAnchor="middle" fontSize={r * 1.1} fontWeight={700} fill="#7a540c" fontFamily="Hind Siliguri">১</text>
  </g>
);

export const Biscuit: React.FC<{ at: P }> = ({ at }) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(-14)`}>
    <path d="M-30 -24 H30 V4 q-12 -4 -12 8 q-10 -2 -10 12 H-30Z" fill="#e0a65a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {[[-16, -10], [2, -8], [-6, 8], [16, -12]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={3.5} fill="#8a5a25" />)}
  </g>
);

/** হারু মাস্টার's tape stretched between the two hands */
export const Tape: React.FC<{ a: P; b: P }> = ({ a, b }) => (
  <g strokeLinecap="round" fill="none">
    <path d={`M${a} L${b}`} stroke={INK} strokeWidth={30} />
    <path d={`M${a} L${b}`} stroke="#ffd23c" strokeWidth={20} />
    <path d={`M${a} L${b}`} stroke={INK} strokeWidth={12} strokeDasharray="2 14" strokeLinecap="butt" />
  </g>
);

/** white gamchha over the head for the night walk */
export const NightCloth: React.FC = () => (
  <g transform="translate(0 -428)" strokeLinejoin="round">
    <path d="M-136 110 C-184 -218 184 -218 136 110 L150 190 L84 168 L94 50 C112 -112 -112 -112 -94 50 L-84 168 L-150 190Z" fill="#f7f6f0" stroke={INK} strokeWidth={7} />
    <path d="M-136 96 L-90 96 M90 96 L136 96 M-138 128 L-88 128 M88 128 L138 128" stroke="#9fb4c8" strokeWidth={7} />
  </g>
);
