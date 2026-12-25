// Cover (1080x1920) for "বন্ধুকে দেওয়া এক অদ্ভুত স্বীকৃতি": one question, one picture.
// The empty chair beside the hospital bed (someone has just got up: beads left on the seat,
// flask and old bag under it) and the words "৩ রাত". Everything that matters sits inside
// the 1080x1350 centre crop (y 285..1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { BedBack, BedFront, ChairBack, Drip, Flask, OldBag, Tasbih, Ward } from "./set";
import { CAST } from "./Video";

export const BondhuThumb: React.FC = () => {
  const bed = { x: 790, y: 1300, s: 1.1 };
  const chair = { x: 330, seat: 1330, s: 1.55 };
  return (
    <AbsoluteFill style={{ background: "#0a1020" }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920">
        <defs>
          {/* lamp light falls on the chair; the rest of the ward stays in night */}
          <radialGradient id="night" cx={chair.x} cy={1180} r={900} gradientUnits="userSpaceOnUse">
            <stop offset="0.22" stopColor="#081030" stopOpacity={0.12} />
            <stop offset="0.6" stopColor="#081030" stopOpacity={0.58} />
            <stop offset="1" stopColor="#050a1c" stopOpacity={0.82} />
          </radialGradient>
          <radialGradient id="lamp" cx={chair.x} cy={1180} r={430} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ffe9a8" stopOpacity={0.75} />
            <stop offset="1" stopColor="#ffe9a8" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="topShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#050a1c" stopOpacity={0.85} />
            <stop offset="0.65" stopColor="#050a1c" stopOpacity={0.6} />
            <stop offset="1" stopColor="#050a1c" stopOpacity={0} />
          </linearGradient>
        </defs>

        {/* the ward and the patient, asleep */}
        <Ward frame={20} clock={3} />
        <Drip x={1010} to={[bed.x + 62 * bed.s, bed.y - 150 * bed.s]} frame={20} />
        <BedBack x={bed.x} />
        <Char look={CAST.uncle} x={bed.x} y={bed.y} s={bed.s} frame={20} seed={2} face="sleepy" tilt={-9}
          pose={{ l: [-62, -150], le: [-118, -228], r: [62, -150], re: [118, -228] }} />
        <BedFront x={bed.x} />

        <rect width={1080} height={1920} fill="url(#night)" />
        <circle cx={chair.x} cy={1180} r={430} fill="url(#lamp)" />

        {/* the empty chair */}
        <ellipse cx={chair.x} cy={chair.seat + 182 * chair.s} rx={250} ry={38} fill="#000" opacity={0.35} />
        <OldBag x={chair.x + 70} y={chair.seat + 176 * chair.s} s={1.15} />
        <Flask x={chair.x - 80} y={chair.seat + 176 * chair.s} s={1.2} />
        {/* posts joining the back to the seat: nobody sits here to hide the gap */}
        {[-95, 95].map((d) => (
          <rect key={d} x={chair.x + d * chair.s - 17} y={chair.seat - 95 * chair.s} width={34} height={85 * chair.s} rx={10} fill="#3d7fbf" stroke={INK} strokeWidth={10} />
        ))}
        <ChairBack x={chair.x} y={chair.seat} s={chair.s} />
        <Tasbih x={chair.x + 90} y={chair.seat - 56} s={1.2} spin={0.6} />

        <rect width={1080} height={860} fill="url(#topShade)" />
        <text x={540} y={655} fontSize={330} fill="#ffd62e" stroke={INK} strokeWidth={36} paintOrder="stroke" strokeLinejoin="round"
          textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 16px 0 rgba(0,0,0,0.45))" }}>৩ রাত</text>
      </svg>
    </AbsoluteFill>
  );
};
