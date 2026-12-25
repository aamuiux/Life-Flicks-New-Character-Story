import React from "react";

export const INK = "#1d1a24";
const S = 7; // outline width, in character units

export type Face = "smile" | "talk" | "shock" | "angry" | "sleepy" | "flat" | "happy" | "sad" | "sheepish" | "sly" | "glare"; // glare: wide eyes under angry brows
export type P = [number, number];
/** hand positions, relative to the feet centre. L = screen left. */
export type Pose = { l: P; r: P; le?: P; re?: P };

export const POSES = {
  down: { l: [-112, -170], r: [112, -170] },
  hipR: { l: [-112, -170], r: [66, -200], re: [158, -232] },
  hips: { l: [-66, -200], le: [-158, -232], r: [66, -200], re: [158, -232] },
  pointR: { l: [-112, -170], r: [172, -388], re: [150, -270] },
  pointL: { l: [-172, -388], le: [-150, -270], r: [112, -170] },
  raise: { l: [-168, -420], le: [-158, -300], r: [168, -420], re: [158, -300] },
  shrug: { l: [-168, -300], le: [-130, -215], r: [168, -300], re: [130, -215] },
  chest: { l: [-112, -170], r: [18, -262], re: [150, -230] },
  hold: { l: [-44, -228], le: [-132, -220], r: [44, -228], re: [132, -220] },
  headHold: { l: [-92, -452], le: [-186, -338], r: [92, -452], re: [186, -338] },
  yawn: { l: [-112, -170], r: [38, -366], re: [140, -250] },
} satisfies Record<string, Pose>;

export const mixPose = (a: Pose, b: Pose, t: number): Pose => {
  const lp = (x: P, y: P): P => [x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t];
  const elbow = (s: P, h: P, e?: P): P => e ?? [(s[0] + h[0]) / 2 + (s[0] < 0 ? -12 : 12), (s[1] + h[1]) / 2];
  return {
    l: lp(a.l, b.l),
    r: lp(a.r, b.r),
    le: lp(elbow([-70, -300], a.l, a.le), elbow([-70, -300], b.l, b.le)),
    re: lp(elbow([70, -300], a.r, a.re), elbow([70, -300], b.r, b.re)),
  };
};

export type Look = {
  skin: string;
  hair: string;
  style: "mama" | "short" | "wave" | "bald" | "kid" | "girl" | "long" | "bun" | "curly" | "balding" | "none";
  top: string;
  trim?: string;
  outfit: "panjabi" | "shirt" | "sando" | "frock";
  legs: string; // trousers / lungi colour
  lungi?: boolean;
  glasses?: boolean;
  mustache?: boolean;
  tape?: boolean;
  tight?: boolean; // clothes too small: strained buttons
  baggy?: boolean; // clothes too big: wide body, sleeves over the hands, long hem
  quilt?: string[]; // patchwork made from scraps, in these colours
  fat?: number; // torso width factor
  sleeve?: number; // 0..1 of the arm covered
  neck?: number; // extra wide neckline
  patches?: boolean;
  beard?: string; // trimmed beard colour
  cap?: string; // prayer cap (tupi) colour
  streaks?: boolean; // salt-and-pepper: white strands in the hair, mustache and beard
  shorts?: string; // half pants: thighs in this colour, shins bare
  saree?: { cloth: string; border: string }; // a woman's saree: wrapped skirt, aanchal over the shoulder and head (top = blouse)
  towel?: string; // a white gamchha over the right shoulder, with stripes in this colour
  barefoot?: string; // no shoes: foot colour (skin, or mud)
  band?: string; // gamchha tied round the head: check colour (the knot sticks out on the left)
};

const Arm: React.FC<{ s: P; e: P; h: P; look: Look; w: number }> = ({ s, e, h, look, w }) => {
  const d = `M${s[0]} ${s[1]} Q${2 * e[0] - (s[0] + h[0]) / 2} ${2 * e[1] - (s[1] + h[1]) / 2} ${h[0]} ${h[1]}`;
  const cover = look.sleeve ?? (look.outfit === "sando" ? 0 : look.outfit === "frock" ? 0.45 : 1);
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={INK} strokeWidth={w + S * 2} />
      <path d={d} stroke={look.skin} strokeWidth={w} />
      {cover > 0 && <path d={d} stroke={look.top} strokeWidth={w} pathLength={100} strokeDasharray={`${cover * 92} 200`} />}
      {look.baggy ? (
        <ellipse cx={h[0]} cy={h[1]} rx={w * 0.95} ry={w * 0.8} fill={look.top} stroke={INK} strokeWidth={S} />
      ) : (
        <circle cx={h[0]} cy={h[1]} r={w * 0.72} fill={look.skin} stroke={INK} strokeWidth={S} />
      )}
    </g>
  );
};

