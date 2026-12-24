// Everyday things for script v2: fridge, jars, biscuit tin, wallet, keys, socks, the doll in Ma's red orna.
import React from "react";
import { INK, P } from "../dorji/chars";
import { HIND } from "../dorji/font";
import { HUMKI } from "./chars";

const J = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type At = { at?: P; s?: number; r?: number };
const tf = ({ at = [0, 0], s = 1, r = 0 }: At) => `translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`;

export const Keys: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <circle cy={-34} r={26} fill="none" stroke={INK} strokeWidth={18} /><circle cy={-34} r={26} fill="none" stroke="#c9ced8" strokeWidth={7} />
    {[[-16, "#ffd34d"], [16, "#dfe6ee"]].map(([a, c]) => <g key={a} transform={`rotate(${a} 0 -20)`}><path d="M-11 -14 H11 V14 L8 22 V84 L0 94 L-8 84 V22 L-11 14Z" fill={c as string} strokeWidth={6} /><path d="M9 44 h13 v12 h-13 M9 66 h11 v10 h-11" fill={c as string} strokeWidth={5} /></g>)}
    <path d="M26 -34 q30 6 34 34" strokeWidth={5} fill="none" /><rect x={42} y={0} width={38} height={46} rx={10} fill="#e8434f" strokeWidth={6} />
  </g>
);
export const Wallet: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}><path d="M-52 -46 L44 -58 L52 -30Z" fill="#8fd8a6" strokeWidth={5} /><rect x={-66} y={-42} width={132} height={88} rx={12} fill="#8a4f2c" strokeWidth={7} /><path d="M-56 -28 H56 M-56 32 H56" stroke="#d9a066" strokeWidth={4} strokeDasharray="9 8" /><path d="M66 -14 H20 Q8 2 20 18 H66Z" fill="#a5653a" strokeWidth={6} /><circle cx={34} cy={2} r={7} fill="#ffd34d" strokeWidth={4} /></g>
);
export const Sock: React.FC<At & { c?: string }> = ({ c = "#e8434f", ...p }) => (
  <g transform={tf(p)} {...J}><path d="M-28 -84 H24 V-8 Q24 6 40 14 L74 28 Q92 42 78 60 Q72 68 56 68 H-4 Q-28 66 -28 40Z" fill={c} strokeWidth={7} /><path d="M-28 -62 H24 M-28 -40 H24" stroke="#fff" strokeWidth={9} /><path d="M56 22 Q46 44 58 66" stroke="#fff" strokeWidth={7} fill="none" /></g>
);
/** her new saree is cut from Ma's orna */
export const Doll: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}>
    <path d="M-30 -92 L-66 -56 M30 -92 L66 -56" strokeWidth={24} /><path d="M-30 -92 L-66 -56 M30 -92 L66 -56" stroke="#f3cba0" strokeWidth={12} />
    <path d="M-30 -104 H30 L54 0 l-14 -7 l-13 9 l-13 -9 l-14 9 l-14 -9 l-13 9 l-13 -9 l-14 7Z" fill="#e0243a" strokeWidth={7} /><path d="M-26 -96 L46 -22" stroke="#ffd34d" strokeWidth={8} />
    <circle cy={-146} r={46} fill="#f3cba0" strokeWidth={7} /><path d="M-48 -138 Q-54 -204 0 -200 Q54 -204 48 -138 Q30 -172 0 -172 Q-30 -172 -48 -138Z" fill="#7a3b22" strokeWidth={6} />
    {[-1, 1].map((d) => <path key={d} d={`M${d * 44} -150 q${d * 26} 14 ${d * 14} 50`} stroke="#7a3b22" strokeWidth={15} fill="none" />)}
    <path d="M-16 -142 h.1 M16 -142 h.1" strokeWidth={12} /><path d="M-12 -124 q12 12 24 0" strokeWidth={5} fill="none" />
  </g>
);
export const Mishti: React.FC<At & { bite?: boolean }> = ({ bite, ...p }) => (
  <g transform={tf(p)} {...J}><path d={bite ? "M-30 0 A30 30 0 0 1 8 -29 Q0 -18 12 -12 Q8 0 26 0 Q30 4 28 10 A30 30 0 0 1 -30 0Z" : "M-30 0 A30 30 0 1 1 30 0 A30 30 0 1 1 -30 0Z"} fill="#fff6e0" strokeWidth={6} /><path d="M-16 -8 q4 -8 12 -10" stroke="#e8cfa0" strokeWidth={5} fill="none" /></g>
);
/** box of sweets, lid off */
export const SweetBox: React.FC<At> = (p) => (
  <g transform={tf(p)} {...J}><path d="M-120 -44 L-98 -96 H98 L120 -44Z" fill="#fff" strokeWidth={6} />{[-66, -8].map((x) => <Mishti key={x} at={[x, -62]} />)}<Mishti at={[52, -60]} bite /><rect x={-126} y={-46} width={252} height={80} rx={8} fill="#e8434f" strokeWidth={8} /><text y={13} textAnchor="middle" fontSize={56} fontWeight={700} fill="#fff" stroke="none" fontFamily={HIND}>মিষ্টি</text></g>
);

