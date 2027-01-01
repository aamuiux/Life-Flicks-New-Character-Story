// The cast of "পেটে কে কথা বলে": owl (fat 0..1), heron doctor, frog assistant, parrot; the hen's saree; words as living bubbles.
// Same rules as ../apon/chars: facing the viewer, feet at y = 0.
import React from "react";
import { INK, P } from "../dorji/chars";
import { HIND } from "../dorji/font";
import { Animal, AnimalProps, Bill, Eyes, J, Mood, Rod, Tear, Wing } from "../apon/chars";

export type PalProps = {
  x: number; y: number; s?: number; flip?: boolean; frame?: number; seed?: number;
  face?: Mood; mouth?: number; gaze?: number; gazeY?: number; tilt?: number; lean?: number; stride?: number;
  l?: P; r?: P; front?: React.ReactNode;
};
const Body: React.FC<PalProps & { children: (t: number, blink: boolean) => React.ReactNode }> = ({ x, y, s = 1, flip, frame = 30, seed = 0, lean = 0, face, children }) => {
  const t = frame / 60, br = 1 + Math.sin(t * 2.6 + seed * 1.7) * 0.008;
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s * br}) rotate(${lean})`} {...J}>{children(t, face !== "shock" && face !== "happy" && (frame + seed * 61) % 210 > 201)}</g>;
};
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/* ---------- owl ---------- */
/** the owl's measures for a given fatness, so scenes can place things on the belly or the head */
export const owlAt = (fat: number) => { const rx = mix(112, 262, fat), ry = mix(118, 232, fat), by = -40 - ry; return { rx, ry, by, hy: by - ry - mix(44, 48, fat) }; };
/** a knock from inside: angle on the belly (0 = up, 90 = right) and how far it pushes out */
export type Knock = { a: number; h: number };
const OWL = { c: "#8a63b8", low: "#6a4796", belly: "#f6e3c4", disc: "#fbeed6", lid: "#a985d0" };
export const Owl: React.FC<PalProps & { fat?: number; knocks?: Knock[]; words?: number; /** the one big word that will not come out */ big?: boolean; feet?: boolean; over?: boolean }> = (p) => {
  const { fat = 0, knocks = [], words = 0, feet = true, face = "smile", mouth = 0, gaze = 0, gazeY = 0, tilt = 0, stride = 0 } = p;
  const { rx, ry, by, hy } = owlAt(fat), wy = by - ry * 0.35, wx = rx * 0.9;
  const l: P = p.l ?? [-rx - 62, by + ry * 0.2], r: P = p.r ?? [rx + 62, by + ry * 0.2];
  const bumps = knocks.map(({ a, h }) => { const q = (a * Math.PI) / 180; return { x: Math.sin(q) * (rx - 62 + h), y: by - Math.cos(q) * (ry - 62 + h) }; });
  const wings = <><Wing from={[-wx, wy]} to={l} c={OWL.low} w={74} /><g transform="scale(-1 1)"><Wing from={[-wx, wy]} to={[-r[0], r[1]]} c={OWL.low} w={74} /></g></>;
  return (
    <Body {...p}>{(t, blink) => (
      <>
        {feet && [-1, 1].map((d) => <g key={d} transform={`translate(${d * mix(46, 70, fat)} -40) rotate(${d * Math.sin(t * 9) * stride})`}><path d="M0 -14 V26 M0 24 L-30 38 M0 24 V40 M0 24 L30 38" strokeWidth={24} /><path d="M0 -14 V26 M0 24 L-30 38 M0 24 V40 M0 24 L30 38" stroke="#ffb52e" strokeWidth={11} /></g>)}
        {/* belly and knocks share one outline */}
        {bumps.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={62} strokeWidth={20} />)}<ellipse cx={0} cy={by} rx={rx} ry={ry} strokeWidth={20} />
        {bumps.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={62} fill={OWL.c} stroke="none" />)}<ellipse cx={0} cy={by} rx={rx} ry={ry} fill={OWL.c} stroke="none" />
        {bumps.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={44} fill="#a985d0" stroke="none" />)}
        <ellipse cx={0} cy={by + ry * 0.1} rx={rx * 0.76} ry={ry * 0.78} fill={OWL.belly} stroke="none" />
        {p.big ? <g transform={`translate(0 ${by + ry * 0.1}) rotate(${Math.sin(t * 5) * 6}) scale(${mix(1, 2.5, fat)})`}><path d={BUB} fill="#f0a35c" stroke="#b0662c" strokeWidth={6} /><path d="M0 -38 V-2 M0 14 v1" stroke="#b0662c" strokeWidth={13} /></g> : words > 0 ? <g opacity={0.9}>{([[-0.36, -0.2, -10, 1], [0.34, -0.06, 8, 1.15], [-0.14, 0.36, 4, 1.25], [0.3, 0.52, -8, 0.8], [0, -0.44, 6, 0.8]] as number[][]).slice(0, words).map(([a, b, rot, k], i) => <g key={i} transform={`translate(${a * rx} ${by + b * ry + Math.sin(t * 6 + i * 2) * 7}) rotate(${rot + Math.sin(t * 5 + i) * 5}) scale(${k * mix(0.5, 1, fat)})`}><path d={BUB} fill="#ecc99a" stroke="#c0905c" strokeWidth={7} /><path d="M-32 -8 H32 M-32 12 H12" stroke="#c0905c" strokeWidth={8} /></g>)}</g>
          : <path d={[-0.34, 0, 0.34].map((a) => `M${a * rx - 15} ${by - ry * 0.16} q15 18 30 0`).join(" ") + [-0.18, 0.18].map((a) => `M${a * rx - 15} ${by + ry * 0.2} q15 18 30 0`).join(" ")} stroke="#cfa874" strokeWidth={8} fill="none" />}
        {!p.over && wings}
        <g transform={`rotate(${tilt} 0 ${hy + 80})`}>
          {[-1, 1].map((d) => <path key={d} d={`M${d * 44} ${hy - 84} L${d * 108} ${hy - 150} L${d * 112} ${hy - 40}Z`} fill={OWL.low} strokeWidth={10} />)}
          <path d={`M0 ${hy - 96} C90 ${hy - 96} 134 ${hy - 50} 130 ${hy + 6} C126 ${hy + 72} 70 ${hy + 100} 0 ${hy + 100} C-70 ${hy + 100} -126 ${hy + 72} -130 ${hy + 6} C-134 ${hy - 50} -90 ${hy - 96} 0 ${hy - 96}Z`} fill={OWL.c} strokeWidth={10} />
          <path d={`M0 ${hy - 34} C14 ${hy - 82} 112 ${hy - 76} 110 ${hy - 2} C108 ${hy + 56} 44 ${hy + 76} 0 ${hy + 76} C-44 ${hy + 76} -108 ${hy + 56} -110 ${hy - 2} C-112 ${hy - 76} -14 ${hy - 82} 0 ${hy - 34}Z`} fill={OWL.disc} stroke="none" />
          <path d={`M-22 ${hy - 78} l10 16 l12 -16 l12 16 l10 -16`} stroke={OWL.lid} strokeWidth={8} fill="none" />
          {[-1, 1].map((d) => <ellipse key={d} cx={d * 84} cy={hy + 36} rx={17} ry={11} fill="#f0605f" opacity={0.5} stroke="none" />)}
          <Eyes face={face} gap={54} r={42} y={hy - 10} gaze={gaze} gazeY={gazeY} blink={blink} lid={OWL.lid} iris="#f2a31c" />
          <g transform={`translate(0 ${hy + 36}) scale(0.86)`}><Bill kind="hen" c="#ffb52e" m={mouth} y={0} face={face} /></g>
          {face === "sad" && <Tear x={78} y={hy + 30} />}
        </g>
        {p.over && wings}{p.front}
      </>
    )}</Body>
  );
};

/* ---------- a word that was swallowed, now alive ---------- */
const BUB = "M-62 -34 Q-62 -52 -40 -52 H40 Q62 -52 62 -34 V16 Q62 34 40 34 H-8 L-34 62 L-32 34 H-40 Q-62 34 -62 16Z";
export const Word: React.FC<{ at: P; s?: number; r?: number; c?: string; w?: number; gaze?: number; frame?: number; icon?: React.ReactNode; children?: string }> = ({ at, s = 1, r = 0, c = "#fffaf0", w = 300, gaze = 0, frame = 30, icon, children }) => {
  const h = w / 2, f = Math.sin(frame / 7) * 10;
  return (
    <g transform={`translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`} {...J}>
      {[-1, 1].map((d) => <path key={d} d={`M${d * (h - 4)} -20 q${d * 60} ${-60 - f} ${d * 84} ${-10 - f} q${d * -10} 46 ${d * -84} 46Z`} fill="#fff" strokeWidth={8} />)}
      <path d={`M${-h} -40 Q${-h} -86 ${-h + 46} -86 H${h - 46} Q${h} -86 ${h} -40 V40 Q${h} 86 ${h - 46} 86 H-20 L-60 134 L-64 86 H${-h + 46} Q${-h} 86 ${-h} 40Z`} fill={c} strokeWidth={10} />
      {[-1, 1].map((d) => <g key={d}><circle cx={d * 30} cy={-88} r={27} fill="#fff" strokeWidth={8} /><circle cx={d * 30 + gaze * 9} cy={-86} r={12} fill={INK} stroke="none" /></g>)}
      {icon}{children && <text x={0} y={32} fontSize={62} textAnchor="middle" fontFamily={HIND} fontWeight={700} fill={INK} stroke="none">{children}</text>}
    </g>
  );
};

/* ---------- doctor heron: tall, the stethoscope hangs on his neck and never in his ears; his coat is tight ---------- */
export const Heron: React.FC<PalProps & { pop?: boolean; hold?: boolean; over?: boolean }> = (p) => {
  const { pop, hold = true, face = "flat", mouth = 0, gaze = 0.3, gazeY = 0, tilt = 0, stride = 0 } = p, o = mouth * 24;
  const l: P = p.l ?? [-136, -230], r: P = p.r ?? [150, -262];
  const arm = (d: 1 | -1, to: P) => { const e: P = [(d * 78 + to[0]) / 2 + d * 34, (-372 + to[1]) / 2 + 30]; return <><Rod d={`M${d * 78} -372 Q${e[0]} ${e[1]} ${to[0]} ${to[1]}`} c="#fdfdfb" w={44} /><path d={`M${to[0] - 26} ${to[1] - 8} q26 -30 52 0 l-6 34 l-13 -12 l-8 18 l-10 -18 l-12 10Z`} fill="#9fb4d6" strokeWidth={8} /></>; };
  return (
    <Body {...p}>{(t, blink) => (
      <>
        {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 42} -150) rotate(${d * Math.sin(t * 7) * stride})`}><path d="M0 -20 V136 M0 134 L-34 148 M0 134 V150 M0 134 L34 148" strokeWidth={24} /><path d="M0 -20 V136 M0 134 L-34 148 M0 134 V150 M0 134 L34 148" stroke="#ff9a4a" strokeWidth={11} /><circle cx={0} cy={54} r={13} fill="#ff9a4a" strokeWidth={6} /></g>)}
        <path d="M-70 -420 C-122 -350 -130 -260 -116 -150 Q0 -108 116 -150 C130 -260 122 -350 70 -420Z" fill="#fdfdfb" strokeWidth={10} />
        {/* the neck, then the collar of the coat */}
        <path d="M-10 -400 C-62 -470 62 -500 6 -606" strokeWidth={76} fill="none" /><path d="M-10 -396 C-62 -470 62 -500 6 -610" stroke="#b9cbe6" strokeWidth={56} fill="none" />
        <path d="M-72 -424 L-4 -336 L-44 -300 L-84 -388Z M72 -424 L4 -336 L44 -300 L84 -388Z" fill="#e6ebf5" strokeWidth={8} />
        {pop ? <path d="M0 -334 Q-46 -240 -14 -134 Q0 -128 14 -134 Q46 -240 0 -334Z" fill="#b9cbe6" strokeWidth={8} /> : <path d="M0 -334 V-132" strokeWidth={8} />}
        {[-290, -238, -186].map((y, i) => (pop && i === 1 ? null : <g key={y}><path d={`M-10 ${y} L-62 ${y - 16} M10 ${y} L62 ${y - 16} M-10 ${y} L-58 ${y + 16} M10 ${y} L58 ${y + 16}`} stroke="#b8c2d6" strokeWidth={6} /><circle cx={pop ? 24 : 0} cy={y} r={13} fill="#3f8fd0" strokeWidth={7} /></g>))}
        {!p.over && <>{arm(-1, l)}{arm(1, r)}</>}
        {/* stethoscope: round the neck, both ear tips dangling on the chest */}
        <path d={`M-52 -434 Q0 -396 52 -434${hold ? ` Q${(52 + r[0]) / 2 + 30} ${(-400 + r[1]) / 2 + 60} ${r[0]} ${r[1]}` : " Q92 -360 74 -300"}`} strokeWidth={22} fill="none" /><path d={`M-52 -434 Q0 -396 52 -434${hold ? ` Q${(52 + r[0]) / 2 + 30} ${(-400 + r[1]) / 2 + 60} ${r[0]} ${r[1]}` : " Q92 -360 74 -300"}`} stroke="#e5343f" strokeWidth={10} fill="none" />
        <g transform={`rotate(${Math.sin(t * 2.4) * 3} -52 -434)`}><path d="M-52 -434 V-384 M-52 -384 Q-96 -366 -92 -312 M-52 -384 Q-22 -366 -26 -312" strokeWidth={20} fill="none" /><path d="M-52 -434 V-384" stroke="#e5343f" strokeWidth={9} /><path d="M-52 -384 Q-96 -366 -92 -312 M-52 -384 Q-22 -366 -26 -312" stroke="#ccd4e2" strokeWidth={8} fill="none" />{[-92, -26].map((x) => <circle key={x} cx={x} cy={-304} r={15} fill="#3b3a4c" strokeWidth={6} />)}</g>
        <g transform={`translate(${hold ? r[0] : 74} ${hold ? r[1] : -292})`}><circle r={30} fill="#ccd4e2" strokeWidth={8} /><circle r={15} fill="#fff" strokeWidth={5} /></g>
        <g transform={`rotate(${tilt} 6 -600)`}>
          <path d="M-52 -690 Q-150 -700 -176 -640 Q-130 -660 -96 -646 Q-130 -630 -140 -596 Q-90 -630 -50 -644Z" fill="#2f3f6b" strokeWidth={8} />
          {o > 2 && <path d={`M30 -630 L${196 - o * 0.6} ${-596 + o * 1.7} L26 -598Z`} fill="#d98a2c" strokeWidth={8} />}
          <ellipse cx={6} cy={-660} rx={82} ry={76} fill="#dbe6f6" strokeWidth={10} />
          <path d="M-74 -676 Q-60 -738 6 -738 Q72 -738 86 -676 Q50 -712 6 -710 Q-38 -712 -74 -676Z" fill="#2f3f6b" strokeWidth={8} />
          <path d="M24 -652 Q120 -650 246 -604 Q130 -596 26 -606 Q10 -630 24 -652Z" fill="#ffb52e" strokeWidth={9} /><path d="M70 -630 h20" strokeWidth={6} />
          <g transform="translate(10 0)"><Eyes face={face} gap={36} r={27} y={-668} gaze={gaze} gazeY={gazeY} blink={blink} lid="#a9bddd" /></g>
          {face === "sad" && <Tear x={-58} y={-650} />}
          {/* the doctor's round forehead mirror */}
          <path d="M-70 -704 Q6 -740 82 -704" stroke={INK} strokeWidth={17} fill="none" /><circle cx={6} cy={-734} r={34} fill="#dfe8f2" strokeWidth={9} /><circle cx={6} cy={-734} r={11} fill="#8fa3bf" strokeWidth={5} />
        </g>
        {p.over && <>{arm(-1, l)}{arm(1, r)}</>}{p.front}
      </>
    )}</Body>
  );
};

