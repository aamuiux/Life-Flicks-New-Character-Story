// Characters and animals as vector drawings. Rafi is one component with fixed colours and proportions, so he is
// identical in every scene; only pose and expression change.
import React from "react";

export const INK = "#2a2233";
export const SKIN = "#e8b18a";
const SKIN_SHADE = "#d29672";
const HAIR = "#1d1a22";

export type Pt = [number, number];
export type Face = {
  open: number; // eyelids 0..1
  lookX: number; // pupils -1..1
  lookY: number;
  sad: number; // inner brows raised 0..1
  smile: number; // -1 frown .. 1 smile
  mouth: number; // mouth opening 0..1
  wet: number; // glassy eyes 0..1
  turn: number; // features shift for a head turn -1..1
  blush?: number; // flushed cheeks 0..1
};
export const FACE: Face = { open: 1, lookX: 0, lookY: 0, sad: 0, smile: 0.35, mouth: 0, wet: 0, turn: 0, blush: 0 };

export type Look = { shirt: string; trousers: string; shoes: string; hair: string; skin: string; style: "rafi" | "short" | "side" | "curly" | "bun"; dress?: string; sash?: string; kameez?: string; hood?: string; orna?: string; border?: string; bindi?: boolean; glasses?: boolean };
export const RAFI: Look = { shirt: "#79c4ee", trousers: "#243257", shoes: "#fbfbf8", hair: HAIR, skin: SKIN, style: "rafi" };

export type Pose = { armL: [Pt, Pt]; armR: [Pt, Pt] }; // [elbow, hand], origin at the feet, y up is negative
export const STAND: Pose = { armL: [[-132, -378], [-136, -280]], armR: [[132, -378], [136, -280]] };