/** fridge, foot centre at `at`, 420 × 1000; `open` swings the big door to the right */
export const Fridge: React.FC<At & { open: number; onTop?: React.ReactNode; keys?: boolean }> = ({ open, onTop, keys = true, ...p }) => {
  const W = 420, d = open;
  return (
    <g transform={tf(p)} {...J}>
      <path d="M-170 -14 V8 M170 -14 V8" strokeWidth={40} />
      <rect x={-210} y={-1000} width={W} height={990} rx={34} fill="#e9756b" strokeWidth={11} />
      <rect x={-184} y={-700} width={368} height={660} rx={14} fill="#eaf8ff" strokeWidth={8} />
      {open > 0.05 && <g>
        <rect x={-176} y={-692} width={352} height={644} rx={10} fill="#fff7c4" stroke="none" opacity={0.7} />
        <path d="M-184 -470 H184 M-184 -250 H184" strokeWidth={14} /><path d="M-184 -470 H184 M-184 -250 H184" stroke="#bfe0ee" strokeWidth={5} />
        <SweetBox at={[0, -512]} s={1.12} />{keys && <Keys s={1.05} r={-86} at={[-40, -622]} />}
        <g transform="translate(-96 -262)"><path d="M-36 0 V-96 Q-36 -112 -16 -116 V-146 H16 V-116 Q36 -112 36 -96 V0Z" fill="#8fd0f0" strokeWidth={7} /></g><circle cx={10} cy={-296} r={36} fill="#e8434f" strokeWidth={7} /><circle cx={92} cy={-298} r={38} fill="#ff9a3c" strokeWidth={7} />
        <path d="M-130 -50 Q-120 -150 -40 -140 Q40 -170 60 -110 Q140 -130 140 -50Z" fill="#68b95a" strokeWidth={7} />
      </g>}
      <rect x={-210} y={-1000} width={W} height={280} rx={34} fill="#f08a80" strokeWidth={10} /><path d="M-172 -930 V-810" stroke="#fff" strokeWidth={20} />
      {/* the big door, hinged on the right */}
      <g transform={`translate(210 0) skewY(${open * 12}) scale(${1 - d * 1.3} 1)`}>
        <rect x={-W} y={-712} width={W} height={690} rx={30} fill={open > 0.76 ? "#fbe3de" : "#f08a80"} strokeWidth={10} />
        {open < 0.7 && <><path d="M-384 -640 V-430" stroke="#fff" strokeWidth={20} /><g transform="translate(-180 -470) rotate(-4)"><rect x={-132} y={-104} width={264} height={186} fill="#fff6a8" strokeWidth={6} /><circle cy={-92} r={14} fill="#e8434f" strokeWidth={5} /><text y={-22} textAnchor="middle" fontSize={62} fontWeight={700} fill={INK} stroke="none" fontFamily={HIND}>বাবার</text><text y={48} textAnchor="middle" fontSize={58} fontWeight={700} fill="#c61f2c" stroke="none" fontFamily={HIND}>মিষ্টি বন্ধ</text></g></>}
      </g>
      <g transform="translate(0 -1000)">{onTop}</g>
    </g>
  );
};

