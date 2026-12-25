// Sets and props for "টিপুর রিচার্জ": the corner flexiload shop, phones, the folded paper, the "suggestion" book,
// the sick room and the Friday street. Flat shapes with ink outlines, to match the shared characters.
import React from "react";
import { INK } from "../dorji/chars";
import { HIND } from "../dorji/font";

export const STREET = 1600; // where customers stand, in front of the counter
export const BEHIND = 1390; // the shopkeeper's feet, hidden by the counter
const S = 7;
const txt = (size: number, fill: string, extra: React.SVGProps<SVGTextElement> = {}) => ({ fontSize: size, fill, fontFamily: HIND, fontWeight: 700, textAnchor: "middle" as const, ...extra });

/** wall clock: h, m in hours/minutes */
export const WallClock: React.FC<{ x: number; y: number; s?: number; h: number; m: number }> = ({ x, y, s = 1, h, m }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={64} fill="#fffdf6" stroke={INK} strokeWidth={S} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 -52 V-44`} stroke={INK} strokeWidth={5} transform={`rotate(${i * 30})`} />)}
    <path d="M0 0 V-30" stroke={INK} strokeWidth={9} strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m * 0.5})`} />
    <path d="M0 0 V-46" stroke="#d8323c" strokeWidth={6} strokeLinecap="round" transform={`rotate(${m * 6})`} />
    <circle r={7} fill={INK} />
  </g>
);

