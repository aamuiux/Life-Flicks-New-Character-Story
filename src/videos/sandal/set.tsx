// A village house: front room with the open door, a shoe rack and a window. Floor starts at y 1710 (feet at 1790).
import React from "react";
import { INK } from "../rafi/art";

const ink = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const };

/** a sandal seen from the side-top; torn = the strap is snapped */
export const Sandal: React.FC<{ x: number; y: number; s?: number; rot?: number; torn?: boolean; fresh?: boolean }> = ({ x, y, s = 1, rot = 0, torn, fresh }) => {
  const sole = fresh ? "#f6f1e6" : "#a69683", strap = fresh ? "#e0613f" : "#6f5240";
  const band = (d: string, c: string, w = 17) => (
    <>
      <path d={d} stroke={INK} strokeWidth={w + 9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      <path d="M-82,0 C-82,-24 -50,-30 -10,-30 C30,-32 70,-40 88,-20 C100,-4 100,10 88,26 C70,42 30,36 -10,32 C-50,32 -82,26 -82,0 Z" fill={sole} {...ink} />
      <path d="M-70,0 C-60,-10 -30,-14 0,-14" stroke="#000" strokeOpacity={0.15} strokeWidth={5} fill="none" />
      {torn ? (
        <>
          {band("M52,-2 L-2,-26", strap)}
          {band("M52,-2 L34,16", strap)}
          <g transform="translate(-34,46) rotate(28)">{band("M0,0 L-40,8", strap, 15)}</g>
          <path d="M-60,-6 l14,10 l-10,8 M-30,18 l12,-6" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          {band("M52,-2 L-2,-26", strap)}
          {band("M52,-2 L-2,28", strap)}
        </>
      )}
      <circle cx={54} cy={-2} r={11} fill={strap} stroke={INK} strokeWidth={6} />
    </g>
  );
};

export const Home: React.FC<{ t: number; glow?: number; sandals?: boolean }> = ({ t, glow = 1, sandals = true }) => (
  <g>
    <defs>
      <linearGradient id="hwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e4cc" /><stop offset="1" stopColor="#ecc9a0" /></linearGradient>
      <linearGradient id="hfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a07a60" /><stop offset="1" stopColor="#755443" /></linearGradient>
      <linearGradient id="hout" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfeaf8" /><stop offset="1" stopColor="#fff3cf" /></linearGradient>
    </defs>
    <rect x={-200} y={-100} width={1480} height={1830} fill="url(#hwall)" />
    <rect x={-200} y={1480} width={1480} height={240} fill="#d8b48a" opacity={0.6} />
    <rect x={-200} y={1470} width={1480} height={14} fill="#8a5a3c" stroke={INK} strokeWidth={5} />
    {/* open door to the yard */}
    <rect x={20} y={560} width={330} height={1150} fill="#7a5236" stroke={INK} strokeWidth={8} />
    <rect x={46} y={586} width={278} height={1124} fill="url(#hout)" />
    <path d="M46,1300 C110,1230 170,1290 230,1240 C280,1210 300,1250 324,1230 V1710 H46 Z" fill="#8ec27e" />
    <circle cx={250} cy={720} r={50} fill="#fff6c9" opacity={0.9} />
    <path d="M46,586 L120,586 L46,1710 Z" fill="#6a4630" stroke={INK} strokeWidth={6} />
    {/* window with curtains */}
    <rect x={690} y={380} width={340} height={470} fill="#7a5236" stroke={INK} strokeWidth={8} />
    <rect x={714} y={404} width={292} height={422} fill="url(#hout)" stroke={INK} strokeWidth={6} />
    <path d="M860,404 V826 M714,615 H1006" stroke="#7a5236" strokeWidth={12} />
    <path d="M714,404 q40,200 0,422 h70 q20,-210 -10,-422 Z M1006,404 q-40,200 0,422 h-70 q-20,-210 10,-422 Z" fill="#d46a7e" opacity={0.92} stroke={INK} strokeWidth={5} />
    {/* wall frame and clock */}
    <rect x={420} y={420} width={190} height={150} fill="#fdf6e6" stroke="#7a5236" strokeWidth={14} />
    <circle cx={470} cy={490} r={22} fill="#e0a882" stroke={INK} strokeWidth={4} /><circle cx={540} cy={496} r={26} fill="#d9a07c" stroke={INK} strokeWidth={4} />
    <path d="M444,556 q26,-38 52,0 M514,556 q28,-42 56,0" fill="#5b6573" stroke={INK} strokeWidth={4} />
    <g transform="translate(520,290)">
      <circle r={64} fill="#fffaf0" {...ink} strokeWidth={8} />
      {[0, 3, 6, 9].map((i) => <path key={i} d="M0,-52 V-42" stroke={INK} strokeWidth={5} transform={`rotate(${i * 30})`} />)}
      <path d="M0,0 L-18,16" stroke={INK} strokeWidth={8} strokeLinecap="round" /><path d="M0,0 L28,-30" stroke={INK} strokeWidth={5} strokeLinecap="round" /><circle r={6} fill={INK} />
    </g>
    {/* shoe rack by the door */}
    <rect x={380} y={1500} width={290} height={210} fill="#946540" stroke={INK} strokeWidth={7} />
    <path d="M380,1590 H670 M380,1650 H670" stroke={INK} strokeWidth={6} />
    {sandals && (
      <>
        <Sandal x={450} y={1580} s={0.5} /><Sandal x={560} y={1580} s={0.5} rot={4} /><Sandal x={470} y={1644} s={0.5} rot={-4} /><Sandal x={590} y={1642} s={0.5} />
      </>
    )}
    {/* chair and side table */}
    <g>
      <rect x={760} y={1380} width={150} height={20} fill="#c79a62" {...ink} />
      <path d="M770,1400 V1700 M900,1400 V1700 M770,1230 V1380 M900,1230 V1380" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <path d="M770,1230 H900" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <path d="M770,1400 V1700 M900,1400 V1700" stroke="#a8714a" strokeWidth={7} />
    </g>
    <g>
      <rect x={950} y={1480} width={170} height={20} fill="#c79a62" {...ink} />
      <path d="M970,1500 V1710 M1100,1500 V1710" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <path d="M1000,1480 v-60 q30,-16 60,0 v60 Z" fill="#9fc9e0" {...ink} strokeWidth={5} />
    </g>
    {/* floor */}
    <rect x={-200} y={1710} width={1480} height={260} fill="url(#hfloor)" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-200 + i * 130},1714 L${-300 + i * 190},1960`} stroke="#5c3f33" strokeOpacity={0.5} strokeWidth={4} />)}
    <path d="M-200,1810 H1280 M-200,1900 H1280" stroke="#5c3f33" strokeOpacity={0.45} strokeWidth={4} />
    <path d="M350,1710 L190,1710 L-60,1960 L520,1960 Z" fill="#fff3bd" opacity={0.2 * glow} />
  </g>
);
