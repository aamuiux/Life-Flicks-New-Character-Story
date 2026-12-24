// Sets and props for "জব্বার মামার অদ্ভুত ভাঙা মুড়ি": the evening city, the school gate with the banyan,
// Jabbar mama's red-yellow van, the steel bowl, paper cones, and the gate twenty years later.
import React from "react";
import { INK } from "../dorji/chars";
import { HIND } from "../dorji/font";

const Line = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const };
export const GROUND = 1560; // outside the gate (street side)
export const YARD = 1400; // inside the gate (school yard)

/* ---------- evening city ---------- */
export const City: React.FC<{ frame: number; seller?: boolean; car?: number }> = ({ frame, car = 0 }) => {
  const t = frame / 60;
  return (
    <g>
      <defs>
        <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b2f6b" />
          <stop offset="0.55" stopColor="#d9607a" />
          <stop offset="1" stopColor="#f6a85a" />
        </linearGradient>
      </defs>
      <rect x={-400} y={-400} width={1880} height={GROUND + 400} fill="url(#dusk)" />
      {[[-200, 380, 300], [90, 520, 230], [300, 300, 260], [540, 460, 220], [740, 260, 280], [990, 420, 300]].map(([x, top, w], i) => (
        <g key={i}>
          <rect x={x} y={top} width={w} height={GROUND - top} fill={i % 2 ? "#2e2850" : "#3a3160"} {...Line} />
          {Array.from({ length: Math.floor((GROUND - top - 140) / 110) }, (_, r) => [0, 1, 2].map((c) => (
            <rect key={`${r}-${c}`} x={x + 30 + c * ((w - 60) / 3)} y={top + 40 + r * 110} width={(w - 60) / 3 - 26} height={60} fill={(r * 3 + c + i) % 4 === 0 ? "#3d3866" : "#ffd27a"} opacity={0.9} />
          )))}
        </g>
      ))}
      {/* footpath and road */}
      <rect x={-400} y={GROUND - 60} width={1880} height={60} fill="#8c8496" {...Line} />
      <rect x={-400} y={GROUND} width={1880} height={700} fill="#4a4658" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={((i * 320 - t * 260) % 1600) - 300} y={GROUND + 230} width={170} height={22} fill="#e6e2d6" />)}
      {/* a car crossing behind */}
      <g transform={`translate(${-500 + ((t * 420 + car) % 2200)} ${GROUND + 120})`}>
        <rect x={0} y={-90} width={340} height={90} rx={26} fill="#e8504f" {...Line} />
        <path d="M60 -90 L110 -160 H240 L290 -90Z" fill="#f0f4f8" {...Line} />
        {[70, 270].map((wx) => <circle key={wx} cx={wx} cy={0} r={34} fill="#2a2630" {...Line} />)}
        <circle cx={330} cy={-56} r={12} fill="#fff3b0" />
      </g>
      {/* street lamps */}
      {[120, 860].map((x) => (
        <g key={x}>
          <rect x={x - 8} y={GROUND - 520} width={16} height={460} fill="#3a3646" />
          <circle cx={x} cy={GROUND - 530} r={26} fill="#fff0b3" />
          <circle cx={x} cy={GROUND - 530} r={80} fill="#fff0b3" opacity={0.18} />
        </g>
      ))}
    </g>
  );
};