/** a jar whose label says one thing and whose inside is another. Foot at `at`, 190 wide, 250 high */
export const Jar: React.FC<At & { label: string; c: string; lid?: string; open?: boolean; fs?: number }> = ({ label, c, lid = "#3b8fd0", open, fs = 72, ...p }) => (
  <g transform={tf(p)} {...J}>
    <path d="M-70 -214 H70 Q96 -200 95 -168 V-22 Q95 0 72 0 H-72 Q-95 0 -95 -22 V-168 Q-96 -200 -70 -214Z" fill="#e4f5fb" strokeWidth={9} />
    <path d="M-86 -150 Q-40 -174 6 -154 T86 -158 V-24 Q86 -9 70 -9 H-70 Q-86 -9 -86 -24Z" fill={c} stroke="none" />
    <rect x={-80} y={-118} width={160} height={84} rx={8} fill="#fff6d8" strokeWidth={6} /><text y={-52} textAnchor="middle" fontSize={fs} fontWeight={700} fill={INK} stroke="none" fontFamily={HIND}>{label}</text>
    {open ? <ellipse cy={-214} rx={70} ry={14} fill={c} strokeWidth={8} /> : <rect x={-80} y={-252} width={160} height={42} rx={12} fill={lid} strokeWidth={9} />}
  </g>
);
export const SALT = "#ffffff", SUGAR = "#fbe9c0", CHILI = "#d9331f", TURMERIC = "#f2b01e";

/** the round biscuit tin of every house: no biscuits */
export const Tin: React.FC<At & { open: number }> = ({ open, ...p }) => (
  <g transform={tf(p)} {...J}>
    <ellipse cy={-150} rx={250} ry={92} fill="#26458f" strokeWidth={11} /><ellipse cy={-146} rx={222} ry={74} fill="#dbe6f0" strokeWidth={7} />
    {open > 0.4 && <g>{[["#e8434f", -130, -150], ["#ffd34d", -40, -176], ["#68b95a", 60, -160], ["#ff7ba8", 145, -150], ["#3b8fd0", -70, -116], ["#9b6bd1", 40, -106]].map(([c, x, y]) => <g key={c} transform={`translate(${x} ${y})`}><rect x={-38} y={-46} width={76} height={86} rx={9} fill="#f3e3c4" strokeWidth={6} /><rect x={-33} y={-28} width={66} height={50} fill={c as string} strokeWidth={5} /><path d="M-33 -12 H33 M-33 5 H33" strokeWidth={3} /></g>)}<path d="M120 -110 L210 -230" stroke="#fff" strokeWidth={13} /><path d="M120 -110 L210 -230" strokeWidth={5} /><path d="M206 -226 q60 -40 40 30 t40 70" stroke="#e8434f" strokeWidth={7} fill="none" /></g>}
    <path d="M-250 -150 V-10 Q-230 84 0 84 Q230 84 250 -10 V-150 Q230 -58 0 -58 Q-230 -58 -250 -150Z" fill="#2f5aa8" strokeWidth={11} />
    <ellipse cy={14} rx={150} ry={46} fill="#fff6d8" strokeWidth={7} /><text y={34} textAnchor="middle" fontSize={66} fontWeight={700} fill="#26458f" stroke="none" fontFamily={HIND}>বিস্কুট</text>
    <g transform={`translate(${open * 60} ${-150 - open * 330}) rotate(${open * 16})`}><path d="M-262 0 V30 Q-240 122 0 122 Q240 122 262 30 V0Z" fill="#26458f" strokeWidth={11} /><ellipse rx={262} ry={96} fill="#3b6fc9" strokeWidth={11} /><ellipse rx={176} ry={60} fill="none" stroke="#ffd34d" strokeWidth={9} />{[[-60, -8], [30, -20], [70, 16], [-14, 24]].map(([x, y]) => <g key={x}><ellipse cx={x} cy={y} rx={34} ry={18} fill="#e0a45a" strokeWidth={6} /></g>)}</g>
  </g>
);

