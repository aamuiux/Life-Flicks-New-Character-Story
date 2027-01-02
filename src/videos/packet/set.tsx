// Places of "প্যাকেটটা খুলবেন না": the father's home with the steel almirah, ভাবি's room with the telling window, the wedding hall, two pandals in one night, the showcase. Floor line at y = 1330.
import React from "react";
import { INK } from "../dorji/chars";
import { Wall, Window } from "../babama/set";
import { At, CAST, Dish, J, Packet, Person, Pile, tf, Tx } from "./chars";

const Marigold: React.FC<{ x: number; y: number; n: number; r?: number; c?: [string, string] }> = ({ x, y, n, r = 21, c = ["#ff9a2c", "#ffd34a"] }) => <g {...J}>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${x + Math.sin(i * 0.9 + x) * 4} ${y + i * r * 1.72})`}><circle r={r} fill={c[i % 2]} strokeWidth={6} /><path d={`M${-r * 0.4} 0 q${r * 0.4} ${-r * 0.5} ${r * 0.8} 0`} strokeWidth={4} fill="none" /></g>)}</g>;
/** the wedding hall: cloth folds, marigold strings, lamps */
export const Hall: React.FC<{ frame?: number; cloth?: [string, string]; soft?: boolean; /** keep the top clear for a title */ low?: number }> = ({ frame = 30, cloth = ["#b02468", "#8f1a56"], soft, low = 0 }) => (
  <g {...J}>
    <rect x={-60} y={-60} width={1200} height={1400} fill={cloth[0]} stroke="none" />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-20 + i * 150} -60 Q${20 + i * 150} 600 ${-10 + i * 150} 1330 H${56 + i * 150} Q${84 + i * 150} 600 ${48 + i * 150} -60Z`} fill={cloth[1]} stroke="none" />)}
    <path d="M-60 1160 H1140 V1330 H-60Z" fill="#ffd9a0" strokeWidth={9} /><path d="M-60 1196 H1140" stroke="#e0304e" strokeWidth={14} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 100 - 10} 1224 l32 36 l-32 36 l-32 -36Z`} fill={i % 2 ? "#e0304e" : "#16a3a8"} strokeWidth={6} />)}
    <rect x={-60} y={1330} width={1200} height={800} fill="#c8334a" strokeWidth={9} /><path d="M-60 1390 H1140 M-60 1412 H1140" stroke="#ffcf3a" strokeWidth={8} />{Array.from({ length: 15 }, (_, i) => <path key={i} transform={`translate(${60 + (i % 5) * 240 - (Math.floor(i / 5) % 2) * 110} ${1500 + Math.floor(i / 5) * 150})`} d="M0 -30 L44 0 L0 30 L-44 0Z" fill="#a8223a" stroke="none" />)}
    {[40, 190, 890, 1040].map((x, i) => <Marigold key={x} x={x} y={-20 + low} n={[20, 13, 13, 20][i]} />)}
    {[330, 750].map((x) => <g key={x} transform={`translate(${x} ${low})`}><path d="M0 -60 V150" strokeWidth={8} /><path d="M-52 150 H52 L40 250 Q0 282 -40 250Z" fill="#ffe98a" strokeWidth={9} /><path d="M-60 150 Q0 104 60 150Z" fill="#ffcf3a" strokeWidth={9} /><path d="M0 276 V318" stroke="#ffcf3a" strokeWidth={10} /></g>)}
    {!soft && Array.from({ length: 13 }, (_, i) => { const x = i * 90, y = 1090 + Math.sin((i % 4) / 4 * Math.PI) * 44; return <circle key={i} cx={x} cy={y} r={14} fill={Math.floor(frame / 16 + i) % 3 ? "#fff3a0" : "#16a3a8"} strokeWidth={6} />; })}
  </g>
);

export const Table: React.FC<At & { w?: number; h?: number; c?: [string, string] }> = ({ w = 620, h = 190, c = ["#fff3d8", "#ffcf3a"], ...p }) => <g transform={tf(p)} {...J}><path d={`M${-w / 2} ${-h} H${w / 2} L${w / 2 + 18} 0 H${-w / 2 - 18}Z`} fill={c[0]} strokeWidth={10} /><path d={`M${-w / 2 - 10} ${-44} H${w / 2 + 10} L${w / 2 + 18} 0 H${-w / 2 - 18}Z`} fill={c[1]} strokeWidth={8} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-w / 2 + 60 + i * (w - 120) / 5} ${-h + 22} V-60`} strokeWidth={5} opacity={0.3} />)}<rect x={-w / 2 - 24} y={-h - 24} width={w + 48} height={40} rx={14} fill={c[0]} strokeWidth={10} /></g>;