/* ---------- the school: building, bell, yard ---------- */
export const SchoolYard: React.FC<{ frame: number; heads?: number; bell?: number; later?: number }> = ({ frame, heads = 0, bell = 0, later = 0 }) => {
  const swing = Math.sin(frame / 60 * 14) * 18 * bell;
  const wall = later ? "#e7d6a6" : "#f1cf7f";
  return (
    <g>
      <rect x={-400} y={-400} width={1880} height={1000} fill="#9ad6f0" />
      <circle cx={180} cy={120} r={70} fill="#fff3a8" opacity={0.9} />
      <rect x={-140} y={150} width={1360} height={650} fill={wall} {...Line} />
      <rect x={-160} y={110} width={1400} height={60} fill="#c9653a" {...Line} />
      <rect x={340} y={190} width={400} height={80} rx={14} fill="#2f6b4f" {...Line} />
      <text x={540} y={248} fontSize={48} fill="#fdf6df" textAnchor="middle" fontFamily={HIND} fontWeight={700}>উচ্চ বিদ্যালয়</text>
      {/* windows; heads peep through them when the whole school wants to hear */}
      {[-60, 140, 760, 960].map((x, i) => (
        <g key={x}>
          <rect x={x} y={330} width={150} height={170} fill="#5b4a3a" {...Line} />
          {heads > 0 && (
            <g transform={`translate(${x + 75} ${500 - 70 * Math.min(1, heads * 1.6 - i * 0.15)})`}>
              <circle r={52} fill={["#dca36c", "#c98b55", "#e6ae78", "#b97c4a"][i]} {...Line} />
              <path d="M-52 -10 C-50 -70 50 -70 52 -10 Q0 -40 -52 -10Z" fill="#1f1c24" />
              <circle cx={-18} cy={4} r={9} fill={INK} /><circle cx={18} cy={4} r={9} fill={INK} />
              <ellipse cx={0} cy={28} rx={10} ry={13} fill="#7a2630" />
            </g>
          )}
          <path d={`M${x} 415 H${x + 150} M${x + 75} 330 V500`} stroke="#8a6a48" strokeWidth={8} />
        </g>
      ))}
      {/* door the kids pour out of */}
      <rect x={410} y={420} width={260} height={380} fill="#6b3f2a" {...Line} />
      {/* the bell on its post */}
      <g transform={`translate(330 330) rotate(${swing})`}>
        <path d="M0 0 V20" stroke={INK} strokeWidth={8} />
        <path d="M-34 70 C-34 20 34 20 34 70 L44 84 H-44Z" fill="#d9a53a" {...Line} />
        <circle cx={0} cy={92} r={10} fill="#8a6a2a" {...Line} />
      </g>
      {/* yard */}
      <rect x={-400} y={800} width={1880} height={YARD + 400 - 800} fill="#d8c08a" />
    </g>
  );
};

/** the iron gate and the low wall: drawn over the kids standing behind it */
export const Grille: React.FC<{ x0?: number; x1?: number; rust?: number }> = ({ x0 = -260, x1 = 600, rust = 0 }) => {
  const bar = rust ? "#6f5a48" : "#3c5f7a";
  const bars = [];
  for (let x = x0; x <= x1; x += 54) bars.push(x);
  return (
    <g>
      {bars.map((x) => (
        <g key={x}>
          <rect x={x - 8} y={800} width={16} height={YARD - 780} fill={bar} stroke={INK} strokeWidth={4} />
          <path d={`M${x - 14} 806 L${x} 770 L${x + 14} 806Z`} fill={bar} stroke={INK} strokeWidth={4} />
        </g>
      ))}
      <rect x={x0 - 20} y={860} width={x1 - x0 + 40} height={22} fill={bar} {...Line} />
      <rect x={x0 - 20} y={1240} width={x1 - x0 + 40} height={22} fill={bar} {...Line} />
      <rect x={x1 + 4} y={720} width={90} height={YARD - 700} fill="#d9d2c0" {...Line} />
      <rect x={x1 - 6} y={700} width={110} height={40} fill="#bfb7a3" {...Line} />
      <rect x={x1 + 94} y={1180} width={1400} height={YARD - 1160} fill="#d9d2c0" {...Line} />
      <rect x={-400} y={YARD} width={1880} height={800} fill="#c7b48a" />
      <path d={`M-400 ${YARD} H1480`} {...Line} />
    </g>
  );
};

export const Banyan: React.FC<{ x: number; frame: number; sway?: number }> = ({ x, frame, sway = 1 }) => {
  const w = Math.sin(frame / 60 * 1.4) * 8 * sway;
  return (
    <g>
      <path d={`M${x - 70} ${GROUND} C${x - 60} ${GROUND - 300} ${x - 90} ${GROUND - 600} ${x - 40} ${GROUND - 860} L${x + 60} ${GROUND - 860} C${x + 90} ${GROUND - 600} ${x + 70} ${GROUND - 300} ${x + 90} ${GROUND}Z`} fill="#7a5233" {...Line} />
      {[-150, -60, 140].map((dx, i) => <path key={i} d={`M${x + dx} ${GROUND - 760} q${8 + i * 4} 300 ${-4 + i * 6} 560`} stroke="#6a4528" strokeWidth={10} fill="none" />)}
      <g transform={`translate(${w} 0)`}>
        {[[-260, -980, 260], [40, -1120, 300], [300, -960, 240], [-80, -860, 220], [220, -820, 200]].map(([dx, dy, r], i) => (
          <circle key={i} cx={x + dx} cy={GROUND + dy} r={r} fill={i % 2 ? "#4f8f3f" : "#5fa34a"} {...Line} />
        ))}
      </g>
    </g>
  );
};