/** the shop: street, sign, back wall with posters and shelves. The counter is drawn separately, in front of the shopkeeper. */
export const ShopBack: React.FC<{ frame: number; night?: number; clock?: [number, number]; queue?: React.ReactNode; shutter?: number }> = ({ frame, night = 0, clock = [3, 10], shutter = 0 }) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill={night ? "#26305a" : "#9fd6f0"} />
    {/* buildings either side */}
    {[[-380, 360, "#f2b06b"], [1060, 300, "#a9a3e0"]].map(([bx, by, c], i) => (
      <g key={i}>
        <rect x={bx as number} y={by as number} width={420} height={1300} fill={night ? "#3b3f6e" : (c as string)} stroke={INK} strokeWidth={S} />
        {Array.from({ length: 6 }, (_, j) => <rect key={j} x={(bx as number) + 60 + (j % 2) * 170} y={(by as number) + 80 + Math.floor(j / 2) * 220} width={110} height={130} rx={8} fill={night ? (j % 3 ? "#ffd86b" : "#2b2f55") : "#d9f1ff"} stroke={INK} strokeWidth={5} />)}
      </g>
    ))}
    {/* the pavement and road */}
    <rect x={-400} y={1470} width={1880} height={1000} fill={night ? "#4a4d66" : "#b8b3a8"} />
    <rect x={-400} y={1470} width={1880} height={22} fill={night ? "#3a3d55" : "#9c968b"} />
    {/* the stall */}
    <rect x={30} y={400} width={1020} height={1080} fill={night ? "#7c6a52" : "#f3e3bd"} stroke={INK} strokeWidth={S} />
    {/* posters and shelves on the back wall */}
    <g opacity={night ? 0.55 : 1}>
      {[["#e8333f", "রিচার্জ", 120], ["#d64aa0", "বিকাশ", 330], ["#2b8fd6", "সিম কার্ড", 540]].map(([c, label, px], i) => (
        <g key={i} transform={`translate(${px} 470)`}>
          <rect width={180} height={230} rx={12} fill={c as string} stroke={INK} strokeWidth={6} />
          <rect x={20} y={24} width={140} height={110} rx={10} fill="#fff" opacity={0.9} />
          <text x={90} y={100} {...txt(40, c as string)}>{i === 0 ? "৳" : i === 1 ? "📱" : "▣"}</text>
          <text x={90} y={196} {...txt(38, "#fff")}>{label}</text>
        </g>
      ))}
      {/* shelf with SIM packs and phone covers */}
      <rect x={80} y={760} width={640} height={22} fill="#a0703f" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={95 + i * 70} y={680} width={52} height={80} rx={6} fill={["#ffd23c", "#2fb5a4", "#ef5b5b", "#6d7fe0"][i % 4]} stroke={INK} strokeWidth={4} />)}
      <rect x={80} y={930} width={640} height={22} fill="#a0703f" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i} transform={`translate(${120 + i * 100} 830)`}>
          <rect x={-26} y={0} width={52} height={100} rx={10} fill="#3c3f55" stroke={INK} strokeWidth={4} />
          <rect x={-18} y={10} width={36} height={70} rx={4} fill="#8fd3f4" />
        </g>
      ))}
      {/* earphones hanging on hooks */}
      {[800, 880].map((hx) => (
        <g key={hx}>
          <path d={`M${hx} 470 v20 q-30 60 -10 120 M${hx} 490 q30 60 10 120`} stroke="#f7f7f7" strokeWidth={7} fill="none" />
          <path d={`M${hx} 470 v20 q-30 60 -10 120 M${hx} 490 q30 60 10 120`} stroke={INK} strokeWidth={2} fill="none" opacity={0.4} />
          <circle cx={hx - 10} cy={612} r={12} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={hx + 10} cy={612} r={12} fill="#fff" stroke={INK} strokeWidth={4} />
        </g>
      ))}
      {/* photocopy machine */}
      <g transform="translate(790 860)">
        <rect x={0} y={60} width={220} height={240} rx={14} fill="#e9eaee" stroke={INK} strokeWidth={6} />
        <rect x={-10} y={30} width={240} height={46} rx={10} fill="#cfd2da" stroke={INK} strokeWidth={6} />
        <rect x={30} y={120} width={160} height={30} rx={6} fill="#fff" stroke={INK} strokeWidth={4} />
        <circle cx={180} cy={92} r={9} fill={(frame % 60) < 30 ? "#3bd36a" : "#1f8a43"} />
        <text x={110} y={260} {...txt(34, "#5a5f70")}>ফটোকপি</text>
      </g>
      <WallClock x={640} y={560} s={0.9} h={clock[0]} m={clock[1]} />
    </g>
    {/* the sign board */}
    <g>
      <rect x={10} y={210} width={1060} height={210} rx={18} fill="#14724d" stroke={INK} strokeWidth={S + 2} />
      <rect x={30} y={228} width={1020} height={174} rx={12} fill="none" stroke="#f6d34a" strokeWidth={5} />
      <text x={540} y={325} {...txt(104, "#fff", { stroke: INK, strokeWidth: 10, paintOrder: "stroke" })}>টিপু টেলিকম</text>
      <text x={540} y={385} {...txt(42, "#f6d34a")}>ফ্লেক্সিলোড • বিকাশ • ফটোকপি</text>
    </g>
    {/* the rolling shutter, half or fully down */}
    {shutter > 0 && (
      <g>
        <rect x={30} y={420} width={1020} height={780 * shutter} fill="#9aa0ad" stroke={INK} strokeWidth={S} />
        {Array.from({ length: Math.floor((780 * shutter) / 34) }, (_, i) => <path key={i} d={`M30 ${450 + i * 34} H1050`} stroke="#6f7686" strokeWidth={5} />)}
        <rect x={470} y={420 + 780 * shutter - 26} width={140} height={20} rx={8} fill="#5a6070" stroke={INK} strokeWidth={4} />
      </g>
    )}
    {/* night: one bulb under the sign */}
    {night > 0 && (
      <g>
        <circle cx={540} cy={470} r={420} fill="#ffe7a0" opacity={0.18} />
        <path d="M540 420 v30" stroke={INK} strokeWidth={5} />
        <circle cx={540} cy={466} r={20} fill="#fff6b8" stroke={INK} strokeWidth={5} />
      </g>
    )}
  </g>
);