/** steel almirah, 400 wide and 850 tall, foot at (x, y). dust: the clean square where the packet used to sit */
export const Almirah: React.FC<At & { dust?: boolean; children?: React.ReactNode }> = ({ dust, children, ...p }) => (
  <g transform={tf(p)} {...J}>
    <path d="M200 0 V-850 L262 -890 V-36Z" fill="#3d6f88" strokeWidth={10} /><path d="M-200 -850 L-138 -890 H262 L200 -850Z" fill="#8fc0d4" strokeWidth={10} />
    {dust && <g><path d="M-76 -859 L-48 -880 H150 L124 -859Z" fill="#c9e6f0" stroke="#fff" strokeWidth={5} strokeDasharray="14 10" />{[[-120, -876], [-96, -900], [196, -886], [170, -910], [-150, -864]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={9} fill="#e9dcc0" strokeWidth={4} />)}</g>}
    <rect x={-200} y={-850} width={400} height={850} fill="#5c9ab6" strokeWidth={11} /><path d="M0 -826 V-120" strokeWidth={9} />
    <rect x={-172} y={-800} width={146} height={470} rx={8} fill="#cdeaf5" strokeWidth={9} /><path d="M-150 -470 L-60 -720 M-120 -420 L-50 -610" stroke="#fff" strokeWidth={14} />
    <path d="M30 -800 H170 V-620 H30Z M30 -580 H170 V-330 H30Z" fill="none" stroke="#3d6f88" strokeWidth={8} /><path d="M30 -470 V-396" strokeWidth={24} /><path d="M30 -470 V-396" stroke="#ffcf3a" strokeWidth={11} />
    <rect x={-172} y={-290} width={344} height={120} rx={8} fill="#4f8aa6" strokeWidth={8} /><path d="M-40 -230 H40" strokeWidth={22} /><path d="M-40 -230 H40" stroke="#ffcf3a" strokeWidth={10} /><path d="M-180 0 V-110 H180 V0" fill="#3d6f88" strokeWidth={9} />{children}
  </g>
);
export const Home: React.FC = () => <g><Wall fill="#ffdf9e" low="#f0b766" dots="#ffe9bb" floor={["#d9926a", "#c27a54"]} /></g>;
export const Calendar: React.FC<At> = (p) => <g transform={tf(p)} {...J}><path d="M0 -130 V-170" strokeWidth={8} /><rect x={-96} y={-130} width={192} height={260} fill="#fff" strokeWidth={9} /><rect x={-96} y={-130} width={192} height={104} fill="#58bce8" strokeWidth={8} /><path d="M-96 -44 Q-40 -96 10 -50 T96 -60 V-26 H-96Z" fill="#3f9a4a" strokeWidth={6} />{Array.from({ length: 15 }, (_, i) => <circle key={i} cx={-68 + (i % 5) * 34} cy={10 + Math.floor(i / 5) * 40} r={8} fill={i % 5 === 4 ? "#e0304e" : "#8d93aa"} stroke="none" />)}</g>;

/** ভাবি's room; whatever goes past in the street is behind her */
export const BhabiRoom: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g><Wall fill="#ffc1b0" low="#ee8f84" dots="#ffd3c6" floor={["#a9c98a", "#8fb274"]} />
    <Window x={190} y={300} w={700} h={620} curtain="#3bb273"><g {...J}><path d="M-20 620 V470 H740 V620Z" fill="#d9b98a" strokeWidth={8} /><path d="M40 470 V330 H230 V470Z" fill="#ffe08a" strokeWidth={8} /><path d="M14 340 L134 236 L256 340Z" fill="#c9573a" strokeWidth={8} /></g>{children}</Window></g>
);