/** a limb: ink stroke underneath, colour stroke on top */
const Limb: React.FC<{ d: string; w: number; fill: string }> = ({ d, w, fill }) => (
  <>
    <path d={d} stroke={INK} strokeWidth={w + 12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke={fill} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
);

const Arm: React.FC<{ s: Pt; e: Pt; h: Pt; look: Look }> = ({ s, e, h, look }) => {
  const mid: Pt = [s[0] + (e[0] - s[0]) * 0.72, s[1] + (e[1] - s[1]) * 0.72];
  return (
    <g>
      <Limb d={`M${s} L${e} L${h}`} w={32} fill={look.skin} />
      <Limb d={`M${s} L${mid}`} w={44} fill={look.shirt} />
      <circle cx={s[0] * 0.93} cy={s[1] + 3} r={29} fill={look.shirt} />
      <circle cx={h[0]} cy={h[1]} r={25} fill={look.skin} stroke={INK} strokeWidth={6} />
    </g>
  );
};

const Hair: React.FC<{ look: Look }> = ({ look }) => {
  const d = {
    rafi: "M-158,10 C-182,-96 -128,-178 -44,-176 C-30,-206 22,-210 40,-182 C78,-206 128,-180 126,-146 C168,-130 180,-66 156,8 C146,-48 132,-76 112,-92 C96,-72 74,-74 66,-102 C42,-74 8,-70 -6,-106 C-28,-74 -66,-68 -80,-94 C-92,-74 -112,-70 -118,-84 C-138,-64 -150,-34 -158,10 Z",
    short: "M-154,-6 C-166,-110 -96,-166 0,-166 C96,-166 166,-110 154,-6 C132,-72 90,-96 0,-94 C-90,-96 -132,-72 -154,-6 Z",
    side: "M-158,24 C-180,-120 -70,-188 50,-170 C136,-156 176,-80 156,20 C140,-40 108,-76 60,-96 C10,-52 -80,-36 -126,-58 C-142,-36 -152,-10 -158,24 Z",
    bun: "M-156,20 C-190,-110 -90,-176 0,-176 C90,-176 190,-110 156,20 C138,-40 100,-92 40,-104 C0,-60 -80,-60 -112,-90 C-134,-70 -150,-30 -156,20 Z",
    curly: "M-156,12 C-196,-30 -172,-86 -142,-92 C-150,-142 -98,-174 -62,-158 C-44,-196 30,-198 54,-162 C104,-178 150,-142 140,-98 C182,-84 188,-24 154,12 C142,-46 110,-76 60,-76 C20,-100 -40,-100 -66,-72 C-120,-78 -144,-40 -156,12 Z",
  }[look.style];
  return (
    <g>
      {look.style === "bun" && <circle cx={0} cy={-196} r={56} fill={look.hair} stroke={INK} strokeWidth={7} />}
      <path d={d} fill={look.hair} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-96,-122 C-64,-148 -24,-154 8,-146" stroke="#fff" strokeOpacity={0.16} strokeWidth={12} fill="none" strokeLinecap="round" />
    </g>
  );
};

export const Head: React.FC<{ face: Face; look: Look; id: string }> = ({ face, look, id }) => {
  const t = face.turn * 22;
  const open = Math.max(0.04, face.open);
  const eye = (side: -1 | 1) => {
    const cx = side * 58 + t, cy = 6, rx = 30, ry = 39 * open;
    const clip = `${id}-eye${side}`;
    const px = cx + face.lookX * 9, py = cy + face.lookY * 11;
    return (
      <g key={side}>
        <clipPath id={clip}><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fff" />
        <g clipPath={`url(#${clip})`}>
          <circle cx={px} cy={py} r={25} fill="#3b2418" />
          <circle cx={px} cy={py} r={14} fill="#0f0a0c" />
          <circle cx={px - 8} cy={py - 10} r={7.5} fill="#fff" />
          <circle cx={px + 9} cy={py + 9} r={3.5} fill="#fff" opacity={0.85} />
          {face.wet > 0 && <ellipse cx={cx} cy={cy + ry - 5} rx={rx} ry={11} fill="#bfe6ff" opacity={0.75 * face.wet} />}
          {face.wet > 0 && <path d={`M${px - 16},${py + 15} Q${px},${py + 24} ${px + 16},${py + 13}`} stroke="#fff" strokeWidth={3.5} fill="none" opacity={face.wet} />}
        </g>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={INK} strokeWidth={3.5} />
        <path d={`M${cx - rx - 3},${cy - ry * 0.35} Q${cx},${cy - ry * 1.38} ${cx + rx + 3},${cy - ry * 0.35}`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
        {/* brow: the inner end lifts when sad */}
        <path d={`M${cx - side * 30},${-52 - face.sad * 17} Q${cx},${-66 - face.sad * 3} ${cx + side * 30},${-55 + face.sad * 8}`} stroke={look.hair} strokeWidth={11} fill="none" strokeLinecap="round" />
      </g>
    );
  };
  const m = face.smile, mo = face.mouth;
  return (
    <g>
      {look.hood && (
        <path d="M-182,60 C-206,-120 -120,-206 0,-208 C120,-206 206,-120 182,60 C176,130 120,176 0,178 C-120,176 -176,130 -182,60 Z" fill={look.hood} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      )}
      {[-1, 1].map((s) => (
        <g key={s}>
          <ellipse cx={s * 150} cy={20} rx={25} ry={34} fill={look.skin} stroke={INK} strokeWidth={7} />
          <path d={`M${s * 149},8 q${s * 14},12 0,26`} stroke={SKIN_SHADE} strokeWidth={5} fill="none" />
        </g>
      ))}
      <path d="M-150,-14 C-150,-112 -86,-158 0,-158 C86,-158 150,-112 150,-14 C150,92 86,146 0,146 C-86,146 -150,92 -150,-14 Z" fill={look.skin} stroke={INK} strokeWidth={7} />
      <path d="M112,-86 C156,-12 144,94 40,141 C118,134 148,70 148,-8 C148,-36 136,-66 112,-86 Z" fill={SKIN_SHADE} opacity={0.55} />
      <ellipse cx={-92 + t} cy={62} rx={27} ry={15} fill="#e0605a" opacity={0.26 + (face.blush ?? 0) * 0.4} />
      <ellipse cx={92 + t} cy={62} rx={27} ry={15} fill="#e0605a" opacity={0.26 + (face.blush ?? 0) * 0.4} />
      {eye(-1)}
      {eye(1)}
      <path d={`M${t * 1.3 - 4},45 q15,12 -1,18`} stroke="#a86a50" strokeWidth={6} fill="none" strokeLinecap="round" />
      {mo > 0.05 ? (
        <path d={`M${t - 32},${96 - m * 6} Q${t},${96 - mo * 12 + m * 8} ${t + 32},${96 - m * 6} Q${t},${96 + mo * 46 + m * 14} ${t - 32},${96 - m * 6} Z`} fill="#6b2a33" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      ) : (
        <path d={`M${t - 30},${95 - m * 7} Q${t},${95 + m * 20} ${t + 30},${95 - m * 7}`} stroke={INK} strokeWidth={7.5} fill="none" strokeLinecap="round" />
      )}
      {look.hood ? (
        <g>
          <path d="M-150,-14 C-150,-112 -86,-158 0,-158 C86,-158 150,-112 150,-14 C140,-76 90,-112 0,-112 C-90,-112 -140,-76 -150,-14 Z" fill={look.hair} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-168,10 C-176,-120 -96,-176 0,-176 C96,-176 176,-120 168,10 C150,-84 96,-128 0,-128 C-96,-128 -150,-84 -168,10 Z" fill={look.hood} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          {look.border && <path d="M-160,-6 C-146,-92 -92,-136 0,-136 C92,-136 146,-92 160,-6" stroke={look.border} strokeWidth={13} fill="none" strokeLinecap="round" />}
        </g>
      ) : <Hair look={look} />}
      {look.bindi && <circle cx={0} cy={-80} r={9} fill="#d63a4a" />}
      {look.glasses && (
        <g fill="none" stroke={INK} strokeWidth={7}>
          <circle cx={-58 + t} cy={6} r={44} /><circle cx={58 + t} cy={6} r={44} /><path d={`M${-14 + t},4 L${14 + t},4`} />
        </g>
      )}
    </g>
  );
};

type PersonProps = {
  x: number; y: number; s?: number; id: string; face?: Partial<Face>; pose?: Pose; look?: Look;
  tilt?: number; lean?: number; breath?: number; walk?: number; sitting?: boolean; flip?: boolean; opacity?: number;
};
/** origin (x, y) = the ground between the feet. About 800 units tall at s = 1. */
export const Person: React.FC<PersonProps> = ({ x, y, s = 1, id, face, pose = STAND, look = RAFI, tilt = 0, lean = 0, breath = 0, walk = 0, sitting, flip, opacity = 1 }) => {
  const f = { ...FACE, ...face };
  const b = Math.sin(breath) * 3.5;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={opacity}>
      {!sitting && <ellipse cx={0} cy={0} rx={150} ry={22} fill="#1b1030" opacity={0.2} />}
      {/* legs */}
      {sitting ? (
        <g>
          <Limb d="M-44,-270 L-170,-250 L-176,-40" w={60} fill={look.trousers} />
          <Limb d="M30,-262 L-100,-226 L-102,-34" w={60} fill={look.trousers} />
        </g>
      ) : (
        <g>
          <g transform={`rotate(${walk},-42,-280)`}><Limb d="M-42,-280 L-48,-52" w={64} fill={look.trousers} /></g>
          <g transform={`rotate(${-walk},42,-280)`}><Limb d="M42,-280 L48,-52" w={64} fill={look.trousers} /></g>
        </g>
      )}
      {look.kameez && !sitting && (
        <g transform={`rotate(${walk * 0.4},0,-290)`}>
          <path d="M-100,-300 L100,-300 L118,-128 C60,-108 -60,-108 -118,-128 Z" fill={look.kameez} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M-118,-128 C-60,-108 60,-108 118,-128" stroke={look.orna ?? "#fff"} strokeWidth={10} fill="none" />
          <path d="M-104,-200 L-110,-140 M104,-200 L110,-140 M0,-290 V-130" stroke="#000" strokeOpacity={0.14} strokeWidth={5} fill="none" />
        </g>
      )}
      {look.dress && !sitting && (
        <g transform={`rotate(${walk * 0.5},0,-290)`}>
          <path d="M-92,-296 L92,-296 L136,-58 C70,-40 -70,-40 -136,-58 Z" fill={look.dress} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          {look.border && <path d="M-136,-58 C-70,-40 70,-40 136,-58" stroke={look.border} strokeWidth={16} fill="none" />}
          <path d="M-40,-290 C-50,-190 -70,-110 -96,-56 M30,-290 C40,-190 60,-110 90,-56" stroke="#000" strokeOpacity={0.14} strokeWidth={6} fill="none" />
        </g>
      )}
      {(sitting ? [[-200, -22], [-126, -16]] : [[-62, -22], [62, -22]]).map(([sx, sy], i) => {
        const d = sitting || i === 0 ? -1 : 1;
        return (
          <g key={i} transform={`${sitting ? "" : `rotate(${i === 0 ? walk : -walk},${i === 0 ? -42 : 42},-280) `}translate(${sx},${sy}) scale(${d},1)`}>
            <path d="M-36,-30 C0,-38 20,-22 46,-16 C70,-8 70,18 48,20 L-36,20 C-48,12 -48,-20 -36,-30 Z" fill={look.shoes} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
            <path d="M-40,8 L62,8" stroke="#aab4c6" strokeWidth={5} />
            <path d="M-4,-27 l14,16 M12,-23 l13,13" stroke="#8d97ab" strokeWidth={4} fill="none" />
          </g>
        );
      })}
      <g transform={`rotate(${lean},0,-280)`}>
        <path d="M-86,-290 L86,-290 L90,-255 C40,-240 -40,-240 -90,-255 Z" fill={look.trousers} stroke={INK} strokeWidth={6} />
        {/* torso */}
        <g transform={`translate(0,${b})`}>
          <rect x={-28} y={-520} width={56} height={52} fill={look.skin} stroke={INK} strokeWidth={6} />
          <path d="M-62,-496 C-100,-488 -112,-462 -108,-430 L-96,-274 C-40,-262 40,-262 96,-274 L108,-430 C112,-462 100,-488 62,-496 C32,-466 -32,-466 -62,-496 Z" fill={look.shirt} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M60,-468 C88,-420 82,-340 72,-276 L96,-276 L108,-430 C110,-462 94,-480 60,-468 Z" fill="#000" opacity={0.1} />
          <path d="M-62,-496 C-32,-462 32,-462 62,-496" stroke={INK} strokeWidth={6} fill="none" />
          {(look.sash ?? look.orna) && <path d="M-74,-490 C-20,-440 40,-380 100,-270 L50,-266 C0,-350 -50,-410 -96,-452 Z" fill={look.sash ?? look.orna} stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
          {look.border && look.sash && <path d="M-96,-452 C-50,-410 0,-350 50,-266" stroke={look.border} strokeWidth={10} fill="none" strokeLinecap="round" />}
          <g transform={`translate(0,-632) rotate(${tilt},0,130)`}>
            <Head face={f} look={look} id={id} />
          </g>
          <Arm s={[-88, -452]} e={pose.armL[0]} h={pose.armL[1]} look={look} />
          <Arm s={[88, -452]} e={pose.armR[0]} h={pose.armR[1]} look={look} />
        </g>
      </g>
    </g>
  );
};

/** a calm, friendly village dog sitting; faces left */
export const Dog: React.FC<{ x: number; y: number; s?: number; tilt: number; wag: number; blink: number }> = ({ x, y, s = 1, tilt, wag, blink }) => {
  const fur = "#d99a52", light = "#f6dcb2", dark = "#a8672f";
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={20} cy={0} rx={190} ry={24} fill="#1b1030" opacity={0.2} stroke="none" />
      <g transform={`rotate(${wag},120,-60)`}>
        <path d="M110,-70 C200,-70 236,-130 214,-196 C196,-190 190,-168 188,-148 C182,-114 152,-102 104,-108 Z" fill={fur} />
      </g>
      <path d="M-60,-226 C40,-250 160,-170 156,-62 C154,-20 120,-8 80,-8 L-70,-8 C-110,-60 -112,-180 -60,-226 Z" fill={fur} />
      <ellipse cx={86} cy={-66} rx={66} ry={60} fill={fur} />
      <path d="M-86,-190 C-30,-170 -24,-92 -44,-52 L-92,-60 C-104,-100 -102,-152 -86,-190 Z" fill={light} stroke="none" />
      {[-92, -34].map((lx) => (
        <g key={lx}>
          <path d={`M${lx - 20},-130 L${lx - 22},-26 C${lx - 52},-20 ${lx - 50},2 ${lx - 20},0 L${lx + 20},0 L${lx + 18},-130`} fill={fur} />
        </g>
      ))}
      <path d="M44,-8 C40,-34 76,-42 130,-30 C150,-22 146,0 124,0 L52,0 Z" fill={light} />
      <g transform={`translate(-72,-262) rotate(${tilt},0,60)`}>
        <path d="M54,-70 C128,-92 148,-10 112,46 C84,32 62,-2 54,-30 Z" fill={dark} />
        <path d="M-70,-66 C-140,-80 -164,0 -132,48 C-104,34 -82,4 -68,-30 Z" fill={dark} />
        <ellipse cx={-6} cy={-6} rx={92} ry={86} fill={fur} />
        <path d="M-84,16 C-130,14 -140,70 -96,80 C-60,94 0,86 14,52 C26,18 -10,-2 -34,0 Z" fill={light} />
        <ellipse cx={-104} cy={30} rx={22} ry={16} fill="#2a1c20" />
        <path d="M-102,48 C-96,66 -70,66 -58,56" fill="none" strokeWidth={6} />
        {[-52, 22].map((ex) => (
          <g key={ex} stroke="none">
            <ellipse cx={ex} cy={-22} rx={15} ry={18 * Math.max(0.08, blink)} fill="#25161a" />
            {blink > 0.5 && <circle cx={ex - 5} cy={-29} r={5.5} fill="#fff" />}
          </g>
        ))}
        <path d="M-70,-50 q16,-14 34,-4 M10,-56 q18,-8 32,6" fill="none" strokeWidth={5} />
      </g>
      <path d="M-112,-181 C-86,-166 -56,-166 -30,-180" stroke="#c0453c" strokeWidth={15} fill="none" />
    </g>
  );
};

/** small, round-eyed and harmless looking; origin on the ground under the body */
export const Scorpion: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => {
  const body = "#9a5130", light = "#c4764a";
  const sway = Math.sin(t * 1.7) * 4;
  const tail: [number, number, number][] = [[70, -52, 34], [112, -74, 30], [136, -112, 27], [134, -154, 24], [108, -184, 21]];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx={10} cy={6} rx={190} ry={24} fill="#2a1208" opacity={0.25} stroke="none" />
      {[-34, 0, 34, 64].map((lx, i) => (
        <g key={lx} fill="none">
          <path d={`M${lx},-34 q-18,-28 -40,${-6 + Math.sin(t * 2 + i) * 3} l-14,40`} stroke={INK} strokeWidth={18} />
          <path d={`M${lx},-34 q-18,-28 -40,${-6 + Math.sin(t * 2 + i) * 3} l-14,40`} stroke={light} strokeWidth={8} />
        </g>
      ))}
      {tail.map(([tx, ty, r], i) => <circle key={i} cx={tx + sway * i * 0.35} cy={ty} r={r} fill={i % 2 ? light : body} />)}
      <path d={`M${96 + sway * 1.8},-196 q-40,-18 -52,22 q26,-12 46,6 Z`} fill="#5d2d1c" />
      {[1, 0].map((back) => (
        <g key={back} transform={`translate(${back ? 22 : 0},${back ? -24 : 0}) rotate(${Math.sin(t * 1.3 + back * 2) * 4},-80,-40)`}>
          <path d="M-70,-44 q-44,-6 -66,-34" fill="none" stroke={INK} strokeWidth={30} />
          <path d="M-70,-44 q-44,-6 -66,-34" fill="none" stroke={body} strokeWidth={18} />
          <path d="M-128,-70 C-186,-62 -204,-120 -166,-142 C-148,-152 -128,-142 -124,-130 L-156,-112 L-116,-108 C-108,-90 -112,-76 -128,-70 Z" fill={light} />
        </g>
      ))}
      <ellipse cx={6} cy={-46} rx={96} ry={46} fill={body} />
      <path d="M12,-90 q18,42 0,88 M48,-84 q18,38 0,76" fill="none" strokeWidth={4} />
      {[-62, -24].map((ex) => (
        <g key={ex} stroke="none">
          <circle cx={ex} cy={-70} r={17} fill="#fff" stroke={INK} strokeWidth={4} />
          <circle cx={ex - 5} cy={-69} r={9} fill="#1c1014" />
          <circle cx={ex - 8} cy={-73} r={3} fill="#fff" />
        </g>
      ))}
    </g>
  );
};
