// Cover for "গফুর মিয়ার এক টাকা": a dark hand passes the 500s and takes one glowing coin while Gofur holds his head.
// Clean version (2026-12-25): no "অদ্ভুত", Gofur in the middle, the untouched 500s and the hand with the coin as round pictures.
// Never hint at the thief or the graveyard. Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK, POSES } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { Coin, GOFUR } from "./chars";
import { Sunburst } from "../dorji/set";
import { Portrait } from "../babama/Thumb";
import { CashBox, PinchHand } from "./set";

const T: React.FC<{ y: number; size: number; fill: string; children: string }> = ({ y, size, fill, children }) => (
  <text x={540} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.16} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }}>{children}</text>
);

export const GofurThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#141a3c" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="gshade" x1={0} y1={0} x2={0} y2={1}>
          <stop offset="0" stopColor="#05060f" stopOpacity={0.94} /><stop offset="0.3" stopColor="#05060f" stopOpacity={0.7} /><stop offset="0.45" stopColor="#05060f" stopOpacity={0} />
        </linearGradient>
        <radialGradient id="gglow" cx={0} cy={50} r={230} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffe27a" stopOpacity={0.95} /><stop offset="0.4" stopColor="#ffd24a" stopOpacity={0.45} /><stop offset="1" stopColor="#ffd24a" stopOpacity={0} /></radialGradient>
      </defs>
      <Sunburst a="#2b3478" b="#36408c" frame={40} cx={540} cy={1150} />
      <rect width={1080} height={1920} fill="url(#gshade)" />
      <g transform="translate(212 880) scale(0.82)"><Portrait id="cbox" x={0} y={0} ring="#fff" bg="#ffd45e"><CashBox x={0} y={46} s={0.42} coins={0} /></Portrait></g>
      <g transform="translate(868 880) scale(0.82)"><Portrait id="chand" x={0} y={0} ring="#fff" bg="#3b3f86">
        <circle r={230} fill="url(#gglow)" /><Coin at={[-18, 66]} r={74} /><PinchHand x={0} y={20} s={0.9} r={42} skin="#2c2a4c" sleeve="#17152e" line="#0a0918" />
      </Portrait></g>
      <Char look={GOFUR.gofur} x={540} y={1874} s={1.62} frame={20} seed={1} face="shock" gaze={0} pose={POSES.headHold} />
      <T y={404} size={136} fill="#fff">গফুর মিয়ার</T>
      <T y={640} size={214} fill="#ffd62e">এক টাকা!</T>
      <g transform="rotate(-2 540 1560)">
        <rect x={130} y={1488} width={820} height={136} rx={34} fill="#fffaf0" stroke={INK} strokeWidth={10} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }} />
        <text x={540} y={1584} fontSize={82} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>চোর <tspan fill="#d8222f">৫০০</tspan> ছোঁয় নাই!</text>
      </g>
    </svg>
  </AbsoluteFill>
);