export const Counter: React.FC<{ night?: number }> = ({ night = 0 }) => (
  <g>
    <rect x={40} y={1150} width={1000} height={40} rx={8} fill="#8a5a33" stroke={INK} strokeWidth={S} />
    <rect x={60} y={1188} width={960} height={300} fill={night ? "#16695f" : "#1f9e8f"} stroke={INK} strokeWidth={S} />
    <rect x={300} y={1240} width={480} height={170} rx={14} fill="#fffdf6" stroke={INK} strokeWidth={6} />
    <text x={540} y={1310} {...txt(50, "#d8323c")}>এখানে ফ্লেক্সিলোড</text>
    <text x={540} y={1375} {...txt(46, INK)}>করা হয়</text>
  </g>
);

/** a smartphone. screen: what is on it */
export type Screen = "keypad" | "done" | "ring" | "call" | "food" | "calf" | "charge" | "off";
export const BigPhone: React.FC<{ x: number; y: number; s?: number; r?: number; screen: Screen; frame: number; battery?: number; inner?: React.ReactNode; digits?: string }> = ({ x, y, s = 1, r = 0, screen, frame, battery, inner, digits = "" }) => {
  const W = 300, H = 600;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <rect x={-W / 2 - 14} y={-H / 2 - 14} width={W + 28} height={H + 28} rx={46} fill="#2b2d3c" stroke={INK} strokeWidth={S} />
      <clipPath id={`scr-${Math.round(x)}-${Math.round(y)}`}><rect x={-W / 2} y={-H / 2} width={W} height={H} rx={32} /></clipPath>
      <g clipPath={`url(#scr-${Math.round(x)}-${Math.round(y)})`}>
        <rect x={-W / 2} y={-H / 2} width={W} height={H} fill={screen === "call" || screen === "food" || screen === "calf" ? "#cfe6f7" : "#f4f7fb"} />
        {screen === "keypad" && (
          <g>
            <rect x={-130} y={-250} width={260} height={80} rx={14} fill="#fff" stroke="#c9d3e0" strokeWidth={4} />
            <text x={0} y={-196} {...txt(40, INK)}>{digits}</text>
            {Array.from({ length: 12 }, (_, i) => (
              <g key={i} transform={`translate(${-90 + (i % 3) * 90} ${-110 + Math.floor(i / 3) * 90})`}>
                <circle r={34} fill={(Math.floor(frame / 5) % 12) === i ? "#9fd6f0" : "#e6ecf4"} />
                <text y={14} {...txt(38, INK)}>{"১২৩৪৫৬৭৮৯*০#"[i]}</text>
              </g>
            ))}
          </g>
        )}
        {screen === "done" && (
          <g>
            <circle cx={0} cy={-40} r={100} fill="#2fb56a" stroke={INK} strokeWidth={6} />
            <path d="M-44 -40 l30 32 l58 -64" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x={0} y={120} {...txt(44, "#1f8a43")}>রিচার্জ সফল</text>
          </g>
        )}
        {screen === "ring" && (
          <g>
            <circle cx={0} cy={-70} r={80 + 14 * Math.abs(Math.sin(frame / 12))} fill="#2fb56a" opacity={0.25} />
            <circle cx={0} cy={-70} r={70} fill="#fff" stroke={INK} strokeWidth={5} />
            <text x={0} y={-48} {...txt(70, INK)}>👤</text>
            <text x={0} y={70} {...txt(40, INK)}>কল হচ্ছে…</text>
            <circle cx={0} cy={210} r={40} fill="#e8333f" />
          </g>
        )}
        {screen === "charge" && (
          <g>
            <rect x={-60} y={-170} width={120} height={240} rx={16} fill="none" stroke={INK} strokeWidth={9} />
            <rect x={-24} y={-190} width={48} height={20} rx={6} fill={INK} />
            <rect x={-46} y={-156 + 212 * (1 - (battery ?? 100) / 100)} width={92} height={212 * ((battery ?? 100) / 100)} rx={8} fill="#2fb56a" />
            <text x={0} y={-20} {...txt(70, "#fff", { stroke: INK, strokeWidth: 6, paintOrder: "stroke" })}>⚡</text>
            <text x={0} y={150} {...txt(44, INK)}>{Math.round(battery ?? 100)}%</text>
            <text x={0} y={215} {...txt(36, "#2b8fd6")}>📶 ডাটা ফুল</text>
          </g>
        )}
        {inner}
      </g>
      {battery !== undefined && screen !== "charge" && (
        <g transform={`translate(${W / 2 - 64} ${-H / 2 + 22})`}>
          <rect width={44} height={20} rx={4} fill="#fff" stroke={INK} strokeWidth={3} />
          <rect x={3} y={3} width={38 * battery / 100} height={14} rx={2} fill={battery < 45 ? "#e8a33f" : "#2fb56a"} />
        </g>
      )}
      <rect x={-40} y={-H / 2 - 4} width={80} height={14} rx={7} fill="#2b2d3c" />
    </g>
  );
};