/* ---------- mama's van ---------- */
export const Van: React.FC<{ x: number; y?: number; s?: number; plain?: boolean }> = ({ x, y = GROUND, s = 1, plain }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-130, 150].map((wx) => (
      <g key={wx}>
        <circle cx={wx} cy={-60} r={60} fill="#2a2630" {...Line} />
        <circle cx={wx} cy={-60} r={22} fill="#9a95a3" {...Line} />
      </g>
    ))}
    <rect x={-230} y={-330} width={460} height={240} rx={16} fill={plain ? "#4f8fd6" : "#e8333f"} {...Line} />
    <rect x={-230} y={-330} width={460} height={46} fill={plain ? "#3c74b8" : "#ffcc33"} {...Line} />
    {!plain && (
      <g>
        <rect x={-200} y={-270} width={400} height={150} rx={10} fill="#ffd84a" {...Line} />
        <text x={0} y={-212} fontSize={44} fill="#c2242f" textAnchor="middle" fontFamily={HIND} fontWeight={700}>জব্বার মামার ঝালমুড়ি</text>
        <text x={0} y={-150} fontSize={36} fill={INK} textAnchor="middle" fontFamily={HIND} fontWeight={700}>আগে টাকা, পরে মুড়ি</text>
      </g>
    )}
    {plain && <text x={0} y={-190} fontSize={64} fill="#fff" textAnchor="middle" fontFamily={HIND} fontWeight={700}>ঝালমুড়ি</text>}
    {/* the counter: pickle jars and the sack of muri */}
    <rect x={-250} y={-350} width={500} height={24} fill="#a86a38" {...Line} />
    {!plain && [["#8a5a2a", -200], ["#c2242f", -130], ["#6b8f2a", -60]].map(([c, jx]) => (
      <g key={jx as number}>
        <rect x={(jx as number) - 26} y={-440} width={52} height={90} rx={10} fill="#f4f6f8" {...Line} />
        <rect x={(jx as number) - 20} y={-410} width={40} height={54} rx={6} fill={c as string} />
        <rect x={(jx as number) - 22} y={-454} width={44} height={18} fill="#e8333f" {...Line} />
      </g>
    ))}
    <path d="M60 -350 C40 -470 200 -480 190 -350Z" fill="#e2c98f" {...Line} />
    {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={85 + (i * 37) % 95} cy={-395 + ((i * 53) % 40)} rx={9} ry={6} fill="#fff5d8" stroke="#c8a868" strokeWidth={2} />)}
  </g>
);

/* ---------- steel bowl of jhalmuri ---------- */
export const Bowl: React.FC<{ x: number; y: number; s?: number; frame: number; shake?: number; fill?: number; oil?: number; smoke?: number }> = ({ x, y, s = 1, frame, shake = 0, fill = 1, oil = 0, smoke = 0 }) => {
  const t = frame / 60;
  const dx = Math.sin(t * 40) * 14 * shake;
  const bits = Array.from({ length: 46 }, (_, i) => {
    const a = (i * 137.5) % 360, r = 30 + ((i * 53) % 150);
    const jump = shake ? Math.abs(Math.sin(t * 20 + i)) * 26 * shake : 0;
    return { x: Math.cos((a * Math.PI) / 180) * r * 1.2, y: -40 + Math.sin((a * Math.PI) / 180) * r * 0.32 - jump, k: i % 9 };
  });
  return (
    <g transform={`translate(${x + dx} ${y}) scale(${s})`}>
      {smoke > 0 && [0, 1, 2].map((i) => {
        const q = ((t * 0.35 + i / 3) % 1);
        return <path key={i} d={`M${-60 + i * 60} ${-60 - q * 260} q30 -40 0 -80 q-30 -40 0 -80`} stroke="#ffffff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={(1 - q) * 0.55 * smoke} />;
      })}
      <ellipse cx={0} cy={-40} rx={250} ry={70} fill="#8d97a3" {...Line} />
      {fill > 0 && bits.slice(0, Math.round(46 * fill)).map((b, i) => (
        b.k === 0 ? <path key={i} d={`M${b.x - 18} ${b.y} q18 -16 36 0`} stroke="#3aa04a" strokeWidth={9} fill="none" strokeLinecap="round" /> :
        b.k === 1 ? <circle key={i} cx={b.x} cy={b.y} r={9} fill="#b85a8a" stroke={INK} strokeWidth={3} /> :
        b.k === 2 ? <rect key={i} x={b.x - 10} y={b.y - 4} width={20} height={8} rx={3} fill="#c9762f" stroke={INK} strokeWidth={2} /> :
        <ellipse key={i} cx={b.x} cy={b.y} rx={13} ry={9} fill="#fff3d0" stroke="#c8a868" strokeWidth={3} />
      ))}
      {oil > 0 && <ellipse cx={0} cy={-46} rx={170 * oil} ry={40 * oil} fill="#f5c63a" opacity={0.35} />}
      <path d="M-250 -40 C-240 80 240 80 250 -40 C200 -10 -200 -10 -250 -40Z" fill="#c9d1da" {...Line} />
      <path d="M-200 20 C-120 50 120 50 200 20" stroke="#ffffff" strokeWidth={10} fill="none" opacity={0.6} />
    </g>
  );
};

