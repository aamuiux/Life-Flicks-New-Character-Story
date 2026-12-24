// YouTube Shorts thumbnail: the story title over a tearful Rafi and the breaking heart, on the rainy room.
// Text and face stay inside the middle of the frame, clear of the Shorts interface.
import React from "react";
import { AbsoluteFill } from "remotion";
import { FACE, Person, Pose } from "./art";
import { Room } from "./sets";
import { Heart } from "./Video";

const ARMS: Pose = { armL: [[-165, -380], [-150, -285]], armR: [[165, -380], [150, -285]] };
const line: React.CSSProperties = {
  position: "absolute", left: 0, right: 0, textAlign: "center", whiteSpace: "nowrap", lineHeight: 1.25,
  fontFamily: "'Nirmala UI', 'Noto Sans Bengali', sans-serif", fontWeight: 700,
  WebkitTextStroke: "18px #17102a", paintOrder: "stroke fill", textShadow: "0 14px 30px rgba(0,0,0,0.6)",
};

export const RafiThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#14101c" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <g style={{ filter: "blur(7px)" }}><g transform="translate(-170,0) scale(1.18)"><Room t={2} frame={40} rain={1} dawn={0} /></g></g>
      <rect width={1080} height={1920} fill="#141a45" opacity={0.38} />
      <radialGradient id="halo"><stop offset="0" stopColor="#9db8ff" stopOpacity={0.55} /><stop offset="1" stopColor="#9db8ff" stopOpacity={0} /></radialGradient>
      <circle cx={540} cy={1080} r={620} fill="url(#halo)" />
      <Person id="thumb" x={540} y={2390} s={2.05} pose={ARMS} tilt={4}
        face={{ ...FACE, sad: 1, smile: -0.55, wet: 1, open: 0.94, lookY: 0.1 }} />
      {/* one tear */}
      <path d="M410,1180 C392,1214 384,1232 392,1248 C402,1266 428,1262 432,1242 C436,1224 422,1206 410,1180 Z" fill="#bfe6ff" stroke="#4d78b8" strokeWidth={5} />
      <g transform="translate(540,1570) scale(1.12) translate(-540,-1255)"><Heart f={101} n={144} t={0} /></g>
      <linearGradient id="top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d0920" stopOpacity={0.92} /><stop offset="1" stopColor="#0d0920" stopOpacity={0} /></linearGradient>
      <rect width={1080} height={760} fill="url(#top)" />
      <radialGradient id="edge" cx="0.5" cy="0.55" r="0.75"><stop offset="0.6" stopColor="#0c0716" stopOpacity={0} /><stop offset="1" stopColor="#0c0716" stopOpacity={0.75} /></radialGradient>
      <rect width={1080} height={1920} fill="url(#edge)" />
    </svg>
    <div lang="bn" style={{ ...line, top: 250, fontSize: 190, color: "#ffffff" }}>যে কষ্ট</div>
    <div lang="bn" style={{ ...line, top: 475, fontSize: 138, color: "#ffd53d" }}>কেউ বোঝে না</div>
  </AbsoluteFill>
);