/** an old button phone */
export const ButtonPhone: React.FC<{ x: number; y: number; s?: number; r?: number; wave?: number }> = ({ x, y, s = 1, r = 0, wave = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-50} y={-100} width={100} height={200} rx={20} fill="#3d4a5c" stroke={INK} strokeWidth={6} />
    <rect x={-36} y={-84} width={72} height={60} rx={6} fill="#b9e3a8" />
    {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-26 + (i % 3) * 26} cy={0 + Math.floor(i / 3) * 26} r={9} fill="#cfd6e0" />)}
    {wave > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${70 + i * 26} -60 q16 30 0 60`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={wave * (0.4 + 0.6 * Math.abs(Math.sin(i + wave * 6)))} />)}
  </g>
);

/** the folded paper with a foreign number in big hand-written digits */
export const Paper: React.FC<{ x: number; y: number; s?: number; r?: number; open: number }> = ({ x, y, s = 1, r = 0, open }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g transform={`scale(1 ${0.25 + 0.75 * open})`}>
      <rect x={-200} y={-130} width={400} height={260} fill="#fbf3dc" stroke={INK} strokeWidth={6} />
      <path d="M-200 -43 H200 M-200 43 H200" stroke="#d9c79c" strokeWidth={4} />
      {open > 0.5 && (
        <g opacity={(open - 0.5) * 2}>
          <text x={0} y={-50} {...txt(40, "#5a5f70")}>খোকার নম্বর</text>
          <text x={0} y={40} {...txt(58, "#2a3a8c")}>+৬০ ১২-৩৪৫ ৬৭৮৯</text>
        </g>
      )}
    </g>
  </g>
);

/** the book of debts. page: "cover" | "suggest" (ten taka, ten taka…) | "chacha" (only Fridays, no money) */
export const Khata: React.FC<{ x: number; y: number; s?: number; r?: number; open: number; page: "suggest" | "chacha"; rows?: number }> = ({ x, y, s = 1, r = 0, open, page, rows = 99 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {open < 0.5 ? (
      <g transform={`scale(${1 - open * 2} 1)`}>
        <rect x={0} y={-260} width={380} height={520} rx={12} fill="#c4473a" stroke={INK} strokeWidth={S} />
        <rect x={40} y={-170} width={300} height={140} rx={10} fill="#fbf3dc" stroke={INK} strokeWidth={5} />
        <text x={190} y={-110} {...txt(46, INK)}>{page === "suggest" ? "সাজেশনের" : "হিসাবের"}</text>
        <text x={190} y={-55} {...txt(46, "#d8323c")}>{page === "suggest" ? "বাকি" : "খাতা"}</text>
      </g>
    ) : (
      <g transform={`scale(${(open - 0.5) * 2} 1)`}>
        {[-1, 1].map((d) => (
          <g key={d}>
            <rect x={d < 0 ? -380 : 0} y={-260} width={380} height={520} fill="#fffdf6" stroke={INK} strokeWidth={6} />
            {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${d < 0 ? -360 : 20} ${-170 + i * 50} h340`} stroke="#bcd3ee" strokeWidth={3} />)}
          </g>
        ))}
        <path d="M0 -260 V260" stroke={INK} strokeWidth={6} />
        {page === "suggest" ? (
          Array.from({ length: 16 }, (_, i) => i < rows && (
            <text key={i} x={i < 8 ? -190 : 190} y={-180 + (i % 8) * 50} {...txt(38, "#2a3a8c")}>রনি — ১০ টাকা</text>
          ))
        ) : (
          <g>
            <text x={-190} y={-200} {...txt(44, "#d8323c")}>রশিদ চাচা</text>
            {Array.from({ length: 13 }, (_, i) => i < rows && (
              <text key={i} x={i < 6 ? -190 : 190} y={(i < 6 ? -130 : -200) + (i < 6 ? i : i - 6) * 50} {...txt(36, "#2a3a8c")}>শুক্রবার ✓</text>
            ))}
          </g>
        )}
      </g>
    )}
  </g>
);

