// Cover for "মায়ের চোখের ভাষা" (user's idea, 2026-12-25): the reel's very first frame. Ma's two huge eyes fill the picture,
// মিতু's hand sneaks towards the biscuits under them, and the only text is Ma's silent line. No title, round pictures or ribbon.
// Everything important sits in the 1080x1350 centre crop (y 285-1635).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Char, INK, POSES } from "../dorji/chars";
import { HIND as FONT } from "../dorji/font";
import { Hand } from "../humki/set";
import { Biscuit, CHOKH, MaKit, TalkingEyes } from "./chars";

export const ChokhThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#1f9aa0" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="cshade" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#1a0a2a" stopOpacity={0.9} /><stop offset="0.2" stopColor="#1a0a2a" stopOpacity={0.55} /><stop offset="0.33" stopColor="#1a0a2a" stopOpacity={0} /></linearGradient>
      </defs>
      <Char look={CHOKH.ma} x={540} y={3530} s={6.25} frame={30} seed={3} face="smile" gaze={0} pose={POSES.hold} front={<><MaKit />{[-1, 1].map((d) => <path key={d} d={`M${d * 58} -474 Q${d * 71} -462 ${d * 77} -448`} stroke="#ffd34d" strokeWidth={11.5} fill="none" />)}<TalkingEyes skin={CHOKH.ma.skin} gx={0.12} gy={0.75} size={1.04} brow={24} /></>} />
      <rect width={1080} height={1920} fill="url(#cshade)" />
      <g transform="translate(400 1522) scale(2.7)" stroke={INK}>
        <ellipse cy={22} rx={132} ry={28} fill="#fff" strokeWidth={7} /><ellipse cy={18} rx={104} ry={17} fill="#dff0f5" stroke="none" />
        {[[-76, -4], [-20, 0], [36, -2], [-48, -40], [8, -40]].map(([x, y]) => <Biscuit key={x} at={[x, y]} s={1.05} />)}
      </g>
      <g transform="translate(770 1502) rotate(24) scale(-1.3 1.3)"><Hand skin={CHOKH.mitu.skin} /><path d="M-900 -96 H-118 V96 H-900Z" fill={CHOKH.mitu.top} stroke={INK} strokeWidth={11} strokeLinejoin="round" /><path d="M-150 -90 V90" stroke="#ffd45e" strokeWidth={22} /></g>
      <text x={540} y={464} fontSize={156} fill="#fff" stroke={INK} strokeWidth={26} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle" fontFamily={FONT} fontWeight={700} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }}>হাত দিয়েই <tspan fill="#ffd62e">দেখ?</tspan></text>
    </svg>
  </AbsoluteFill>
);