/* ---------- frog: the assistant who shouts everything; gola 0..1 = how full his throat is ---------- */
export const Frog: React.FC<PalProps & { gola?: number; bucket?: boolean; over?: boolean }> = (p) => {
  const { gola = 0.12, bucket, face = "shock", mouth = 0, gaze = 0, gazeY = 0, tilt = 0, stride = 0 } = p, o = mouth * 52, c = "#69b843", dk = "#4c9430";
  const l: P = p.l ?? [-142, -96], r: P = p.r ?? [142, -96], g = mix(0.25, 1, gola);
  const arm = (d: 1 | -1, to: P) => { const e: P = [(d * 80 + to[0]) / 2 + d * 26, (-176 + to[1]) / 2 + 22]; return <><Rod d={`M${d * 80} -176 Q${e[0]} ${e[1]} ${to[0]} ${to[1]}`} c={c} w={28} /><g transform={`translate(${to[0]} ${to[1]})`}>{[-50, 0, 50].map((a) => <g key={a} transform={`rotate(${a + (to[1] < -176 ? 0 : 180)})`}><path d="M0 0 V-26" strokeWidth={20} /><path d="M0 0 V-26" stroke={c} strokeWidth={9} /><circle cy={-30} r={9} fill={c} strokeWidth={5} /></g>)}<circle r={17} fill={c} stroke="none" /></g></>; };
  return (
    <Body {...p}>{(t, blink) => (
      <>
        {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 76} -40) rotate(${d * Math.sin(t * 9) * stride})`}><ellipse cx={d * 8} cy={-22} rx={54} ry={46} fill={c} strokeWidth={9} /><path d={`M${d * -22} 40 Q${d * -24} 10 ${d * 20} 12 Q${d * 60} 14 ${d * 76} 40Z`} fill={dk} strokeWidth={8} /></g>)}
        <path d="M-84 -210 Q-118 -120 -84 -44 Q0 -18 84 -44 Q118 -120 84 -210Z" fill={c} strokeWidth={10} />
        {/* a helper's apron */}
        <path d="M-62 -190 H62 L82 -56 Q0 -30 -82 -56Z" fill="#fdfdfb" strokeWidth={8} /><path d="M-34 -104 H34 V-66 Q0 -56 -34 -66Z" fill="#dfe8f5" strokeWidth={6} />
        <g transform={`rotate(${tilt} 0 -210)`}>
          {[-1, 1].map((d) => <circle key={d} cx={d * 72} cy={-352} r={50} fill={c} strokeWidth={10} />)}
          <path d="M0 -352 C96 -352 148 -306 146 -252 C142 -198 84 -178 0 -178 C-84 -178 -142 -198 -146 -252 C-148 -306 -96 -352 0 -352Z" fill={c} strokeWidth={10} />
          {[-1, 1].map((d) => <circle key={d} cx={d * 72} cy={-350} r={44} fill={c} stroke="none" />)}
          <path d="M-96 -210 Q0 -176 96 -210 Q60 -190 0 -188 Q-60 -190 -96 -210Z" fill="#d9efae" stroke="none" />
          <Eyes face={face} gap={72} r={34} y={-356} gaze={gaze} gazeY={gazeY} blink={blink} lid={dk} />
          <path d="M-12 -296 v5 M12 -296 v5" strokeWidth={7} />{[-1, 1].map((d) => <ellipse key={d} cx={d * 112} cy={-262} rx={18} ry={12} fill="#f0605f" opacity={0.5} stroke="none" />)}
          {o > 3 ? <path d={`M-92 -264 Q0 -244 92 -264 Q84 ${-236 + o} 0 ${-232 + o} Q-84 ${-236 + o} -92 -264Z`} fill="#8e2436" strokeWidth={9} /> : <path d={face === "sad" || face === "shock" ? "M-84 -236 Q0 -268 84 -236" : "M-98 -264 Q0 -208 98 -264"} fill="none" strokeWidth={9} />}
          {o > 20 && <path d={`M-40 ${-240 + o} Q0 ${-268 + o} 40 ${-240 + o} Q0 ${-226 + o} -40 ${-240 + o}Z`} fill="#f47c86" stroke="none" />}
          {face === "sad" && <Tear x={112} y={-330} />}
          {bucket ? <g transform="translate(0 -352) rotate(-5)"><path d="M-146 52 L-112 -150 H112 L146 52 Q0 92 -146 52Z" fill="#5fa8e0" strokeWidth={10} /><ellipse cx={0} cy={-150} rx={112} ry={24} fill="#8cc6f0" strokeWidth={9} /><path d="M-128 -14 Q0 20 128 -14" stroke="#3f7fb8" strokeWidth={11} fill="none" /></g>
            : <g transform="translate(0 -394)"><path d="M-46 26 L-54 -24 Q0 -50 54 -24 L46 26 Q0 12 -46 26Z" fill="#fdfdfb" strokeWidth={8} /><path d="M0 -24 V8 M-16 -8 H16" stroke="#3f8fd0" strokeWidth={11} /></g>}
        </g>
        {!p.over && <>{arm(-1, l)}{arm(1, r)}</>}
        {/* the throat: looks like any frog's, until it does not go down */}
        {gola > 0.02 && <g transform={`translate(0 -190) scale(${g})`}><circle cx={0} cy={66} r={112} fill="#e6f5bd" strokeWidth={10 / g} /><path d="M-62 24 Q-50 -6 -18 -14" stroke="#fff" strokeWidth={14} fill="none" /></g>}
        {p.over && <>{arm(-1, l)}{arm(1, r)}</>}{p.front}
      </>
    )}</Body>
  );
};

/* ---------- parrot who was never lost ---------- */
export const Parrot: React.FC<PalProps> = (p) => {
  const { face = "happy", mouth = 0, gaze = 0, gazeY = 0, tilt = 0, stride = 0 } = p, l: P = p.l ?? [-132, -84], r: P = p.r ?? [132, -84], c = "#1fb7a6", dk = "#12897f", o = mouth * 30;
  return (
    <Body {...p}>{(t, blink) => (
      <>
        <path d="M-34 -90 L-56 44 L-20 20 L0 64 L20 20 L56 44 L34 -90Z" fill="#2f6fd0" strokeWidth={9} />
        {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 40} -40) rotate(${d * Math.sin(t * 9) * stride})`}><path d="M0 -10 V26 M0 24 L-24 38 M0 24 L24 38" strokeWidth={22} /><path d="M0 -10 V26 M0 24 L-24 38 M0 24 L24 38" stroke="#8a8fa3" strokeWidth={10} /></g>)}
        <path d="M-66 -300 C-110 -240 -118 -60 0 -44 C118 -60 110 -240 66 -300Z" fill={c} strokeWidth={10} /><ellipse cx={0} cy={-132} rx={62} ry={72} fill="#c9f06a" stroke="none" />
        <g transform={`rotate(${tilt} 0 -290)`}>
          <path d="M-20 -424 Q-34 -476 6 -486 Q0 -458 26 -470 Q34 -440 22 -422Z" fill="#ffd034" strokeWidth={8} />
          <ellipse cx={0} cy={-350} rx={94} ry={86} fill={c} strokeWidth={10} /><path d="M-82 -306 Q0 -252 82 -306 L74 -284 Q0 -226 -74 -284Z" fill="#f0557a" strokeWidth={7} />
          <Eyes face={face} gap={46} r={30} y={-370} gaze={gaze} gazeY={gazeY} blink={blink} lid={dk} />
          {o > 2 && <path d={`M-28 -318 Q0 ${-300 + o * 1.5} 28 -318Z`} fill="#8e2436" strokeWidth={7} />}
          <path d="M-38 -340 Q0 -384 38 -340 Q36 -310 8 -284 Q0 -276 -2 -290 Q-2 -312 -38 -340Z" fill="#e5343f" strokeWidth={8} /><path d="M-10 -350 v3 M12 -350 v3" strokeWidth={6} />
        </g>
        <Wing from={[-88, -232]} to={l} c={dk} w={72} /><g transform="scale(-1 1)"><Wing from={[-88, -232]} to={[-r[0], r[1]]} c={dk} w={72} /></g>
        {p.front}
      </>
    )}</Body>
  );
};