export const Stool: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 -120 L-90 0 M70 -120 L90 0 M-40 -120 L-50 0 M40 -120 L50 0" stroke="#7a4a2a" strokeWidth={16} strokeLinecap="round" />
    <path d="M-70 -120 L-90 0 M70 -120 L90 0" stroke={INK} strokeWidth={4} fill="none" opacity={0.5} />
    <ellipse cx={0} cy={-124} rx={100} ry={26} fill="#b0773f" stroke={INK} strokeWidth={S} />
  </g>
);

/** the earbud, alone (moving from one ear to the other) */
export const Earbud: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 q10 60 -20 140" stroke="#f7f7f7" strokeWidth={6} fill="none" />
    <circle r={16} fill="#fff" stroke={INK} strokeWidth={5} />
  </g>
);

/** a small calf, tied to a post by the road */
export const Calf: React.FC<{ x: number; y: number; s?: number; frame: number }> = ({ x, y, s = 1, frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-140 -60 Q-200 -100 -240 -120" stroke="#7a5a3a" strokeWidth={6} fill="none" />
    {[-70, -30, 40, 80].map((lx) => <rect key={lx} x={lx - 12} y={-80} width={24} height={80} rx={8} fill="#e9dcc8" stroke={INK} strokeWidth={5} />)}
    <ellipse cx={0} cy={-120} rx={120} ry={66} fill="#f4ead8" stroke={INK} strokeWidth={S} />
    <ellipse cx={-30} cy={-140} rx={34} ry={24} fill="#8a5a3a" />
    <path d={`M110 -150 q30 ${-10 + Math.sin(frame / 8) * 10} 40 20`} stroke={INK} strokeWidth={6} fill="none" />
    <g transform={`translate(-130 -170) rotate(${Math.sin(frame / 20) * 6})`}>
      <ellipse rx={56} ry={46} fill="#f4ead8" stroke={INK} strokeWidth={S} />
      <ellipse cx={-30} cy={20} rx={26} ry={18} fill="#f2b9b0" stroke={INK} strokeWidth={4} />
      <circle cx={-8} cy={-10} r={7} fill={INK} />
      <path d="M20 -40 l26 -14 M-10 -44 l-18 -18" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    </g>
  </g>
);

/** after Friday prayers: a street with the mosque's dome and minaret behind */
export const FridayStreet: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="#a8dcf2" />
    <circle cx={880} cy={300} r={80} fill="#ffe27a" />
    <g transform="translate(540 1050)">
      <rect x={-300} y={-300} width={600} height={340} fill="#f4f0e4" stroke={INK} strokeWidth={S} />
      <path d="M-170 -300 C-170 -520 170 -520 170 -300Z" fill="#7fc9a8" stroke={INK} strokeWidth={S} />
      <path d="M0 -500 v-60" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-570} r={12} fill="#f6d34a" stroke={INK} strokeWidth={4} />
      <rect x={340} y={-640} width={80} height={680} fill="#f4f0e4" stroke={INK} strokeWidth={S} />
      <path d="M330 -640 L380 -740 L430 -640Z" fill="#7fc9a8" stroke={INK} strokeWidth={S} />
      {[-200, -60, 80].map((wx) => <path key={wx} d={`M${wx} 40 v-140 a60 60 0 0 1 120 0 v140Z`} fill="#6b5a4a" stroke={INK} strokeWidth={6} />)}
    </g>
    <rect x={-400} y={1090} width={1880} height={1400} fill="#c9c2b4" />
    {Array.from({ length: 8 }, (_, i) => {
      const q = ((frame / 60) * 0.06 + i / 8) % 1;
      return <path key={i} d={`M${-200 + q * 1500} ${1000 - i * 6} q20 -30 40 0`} stroke="#fff" strokeWidth={0} />;
    })}
  </g>
);