const Eyes: React.FC<{ face: Face; blink: boolean; gaze: number }> = ({ face, blink, gaze }) => {
  const xs = [-40, 40];
  if (face === "happy")
    return <>{xs.map((x) => <path key={x} d={`M${x - 17} 4 Q${x} -17 ${x + 17} 4`} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />)}</>;
  if (face === "sleepy" || blink)
    return <>{xs.map((x) => <path key={x} d={`M${x - 17} -2 Q${x} 11 ${x + 17} -2`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />)}</>;
  if (face === "shock" || face === "glare")
    return <>{xs.map((x) => <g key={x}><circle cx={x} cy={-4} r={25} fill="#fff" stroke={INK} strokeWidth={S} /><circle cx={x + gaze * 6} cy={-4} r={9} fill={INK} /></g>)}</>;
  return (
    <>
      {xs.map((x) => (
        <g key={x}>
          <circle cx={x + gaze * 5} cy={-2} r={11} fill={INK} />
          {(face === "flat" || (face === "sly" && x > 0)) && <path d={`M${x - 20} -11 h40`} stroke={INK} strokeWidth={8} strokeLinecap="round" />}
        </g>
      ))}
    </>
  );
};

const Brows: React.FC<{ face: Face }> = ({ face }) => {
  if (face === "sly")  // one eyebrow up, the other down: a cheeky look
    return (
      <g stroke={INK} strokeWidth={10} strokeLinecap="round" fill="none">
        <path d="M-66 -52 Q-44 -76 -20 -60" />
        <path d="M22 -36 L62 -30" />
      </g>
    );
  const tilt = face === "angry" || face === "glare" ? 14 : face === "sad" || face === "sheepish" ? -11 : 0;
  const y = face === "shock" || face === "glare" ? -50 : -35;
  return (
    <g stroke={INK} strokeWidth={9} strokeLinecap="round">
      <path d={`M-60 ${y - tilt / 2} L-24 ${y + tilt / 2}`} />
      <path d={`M24 ${y + tilt / 2} L60 ${y - tilt / 2}`} />
    </g>
  );
};

const Mouth: React.FC<{ face: Face; open: number; low: boolean }> = ({ face, open, low }) => {
  const y = low ? 58 : 47;
  if (open > 0.12 || face === "talk") {
    const h = 8 + Math.min(1, open) * 30;
    return (
      <g>
        <path d={`M-23 ${y - 6} Q0 ${y - 11} 23 ${y - 6} Q20 ${y - 6 + h * 1.25} 0 ${y - 6 + h * 1.25} Q-20 ${y - 6 + h * 1.25} -23 ${y - 6}Z`} fill="#6d1f26" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {h > 20 && <ellipse cx={0} cy={y - 8 + h} rx={11} ry={6} fill="#f0767c" />}
      </g>
    );
  }
  if (face === "shock") return <ellipse cx={0} cy={y + 4} rx={14} ry={18} fill="#6d1f26" stroke={INK} strokeWidth={6} />;
  const d =
    face === "angry" || face === "glare" || face === "sad" ? `M-18 ${y + 8} Q0 ${y - 7} 18 ${y + 8}`
    : face === "flat" ? `M-15 ${y + 2} h30`
    : face === "sheepish" ? `M-24 ${y} q8 9 16 0 q8 -9 16 0 q8 9 16 0`
    : face === "sly" ? `M-22 ${y + 3} Q4 ${y + 13} 26 ${y - 10}`
    : `M-19 ${y - 3} Q0 ${y + 15} 19 ${y - 3}`;
  return <path d={d} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />;
};

const Hair: React.FC<{ look: Look }> = ({ look }) => {
  const f = { fill: look.hair, stroke: INK, strokeWidth: S, strokeLinejoin: "round" as const };
  switch (look.style) {
    case "mama":
      return <><path d="M-104 -18 C-112 -70 -86 -78 -70 -66 C-78 -46 -82 -26 -86 -6 Z" {...f} /><path d="M104 -18 C112 -70 86 -78 70 -66 C78 -46 82 -26 86 -6 Z" {...f} /><path d="M-42 -92 Q-20 -128 6 -96 Q16 -122 40 -92" {...f} fill={look.hair} /></>;
    case "curly": {  // a thick mop of tight curls (Nuru Mama)
      const ring: [number, number, number][] = [[-104, 4, 26], [-112, -30, 30], [-100, -66, 32], [-72, -98, 34], [-36, -118, 34], [0, -126, 36], [38, -118, 34], [74, -98, 34], [102, -66, 32], [112, -30, 30], [104, 4, 26]];
      return (
        <>
          <path d="M-108 10 C-130 -150 130 -150 108 10 C96 -40 70 -64 0 -66 C-70 -64 -96 -40 -108 10Z" {...f} />
          {ring.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} {...f} />)}
          <path d="M-60 -70 C-40 -84 -20 -84 0 -72 C20 -84 40 -84 60 -70" {...f} />
          <g fill="none" stroke="#6b6470" strokeWidth={5} strokeLinecap="round">
            {ring.slice(1, -1).map(([cx, cy, r], i) => <path key={i} d={`M${cx - r * 0.45} ${cy + r * 0.1} q${r * 0.45} ${-r * 0.6} ${r * 0.9} 0`} />)}
          </g>
        </>
      );
    }
    case "none":  // completely bald
      return null;
    case "bald":
      return <path d="M-100 -30 C-92 -125 92 -125 100 -30 C60 -78 -60 -78 -100 -30Z" {...f} />;
    case "balding":  // bare crown, hair only at the sides, three combed-over strands (Gofur Mia)
      return (
        <>
          {[-1, 1].map((d) => <path key={d} transform={`scale(${d} 1)`} d="M103 2 C126 -30 112 -72 78 -76 C88 -58 82 -40 88 -24 Z" {...f} />)}
          <path d="M-74 -72 Q-20 -128 44 -90 M-66 -78 Q-10 -140 56 -98 M-56 -84 Q0 -116 34 -84" fill="none" stroke={look.hair} strokeWidth={6} strokeLinecap="round" />
        </>
      );
    case "long":
    case "bun":
      return <path d="M-106 -4 C-118 -128 118 -128 106 -4 C98 -56 50 -82 -6 -72 C-48 -64 -88 -42 -106 -4Z" {...f} />;
    case "wave":
      return <path d="M-106 -8 C-122 -112 -48 -138 4 -128 C26 -160 100 -130 90 -100 C118 -82 114 -40 104 -8 C94 -48 76 -62 40 -66 C4 -44 -50 -54 -76 -62 C-92 -48 -100 -30 -106 -8Z" {...f} />;
    default:
      return <path d="M-105 -4 C-120 -134 120 -134 105 -4 C96 -40 86 -54 68 -62 L48 -42 L26 -66 L2 -44 L-22 -68 L-46 -46 L-68 -64 C-88 -52 -98 -32 -105 -4Z" {...f} />;
  }
};