/* ---------- the hen in her Eid saree, head covered, the price tag still on ---------- */
export const PriceTag: React.FC<{ at: P; s?: number; r?: number }> = ({ at, s = 1, r = 0 }) => <g transform={`translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`} {...J}><path d="M0 0 Q-10 26 0 44" strokeWidth={7} fill="none" /><path d="M0 34 L40 62 V150 H-40 V62Z" fill="#fff6c8" strokeWidth={8} /><circle cx={0} cy={62} r={8} fill={INK} stroke="none" /><text x={0} y={122} fontSize={40} textAnchor="middle" fontFamily={HIND} fontWeight={700} fill="#d0242f" stroke="none">৫০০</text></g>;
export const SareeHen: React.FC<Omit<AnimalProps, "kind"> & { tag?: number }> = ({ tag = 0, ...p }) => (
  <Animal {...p} kind="hen" front={<g>
    <path d="M-120 -196 Q0 -130 124 -214 Q152 -120 116 -66 Q0 -26 -116 -66 Q-146 -120 -120 -196Z" fill="#e0408a" strokeWidth={9} /><path d="M-118 -84 Q0 -42 118 -84 L112 -62 Q0 -24 -112 -62Z" fill="#ffd034" strokeWidth={6} />
    <path d="M-120 -196 Q-20 -232 92 -300 L128 -226 Q20 -140 -116 -136Z" fill="#f0609f" strokeWidth={9} /><path d="M-117 -150 Q20 -152 126 -238 L128 -222 Q20 -134 -116 -134Z" fill="#ffd034" strokeWidth={5} />
    {/* hood with a hole for the face: covers the comb */}
    <path fillRule="evenodd" d="M0 -548 C-92 -548 -128 -450 -124 -366 C-122 -316 -104 -286 -74 -262 L74 -262 C104 -286 122 -316 124 -366 C128 -450 92 -548 0 -548Z M0 -452 C58 -452 80 -412 78 -366 C76 -326 52 -294 0 -290 C-52 -294 -76 -326 -78 -366 C-80 -412 -58 -452 0 -452Z" fill="#e0408a" strokeWidth={9} /><path d="M-92 -344 C-98 -420 -66 -468 0 -468 C66 -468 98 -420 92 -344" fill="none" stroke="#ffd034" strokeWidth={11} />
    {tag > 0 && <PriceTag at={[112, -420]} s={tag} r={-14 + Math.sin((p.frame ?? 30) / 10) * 8} />}
  </g>} />
);