/** yesterday's trousers over a chair, wallet in the back pocket */
export const TrouserChair: React.FC<At & { peek: number }> = ({ peek, ...p }) => (
  <g transform={tf(p)} {...J}>
    {[-190, 190].map((x) => <g key={x}><path d={`M${x} 420 V-420`} strokeWidth={46} /><path d={`M${x} 420 V-420`} stroke="#a5653a" strokeWidth={29} /></g>)}
    <rect x={-216} y={-440} width={432} height={74} rx={24} fill="#c98a55" strokeWidth={9} />
    <path d="M-150 -452 H150 L168 330 H30 L0 -60 L-30 330 H-168Z" fill="#5a6f9e" strokeWidth={11} /><path d="M-152 -396 H152" strokeWidth={8} /><path d="M0 -396 V-60" strokeWidth={6} />
    <g transform={`translate(78 ${-246 - peek * 62})`}><Wallet s={0.92} r={-5} /></g>
    <path d="M18 -262 H140 V-150 Q79 -100 18 -150Z" fill="#6d84b8" strokeWidth={9} /><path d="M28 -248 H130" stroke="#ffd98a" strokeWidth={5} strokeDasharray="12 9" />
  </g>
);
/** two feet under a lungi: one sock */
export const TwoFeet: React.FC<{ wiggle: number }> = ({ wiggle }) => (
  <g {...J}>
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(${540 + d * 190} 0)`}>
        <rect x={-84} y={700} width={168} height={720} fill={d < 0 ? HUMKI.baba.skin : "#e8434f"} strokeWidth={14} />
        <path d={`M-92 1370 H92 Q104 1470 150 1510 Q200 1590 110 1600 H-110 Q-150 1590 -120 1510Z`} fill={d < 0 ? HUMKI.baba.skin : "#e8434f"} strokeWidth={14} transform={d > 0 ? undefined : "scale(-1 1)"} />
        {d < 0 ? [0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={-140 + i * 52} cy={1580 - Math.abs(Math.sin(wiggle * 6 + i * 0.6)) * 18} rx={34 - i * 2.5} ry={36 - i * 2} fill={HUMKI.baba.skin} strokeWidth={10} />) : <><path d="M-84 960 H84 M-84 1060 H84 M-84 1160 H84" stroke="#fff" strokeWidth={34} strokeLinecap="butt" /><path d="M100 1500 Q70 1545 90 1594" stroke="#fff" strokeWidth={22} fill="none" /></>}
      </g>
    ))}
    <path d="M60 300 H1020 L1060 1000 Q540 1060 20 1000Z" fill={HUMKI.baba.legs} strokeWidth={14} /><path d="M220 300 L200 1010 M430 300 L420 1024 M650 300 L660 1024 M860 300 L880 1010 M40 560 H1040 M30 800 H1050" stroke="#cfe8cf" strokeWidth={12} opacity={0.75} fill="none" />
  </g>
);
export const Smoke: React.FC<{ x: number; y: number; d: number; t: number }> = ({ x, y, d, t }) => <g>{[0, 1, 2].map((i) => { const q = (t * 1.4 + i / 3) % 1; return <circle key={i} cx={x + d * q * 190} cy={y - q * 90 + Math.sin(t * 8 + i) * 10} r={20 + q * 44} fill="#fff" stroke={INK} strokeWidth={6} opacity={1 - q} />; })}</g>;
export const Bubble: React.FC<{ x: number; y: number; s: number; children: React.ReactNode }> = ({ x, y, s, children }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...J}><circle r={120} fill="#fffdf6" strokeWidth={9} />{children}<g transform="translate(92 -86)"><circle r={42} fill="#e02f3c" strokeWidth={7} /><text y={24} textAnchor="middle" fontSize={70} fontWeight={700} fill="#fff" stroke="none" fontFamily={HIND}>?</text></g></g>;
export const Rolling: React.FC<At & { t: number }> = ({ t, ...p }) => (
  <g transform={tf(p)} {...J}><ellipse rx={150} ry={40} fill="#c98a55" strokeWidth={8} /><ellipse cy={-8} rx={104 + Math.sin(t * 9) * 8} ry={24} fill="#fbe9c0" strokeWidth={6} /><g transform={`translate(0 ${-24 + Math.sin(t * 9) * 9})`}><path d="M-150 0 H150" strokeWidth={27} /><path d="M-150 0 H150" stroke="#e0a468" strokeWidth={14} /><path d="M-92 0 H92" strokeWidth={46} /><path d="M-92 0 H92" stroke="#c98a4a" strokeWidth={32} /></g></g>
);