export type CharProps = {
  look: Look;
  x: number;
  y: number;
  s?: number;
  pose?: Pose;
  face?: Face;
  mouth?: number;
  frame: number;
  seed?: number;
  gaze?: number;
  tilt?: number;
  squash?: number;
  redEyes?: boolean;
  /** running: legs swing apart by this many degrees */
  stride?: number;
  /** frozen in mid-step: the right leg is held up, 0..1 */
  lift?: number;
  /** drawn over the body and arms, in character units */
  front?: React.ReactNode;
};

export const Char: React.FC<CharProps> = ({ look, x, y, s = 1.4, pose = POSES.down, face = "smile", mouth = 0, frame, seed = 0, gaze = 0, tilt = 0, squash = 0, redEyes, stride = 0, lift = 0, front }) => {
  const t = frame / 60 + seed * 1.7;
  const breathe = Math.sin(t * 2.3) * 3;
  const blink = (frame + seed * 53) % 190 < 8;
  const w = 85 * (look.fat ?? 1);
  const p = mixPose(pose, pose, 0);
  const sh = Math.min(w - 14, 100);
  const spread = (h: P): P => [h[0] + Math.sign(h[0]) * (w - 85), h[1]];
  const armW = look.fat && look.fat < 0.85 ? 26 : 32;
  const lungi = look.lungi;
  const frock = look.outfit === "frock";
  const tw = look.baggy ? 128 : w;
  const hem = look.baggy ? -44 : -108;
  const torsoD = frock
    ? `M-58 -322 Q0 -342 58 -322 L${w} -92 L${-w} -92Z`
    : look.outfit === "panjabi"
      ? `M${-sh} -314 Q0 -346 ${sh} -314 L${tw + 4} ${hem} L${-tw - 4} ${hem}Z`
      : `M${-sh} -314 Q0 -346 ${sh} -314 L${w - 4} -152 L${-w + 4} -152Z`;
  const clipId = `torso-${seed}-${look.top.slice(1)}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={w + 28} ry={15} fill="#000" opacity={0.13} />
      <g transform={`scale(${1 + squash * 0.05} ${1 - squash * 0.05})`}>
        {/* legs */}
        {[-34, 34].map((lx) => (
          <g key={lx} transform={lift && lx > 0 ? `translate(${lift * 16} ${lift * -46}) rotate(${lift * -16} ${lx} -150)` : stride ? `rotate(${lx < 0 ? stride : -stride} ${lx} -150)` : undefined}>
            <rect x={lx - 20} y={-160} width={40} height={148} rx={8} fill={frock || lungi || look.shorts ? look.skin : look.legs} stroke={INK} strokeWidth={S} />
            {look.shorts && <rect x={lx - 26} y={-166} width={52} height={74} rx={8} fill={look.shorts} stroke={INK} strokeWidth={S} />}
            <rect x={lx - 27} y={-22} width={54} height={24} rx={12} fill={look.barefoot ?? (frock ? "#7a4a34" : "#5b4334")} stroke={INK} strokeWidth={S} />
            {look.barefoot && (
              <g stroke={INK} strokeWidth={4}>
                {[-20, -7, 6, 19].map((tx) => <circle key={tx} cx={lx + tx} cy={-1} r={8} fill={look.skin} />)}
              </g>
            )}
          </g>
        ))}
        {lungi && (
          <g>
            <path d={`M${-w + 8} -165 L${w - 8} -165 L${w - 4} -36 L${-w + 4} -36Z`} fill={look.legs} stroke={INK} strokeWidth={S} strokeLinejoin="round" />
            <path d={`M-46 -160 V-40 M-4 -160 V-40 M38 -160 V-40 ${[[74, -128], [76, -92], [78, -58]].map(([h, ly]) => { const c = h - Math.max(0, 85 - w); return `M${-c} ${ly} H${c}`; }).join(" ")}`} stroke="#cfe8cf" strokeWidth={4} opacity={0.75} />
          </g>
        )}
        <g transform={`translate(0 ${breathe})`}>
          {/* torso */}
          <path d={torsoD} fill={look.outfit === "sando" ? "#f6f4ec" : look.top} stroke={INK} strokeWidth={S} strokeLinejoin="round" />
          {look.quilt && (
            <g>
              <clipPath id={clipId}><path d={torsoD} /></clipPath>
              <g clipPath={`url(#${clipId})`} stroke={INK} strokeWidth={3}>
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <path key={i} d={`M${-140 + (i % 3) * 95 + (i % 2) * 14} ${-350 + Math.floor(i / 3) * 95} h${96 + (i % 2) * 10} v${98 - (i % 3) * 8} h${-104} Z`} fill={look.quilt![i % look.quilt!.length]} />
                ))}
                <path d="M-140 -255 H140 M-140 -160 H140 M-45 -350 V-60 M50 -350 V-60" stroke="#fff" strokeWidth={3} strokeDasharray="8 7" />
              </g>
              <path d={torsoD} fill="none" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
            </g>
          )}
          {look.outfit === "sando" && <path d="M-34 -330 Q0 -262 34 -330" fill={look.skin} stroke={INK} strokeWidth={S} />}
          {look.outfit === "panjabi" && (
            <g>
              <path d={`M${-24 - (look.neck ?? 0)} -330 Q0 ${-306 + (look.neck ?? 0) * 1.5} ${24 + (look.neck ?? 0)} -330`} fill={look.skin} stroke={INK} strokeWidth={S - 1} />
              <path d={`M0 ${-314 + (look.neck ?? 0) * 0.75} V-210`} stroke={look.trim ?? INK} strokeWidth={9} strokeLinecap="round" />
              {[-292, -262, -232].map((by) => by > -314 + (look.neck ?? 0) * 0.75 && <circle key={by} cx={0} cy={by} r={5} fill={INK} />)}
            </g>
          )}
          {look.tight && (
            <g fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round">
              {[-278, -248, -218, -188].map((by) => (
                <g key={by}>
                  <path d={`M-4 ${by} Q-30 ${by - 12} -60 ${by - 4} M4 ${by} Q30 ${by - 12} 60 ${by - 4}`} />
                  <path d={`M-4 ${by - 9} Q-9 ${by} -4 ${by + 9} M4 ${by - 9} Q9 ${by} 4 ${by + 9}`} fill={look.skin} />
                </g>
              ))}
            </g>
          )}
          {look.saree && (
            <g strokeLinejoin="round">
              {/* the wrap: waist to ankles, pleats in front, a broad border at the hem */}
              <path d={`M${-w + 8} -200 L${w - 8} -200 L${w + 6} -24 Q0 -10 ${-w - 6} -24Z`} fill={look.saree.cloth} stroke={INK} strokeWidth={S} />
              <path d={`M${-w - 3} -58 Q0 -44 ${w + 3} -58 L${w + 6} -24 Q0 -10 ${-w - 6} -24Z`} fill={look.saree.border} stroke={INK} strokeWidth={5} />
              <path d="M-34 -184 L-46 -52 M-12 -188 L-16 -50 M10 -188 L16 -50 M32 -184 L48 -52" stroke={INK} strokeWidth={4} opacity={0.45} fill="none" />
              {/* the aanchal, from the right hip over the left shoulder */}
              <path d={`M${w - 4} -212 L${w - 6} -168 Q0 -196 ${-sh - 2} -300 L${-sh + 24} -334 Q4 -250 ${w - 4} -212Z`} fill={look.saree.cloth} stroke={INK} strokeWidth={S} />
              <path d={`M${w - 6} -170 Q0 -198 ${-sh} -300`} stroke={look.saree.border} strokeWidth={13} fill="none" />
            </g>
          )}
          {look.outfit === "shirt" && !look.saree && <path d="M-30 -328 L0 -296 L30 -328 M0 -296 V-155" fill="none" stroke={INK} strokeWidth={5} />}
          {look.patches && (
            <g stroke={INK} strokeWidth={3} strokeDasharray="7 5">
              <rect x={-46} y={-262} width={38} height={34} fill="#f4b63f" transform="rotate(-9 -27 -245)" />
              <rect x={14} y={-208} width={36} height={36} fill="#58b6a4" transform="rotate(12 32 -190)" />
            </g>
          )}
          {look.tape && (
            <g fill="none" strokeLinejoin="round">
              <path d="M-40 -326 L-52 -185 M40 -326 L58 -205" stroke={INK} strokeWidth={22} strokeLinecap="round" />
              <path d="M-40 -326 L-52 -185 M40 -326 L58 -205" stroke="#ffd23c" strokeWidth={14} strokeLinecap="round" />
              <path d="M-40 -326 L-52 -185 M40 -326 L58 -205" stroke={INK} strokeWidth={9} strokeDasharray="2 11" />
            </g>
          )}
          {look.towel && (
            <g strokeLinejoin="round">
              <path d="M-30 -338 Q-62 -346 -86 -326 L-70 -150 Q-40 -144 -14 -160 Z" fill="#fbfaf4" stroke={INK} strokeWidth={S} />
              <path d="M-60 -250 L-22 -262 M-56 -228 L-20 -240" stroke={look.towel} strokeWidth={6} />
              <path d="M-74 -162 l-4 16 M-58 -158 l-2 16 M-42 -158 l0 16 M-26 -162 l2 15" stroke={INK} strokeWidth={3} />
            </g>
          )}
          {/* head */}
          <g transform={`translate(0 -428) rotate(${tilt + Math.sin(t * 1.4) * 1.2} 0 90)`}>
            {look.style === "girl" && [-1, 1].map((d) => (
              <g key={d} transform={`scale(${d} 1)`}>
                <path d="M88 -10 C140 10 122 70 134 128 C110 140 96 120 98 96 C92 60 80 40 72 20Z" fill={look.hair} stroke={INK} strokeWidth={S} />
                <circle cx={106} cy={30} r={14} fill="#e8333f" stroke={INK} strokeWidth={5} />
              </g>
            ))}
            {look.style === "long" && <path d="M-110 -20 C-128 -130 128 -130 110 -20 L124 150 Q62 172 0 160 Q-62 172 -124 150Z" fill={look.hair} stroke={INK} strokeWidth={S} strokeLinejoin="round" />}
            {look.style === "bun" && <circle cx={0} cy={-104} r={46} fill={look.hair} stroke={INK} strokeWidth={S} />}
            {[-102, 102].map((ex) => <circle key={ex} cx={ex} cy={8} r={21} fill={look.skin} stroke={INK} strokeWidth={S} />)}
            <ellipse cx={0} cy={0} rx={105} ry={99} fill={look.skin} stroke={INK} strokeWidth={S} />
            {look.beard && <path d="M-100 10 C-98 90 -50 140 0 142 C50 140 98 90 100 10 C88 50 60 70 30 74 Q0 66 -30 74 C-60 70 -88 50 -100 10Z" fill={look.beard} stroke={INK} strokeWidth={S} strokeLinejoin="round" />}
            {look.beard && look.streaks && <path d="M-70 70 q8 22 22 36 M-20 100 q4 18 10 30 M40 96 q-2 18 -8 30 M76 62 q-8 22 -20 36" stroke="#f4f1ea" strokeWidth={5} strokeLinecap="round" fill="none" />}
            <Hair look={look} />
            {look.streaks && !look.cap && <path d="M-80 -62 q20 -26 50 -34 M-10 -96 q24 -6 46 4 M50 -80 q22 6 38 26" stroke="#f1eee8" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.9} />}
            {look.saree && (
              <g strokeLinejoin="round">
                <path d="M-116 62 C-160 -172 160 -172 116 62 L92 58 C112 -112 -112 -112 -92 58Z" fill={look.saree.cloth} stroke={INK} strokeWidth={S} />
                <path d="M-92 58 C-112 -112 112 -112 92 58" stroke={look.saree.border} strokeWidth={12} fill="none" />
              </g>
            )}
            {look.cap && (
              <g>
                <path d="M-98 -40 C-96 -118 96 -118 98 -40 Q0 -62 -98 -40Z" fill={look.cap} stroke={INK} strokeWidth={S} strokeLinejoin="round" />
                <path d="M-80 -60 Q0 -78 80 -60 M-60 -86 Q0 -100 60 -86" stroke="#cfcab8" strokeWidth={4} fill="none" strokeDasharray="6 6" />
              </g>
            )}
            {look.band && (
              <g>
                <path d="M-112 -22 L-124 -2 L-150 10 L-132 -30Z M-112 -40 L-150 -56 L-140 -26Z" fill={look.band} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
                <path d="M-106 -34 Q0 -72 106 -34 L102 -6 Q0 -44 -102 -6Z" fill={look.band} stroke={INK} strokeWidth={S} strokeLinejoin="round" />
                <path d="M-70 -30 L-66 -48 M-30 -40 L-28 -58 M10 -44 L10 -60 M50 -38 L48 -56 M86 -26 L82 -44" stroke="#ffffff" strokeWidth={6} opacity={0.75} />
              </g>
            )}
            <Brows face={face} />
            {redEyes && [-40, 40].map((cx) => <g key={cx}><ellipse cx={cx} cy={-2} rx={27} ry={21} fill="#ffb3a8" stroke="#d8323c" strokeWidth={5} /><path d={`M${cx - 22} -6 l10 5 M${cx + 22} 2 l-11 -2`} stroke="#d8323c" strokeWidth={3} /></g>)}
            <Eyes face={face} blink={blink && !redEyes} gaze={gaze} />
            {(face === "happy" || face === "sheepish") && [-66, 66].map((cx) => <ellipse key={cx} cx={cx} cy={32} rx={18} ry={11} fill="#ef6f6f" opacity={0.5} />)}
            <Mouth face={face} open={mouth} low={!!look.mustache} />
            {look.mustache && <path transform={look.style === "curly" ? "translate(0 30) scale(1.35) translate(0 -30)" : undefined} d="M0 24 C14 14 40 16 54 40 C36 38 22 46 0 36 C-22 46 -36 38 -54 40 C-40 16 -14 14 0 24Z" fill={look.style === "mama" ? "#4b4750" : look.beard ?? look.hair} stroke={INK} strokeWidth={4} />}
            {look.mustache && look.streaks && <path d="M-34 30 l10 4 M22 28 l12 6" stroke="#f4f1ea" strokeWidth={4} strokeLinecap="round" />}
            {look.glasses && (
              <g fill="#ffffff22" stroke="#43303a" strokeWidth={7}>
                <circle cx={-42} cy={-2} r={33} />
                <circle cx={42} cy={-2} r={33} />
                <path d="M-9 -6 Q0 -13 9 -6 M-75 -6 L-100 -2 M75 -6 L100 -2" fill="none" />
              </g>
            )}
          </g>
          <Arm s={[-sh + 8, -300]} e={spread(p.le!)} h={spread(p.l)} look={look} w={armW} />
          <Arm s={[sh - 8, -300]} e={spread(p.re!)} h={spread(p.r)} look={look} w={armW} />
          {front}
        </g>
      </g>
    </g>
  );
};

