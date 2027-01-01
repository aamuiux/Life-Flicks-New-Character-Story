// The doctor's room inside a tree hollow (one night, one lamp), plus the few places the words fly to.
import React from "react";
import { INK, P } from "../dorji/chars";
import { HIND } from "../dorji/font";
import { J } from "../apon/chars";
import { Lamp } from "../apon/set";
import { Parrot } from "./chars";

/** round window; children are drawn outside it (origin = its centre, radius 190) */
export const Round: React.FC<{ at: P; s?: number; id?: string; lit?: boolean; children?: React.ReactNode }> = ({ at, s = 1, id = "w", lit, children }) => (
  <g transform={`translate(${at[0]} ${at[1]}) scale(${s})`} {...J}>
    <circle r={226} fill="#8a5330" strokeWidth={10} /><clipPath id={`pt${id}`}><circle r={190} /></clipPath>
    <g clipPath={`url(#pt${id})`}><rect x={-200} y={-200} width={400} height={400} fill={lit ? "#ffc65a" : "#1a2358"} stroke="none" />{!lit && <><path d="M96 -130 A50 50 0 1 1 46 -62 A44 44 0 0 0 96 -130Z" fill="#fff3c4" stroke="none" />{[[-120, -90], [-60, -140], [-20, -40], [-130, 10]].map(([x, y]) => <circle key={`${x}`} cx={x} cy={y} r={6} fill="#fff" stroke="none" />)}<path d="M-200 120 Q-110 40 -20 110 Q70 50 200 120 V200 H-200Z" fill="#101a40" stroke="none" /></>}{children}</g>
    <circle r={190} fill="none" strokeWidth={10} /><path d="M-216 196 H216 V232 H-216Z" fill="#a8683a" strokeWidth={9} />
  </g>
);
const Bottle: React.FC<{ x: number; y: number; c: string; h?: number; w?: number }> = ({ x, y, c, h = 84, w = 50 }) => <g {...J}><rect x={x - 11} y={y - h - 24} width={22} height={30} fill="#d9a95a" strokeWidth={6} /><path d={`M${x - w / 2} ${y} V${y - h + 20} Q${x - w / 2} ${y - h} ${x - 12} ${y - h} H${x + 12} Q${x + w / 2} ${y - h} ${x + w / 2} ${y - h + 20} V${y}Z`} fill={c} strokeWidth={7} /><path d={`M${x - w / 2 + 6} ${y - h * 0.5} h${w - 12} v${h * 0.3} h${-w + 12}Z`} fill="#fffaf0" stroke="none" /></g>;
export const Shelf: React.FC<{ at: P; s?: number }> = ({ at, s = 1 }) => <g transform={`translate(${at[0]} ${at[1]}) scale(${s})`}><Bottle x={-130} y={0} c="#5fb7e0" /><Bottle x={-66} y={0} c="#e5647a" h={62} w={56} /><Bottle x={2} y={0} c="#7ccf6a" h={104} /><Bottle x={66} y={0} c="#ffcf4a" h={70} w={58} /><Bottle x={132} y={0} c="#b48be0" h={92} /><g {...J}><path d="M-184 0 H184 V24 H-184Z" fill="#a8683a" strokeWidth={9} /><path d="M-140 24 V60 M140 24 V60" strokeWidth={14} /></g></g>;
export const Poster: React.FC<{ at: P; s?: number; r?: number }> = ({ at, s = 1, r = 0 }) => <g transform={`translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`} {...J}><rect x={-150} y={-190} width={300} height={390} fill="#fff6dc" strokeWidth={9} /><path d="M-22 -226 h44 v32 h-44Z" fill="#ffd034" strokeWidth={6} opacity={0.95} /><rect x={-116} y={-90} width={232} height={250} fill="#bfe6f5" strokeWidth={7} /><clipPath id="ptpos"><rect x={-112} y={-86} width={224} height={242} /></clipPath><g clipPath="url(#ptpos)"><Parrot x={0} y={264} s={0.68} face="flat" /></g><text y={-112} fontSize={78} textAnchor="middle" fontFamily={HIND} fontWeight={700} fill="#d0242f" stroke="none">নিখোঁজ</text></g>;
/** chalk board: a word goes to the air or to the belly */
export const Board: React.FC<{ at: P; s?: number; n?: number }> = ({ at, s = 1, n = 2 }) => <g transform={`translate(${at[0]} ${at[1]}) scale(${s})`} {...J}><rect x={-290} y={-200} width={580} height={400} rx={12} fill="#2f5d50" strokeWidth={34} /><rect x={-290} y={-200} width={580} height={400} rx={12} fill="none" stroke="#a8683a" strokeWidth={18} /><g stroke="#fff" strokeWidth={10} fill="none"><path d="M-236 -34 H-136 V30 H-196 L-222 56 L-220 30 H-236Z" />{n > 0 && <path d="M-110 -30 Q-40 -110 36 -116 M6 -138 L40 -116 L12 -92" />}{n > 1 && <path d="M-110 30 Q-40 110 36 112 M8 88 L40 112 L12 138" stroke="#ffe14a" />}</g>{n > 0 && <text x={154} y={-94} fontSize={74} textAnchor="middle" fontFamily={HIND} fontWeight={700} fill="#fff" stroke="none">বাতাস</text>}{n > 1 && <text x={154} y={136} fontSize={74} textAnchor="middle" fontFamily={HIND} fontWeight={700} fill="#ffe14a" stroke="none">পেট</text>}</g>;
/** the patient's bed: mattress top at y = 0 */
export const Bed: React.FC<{ at: P; w?: number }> = ({ at, w = 760 }) => <g transform={`translate(${at[0]} ${at[1]})`} {...J}>{[-1, 1].map((d) => <path key={d} d={`M${d * (w / 2 - 50)} 60 V230`} strokeWidth={54} />)}{[-1, 1].map((d) => <path key={d} d={`M${d * (w / 2 - 50)} 60 V226`} stroke="#8a5330" strokeWidth={36} />)}<rect x={-w / 2} y={56} width={w} height={64} rx={14} fill="#a8683a" strokeWidth={10} /><path d={`M${-w / 2 + 14} 66 Q${-w / 2 + 4} -12 ${-w / 2 + 70} -10 Q0 26 ${w / 2 - 70} -10 Q${w / 2 - 4} -12 ${w / 2 - 14} 66Z`} fill="#7fd0c8" strokeWidth={10} /><path d={`M${-w / 2 + 30} 40 Q0 66 ${w / 2 - 30} 40`} stroke="#fff" strokeWidth={12} fill="none" opacity={0.8} /></g>;
/** the room: curved wood walls, floor at y = floor */
export const Clinic: React.FC<{ floor?: number; window?: P | null; shelf?: P | null; lamp?: P; ws?: number; outside?: React.ReactNode; dark?: number; cord?: boolean }> = ({ floor = 1480, window = [840, 820], shelf = [230, 760], lamp = [540, 690], ws = 1, outside, dark = 0, cord = true }) => (
  <g>
    <defs><radialGradient id="ptwall" gradientUnits="userSpaceOnUse" cx={lamp[0]} cy={lamp[1] + 60} r={1150}><stop offset="0" stopColor="#f0b56a" /><stop offset="0.45" stopColor="#c9813f" /><stop offset="1" stopColor="#5f3526" /></radialGradient></defs>
    <rect x={-300} y={-300} width={1700} height={2600} fill="url(#ptwall)" />
    <g stroke="#7a4527" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5}>{[40, 150, 330, 480, 640, 770, 930, 1040].map((x, i) => <path key={x} d={`M${x} ${-100 + (i % 3) * 60} Q${x + (i % 2 ? 46 : -46)} ${floor / 2} ${x + (i % 2 ? -14 : 14)} ${floor - 40 - (i % 3) * 70}`} />)}</g>
    <rect x={-300} y={floor} width={1700} height={900} fill="#7d4a2e" /><path d={`M-300 ${floor} H1400`} stroke={INK} strokeWidth={10} /><path d={`M-300 ${floor + 110} H1400 M-300 ${floor + 250} H1400 M180 ${floor} V${floor + 110} M760 ${floor} V${floor + 110} M460 ${floor + 110} V${floor + 250} M980 ${floor + 110} V${floor + 250}`} stroke="#54301f" strokeWidth={8} />
    {shelf && <Shelf at={shelf} s={1.1} />}{window && <Round at={window} s={ws} id="room">{outside}</Round>}
    {cord ? <path d={`M${lamp[0]} -200 V${lamp[1] - 120}`} stroke={INK} strokeWidth={9} /> : <circle cx={lamp[0]} cy={lamp[1] - 100} r={13} fill="#ccd4e2" stroke={INK} strokeWidth={7} />}<Lamp x={lamp[0]} y={lamp[1]} s={1.5} />
    {dark > 0 && <rect x={-300} y={-300} width={1700} height={2600} fill="#1b1240" opacity={dark} />}
  </g>
);
/** the tree village at night: each hollow has a round window; lit = which are awake */
export const Village: React.FC<{ lit?: boolean[]; faces?: React.ReactNode[] }> = ({ lit = [], faces = [] }) => (
  <g><defs><linearGradient id="ptn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141a4e" /><stop offset="1" stopColor="#3b4a9c" /></linearGradient></defs><rect x={-300} y={-300} width={1700} height={2600} fill="url(#ptn)" />{[[90, 190], [300, 90], [520, 220], [760, 110], [980, 260], [420, 380]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={6} fill="#fff" />)}
    {[[180, 0], [870, 1]].map(([x, i]) => <g key={x} {...J}><path d={`M${x - 190} 1980 Q${x - 130} 1100 ${x - 150} 460 H${x + 150} Q${x + 130} 1100 ${x + 190} 1980Z`} fill="#6b4030" strokeWidth={11} /><path d={`M${x - 330} 560 Q${x - 380} 330 ${x - 130} 300 Q${x} 150 ${x + 150} 300 Q${x + 380} 340 ${x + 320} 560 Q${x} 690 ${x - 330} 560Z`} fill={i ? "#24508a" : "#1f6a72"} strokeWidth={11} />{[820, 1240, 1660].map((y, j) => <Round key={y} at={[x, y]} s={0.56} id={`v${i}${j}`} lit={lit[i * 3 + j] ?? false}>{lit[i * 3 + j] && faces[i * 3 + j]}</Round>)}</g>)}
  </g>
);
export const Desert: React.FC = () => (
  <g><defs><linearGradient id="ptd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f58a4a" /><stop offset="1" stopColor="#ffe29a" /></linearGradient></defs><rect x={-300} y={-300} width={1700} height={1700} fill="url(#ptd)" /><circle cx={240} cy={640} r={130} fill="#fff3c4" stroke={INK} strokeWidth={9} />
    <path d="M-300 1120 Q100 900 480 1090 Q820 940 1400 1130 V2300 H-300Z" fill="#eab04e" stroke={INK} strokeWidth={9} /><path d="M-300 1420 Q300 1260 760 1420 Q1060 1500 1400 1380 V2300 H-300Z" fill="#f6c765" stroke={INK} strokeWidth={9} />
    <g {...J}><path d="M140 1260 V960 M140 1130 H60 V1040 M140 1080 H218 V1000" strokeWidth={62} fill="none" /><path d="M140 1260 V960 M140 1130 H60 V1040 M140 1080 H218 V1000" stroke="#4fae5b" strokeWidth={42} fill="none" /></g>
    <path d="M980 1700 q-40 14 -76 2 M880 1740 q-40 14 -76 2 M1000 1800 q-40 14 -76 2" stroke="#c98a34" strokeWidth={12} fill="none" strokeLinecap="round" /></g>
);
