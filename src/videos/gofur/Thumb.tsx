// Cover for "গফুর মিয়ার অদ্ভুত এক টাকা": a dark hand passes the 500s and takes one glowing coin while Gofur holds his head.
// Never hint at the thief or the graveyard. Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK, POSES } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { Coin, GOFUR } from "./chars";
import { CashBox, PinchHand, ShopBack } from "./set";

const T: React.FC<{ y: number; size: number; fill: string; children: string }> = ({ y, size, fill, children }) => (
  <text x={540} y={y} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.16} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }}>{children}</text>
);
const CX = 815, CY = 1262;

export const GofurThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#141a3c" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <filter id="gblur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="8" /></filter>
        <linearGradient id="gshade" x1={0} y1={0} x2={0} y2={1}>
          <stop offset="0" stopColor="#05060f" stopOpacity={0.94} /><stop offset="0.3" stopColor="#05060f" stopOpacity={0.7} /><stop offset="0.45" stopColor="#05060f" stopOpacity={0} />
        </linearGradient>
        <radialGradient id="gglow" cx={CX} cy={CY} r={430} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffe27a" stopOpacity={0.95} /><stop offset="0.35" stopColor="#ffd24a" stopOpacity={0.4} /><stop offset="1" stopColor="#ffd24a" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="gvig" cx={540} cy={1050} r={1150} gradientUnits="userSpaceOnUse">
          <stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.65} />
        </radialGradient>
      </defs>
      <g filter="url(#gblur)"><g transform="translate(540 960) scale(1.5) translate(-520 -900)"><ShopBack sky="night" wipe={1} /></g></g>
      <rect width={1080} height={1920} fill="#1a2a6a" opacity={0.35} />
      <rect width={1080} height={1920} fill="url(#gshade)" />
      <Char look={GOFUR.gofur} x={460} y={1764} s={1.92} frame={20} seed={1} face="shock" gaze={1} pose={POSES.headHold} tilt={-4} />
      <rect x={-20} y={1600} width={1120} height={400} fill="#6b4527" stroke={INK} strokeWidth={10} />
      <CashBox x={540} y={1470} s={0.95} coins={2} />
      <rect width={1080} height={1920} fill="url(#gglow)" />
      <Coin at={[CX, CY]} r={82} />
      <PinchHand x={CX + 20} y={CY - 52} s={1.0} r={42} skin="#2c2a4c" sleeve="#17152e" line="#0a0918" />
      <rect width={1080} height={1920} fill="url(#gvig)" />
      <T y={402} size={98} fill="#fff">গফুর মিয়ার অদ্ভুত</T>
      <T y={664} size={214} fill="#ffd62e">এক টাকা!</T>
      <g transform="rotate(-2 540 1560)">
        <rect x={130} y={1488} width={820} height={136} rx={34} fill="#fffaf0" stroke={INK} strokeWidth={10} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }} />
        <text x={540} y={1584} fontSize={82} fill={INK} textAnchor="middle" fontFamily={FONT} fontWeight={700}>চোর <tspan fill="#d8222f">৫০০</tspan> ছোঁয় নাই!</text>
      </g>
    </svg>
  </AbsoluteFill>
);