const skin = ["#c98b55", "#dca36c", "#b97c4a", "#e6ae78"];
export const LOOKS = {
  mama: { skin: skin[0], hair: "#8d8993", style: "mama", top: "#eef0e8", outfit: "sando", legs: "#3d8a5f", lungi: true, glasses: true, mustache: true, tape: true },
  torun: { skin: skin[1], hair: "#1f1c24", style: "wave", top: "#17a3a0", trim: "#f6d34a", outfit: "panjabi", legs: "#f4efe2" },
  cust1: { skin: skin[2], hair: "#26222a", style: "short", top: "#f08a3c", trim: "#7a3315", outfit: "panjabi", legs: "#47506a", mustache: true },
  cust2: { skin: skin[3], hair: "#221f27", style: "bald", top: "#7a62d6", trim: "#f3e9ff", outfit: "panjabi", legs: "#3b4050", neck: 34, sleeve: 0.42, glasses: true },
  kidBoy: { skin: skin[2], hair: "#241f26", style: "kid", top: "#b9a88c", outfit: "shirt", legs: "#6b6a74", patches: true, sleeve: 0.4 },
  kidGirl: { skin: skin[3], hair: "#1f1c24", style: "girl", top: "#c98a9a", outfit: "frock", legs: "#fff", patches: true },
  extra1: { skin: skin[1], hair: "#2a2630", style: "short", top: "#4f8fd6", outfit: "shirt", legs: "#363c4c" },
  extra2: { skin: skin[0], hair: "#1f1c24", style: "wave", top: "#d65a6a", outfit: "shirt", legs: "#42465a", mustache: true },
  cust3: { skin: skin[1], hair: "#1f1c24", style: "short", top: "#e8504f", trim: "#ffd84d", outfit: "panjabi", legs: "#3f4458", fat: 1.5, tight: true, mustache: true, sleeve: 0.55 },
  cust4: { skin: skin[2], hair: "#26222a", style: "wave", top: "#3bb273", trim: "#e9fff0", outfit: "panjabi", legs: "#f2ede0", fat: 0.66, baggy: true },
  kidBoy2: { skin: skin[1], hair: "#2a2630", style: "kid", top: "#9aa0a8", outfit: "shirt", legs: "#5b5a64", patches: true, sleeve: 0.35 },
  kidGirl2: { skin: skin[2], hair: "#241f26", style: "girl", top: "#a99bc4", outfit: "frock", legs: "#fff", patches: true },
} satisfies Record<string, Look>;

const QUILT = ["#f6c445", "#ee7fb4", "#2fb5a4", "#6d7fe0", "#ef5b5b", "#68b95a", "#f08a3c", "#9b6bd1"];
const rot = (n: number) => [...QUILT.slice(n), ...QUILT.slice(0, n)];
/** the same children in the Eid clothes Mama sewed from scraps */
export const NEW_CLOTHES = {
  kidBoy: { ...LOOKS.kidBoy, outfit: "panjabi", top: "#f6c445", trim: "#e8333f", legs: "#fff", patches: false, sleeve: 1, quilt: rot(0) },
  kidGirl: { ...LOOKS.kidGirl, top: "#ee7fb4", patches: false, quilt: rot(3) },
  kidBoy2: { ...LOOKS.kidBoy2, outfit: "panjabi", top: "#2fb5a4", trim: "#ffd84d", legs: "#fff", patches: false, sleeve: 1, quilt: rot(5) },
  kidGirl2: { ...LOOKS.kidGirl2, top: "#6d7fe0", patches: false, quilt: rot(2) },
} satisfies Record<string, Look>;