/* ---------- things they hold ---------- */
/** a rolled banana leaf: narrow end at 0,0, mouth opens toward +x */
export const LeafCone: React.FC<{ at: P; s?: number; r?: number }> = ({ at, s = 1, r = 0 }) => <g transform={`translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`} {...J}><path d="M0 -16 L230 -84 Q262 0 230 84 L0 16Z" fill="#58b04a" strokeWidth={10} /><ellipse cx={230} cy={0} rx={26} ry={84} fill="#2f7a36" strokeWidth={9} /><path d="M10 6 L214 48 M60 -12 L84 24 M110 -28 L140 36 M160 -44 L190 42" stroke="#a6dc7a" strokeWidth={7} fill="none" /></g>;
export const Suitcase: React.FC<{ at: P; s?: number }> = ({ at, s = 1 }) => <g transform={`translate(${at[0]} ${at[1]}) scale(${s})`} {...J}><path d="M-30 0 V-26 H30 V0" fill="none" strokeWidth={22} /><path d="M-30 0 V-26 H30 V0" fill="none" stroke="#7a4a28" strokeWidth={10} /><rect x={-92} y={0} width={184} height={124} rx={16} fill="#c9573a" strokeWidth={9} /><path d="M-56 0 V124 M56 0 V124" stroke="#ffd034" strokeWidth={15} /><path d="M-30 46 h60 v34 h-60Z" fill="#fff6e0" strokeWidth={6} /></g>;
export const Stool: React.FC<{ at: P; s?: number }> = ({ at, s = 1 }) => <g transform={`translate(${at[0]} ${at[1]}) scale(${s})`} {...J}><path d="M-70 20 L-100 250 M70 20 L100 250 M-88 160 H88" strokeWidth={34} /><path d="M-70 20 L-100 250 M70 20 L100 250 M-88 160 H88" stroke="#a8683a" strokeWidth={18} /><rect x={-130} y={0} width={260} height={42} rx={18} fill="#d08a4a" strokeWidth={10} /></g>;