export const Spoon: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-8} y={-260} width={16} height={220} rx={8} fill="#c9d1da" {...Line} />
    <ellipse cx={0} cy={-20} rx={40} ry={30} fill="#c9d1da" {...Line} />
  </g>
);

/** a cone of newspaper / exercise-book page; the old maths with red marks shows on it */
export const Thonga: React.FC<{ x: number; y: number; s?: number; r?: number; full?: number; marks?: boolean }> = ({ x, y, s = 1, r = 0, full = 1, marks = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {full > 0 && Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={-60 + (i * 41) % 120} cy={-150 - ((i * 23) % 50) * full} rx={16} ry={11} fill={i % 4 === 0 ? "#3aa04a" : i % 4 === 1 ? "#c9762f" : "#fff3d0"} stroke="#9a7a48" strokeWidth={3} />)}
    <path d="M-100 -150 L0 120 L100 -150 Q0 -120 -100 -150Z" fill="#f7f1e0" {...Line} />
    {marks && (
      <g>
        {[0, 1, 2].map((i) => <path key={i} d={`M${-62 + i * 10} ${-104 + i * 38} H${56 - i * 14}`} stroke="#7a7f9a" strokeWidth={4} />)}
        <text x={-20} y={-70} fontSize={34} fill="#3b4060" fontFamily={HIND} fontWeight={700}>৭×৮=</text>
        <path d="M-40 -110 L40 -40 M40 -110 L-40 -40" stroke="#e02f3c" strokeWidth={8} strokeLinecap="round" />
      </g>
    )}
  </g>
);

export const Coin: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={24} fill="#e9c24a" stroke={INK} strokeWidth={5} />
    <text x={0} y={11} fontSize={30} fill="#8a6a1a" textAnchor="middle" fontFamily={HIND} fontWeight={700}>৫</text>
  </g>
);

export const Note: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-34} width={140} height={68} rx={6} fill="#e7a2b8" {...Line} />
    <circle cx={0} cy={0} r={20} fill="#f4c8d6" stroke={INK} strokeWidth={4} />
    <text x={-46} y={14} fontSize={30} fill={INK} fontFamily={HIND} fontWeight={700}>১০</text>
  </g>
);

/** exercise book with a big red zero on the page */
export const Copy: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-120} y={-80} width={240} height={160} rx={8} fill="#fdfbf2" {...Line} />
    <path d="M0 -80 V80" stroke={INK} strokeWidth={5} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M-104 ${-46 + i * 30} H-16 M16 ${-46 + i * 30} H104`} stroke="#9fb3d9" strokeWidth={4} />)}
    <text x={60} y={36} fontSize={92} fill="#e02f3c" textAnchor="middle" fontFamily={HIND} fontWeight={700}>০</text>
    <path d="M-100 -60 L-30 40 M-30 -60 L-100 40" stroke="#e02f3c" strokeWidth={7} />
  </g>
);

export const Mango: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60 10 C-50 -40 50 -40 60 10 Q0 30 -60 10Z" fill="#9ed36a" {...Line} />
    <path d="M-44 6 C-36 -24 36 -24 44 6" stroke="#e8f6c8" strokeWidth={6} fill="none" />
  </g>
);

export const Cane: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0 V-300" stroke={INK} strokeWidth={22} strokeLinecap="round" />
    <path d="M0 0 V-300" stroke="#b07a3a" strokeWidth={12} strokeLinecap="round" />
  </g>
);

export const Envelope: React.FC<{ x: number; y: number; s?: number; r?: number; shake?: number; frame?: number }> = ({ x, y, s = 1, r = 0, shake = 0, frame = 0 }) => (
  <g transform={`translate(${x + Math.sin(frame / 60 * 30) * 4 * shake} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-130} y={-80} width={260} height={160} rx={10} fill="#fbf3dc" {...Line} />
    <path d="M-130 -80 L0 20 L130 -80" fill="none" {...Line} />
    <text x={0} y={62} fontSize={30} fill="#7a5a2a" textAnchor="middle" fontFamily={HIND} fontWeight={700}>জব্বার মামা</text>
  </g>
);