/** old television, 380 wide, foot at (x, y) */
export const Tv: React.FC<At> = (p) => <g transform={tf(p)} {...J}><path d="M-10 -300 L-110 -450 M10 -300 L120 -440" strokeWidth={11} /><circle cx={-110} cy={-450} r={11} fill="#cfd6e2" strokeWidth={6} /><circle cx={120} cy={-440} r={11} fill="#cfd6e2" strokeWidth={6} /><path d="M-120 0 V-24 M120 0 V-24" strokeWidth={30} /><rect x={-190} y={-300} width={380} height={284} rx={26} fill="#7a4a34" strokeWidth={11} /><rect x={-164} y={-272} width={258} height={226} rx={34} fill="#8fd6f5" strokeWidth={9} /><path d="M-160 -130 H90 V-80 Q88 -50 60 -50 H-130 Q-160 -52 -160 -80Z" fill="#6cbf6a" strokeWidth={6} /><path d="M20 -92 V-142 M8 -92 V-142 M32 -92 V-142" stroke="#fff3d8" strokeWidth={6} /><circle cx={-70} cy={-184} r={17} fill="#b97c4a" strokeWidth={5} /><path d="M-88 -166 h36 l6 62 h-46Z" fill="#2f9e63" strokeWidth={5} /><path d="M-50 -150 L-10 -196" strokeWidth={13} /><path d="M-50 -150 L-10 -196" stroke="#ffe08a" strokeWidth={6} />{[-238, -178].map((y) => <circle key={y} cx={142} cy={y} r={21} fill="#ffcf3a" strokeWidth={7} />)}<path d="M120 -122 H166 M120 -100 H166 M120 -78 H166" strokeWidth={7} /></g>;

/** one wedding pandal at night, 480 wide */
export const Pandal: React.FC<At & { c: [string, string]; frame?: number; children?: React.ReactNode }> = ({ c, frame = 30, children, ...p }) => (
  <g transform={tf(p)} {...J}>
    <path d="M-220 0 V-560 H220 V0Z" fill="#ffe6a8" strokeWidth={10} /><path d="M-220 0 V-560 H-130 Q-110 -240 -190 -150 V0Z M220 0 V-560 H130 Q110 -240 190 -150 V0Z" fill={c[0]} strokeWidth={9} />
    <path d="M-262 -540 L-180 -690 Q0 -800 180 -690 L262 -540Z" fill={c[0]} strokeWidth={11} /><path d="M-130 -540 L-84 -732 Q-40 -752 0 -752 V-540Z M130 -540 L84 -732 L180 -690 L262 -540Z" fill={c[1]} strokeWidth={7} />
    <path d={`M-262 -540 ${Array.from({ length: 6 }, () => "q44 66 87.3 0").join(" ")}`} fill={c[1]} strokeWidth={9} />{Array.from({ length: 11 }, (_, i) => <circle key={i} cx={-240 + i * 48} cy={-560 - (i % 2) * 12} r={13} fill={Math.floor(frame / 14 + i) % 3 ? "#fff3a0" : "#7fe0ff"} strokeWidth={5} />)}{children}
  </g>
);
export const Night: React.FC = () => <g {...J}><defs><linearGradient id="pknight" x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#1a2158" /><stop offset="1" stopColor="#5a4a9a" /></linearGradient></defs><rect x={-60} y={-60} width={1200} height={1400} fill="url(#pknight)" stroke="none" />{Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(i * 397 + i * i * 53) % 1080} cy={130 + ((i * 263 + i * i * 31) % 680)} r={4 + (i % 3) * 2} fill="#fff3c0" stroke="none" />)}<circle cx={540} cy={330} r={88} fill="#fff3c0" strokeWidth={10} /><circle cx={512} cy={310} r={15} fill="#f0dc98" stroke="none" /><circle cx={566} cy={352} r={21} fill="#f0dc98" stroke="none" /><rect x={-60} y={1330} width={1200} height={800} fill="#6f5a8a" strokeWidth={9} /><path d="M-60 1560 Q540 1480 1140 1560 V2130 H-60Z" fill="#a8825e" strokeWidth={9} /></g>;
/** a dish of roast and polao carried past */
export const Tray: React.FC<At> = (p) => <g transform={tf(p)} {...J}><path d="M-150 -8 Q-120 44 0 46 Q120 44 150 -8Z" fill="#cfd6e2" strokeWidth={9} /><ellipse cy={-8} rx={150} ry={30} fill="#eef1f5" strokeWidth={9} /><path d="M-116 -12 Q-90 -94 0 -98 Q90 -94 116 -12 Q0 16 -116 -12Z" fill="#fff6d0" strokeWidth={8} /><path d="M-50 -66 C-60 -118 20 -140 50 -98 Q72 -60 30 -46 Q-20 -36 -50 -66Z" fill="#c9783a" strokeWidth={8} /><path d="M46 -102 L84 -134" strokeWidth={24} /><path d="M46 -102 L84 -134" stroke="#fff3d8" strokeWidth={11} />{[-80, -60, 76].map((x) => <circle key={x} cx={x} cy={-34} r={8} fill="#e0304e" strokeWidth={4} />)}</g>;