/** chacha's brother's flat: a plain room, a window, a bed */
export const SickRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="#e9d9b6" />
    <rect x={-400} y={1450} width={1880} height={1000} fill="#c7b089" />
    <path d="M-400 1450 H1480" stroke={INK} strokeWidth={S} />
    <g transform="translate(720 520)">
      <rect x={0} y={0} width={300} height={360} fill="#bfe6fa" stroke={INK} strokeWidth={S} />
      {[75, 150, 225].map((bx) => <path key={bx} d={`M${bx} 0 V360`} stroke="#5a5f70" strokeWidth={8} />)}
      <path d="M-20 0 H320" stroke={INK} strokeWidth={14} />
      <path d={`M-10 6 Q40 ${150 + Math.sin(frame / 50) * 20} 20 360`} stroke="#e8a0a0" strokeWidth={34} fill="none" opacity={0.9} />
    </g>
    {/* a ceiling fan's shadow turning on the wall */}
    <g transform={`translate(380 340) rotate(${frame * 6})`} opacity={0.12}>
      {[0, 120, 240].map((a) => <ellipse key={a} cx={0} cy={-90} rx={26} ry={90} fill={INK} transform={`rotate(${a})`} />)}
    </g>
    {/* the bed frame */}
    <rect x={20} y={1000} width={50} height={480} rx={10} fill="#8a5a33" stroke={INK} strokeWidth={S} />
    <rect x={40} y={1300} width={760} height={80} rx={14} fill="#a8703f" stroke={INK} strokeWidth={S} />
    <rect x={60} y={1380} width={30} height={100} fill="#8a5a33" stroke={INK} strokeWidth={5} />
    <rect x={760} y={1380} width={30} height={100} fill="#8a5a33" stroke={INK} strokeWidth={5} />
    <rect x={60} y={1150} width={260} height={110} rx={50} fill="#fffdf6" stroke={INK} strokeWidth={S} />
  </g>
);
export const Blanket: React.FC = () => (
  <g>
    <path d="M110 1180 Q450 1140 800 1200 L800 1320 L110 1320Z" fill="#6d7fe0" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
    <path d="M180 1200 l560 30 M180 1250 l580 20" stroke="#9aa8f0" strokeWidth={6} strokeDasharray="20 14" />
  </g>
);

/** a bowl of noodles: what the son eats in Malaysia */
export const Noodles: React.FC<{ x: number; y: number; s?: number; frame: number }> = ({ x, y, s = 1, frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => <path key={i} d={`M${-40 + i * 40} -60 q${14} ${-30 - Math.sin(frame / 10 + i) * 10} 0 -70`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" />)}
    <path d="M-110 -20 Q0 -40 110 -20 Q100 80 0 90 Q-100 80 -110 -20Z" fill="#e8333f" stroke={INK} strokeWidth={S} />
    <path d="M-90 -24 q20 -24 40 0 q20 -24 40 0 q20 -24 40 0 q20 -24 40 0" stroke="#f6d34a" strokeWidth={10} fill="none" />
    <path d="M60 -90 L-10 10 M84 -84 L10 14" stroke="#7a4a2a" strokeWidth={7} strokeLinecap="round" />
  </g>
);