/** chips, cold drinks and burgers: the gate twenty years later */
export const Stalls: React.FC<{ x: number; frame: number }> = ({ x, frame }) => (
  <g>
    {[["চিপস", "#f4b400", "#e8333f"], ["কোল্ড ড্রিংকস", "#1e88e5", "#ffffff"], ["বার্গার", "#e8504f", "#ffd84a"]].map(([name, c, tc], i) => (
      <g key={i} transform={`translate(${x + i * 300} ${GROUND})`}>
        <rect x={-130} y={-360} width={260} height={360} fill="#f6f1e6" {...Line} />
        <path d="M-150 -360 L-130 -440 H130 L150 -360Z" fill={c} {...Line} />
        {[-100, -40, 20, 80].map((sx) => <path key={sx} d={`M${sx} -440 L${sx - 6} -360`} stroke="#ffffff" strokeWidth={14} opacity={0.6} />)}
        <rect x={-120} y={-330} width={240} height={70} rx={10} fill={c} {...Line} />
        <text x={0} y={-282} fontSize={name.length > 6 ? 30 : 42} fill={tc} textAnchor="middle" fontFamily={HIND} fontWeight={700}>{name}</text>
        {[0, 1, 2].map((k) => <rect key={k} x={-100 + k * 70} y={-220 + Math.sin(frame / 60 * 2 + k + i) * 3} width={50} height={70} rx={8} fill={[c, "#7fd36a", "#b67ad9"][k]} {...Line} />)}
      </g>
    ))}
  </g>
);

/** the van's old sign, rusted and leaning on the banyan's roots */
export const RustySign: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(-8) scale(${s})`}>
    {glow > 0 && <rect x={-240} y={-170} width={480} height={260} rx={40} fill="#ffe9a0" opacity={0.45 * glow} />}
    <rect x={-200} y={-140} width={400} height={200} rx={10} fill="#b98a4a" {...Line} />
    {[[-150, -100, 40], [120, -60, 50], [-60, 30, 30], [160, 20, 26]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#8a4f2a" opacity={0.7} />)}
    <text x={0} y={-58} fontSize={40} fill="#7a2a24" textAnchor="middle" fontFamily={HIND} fontWeight={700} opacity={0.75}>জব্বার মামার ঝালমুড়ি</text>
    <text x={0} y={8} fontSize={36} fill="#4a3424" textAnchor="middle" fontFamily={HIND} fontWeight={700} opacity={0.7}>আগে টাকা, পরে মুড়ি</text>
  </g>
);

/** a fist crushing puffed rice: whole grains go in, crumbs fall out */
export const Crush: React.FC<{ x: number; y: number; frame: number; k: number; skin: string }> = ({ x, y, frame, k, skin }) => {
  const t = frame / 60;
  const squeeze = Math.abs(Math.sin(t * 6)) * k;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-420 -200 L-140 -40" stroke={INK} strokeWidth={150} strokeLinecap="round" />
      <path d="M-420 -200 L-140 -40" stroke="#7fb6d9" strokeWidth={134} strokeLinecap="round" />
      <g transform={`scale(${1 - squeeze * 0.06})`}>
        <rect x={-150} y={-110} width={230} height={190} rx={80} fill={skin} {...Line} />
        {[-80, -30, 20].map((fx) => <path key={fx} d={`M${fx} -100 q24 -6 30 30`} stroke={INK} strokeWidth={6} fill="none" />)}
        <path d="M40 -60 q50 10 30 70" stroke={INK} strokeWidth={6} fill="none" />
      </g>
      {Array.from({ length: 16 }, (_, i) => {
        const q = ((t * 1.3 + i / 16) % 1);
        return <circle key={i} cx={-40 + ((i * 47) % 100) + Math.sin(i) * 20} cy={90 + q * 340} r={5 + (i % 3) * 2} fill="#fff3d0" stroke="#c8a868" strokeWidth={2} opacity={k * (1 - q * 0.6)} />;
      })}
    </g>
  );
};