/** the showcase: glass doors nobody may open. 640 wide, 1000 tall, foot at (x, y) */
export const Showcase: React.FC<At & { lock?: boolean }> = ({ lock = true, ...p }) => (
  <g transform={tf(p)} {...J}>
    <path d="M-352 -1000 H352 L320 -1064 H-320Z" fill="#a8683a" strokeWidth={11} /><rect x={-330} y={-1000} width={660} height={1000} fill="#a8683a" strokeWidth={12} /><rect x={-292} y={-960} width={584} height={690} fill="#5f3527" strokeWidth={10} />
    {[-740, -500].map((y) => <rect key={y} x={-292} y={y} width={584} height={24} fill="#c98a4c" strokeWidth={7} />)}
    {[-196, 0, 196].map((x) => <Dish key={x} at={[x, -842]} s={0.9} />)}{[-196, 196].map((x) => <Dish key={`b${x}`} at={[x, -602]} s={0.9} />)}
    <Pile at={[-150, -300]} s={0.95} n={4} /><g transform="translate(140 -276)"><path d="M-62 -78 Q-62 0 0 0 Q62 0 62 -78Z" fill="#fff" strokeWidth={8} /><path d="M-60 -52 H60" stroke="#2f6fd0" strokeWidth={9} /><path d="M-70 -78 H70 Q50 -128 0 -130 Q-50 -128 -70 -78Z" fill="#fff" strokeWidth={8} /><circle cy={-140} r={13} fill="#2f6fd0" strokeWidth={6} /></g>
    <path d="M-250 -330 L-120 -900 M-206 -330 L-90 -830 M60 -330 L190 -900" stroke="#fff" strokeWidth={16} opacity={0.28} /><path d="M-292 -960 H292 V-270 H-292Z M0 -960 V-270" fill="none" strokeWidth={26} /><path d="M-292 -960 H292 V-270 H-292Z M0 -960 V-270" fill="none" stroke="#c98a4c" strokeWidth={12} />
    <path d="M-280 -226 H-16 V-44 H-280Z M16 -226 H280 V-44 H16Z" fill="#8f5630" strokeWidth={9} />{[-46, 46].map((x) => <circle key={x} cx={x} cy={-136} r={13} fill="#ffcf3a" strokeWidth={6} />)}
    {lock && <g transform="translate(0 -560)"><path d="M-28 -8 V-40 Q0 -84 28 -40 V-8" strokeWidth={26} fill="none" /><path d="M-28 -8 V-40 Q0 -84 28 -40 V-8" stroke="#cfd6e2" strokeWidth={11} fill="none" /><rect x={-54} y={-14} width={108} height={92} rx={14} fill="#ffcf3a" strokeWidth={10} /><circle cy={24} r={12} fill={INK} stroke="none" /><path d="M0 24 V50" strokeWidth={11} /></g>}
  </g>
);
/** the unwrapped box: lid gone, plates inside, a rim of the old red paper */
export const OpenBox: React.FC<At> = (p) => <g transform={tf(p)} {...J}><ellipse cy={4} rx={250} ry={22} fill="#000" opacity={0.18} stroke="none" /><path d="M-200 -190 L-160 -236 H160 L200 -190Z" fill="#6b4630" strokeWidth={9} /><Pile at={[0, -206]} s={1.28} n={4} /><path d="M-200 -190 H200 L186 0 H-186Z" fill="#d9a86a" strokeWidth={11} /><path d="M-200 -190 H200 L196 -130 L150 -104 L110 -134 L60 -96 L10 -130 L-50 -92 L-96 -128 L-150 -98 L-196 -132Z" fill="#e0304e" strokeWidth={8} />{[-140, -70, 0, 70, 140].map((x) => <circle key={x} cx={x} cy={-160} r={9} fill="#ffd34a" stroke="none" />)}<Dish at={[0, -44]} s={0.32} /></g>;
export { Marigold, Packet, Person, CAST, Tx };
