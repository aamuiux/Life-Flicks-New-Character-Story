import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Char, CharProps, INK, LOOKS, NEW_CLOTHES, Pose, POSES, mixPose } from "./chars";
import { Chilli, EidMorning, Heart, Night, Parrot, Perfume, Phone, SewingStation, Shop, Sparkle, Sunburst, Tin } from "./set";
import timing from "./timing.json";

const FPS = 60;
export const DORJI_FRAMES = timing.total;
const FONT = "'Hind Siliguri', 'Noto Sans Bengali', 'Nirmala UI', sans-serif";
const Y = 1480; // feet
const DROP = 120;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ramp = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const pop = (t: number, at: number, damping = 11) => (t < at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: { damping, stiffness: 190, mass: 0.7 } }));

const speaking = (t: number, who: string) => timing.lines.some((l) => l.who === who && t >= l.a && t < l.b);
const mouthOf = (t: number, who: string) => (speaking(t, who) ? timing.env[Math.floor(t * FPS)] ?? 0 : 0);

/** blend between poses: keys are [time, pose] */
const posed = (t: number, keys: [number, Pose][]): Pose => {
  let prev = keys[0][1];
  let cur = prev;
  let at = -1;
  for (const [k, p] of keys) if (t >= k) { prev = cur; cur = p; at = k; }
  return mixPose(prev, cur, pop(t, at, 13));
};

type Cam = { x: number; y: number; z: number };
type Anchor = { x: number; y: number };
type Shot = { cam: Cam; at: Record<string, Anchor>; world: React.ReactNode; over?: React.ReactNode };

const C = (t: number, p: Omit<CharProps, "frame" | "mouth"> & { who?: string }) => (
  <Char {...p} frame={t * FPS} mouth={p.who ? mouthOf(t, p.who) : 0} />
);

/** the tailor is never without his machine */
const Mama = (t: number, p: Omit<CharProps, "frame" | "mouth" | "look"> & { who?: string; mouth?: number; run?: boolean }) => {
  const { run, who, mouth, ...c } = p;
  return (
    <g>
      <Char {...c} look={LOOKS.mama} frame={t * FPS} mouth={mouth ?? (who ? mouthOf(t, who) : 0)} />
      <SewingStation x={c.x} y={c.y} s={c.s ?? 1.4} frame={t * FPS} run={run} />
    </g>
  );
};

/* ---------- shots ---------- */

const hook = (t: number): Shot => {
  const f = t * FPS;
  const fall = ramp(t, 0.42, 0.86);
  const bounce = t > 0.86 ? Math.abs(Math.sin((t - 0.86) * 14)) * 46 * Math.exp(-(t - 0.86) * 7) : 0;
  const inPocket: Pose = { l: [-112, -170], r: [70, -128], re: [128, -232] };
  const holdPhone: Pose = { l: [-112, -170], r: [150, -300], re: [150, -220] };
  const torunPose = posed(t, [[0, inPocket], [4.72, holdPhone]]);
  const pocket = (
    <g>
      <path d="M34 -208 H104 V-150 Q69 -136 34 -150Z" fill="#128a88" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M34 -208 H104" stroke="#f6d34a" strokeWidth={9} strokeLinecap="round" />
      <path d="M38 -152 l9 -9 9 11 11 -11 10 11 11 -11 12 9" fill="none" stroke={INK} strokeWidth={5} />
      <circle cx={70} cy={-150} r={66 + Math.sin(t * 12) * 5} fill="none" stroke="#ff3d4a" strokeWidth={7} strokeDasharray="20 14" />
    </g>
  );
  const close = t < 2.14;
  return {
    cam: close
      ? { x: 420, y: 1040, z: ramp(t, 0, 2.1, 1.26, 1.32) }
      : { x: 540, y: 960, z: ramp(t, 2.14, 6.3, 1.0, 1.07) },
    at: { torun: { x: 350, y: 660 }, mama: { x: 790, y: 660 } },
    world: (
      <g>
        <Shop frame={f} />
        {Mama(t, { x: 790, y: Y, s: 1.4, who: "mama", seed: 2, gaze: -1,
          face: t > 2.14 && t < 4.7 ? "happy" : "smile",
          pose: posed(t, [[0, POSES.down], [2.14, POSES.shrug], [4.72, POSES.hips]]) })}
        {C(t, { look: LOOKS.torun, x: 340, y: Y, s: 1.42, who: "torun", seed: 1, gaze: 1,
          face: t < 2.14 ? "shock" : t < 4.72 ? "flat" : "sad",
          pose: torunPose, front: t < 4.72 ? pocket : undefined, squash: t > 0.86 && t < 1.2 ? 1 : 0 })}
        {t < 4.72 && <Phone x={462} y={interpolate(fall, [0, 1], [1295, 1565]) - bounce} r={fall * 104} s={1.15} cracked={t > 0.86} />}
        {t >= 4.72 && <Phone x={340 + 150 * 1.42} y={Y - 300 * 1.42 - 40} r={8} s={1.05} cracked />}
        {t > 0.86 && t < 1.5 && (
          <g stroke={INK} strokeWidth={10} strokeLinecap="round" opacity={1 - ramp(t, 1.2, 1.5)}>
            <path d="M380 1590 l-55 22 M545 1590 l55 22 M385 1535 l-52 -22 M540 1535 l52 -22" />
          </g>
        )}
      </g>
    ),
    over: t > 0.86 && t < 2.0 ? <Tag text="ঠকাস!" x={790} y={1600} s={pop(t, 0.86)} bg="#fff" rot={-9} size={74} /> : null,
  };
};

const kal = (t: number): Shot => {
  const f = t * FPS;
  const torunTalk = t >= 9.52 && t < 11;
  return {
    cam: torunTalk ? { x: 380, y: 1000, z: 1.3 } : t >= 11 ? { x: 690, y: 1000, z: ramp(t, 11, 12.7, 1.28, 1.4) } : { x: 540, y: 960, z: ramp(t, 6.3, 9.5, 1.04, 1.12) },
    at: { torun: { x: 330, y: 660 }, mama: { x: 750, y: 660 } },
    world: (
      <g>
        <Shop frame={f} />
        {Mama(t, { x: 750, y: Y, s: 1.45, who: "mama", seed: 2, gaze: -1,
          face: t < 7.6 ? "sad" : "happy",
          pose: posed(t, [[6.3, POSES.shrug], [7.8, POSES.pointR], [11, POSES.chest], [11.7, POSES.pointR]]),
          tilt: t > 7.8 ? -4 : 0 })}
        {C(t, { look: LOOKS.torun, x: 320, y: Y, s: 1.42, who: "torun", seed: 1, gaze: 1,
          face: t >= 9.52 ? "shock" : "flat",
          pose: posed(t, [[6.3, POSES.down], [9.52, POSES.raise]]) })}
      </g>
    ),
  };
};

const Receipt: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M-34 -52 H34 V52 l-11 -9 -11 9 -12 -9 -11 9 -12 -9 -11 9Z" fill="#fffdf5" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-20 -30 H20 M-20 -10 H20 M-20 10 H8" stroke="#8d93a8" strokeWidth={6} />
  </g>
);

const crowd = (t: number): Shot => {
  const f = t * FPS;
  const wave = Math.sin(t * 9) * 14;
  const waving: Pose = { l: [-112, -170], r: [150 + wave, -450], re: [160, -310] };
  const peek = pop(t, 13.4, 14);
  return {
    cam: { x: 540, y: 960, z: ramp(t, 12.72, 17.15, 1.0, 1.09) },
    at: { cust1: { x: 330, y: 700 }, mama: { x: 830, y: 700 } },
    world: (
      <g>
        <Shop frame={f} />
        {C(t, { look: LOOKS.extra1, x: 130, y: Y - 110, s: 1.12, face: "angry", seed: 5, gaze: 1, pose: waving })}
        <Receipt x={130 + (150 + wave) * 1.12} y={Y - 110 - 450 * 1.12 - 40} r={wave} />
        {C(t, { look: LOOKS.extra2, x: 535, y: Y - 130, s: 1.08, face: "flat", seed: 7, gaze: 1, pose: POSES.hips })}
        {Mama(t, { x: 810, y: Y - 40, s: 1.28, who: "mama", seed: 2, gaze: -1, face: "sheepish", pose: POSES.hold })}
        {C(t, { look: LOOKS.cust1, x: 330, y: Y + 40, s: 1.4, who: "cust1", seed: 3, gaze: 1, face: "angry",
          pose: posed(t, [[12.72, POSES.pointR], [15.1, POSES.raise], [16.1, POSES.shrug]]) })}
        <Receipt x={330 - 112 * 1.4} y={Y + 40 - 170 * 1.4 + 30} r={-12} />
        <g transform={`translate(${(1 - peek) * 220} 0)`}>
          {C(t, { look: LOOKS.kidGirl, x: 1010, y: Y + 400, s: 0.82, face: "smile", seed: 9, gaze: -1, tilt: -10 })}
          {C(t, { look: LOOKS.kidBoy, x: 850, y: Y + 440, s: 0.8, face: "flat", seed: 11, gaze: -1, tilt: 7 })}
        </g>
      </g>
    ),
  };
};

const lastStitch = (t: number): Shot => {
  const f = t * FPS;
  const pct = Math.round(ramp(t, 17.3, 19.2, 12, 99));
  return {
    cam: { x: 620, y: 1020, z: ramp(t, 17.15, 19.84, 1.18, 1.26) },
    at: { mama: { x: 640, y: 690 }, cust1: { x: 200, y: 750 } },
    world: (
      <g>
        <Shop frame={f} />
        {C(t, { look: LOOKS.cust1, x: 210, y: Y + 20, s: 1.3, face: "flat", seed: 3, gaze: 1, pose: POSES.hips })}
        {Mama(t, { x: 690, y: Y - 40, s: 1.42, who: "mama", seed: 2, face: "happy",
          run: true, pose: { l: [-140, -215], le: [-160, -250], r: [135, -215], re: [160, -260] } })}
        {[-138, -48].map((hx, i) => <circle key={hx} cx={690 + (hx + Math.sin(t * 9 + i) * 6) * 1.42} cy={Y - 40 - 197 * 1.42} r={31} fill={LOOKS.mama.skin} stroke={INK} strokeWidth={9} />)}
      </g>
    ),
    over: (
      <Card x={540} y={1650} s={pop(t, 17.5)}>
        <div style={{ fontSize: 44, marginBottom: 12 }}>পাঞ্জাবি রেডি</div>
        <div style={{ width: 520, height: 46, borderRadius: 23, border: `6px solid ${INK}`, background: "#e8e2d4", overflow: "hidden" }}>
          <div style={{ width: `${pct}%`, height: "100%", background: "#2fbf71" }} />
        </div>
        <div style={{ fontSize: 40, marginTop: 8, color: "#d8323c" }}>{"০১২৩৪৫৬৭৮৯"[Math.floor(pct / 10)]}{"০১২৩৪৫৬৭৮৯"[pct % 10]}%</div>
      </Card>
    ),
  };
};

const threeDays = (t: number): Shot => {
  const f = t * FPS;
  return {
    cam: { x: 450, y: 990, z: ramp(t, 19.84, 22.5, 1.14, 1.2) },
    at: { cust1: { x: 350, y: 700 }, mama: { x: 800, y: 720 } },
    world: (
      <g>
        <Shop frame={f} />
        {Mama(t, { x: 820, y: Y - 20, s: 1.3, face: "sheepish", seed: 2, gaze: -1, pose: POSES.hold })}
        {C(t, { look: LOOKS.cust1, x: 350, y: Y + 20, s: 1.45, who: "cust1", seed: 3, gaze: 1, face: "angry", pose: posed(t, [[19.84, POSES.raise], [21.2, POSES.pointR]]) })}
      </g>
    ),
    over: (
      <>
        {["সোম", "মঙ্গল", "বুধ"].map((d, i) => (
          <Card key={d} x={250 + i * 290} y={1650} s={pop(t, 20.0 + i * 0.12)}>
            <div style={{ fontSize: 46, width: 190, position: "relative" }}>
              {d}
              <div style={{ fontSize: 38, color: "#6b6478" }}>“কাল”</div>
              <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: 170, color: "#e02f3c", transform: `scale(${pop(t, 20.35 + i * 0.45)})` }}>✕</div>
            </div>
          </Card>
        ))}
      </>
    ),
  };
};

const redEyes = (t: number): Shot => {
  const f = t * FPS;
  const z = ramp(t, 22.5, 23.4, 1.25, 2.05);
  return {
    cam: { x: 600, y: ramp(t, 22.5, 23.4, 1000, 930), z },
    at: { cust1: { x: 330, y: 1560 }, mama: { x: 700, y: 650 } },
    world: (
      <g>
        <Shop frame={f} />
        {Mama(t, { x: 600, y: Y, s: 1.45, seed: 2, face: t < 23.0 ? "smile" : "flat", redEyes: true, pose: POSES.down, tilt: Math.sin(t * 2) * 3 })}
      </g>
    ),
  };
};

const yawnShot = (t: number): Shot => {
  const f = t * FPS;
  const yawning = t < 26.6;
  return {
    cam: { x: 600, y: 990, z: ramp(t, 25.7, 29.8, 1.18, 1.3) },
    at: { mama: { x: 640, y: 680 }, cust1: { x: 260, y: 760 } },
    world: (
      <g>
        <Shop frame={f} />
        {C(t, { look: LOOKS.cust1, x: 220, y: Y + 20, s: 1.28, face: "flat", seed: 3, gaze: 1, pose: POSES.hips })}
        {Mama(t, { x: 660, y: Y, s: 1.45, seed: 2, redEyes: t < 28.3,
          face: yawning ? "sleepy" : t < 28.3 ? "flat" : "happy",
          mouth: yawning ? Math.sin(Math.PI * ramp(t, 25.7, 26.7)) : mouthOf(t, "mama"),
          pose: posed(t, [[25.7, POSES.yawn], [26.8, POSES.shrug], [28.4, POSES.pointR]]) })}
        {t < 28.2 && [0, 1, 2].map((i) => {
          const p = (t * 0.8 + i / 3) % 1;
          return <text key={i} x={830 + p * 120} y={760 - p * 190} fontSize={40 + p * 60} fontWeight={900} fill="#4a63d8" stroke="#fff" strokeWidth={8} paintOrder="stroke" opacity={1 - p}>Z</text>;
        })}
      </g>
    ),
  };
};

const again = (t: number): Shot => {
  const f = t * FPS;
  return {
    cam: { x: 540, y: 960, z: ramp(t, 29.8, 32.34, 1.0, 1.12) },
    at: { cust1: { x: 540, y: 650 } },
    world: (
      <g>
        <Sunburst a="#e2506f" b="#f2708b" frame={f} cy={1150} />
        {C(t, { look: LOOKS.cust1, x: 540, y: Y + 40, s: 1.65, who: "cust1", seed: 3, face: "shock", pose: posed(t, [[29.8, POSES.headHold], [31.2, POSES.raise]]), tilt: Math.sin(t * 24) * 2 })}
      </g>
    ),
  };
};

const narrator = (t: number): Shot => {
  const f = t * FPS;
  const slide = pop(t, 34.0, 15);
  return {
    cam: { x: 540, y: 960, z: ramp(t, 32.34, 35.96, 1.0, 1.06) },
    at: {},
    world: (
      <g>
        <Sunburst a="#5a3fc4" b="#6c52d4" frame={f} cy={1150} />
        {C(t, { look: LOOKS.cust1, x: 280, y: Y - 40, s: 1.2, face: "angry", seed: 3, gaze: 1, pose: POSES.hips })}
        {C(t, { look: LOOKS.cust2, x: 1350 - slide * 560, y: Y - 40, s: 1.3, face: "angry", seed: 4, gaze: -1, pose: POSES.raise })}
      </g>
    ),
    over: <Tag text="আরেকজন হাজির!" x={540} y={560} s={pop(t, 34.2)} bg="#ffd53d" size={68} rot={-3} />,
  };
};

const Arrow: React.FC<{ x: number; y: number; r: number; t: number }> = ({ x, y, r, t }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) translate(${Math.sin(t * 10) * 12} 0)`}>
    <path d="M-110 -18 H-40 V-46 L18 0 L-40 46 V18 H-110Z" fill="#e8333f" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  </g>
);

const neck = (t: number): Shot => {
  const f = t * FPS;
  const hands: Pose = { l: [-96, -255], le: [-160, -230], r: [112, -170] };
  return {
    cam: { x: 460, y: 1010, z: ramp(t, 35.96, 39.1, 1.16, 1.26) },
    at: { cust2: { x: 380, y: 650 }, mama: { x: 810, y: 720 } },
    world: (
      <g>
        <Shop frame={f} />
        {Mama(t, { x: 840, y: Y, s: 1.25, seed: 2, gaze: -1, face: "smile", pose: POSES.hips })}
        {C(t, { look: { ...LOOKS.cust2, neck: 46 }, x: 370, y: Y + 20, s: 1.5, who: "cust2", seed: 4, gaze: 1, face: "sad", pose: posed(t, [[35.96, POSES.down], [36.9, hands]]) })}
        {t > 37.7 && <><Arrow x={225} y={1040} r={10} t={t} /><Arrow x={515} y={1040} r={170} t={t} /></>}
      </g>
    ),
  };
};

const Plate: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={30} rx={150} ry={50} fill="#fff" stroke={INK} strokeWidth={8} />
    <path d="M-110 30 Q-90 -70 0 -64 Q96 -70 112 30 Q0 66 -110 30Z" fill="#f4b63f" stroke={INK} strokeWidth={7} />
    <ellipse cx={-22} cy={-20} rx={52} ry={32} fill="#a4562a" stroke={INK} strokeWidth={6} transform="rotate(-20 -22 -20)" />
    <circle cx={48} cy={-8} r={27} fill="#fff7e0" stroke={INK} strokeWidth={6} />
    <circle cx={48} cy={-8} r={11} fill="#ffcc33" />
  </g>
);

const food = (t: number): Shot => {
  const f = t * FPS;
  return {
    cam: { x: 610, y: 1000, z: ramp(t, 39.1, 42.52, 1.14, 1.22) },
    at: { mama: { x: 700, y: 690 }, cust2: { x: 260, y: 750 } },
    world: (
      <g>
        <Shop frame={f} />
        {C(t, { look: { ...LOOKS.cust2, neck: 46 }, x: 270, y: Y + 20, s: 1.32, seed: 4, gaze: 1, face: "flat", pose: POSES.down })}
        {Mama(t, { x: 750, y: Y, s: 1.45, who: "mama", seed: 2, gaze: -1, face: "happy", pose: posed(t, [[39.1, POSES.shrug], [40.7, POSES.chest]]) })}
        <Plate x={450} y={1600} s={pop(t, 39.9)} />
        {t > 40.1 && [0, 1, 2].map((i) => <Heart key={i} x={400 + i * 60} y={1460 - ((t * 70 + i * 40) % 90)} s={0.9} />)}
      </g>
    ),
  };
};

const sleeve = (t: number): Shot => {
  const f = t * FPS;
  const out: Pose = { l: [-196, -300], le: [-140, -280], r: [196, -300], re: [140, -280] };
  return {
    cam: { x: 470, y: 1000, z: ramp(t, 42.52, 44.3, 1.18, 1.26) },
    at: { cust2: { x: 400, y: 650 }, mama: { x: 800, y: 720 } },
    world: (
      <g>
        <Shop frame={f} />
        {Mama(t, { x: 860, y: Y, s: 1.2, seed: 2, gaze: -1, face: "smile", pose: POSES.down })}
        {C(t, { look: LOOKS.cust2, x: 400, y: Y + 20, s: 1.5, who: "cust2", seed: 4, face: "sad", pose: posed(t, [[42.52, out]]) })}
        {t > 42.8 && <><Arrow x={130} y={900} r={65} t={t} /><Arrow x={670} y={900} r={115} t={t} /></>}
      </g>
    ),
  };
};

const bigHand = (t: number): Shot => {
  const f = t * FPS;
  const grow = pop(t, 46.4, 8);
  const reach = 196;
  const out: Pose = { l: [-reach, -300], le: [-140, -280], r: [reach, -300], re: [140, -280] };
  const palm = (x: number) => (
    <g transform={`translate(${x} -300) scale(${1 + grow * 1.05})`}>
      <circle r={25} fill={LOOKS.cust2.skin} stroke={INK} strokeWidth={4} />
      <path d="M-12 -20 v14 M0 -23 v16 M12 -20 v14" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
  return {
    cam: { x: 540, y: 990, z: ramp(t, 44.3, 48, 1.08, 1.16) },
    at: { cust2: { x: 330, y: 650 }, mama: { x: 800, y: 700 } },
    world: (
      <g>
        <Shop frame={f} />
        {Mama(t, { x: 900, y: Y, s: 1.2, who: "mama", seed: 2, gaze: -1, face: "happy", pose: posed(t, [[44.3, POSES.shrug], [46.3, POSES.pointL]]) })}
        {C(t, { look: LOOKS.cust2, x: 390, y: Y + 20, s: 1.34, seed: 4, face: t > 46.4 ? "shock" : "flat", pose: out, front: <>{palm(-reach)}{palm(reach)}</> })}
      </g>
    ),
  };
};


/* ---------- part two: scenes 2–4 (times follow the voiceover lines) ---------- */

const LN = timing.lines;
const L = (i: number) => LN[i]?.a ?? 999;
const LE = (i: number) => LN[i]?.b ?? 999;
/** start of the first word of line i that begins with key */
const Wd = (i: number, key: string) => {
  const w = LN[i]?.words.find((x) => String(x[0]).startsWith(key));
  return w ? Number(w[1]) : L(i);
};
const head = (x: number, s: number, y = Y) => ({ x, y: y - 585 * s });
const KID_POS = [
  { look: "kidBoy", x: 250, s: 0.95 },
  { look: "kidGirl", x: 420, s: 0.9 },
  { look: "kidBoy2", x: 150, s: 0.82 },
  { look: "kidGirl2", x: 520, s: 0.8 },
] as const;

const MiniWear: React.FC<{ x: number; y: number; s: number; frock?: boolean; colors: string[]; r?: number }> = ({ x, y, s, frock, colors, r = 0 }) => {
  const d = frock ? "M-34 -70 Q0 -80 34 -70 L60 50 L-60 50Z" : "M-40 -70 Q0 -82 40 -70 L70 -40 L56 -20 L44 -32 L46 56 L-46 56 L-44 -32 L-56 -20 L-70 -40Z";
  const id = `mini-${Math.round(x)}-${Math.round(y)}-${frock ? "f" : "p"}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`} stroke={INK} strokeWidth={3}>
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-75 + (i % 3) * 50} y={-85 + Math.floor(i / 3) * 72} width={52} height={74} fill={colors[i % colors.length]} />)}
        <path d="M-75 -12 H75 M-25 -85 V60 M25 -85 V60" stroke="#fff" strokeDasharray="6 6" />
      </g>
      <path d={d} fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {!frock && <path d="M0 -74 V-20" stroke="#ffd84d" strokeWidth={5} />}
    </g>
  );
};
const QC = ["#f6c445", "#ee7fb4", "#2fb5a4", "#6d7fe0", "#ef5b5b", "#68b95a"];
const qc = (n: number) => [...QC.slice(n), ...QC.slice(0, n)];

const Mirror: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <rect x={x - 130} y={700} width={260} height={640} rx={120} fill="#b9772f" stroke={INK} strokeWidth={8} />
    <rect x={x - 106} y={724} width={212} height={592} rx={100} fill="#cfeaf2" stroke={INK} strokeWidth={6} />
    <path d={`M${x - 60} 800 l-30 60 M${x - 30} 790 l-50 100`} stroke="#fff" strokeWidth={12} strokeLinecap="round" />
  </g>
);

const tight = (t: number): Shot => {
  const f = t * FPS;
  const at = Wd(16, "টাইট");
  const fly = (k: number) => {
    const p = Math.max(0, t - at - k * 0.12);
    return p > 0 && p < 1.2 ? <circle key={k} cx={330 + (k - 0.5) * 50 + p * (k ? 420 : -380)} cy={Y - 290 * 1.5 - p * 600 + p * p * 900} r={9 * 1.5} fill="#ffd84d" stroke={INK} strokeWidth={5} /> : null;
  };
  return {
    cam: { x: 420, y: 1000, z: ramp(t, L(16), LE(16), 1.15, 1.28) },
    at: { cust3: head(330, 1.5) },
    world: (
      <g>
        <Shop frame={f} />
        <Mirror x={760} />
        {C(t, { look: LOOKS.cust3, x: 330, y: Y + 20, s: 1.5, who: "cust3", seed: 12, face: t > at ? "shock" : "sad", pose: posed(t, [[L(16), POSES.down], [at, POSES.shrug]]), squash: t > at && t < at + 0.25 ? 1 : 0 })}
        {[0, 1].map(fly)}
      </g>
    ),
  };
};

const twoDays = (t: number): Shot => {
  const f = t * FPS;
  const drop = ramp(t, Wd(17, "দুই"), Wd(17, "দুই") + 0.6);
  return {
    cam: { x: 620, y: 1000, z: ramp(t, L(17), LE(17), 1.15, 1.24) },
    at: { mama: head(680, 1.42) },
    world: (
      <g>
        <Shop frame={f} />
        {C(t, { look: LOOKS.cust3, x: 160, y: Y + 30, s: 1.35, seed: 12, face: "flat", gaze: 1, pose: POSES.hips })}
        {Mama(t, { x: 680, y: Y, s: 1.42, who: "mama", seed: 2, gaze: 1, face: "happy", pose: posed(t, [[L(17), POSES.shrug], [Wd(17, "দুই"), { l: [-112, -170], r: [190, -230], re: [160, -250] }]]) })}
        <Tin x={1010} y={Y - 1.42 * 182} s={0.9} open={drop > 0 && drop < 1 ? 1 - Math.abs(drop * 2 - 1) : 0} frame={f} />
        {drop > 0 && drop < 1 && <path transform={`translate(${680 + 190 * 1.42 + drop * 40} ${Y - 230 * 1.42 + drop * 60}) rotate(${drop * 90})`} d="M-20 -14 L22 -18 L16 16 L-16 18Z" fill="#ef5b5b" stroke={INK} strokeWidth={4} />}
        {t > Wd(17, "দুই") + 0.1 && t < LE(17) && <text x={1010} y={Y - 1.42 * 182 - 150} textAnchor="middle" fontSize={90} fontWeight={900} fill="#ffd62e" stroke={INK} strokeWidth={8} paintOrder="stroke">?</text>}
      </g>
    ),
  };
};

const loose = (t: number): Shot => {
  const f = t * FPS;
  const flapArms: Pose = { l: [-210 + Math.sin(t * 8) * 20, -280], le: [-150, -300], r: [210 - Math.sin(t * 8) * 20, -280], re: [150, -300] };
  return {
    cam: { x: 600, y: 1000, z: ramp(t, L(18), LE(18), 1.15, 1.26) },
    at: { cust4: head(640, 1.5) },
    world: (
      <g>
        <Shop frame={f} />
        <Mirror x={260} />
        {C(t, { look: LOOKS.cust3, x: 230, y: Y + 30, s: 1.3, seed: 12, face: "flat", gaze: 1, pose: POSES.down })}
        {C(t, { look: LOOKS.cust4, x: 640, y: Y + 20, s: 1.5, who: "cust4", seed: 13, face: "sad", pose: posed(t, [[L(18), POSES.down], [Wd(18, "ঢিলা"), flapArms]]) })}
      </g>
    ),
  };
};

const ShrinkCard: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const k = ramp(t, at + 0.2, at + 1.2);
  return (
    <svg width={300} height={240} viewBox="-150 -130 300 240">
      <path d="M-110 -40 H110 L90 100 H-90Z" fill="#6aa5ea" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {[[-60, -50], [0, -64], [56, -48], [-28, -70]].map(([x, y], i) => <circle key={i} cx={x} cy={y - Math.sin(t * 6 + i) * 8} r={16} fill="#fff" stroke={INK} strokeWidth={4} />)}
      <g transform={`translate(0 ${-80 + k * 20}) scale(${1 - k * 0.45})`}>
        <path d="M-40 -50 Q0 -58 40 -50 L66 -24 L52 -8 L40 -18 L42 50 L-42 50 L-40 -18 L-52 -8 L-66 -24Z" fill="#3bb273" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      </g>
    </svg>
  );
};

const wash = (t: number): Shot => {
  const f = t * FPS;
  return {
    cam: { x: 600, y: 1000, z: ramp(t, L(19), LE(19), 1.12, 1.2) },
    at: { mama: head(700, 1.42) },
    world: (
      <g>
        <Shop frame={f} />
        {C(t, { look: LOOKS.cust4, x: 200, y: Y + 30, s: 1.3, seed: 13, face: "flat", gaze: 1, pose: POSES.down })}
        {Mama(t, { x: 700, y: Y, s: 1.42, who: "mama", seed: 2, gaze: -1, face: "happy", pose: posed(t, [[L(19), POSES.pointL], [Wd(19, "ধুই"), POSES.shrug]]) })}
      </g>
    ),
    over: <Card x={540} y={1640} s={pop(t, Wd(19, "ধুই"))}><ShrinkCard t={t} at={Wd(19, "ধুই")} /></Card>,
  };
};

const moreTight = (t: number): Shot => {
  const f = t * FPS;
  return {
    cam: { x: 540, y: 1000, z: ramp(t, L(20), LE(20), 1.05, 1.14) },
    at: { cust3: head(330, 1.45) },
    world: (
      <g>
        <Sunburst a="#e2506f" b="#f2708b" frame={f} cy={1150} />
        {C(t, { look: LOOKS.cust3, x: 330, y: Y + 30, s: 1.45, who: "cust3", seed: 12, face: "shock", gaze: 1, pose: posed(t, [[L(20), POSES.headHold]]), tilt: Math.sin(t * 20) * 2 })}
        {C(t, { look: LOOKS.cust4, x: 780, y: Y + 30, s: 1.45, seed: 13, face: "flat", gaze: -1, pose: POSES.down })}
      </g>
    ),
  };
};

const perfume = (t: number): Shot => {
  const f = t * FPS;
  const sprayAt = Wd(21, "পারফিউম");
  const end = LE(21) - 0.1;
  return {
    cam: { x: 540, y: 1000, z: ramp(t, L(21), LE(21), 1.0, 1.08) },
    at: { mama: head(560, 1.3) },
    world: (
      <g>
        <Shop frame={f} />
        {C(t, { look: LOOKS.cust3, x: 150, y: Y + 40, s: 1.3, seed: 12, face: t > end ? "flat" : "sad", gaze: 1, pose: POSES.down })}
        {C(t, { look: LOOKS.cust4, x: 930, y: Y + 40, s: 1.3, seed: 13, face: t > end ? "flat" : "sad", gaze: -1, pose: POSES.down })}
        {Mama(t, { x: 560, y: Y, s: 1.3, who: "mama", seed: 2, face: t > sprayAt ? "happy" : "angry", pose: posed(t, [[L(21), POSES.pointR], [sprayAt, { l: [-112, -170], r: [150, -330], re: [160, -240] }]]) })}
        {t > sprayAt && <Perfume x={560 + 150 * 1.3} y={Y - 330 * 1.3 + 40} s={0.9} spray={1 - ramp(t, LE(21), LE(21) + 0.3)} frame={f} />}
      </g>
    ),
  };
};

const Kids = (t: number, opts: { dx?: number; y?: number; face?: CharProps["face"]; newClothes?: boolean; hold?: number; jump?: boolean; who?: boolean }) =>
  KID_POS.map((k, i) => {
    const look = opts.newClothes ? NEW_CLOTHES[k.look] : LOOKS[k.look];
    const jumpY = opts.jump ? -Math.abs(Math.sin(t * 5 + i * 1.3)) * 70 : 0;
    const holding = opts.hold !== undefined && t > opts.hold + i * 0.15;
    return (
      <g key={k.look}>
        {C(t, {
          look, x: k.x + (opts.dx ?? 0), y: (opts.y ?? Y + 40) + jumpY, s: k.s, seed: 20 + i, gaze: 1,
          who: i === 0 && opts.who ? "kid1" : i > 0 && opts.who ? "kids" : undefined,
          face: opts.face ?? "sad",
          pose: opts.jump ? POSES.raise : holding ? POSES.hold : POSES.down,
          front: holding ? <MiniWear x={0} y={-235} s={1.25} frock={k.look.includes("Girl")} colors={qc(i * 2)} /> : undefined,
        })}
      </g>
    );
  }).reverse();

const nightArrive = (t: number): Shot => {
  const f = t * FPS;
  const walk = ramp(t, L(22) - 0.4, L(22) + 0.8);
  return {
    cam: { x: 540, y: 1000, z: ramp(t, L(22), LE(23), 1.02, 1.1) },
    at: { kid1: head(250 - (1 - walk) * 300, 0.95, Y + 40), mama: head(780, 1.32) },
    world: (
      <g>
        <Shop frame={f} />
        {Mama(t, { x: 780, y: Y, s: 1.32, who: "mama", seed: 2, gaze: -1, run: t < L(23), face: t < L(23) ? "flat" : "shock", pose: t < L(23) ? { l: [-140, -215], le: [-160, -250], r: [135, -215], re: [160, -260] } : POSES.shrug })}
        <Tin x={1030} y={Y - 1.32 * 182} s={0.8} open={1} frame={f} />
        <g transform={`translate(${-(1 - walk) * 300} 0)`}>{Kids(t, { who: true })}</g>
        <Night frame={f} bulbX={700} />
      </g>
    ),
    over: <Tag text="গভীর রাত" x={540} y={260} s={pop(t, L(22) - 0.2)} bg="#1c2350" color="#ffe27a" size={58} rot={-2} />,
  };
};

const noClothes = (t: number): Shot => {
  const f = t * FPS;
  return {
    cam: { x: 330, y: 1150, z: ramp(t, L(24), LE(24), 1.3, 1.45) },
    at: { kid1: head(250, 0.95, Y + 40) },
    world: (
      <g>
        <Shop frame={f} />
        {Kids(t, { who: true, face: "sad" })}
        <Night frame={f} bulbX={700} />
      </g>
    ),
  };
};

const gift = (t: number): Shot => {
  const f = t * FPS;
  const pull = (i: number) => pop(t, Wd(25, "এই") + 0.25 + i * 0.22, 12);
  return {
    cam: { x: 620, y: 1000, z: ramp(t, L(25), LE(25), 1.1, 1.18) },
    at: { mama: head(720, 1.4) },
    world: (
      <g>
        <Shop frame={f} />
        {Mama(t, { x: 720, y: Y, s: 1.4, who: "mama", seed: 2, gaze: -1, face: "happy", pose: posed(t, [[L(25), POSES.raise]]) })}
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <MiniWear x={500 + i * 150} y={760 - (i % 2) * 40} s={pull(i) * 1.15} frock={i % 2 === 1} colors={qc(i * 2)} r={(i - 1.5) * 6} />
            {pull(i) > 0.2 && <Sparkle x={560 + i * 150} y={690 - (i % 2) * 40} s={0.6 + 0.3 * Math.sin(t * 8 + i)} />}
          </g>
        ))}
        {C(t, { look: LOOKS.kidBoy, x: 200, y: Y + 50, s: 0.95, seed: 20, gaze: 1, face: "shock" })}
        <Night frame={f} bulbX={700} />
      </g>
    ),
  };
};

const mine = (t: number): Shot => {
  const f = t * FPS;
  const all = t >= L(27);
  return {
    cam: all ? { x: 380, y: 1080, z: 1.25 } : { x: 300, y: 1160, z: ramp(t, L(26), LE(26), 1.45, 1.55) },
    at: { kid1: head(250, 0.95, Y + 40), kids: head(420, 0.9, Y + 40) },
    world: (
      <g>
        <Shop frame={f} />
        {Kids(t, { who: true, face: "happy", hold: L(26) - 0.3 })}
        {[0, 1, 2, 3, 4].map((i) => <Heart key={i} x={180 + i * 90} y={850 - ((t * 90 + i * 37) % 160)} s={0.9} o={0.9} />)}
        <Night frame={f} bulbX={700} />
      </g>
    ),
  };
};

const PocketCard: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const k = ramp(t, at, at + 0.8);
  return (
    <svg width={330} height={220} viewBox="-165 -110 330 220">
      <path d="M-80 -70 H80 V40 Q0 80 -80 40Z" fill="#f6c445" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-80 -70 H80" stroke="#e8333f" strokeWidth={10} />
      <path d="M-70 40 Q0 76 70 40" fill="none" stroke="#e8333f" strokeWidth={6} strokeDasharray="12 9" pathLength={100} strokeDashoffset={100 - k * 100} />
      <circle cx={118} cy={-50} r={40 * k} fill="#2fbf71" stroke={INK} strokeWidth={6} />
      <path d="M100 -52 l12 12 24 -26" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={k} />
    </svg>
  );
};

const pocketToo = (t: number): Shot => {
  const f = t * FPS;
  return {
    cam: { x: 620, y: 1000, z: ramp(t, L(28), LE(28), 1.12, 1.2) },
    at: { mama: head(720, 1.4) },
    world: (
      <g>
        <Shop frame={f} />
        {Mama(t, { x: 720, y: Y, s: 1.4, who: "mama", seed: 2, gaze: -1, face: "happy", pose: posed(t, [[L(28), POSES.chest], [Wd(28, "পকেটের"), POSES.pointL]]) })}
        {C(t, { look: NEW_CLOTHES.kidBoy, x: 220, y: Y + 50, s: 0.95, seed: 20, gaze: 1, face: "happy", pose: POSES.raise })}
        <Night frame={f} bulbX={700} />
      </g>
    ),
    over: <Card x={540} y={1650} s={pop(t, Wd(28, "পকেটের"))}><PocketCard t={t} at={Wd(28, "সেলাই")} /></Card>,
  };
};

const measure = (t: number): Shot => {
  const f = t * FPS;
  return {
    cam: { x: 540, y: 1000, z: ramp(t, L(29), LE(29), 1.05, 1.15) },
    at: {},
    world: (
      <g>
        <Shop frame={f} />
        {C(t, { look: LOOKS.kidGirl, x: 280, y: Y + 30, s: 1.05, seed: 21, gaze: 1, face: "smile" })}
        {Mama(t, { x: 760, y: Y, s: 1.38, seed: 2, gaze: -1, face: t > Wd(29, "এই") ? "flat" : "smile", pose: posed(t, [[Wd(29, "এই"), POSES.pointL]]) })}
        {t > Wd(29, "মাপ") && (
          <g opacity={ramp(t, Wd(29, "মাপ"), Wd(29, "মাপ") + 0.4)} stroke="#e8333f" strokeWidth={6} strokeDasharray="14 10" fill="none">
            <path d="M120 870 V1520" />
            <path d="M100 870 H160 M100 1520 H160" strokeDasharray="none" />
          </g>
        )}
        <Night frame={f} bulbX={560} />
      </g>
    ),
  };
};

const scraps = (t: number): Shot => {
  const f = t * FPS;
  const go = Wd(30, "টুকরা");
  const night = t >= Wd(30, "রাত");
  const target = (i: number) => [380 + (i % 3) * 110, 720 + Math.floor(i / 3) * 120];
  return {
    cam: night ? { x: 620, y: 1000, z: ramp(t, Wd(30, "রাত"), LE(30), 1.15, 1.25) } : { x: 540, y: 1000, z: ramp(t, L(30), Wd(30, "রাত"), 1.0, 1.06) },
    at: {},
    world: night ? (
      <g>
        <Shop frame={f} />
        {Mama(t, { x: 720, y: Y, s: 1.42, seed: 2, face: "sleepy", run: true, redEyes: true, pose: { l: [-140, -215], le: [-160, -250], r: [135, -215], re: [160, -260] } })}
        {[0, 1, 2].map((i) => <MiniWear key={i} x={170 + i * 0} y={760 + i * 190} s={0.9} frock={i === 1} colors={qc(i + 1)} r={-8 + i * 8} />)}
        <Night frame={f} bulbX={700} />
      </g>
    ) : (
      <g>
        <Shop frame={f} />
        {Mama(t, { x: 820, y: Y, s: 1.25, seed: 2, gaze: -1, face: "smile", pose: POSES.down })}
        <Tin x={330} y={1420} s={1.4} open={ramp(t, go - 0.4, go)} frame={f} />
        {QC.map((c, i) => {
          const p = ramp(t, go + i * 0.12, go + 0.8 + i * 0.12);
          const [tx, ty] = target(i);
          return <rect key={c} x={330 + (tx - 330) * p - 55} y={1280 + (ty - 1280) * p - 60 - Math.sin(p * Math.PI) * 200} width={110} height={120} fill={c} stroke={INK} strokeWidth={5} transform={`rotate(${(1 - p) * (i * 50 - 120)} ${330 + (tx - 330) * p} ${1280 + (ty - 1280) * p})`} />;
        })}
        {t > go + 1.6 && <path d="M325 660 H655 V900 H325Z M435 660 V900 M545 660 V900 M325 780 H655" fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="10 8" />}
      </g>
    ),
  };
};

const late = (t: number): Shot => {
  const f = t * FPS;
  const angry: Pose = POSES.hips;
  return {
    cam: { x: 540, y: 1000, z: ramp(t, L(31), Wd(31, "কিন্তু"), 1.0, 1.08) },
    at: {},
    world: (
      <g>
        <Sunburst a="#5a3fc4" b="#6c52d4" frame={f} cy={1150} />
        {[LOOKS.cust1, LOOKS.cust2, LOOKS.cust3, LOOKS.cust4].map((look, i) => (
          <g key={i}>{C(t, { look, x: 150 + i * 260, y: Y - 20 - pop(t, L(31) + i * 0.15) * 0, s: 0.95, seed: 3 + i, face: "angry", pose: angry })}</g>
        ))}
      </g>
    ),
    over: <Tag text="সবার ডেলিভারি: দেরি!" x={540} y={600} s={pop(t, L(31) + 0.2)} bg="#ff3d4a" color="#fff" size={60} rot={-3} />,
  };
};

const eidMorning = (t: number): Shot => {
  const f = t * FPS;
  return {
    cam: { x: 540, y: 1000, z: ramp(t, Wd(31, "কিন্তু"), L(32), 1.0, 1.1) },
    at: {},
    world: (
      <g>
        <EidMorning frame={f} />
        <g transform="translate(860 1340) scale(0.55)">
          <rect x={-180} y={-560} width={360} height={560} fill="#f7dfb4" stroke={INK} strokeWidth={10} />
          <rect x={-200} y={-640} width={400} height={90} rx={14} fill="#e8333f" stroke={INK} strokeWidth={10} />
          <text x={0} y={-578} textAnchor="middle" fontSize={56} fontWeight={900} fill="#fff">দর্জি মামা</text>
        </g>
        {Mama(t, { x: 860, y: 1335, s: 0.62, seed: 2, gaze: -1, face: "happy", pose: POSES.chest })}
        {Kids(t, { dx: 30, y: Y + 160, face: "happy", newClothes: true, jump: true })}
        {[0, 1, 2, 3, 4, 5].map((i) => <Sparkle key={i} x={120 + i * 170} y={700 + Math.sin(t * 3 + i) * 60} s={0.7 + 0.3 * Math.sin(t * 6 + i)} />)}
      </g>
    ),
  };
};

const parrotOn = (x: number, s: number, y = Y) => ({ x: x + 78 * s, y: y - 330 * s });
const parrotBeak = (t: number) => mouthOf(t, "parrot");

const withParrot = (t: number): Shot => {
  const f = t * FPS;
  const p = parrotOn(320, 1.4, Y + 30);
  const flash = t > Wd(32, "ছবি") && t < Wd(32, "ছবি") + 0.25;
  return {
    cam: { x: 520, y: 1000, z: ramp(t, L(32), LE(32), 1.08, 1.2) },
    at: { cust1: head(320, 1.4, Y + 30), mama: head(800, 1.3) },
    world: (
      <g>
        <Shop frame={f} />
        {Mama(t, { x: 800, y: Y, s: 1.3, seed: 2, gaze: -1, face: "flat", pose: POSES.hips })}
        {C(t, { look: LOOKS.cust1, x: 320, y: Y + 30, s: 1.4, who: "cust1", seed: 3, gaze: 1, face: "sheepish", pose: posed(t, [[L(32), POSES.down], [Wd(32, "তোতার"), { l: [-112, -170], r: [150, -380], re: [160, -280] }], [Wd(32, "ছবি"), POSES.raise]]) })}
        <Parrot x={p.x} y={p.y} s={0.95} frame={f} flap={flash ? 1 : 0} />
        <Night frame={f} bulbX={620} />
        {flash && <rect x={-300} y={-300} width={1680} height={2520} fill="#fff" opacity={0.7} />}
      </g>
    ),
  };
};

const mamaShock = (i: number, face: CharProps["face"] = "shock") => (t: number): Shot => {
  const f = t * FPS;
  return {
    cam: { x: 640, y: 980, z: ramp(t, L(i), LE(i), 1.3, 1.42) },
    at: { mama: head(700, 1.45) },
    world: (
      <g>
        <Shop frame={f} />
        {Mama(t, { x: 700, y: Y, s: 1.45, who: "mama", seed: 2, gaze: -1, face, pose: posed(t, [[L(i), i === 35 ? POSES.shrug : POSES.raise]]), tilt: face === "shock" ? Math.sin(t * 22) * 2 : 0 })}
        <Night frame={f} bulbX={600} />
      </g>
    ),
  };
};

const custParrot = (i: number) => (t: number): Shot => {
  const f = t * FPS;
  const p = parrotOn(400, 1.5, Y + 30);
  const chilli = i === 36 ? pop(t, Wd(36, "কাঁচা"), 9) : 0;
  return {
    cam: { x: 460, y: 1000, z: ramp(t, L(i), LE(i), 1.25, 1.36) },
    at: { cust1: head(400, 1.5, Y + 30) },
    world: (
      <g>
        <Shop frame={f} />
        {C(t, { look: LOOKS.cust1, x: 400, y: Y + 30, s: 1.5, who: "cust1", seed: 3, face: i === 39 ? "sheepish" : "happy", pose: i === 36 ? { l: [-112, -170], r: [190, -330], re: [170, -250] } : i === 39 ? POSES.chest : POSES.down })}
        <Parrot x={p.x} y={p.y} s={1.05} frame={f} flap={chilli > 0 ? 0.6 : 0} />
        {chilli > 0 && <Chilli x={400 + 190 * 1.5 + 20} y={Y + 30 - 330 * 1.5 - 30} s={chilli * 1.3} r={-20} />}
        <Night frame={f} bulbX={600} />
      </g>
    ),
    over: i === 34 ? (
      <Card x={540} y={1650} s={pop(t, Wd(34, "ছোট্ট"))}>
        <svg width={380} height={360} viewBox="-130 -230 260 246"><Parrot x={0} y={0} s={0.95} frame={f} panjabi /></svg>
      </Card>
    ) : undefined,
  };
};

const parrotTalk = (i: number) => (t: number): Shot => {
  const f = t * FPS;
  const p = parrotOn(300, 1.3, Y + 30);
  const reach: Pose = { l: [-250, -330], le: [-170, -300], r: [-60, -300], re: [60, -260] };
  return {
    cam: { x: p.x + 60, y: p.y + 120, z: ramp(t, L(i), LE(i), 1.5, 1.65) },
    at: { parrot: { x: p.x, y: p.y - 240 } },
    world: (
      <g>
        <Shop frame={f} />
        {C(t, { look: LOOKS.cust1, x: 300, y: Y + 30, s: 1.3, seed: 3, face: "sheepish", gaze: 1, pose: POSES.down })}
        <Parrot x={p.x} y={p.y} s={1.2} frame={f} flap={speakingP(t) ? 1 : 0.1} beak={parrotBeak(t) * 1.4} />
        {i === 37 && Mama(t, { x: 900, y: Y, s: 1.3, seed: 2, face: "shock", gaze: -1, pose: reach })}
        <Night frame={f} bulbX={500} />
      </g>
    ),
  };
};
const speakingP = (t: number) => speaking(t, "parrot");

const collapse = (t: number): Shot => {
  const f = t * FPS;
  const fall = ramp(t, LE(40), LE(40) + 0.6);
  const p = parrotOn(260, 1.25, Y + 30);
  return {
    cam: { x: 580, y: 1000, z: ramp(t, L(40), LE(40) + 1, 1.08, 1.16) },
    at: { parrot: { x: p.x, y: p.y - 230 } },
    world: (
      <g>
        <Shop frame={f} />
        {C(t, { look: LOOKS.cust1, x: 260, y: Y + 30, s: 1.25, seed: 3, face: "sheepish", gaze: 1, pose: POSES.chest })}
        <Parrot x={p.x} y={p.y} s={1.0} frame={f} flap={speakingP(t) ? 1 : 0} beak={parrotBeak(t) * 1.4} />
        <g transform={`translate(0 ${fall * 120})`}>
          {Mama(t, { x: 800, y: Y - fall * 120, s: 1.38, seed: 2, gaze: -1, face: t > LE(40) ? "sad" : "shock", pose: posed(t, [[L(40), POSES.shrug], [LE(40), POSES.headHold]]), squash: fall })}
        </g>
        <Night frame={f} bulbX={600} />
      </g>
    ),
  };
};

const finale = (t: number): Shot => {
  const f = t * FPS;
  return {
    cam: { x: 540, y: 1000, z: ramp(t, L(41), LE(41), 1.0, 1.08) },
    at: {},
    world: (
      <g>
        <Sunburst a="#f6a93b" b="#ffc65c" frame={f} cy={1050} />
        {Mama(t, { x: 540, y: Y - 20, s: 1.25, seed: 2, face: "happy", pose: POSES.chest })}
        {Kids(t, { dx: -60, y: Y + 120, face: "happy", newClothes: true }).slice(0, 2)}
        <g transform="translate(560 0)">{Kids(t, { y: Y + 120, face: "happy", newClothes: true }).slice(2)}</g>
        {[0, 1, 2, 3].map((i) => <Heart key={i} x={380 + i * 110} y={720 - ((t * 60 + i * 45) % 140)} s={1.1} />)}
      </g>
    ),
  };
};

const cta = (t: number): Shot => {
  const f = t * FPS;
  const tap = pop(t, Wd(42, "কমেন্টে"), 10);
  return {
    cam: { x: 540, y: 960, z: 1 },
    at: {},
    world: (
      <g>
        <Sunburst a="#2b6fd6" b="#3d82e6" frame={f} cy={900} />
        {Mama(t, { x: 540, y: Y + 60, s: 1.2, seed: 2, face: "happy", pose: POSES.pointR })}
      </g>
    ),
    over: (
      <>
        <Card x={540} y={560} s={pop(t, L(42) + 0.2)}>
          <div style={{ fontSize: 54, lineHeight: 1.3, width: 720 }}>দর্জির দোকানে আপনার<br /><span style={{ color: "#e8333f" }}>সবচেয়ে মজার অভিজ্ঞতা</span> কোনটা?</div>
        </Card>
        <div style={{ position: "absolute", left: 540, top: 800, transform: `translate(-50%,-50%) scale(${tap * (1 - 0.08 * Math.max(0, Math.sin((t - Wd(42, "কমেন্টে")) * 9)))})`, background: "#2fbf71", color: "#fff", fontSize: 66, fontWeight: 900, padding: "14px 54px 22px", borderRadius: 70, border: `8px solid ${INK}`, boxShadow: "0 12px 0 #0003", whiteSpace: "nowrap" }}>কমেন্টে লিখুন ✍</div>
      </>
    ),
  };
};


/* ---------- outro: Mama talks to the camera ---------- */

const OUT = L(43);

const BigNeck: React.FC<{ x: number; y: number; s: number; open: number; t: number }> = ({ x, y, s, open, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 -110 Q0 -124 60 -110 L118 -60 L92 -20 L70 -40 L74 100 L-74 100 L-70 -40 L-92 -20 L-118 -60Z" fill="#7a62d6" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M0 -60 V40" stroke="#f3e9ff" strokeWidth={7} strokeLinecap="round" />
    <ellipse cx={0} cy={-106 + open * 18} rx={22 + open * 46} ry={12 + open * 36} fill="#f7dfb4" stroke={INK} strokeWidth={7} />
    {open > 0.3 && [-1, 1].map((d) => (
      <path key={d} transform={`translate(${d * (82 + open * 20 + Math.sin(t * 10) * 6)} -96) scale(${d} 1)`} d="M-22 -10 H6 V-22 L26 0 L6 22 V10 H-22Z" fill="#e8333f" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    ))}
  </g>
);

const CutSleeve: React.FC<{ x: number; y: number; s: number; t: number; at: number }> = ({ x, y, s, t, at }) => {
  const snapA = Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (t - at - 0.45) / 0.2))));
  const snapB = Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (t - at - 0.65) / 0.2))));
  const close = Math.max(snapA, snapB);
  const fall = Math.max(0, t - at - 0.85);
  const cut = t > at + 0.55;
  const blade = (d: number) => (
    <g transform={`rotate(${d * (26 - close * 24)})`}>
      <path d={`M0 0 L-150 ${d * 14} L-150 ${d * 2}Z`} fill="#d5d9e3" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <ellipse cx={46} cy={d * 22} rx={30} ry={18} fill="none" stroke="#e8333f" strokeWidth={12} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-46 -110 Q0 -122 46 -110 L60 -60 L50 100 L-50 100 L-60 -60Z" fill="#3bb273" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M46 -110 L${cut ? 104 : 140} ${cut ? -66 : -10} L${cut ? 84 : 112} ${cut ? -48 : 10} L60 -60Z`} fill="#3bb273" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {cut && (
        <g transform={`translate(${fall * 60} ${fall * fall * 900}) rotate(${fall * 220} 122 -28)`} opacity={fall > 1 ? 0 : 1}>
          <path d="M104 -66 L140 -10 L112 10 L84 -48Z" fill="#3bb273" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <path d="M104 -66 L84 -48" stroke="#fff" strokeWidth={4} strokeDasharray="6 5" />
        </g>
      )}
      {t > at - 0.1 && t < at + 1.6 && <g transform={`translate(122 ${-178 - (1 - pop(t, at - 0.1)) * 120}) rotate(-90)`}>{blade(1)}{blade(-1)}<circle r={8} fill={INK} /></g>}
    </g>
  );
};

const Bell: React.FC<{ t: number }> = ({ t }) => (
  <svg width={54} height={54} viewBox="-30 -30 60 60" style={{ transform: `rotate(${Math.sin(t * 18) * 18 * Math.exp(-((t - OUT) % 2) * 1.2)}deg)` }}>
    <path d="M-18 12 C-18 -6 -16 -20 0 -22 C16 -20 18 -6 18 12 L24 18 H-24Z" fill="#fff" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
    <circle cx={0} cy={23} r={6} fill="#fff" />
  </svg>
);

const outro = (t: number): Shot => {
  const f = t * FPS;
  const done = LE(43) + 0.15;
  const laughing = t > done;
  const stretch: Pose = { l: [-215, -390], le: [-160, -330], r: [215, -390], re: [160, -330] };
  const tapeK = t > Wd(43, "গলা") && t < Wd(43, "হাতা") + 0.1 ? pop(t, Wd(43, "গলা"), 12) : 0;
  const tape = tapeK > 0 && (
    <g>
      <rect x={-200 * tapeK} y={-402} width={400 * tapeK} height={26} fill="#ffd23c" stroke={INK} strokeWidth={6} />
      <path d={Array.from({ length: 19 }, (_, i) => `M${(-180 + i * 20) * tapeK} -402 v${i % 5 === 0 ? 14 : 8}`).join(" ")} stroke={INK} strokeWidth={3} />
    </g>
  );
  return {
    cam: { x: 540, y: 1000, z: laughing ? ramp(t, done, done + 2.5, 1.06, 1.14) : ramp(t, OUT, done, 1.0, 1.06) },
    at: { mama: head(540, 1.45) },
    world: (
      <g>
        <Shop frame={f} />
        {Mama(t, {
          x: 540, y: Y, s: 1.45, who: "mama", seed: 2, gaze: 0,
          face: laughing ? "happy" : "sly",
          mouth: laughing ? 0.55 + 0.45 * Math.abs(Math.sin((t - done) * 13)) : undefined,
          tilt: laughing ? Math.sin((t - done) * 13) * 3 : t < Wd(43, "সাবস্ক্রাইব") ? -6 : 0,
          squash: laughing ? Math.abs(Math.sin((t - done) * 13)) * 0.6 : 0,
          pose: posed(t, [[OUT, POSES.down], [Wd(43, "সাবস্ক্রাইব"), POSES.chest], [Wd(43, "গলা"), stretch], [Wd(43, "হাতা"), POSES.pointL], [done, POSES.hold]]),
          front: tape || undefined,
        })}
        {t > Wd(43, "গলা") - 0.1 && <BigNeck x={870} y={780} s={0.95 * pop(t, Wd(43, "গলা") - 0.1)} open={ramp(t, Wd(43, "গলা") + 0.1, Wd(43, "দিমু"))} t={t} />}
        {t > Wd(43, "হাতা") - 0.3 && <CutSleeve x={190} y={800} s={0.95 * pop(t, Wd(43, "হাতা") - 0.3)} t={t} at={Wd(43, "হাতা")} />}
      </g>
    ),
    over: (
      <>
        {t > Wd(43, "সাবস্ক্রাইব") && (
          <div style={{ position: "absolute", left: 0, top: 1730, width: 1080, display: "flex", justifyContent: "center", gap: 34 }}>
            <div style={{ transform: `scale(${pop(t, Wd(43, "সাবস্ক্রাইব"), 9)})`, display: "flex", alignItems: "center", gap: 12, background: "#e62117", color: "#fff", fontSize: 52, fontWeight: 900, padding: "10px 30px 16px 24px", borderRadius: 22, border: `7px solid ${INK}`, boxShadow: "0 10px 0 #0003", whiteSpace: "nowrap" }}>
              <Bell t={t} />সাবস্ক্রাইব
            </div>
            <div style={{ transform: `scale(${pop(t, Wd(43, "ফলো"), 9)})`, display: "flex", alignItems: "center", gap: 10, background: "#1877f2", color: "#fff", fontSize: 52, fontWeight: 900, padding: "10px 34px 16px 26px", borderRadius: 22, border: `7px solid ${INK}`, boxShadow: "0 10px 0 #0003", whiteSpace: "nowrap" }}>
              <span style={{ fontSize: 60, lineHeight: 1 }}>+</span>ফলো
            </div>
          </div>
        )}
        {laughing && ["হা", "হা", "হা!"].map((h, i) => (
          <Tag key={i} text={h} x={720 + i * 95} y={600 - i * 70} s={pop(t, done + 0.15 + i * 0.18)} bg="#ffd53d" size={50} rot={-8 + i * 8} />
        ))}
      </>
    ),
  };
};

const SHOTS2: [number, (t: number) => Shot][] = [
  [L(16), tight], [L(17), twoDays], [L(18), loose], [L(19), wash], [L(20), moreTight], [L(21), perfume],
  [L(22) - 0.4, nightArrive], [L(24), noClothes], [L(25), gift], [L(26), mine], [L(28), pocketToo],
  [L(29), measure], [L(30), scraps], [L(31), late], [Wd(31, "কিন্তু"), eidMorning],
  [L(32), withParrot], [L(33), mamaShock(33)], [L(34), custParrot(34)], [L(35), mamaShock(35, "flat")], [L(36), custParrot(36)],
  [L(37), parrotTalk(37)], [L(38), mamaShock(38)], [L(39), custParrot(39)], [L(40), collapse],
  [L(41), finale], [L(42), cta], [OUT, outro],
];

const SHOTS: [number, (t: number) => Shot][] = [
  [0, hook], [6.3, kal], [12.72, crowd], [17.15, lastStitch], [19.84, threeDays], [22.5, redEyes], [25.7, yawnShot],
  [29.8, again], [32.34, narrator], [35.96, neck], [39.1, food], [42.52, sleeve], [44.3, bigHand],
  ...SHOTS2,
];

/* ---------- on-screen text ---------- */

const Tag: React.FC<{ text: string; x: number; y: number; s: number; bg: string; color?: string; size?: number; rot?: number }> = ({ text, x, y, s, bg, color = INK, size = 52, rot = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, background: bg, color, fontSize: size, fontWeight: 800, padding: "6px 34px 12px", borderRadius: 60, border: `7px solid ${INK}`, whiteSpace: "nowrap", boxShadow: "0 10px 0 #0002" }}>
    {text}
  </div>
);

const Card: React.FC<{ x: number; y: number; s: number; children: React.ReactNode }> = ({ x, y, s, children }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, background: "#fffaf0", border: `7px solid ${INK}`, borderRadius: 30, padding: "18px 30px", textAlign: "center", fontWeight: 800, color: INK, boxShadow: "0 12px 0 #0002" }}>
    {children}
  </div>
);

/** speech bubble that fills in word by word, in phrases of up to four words */
const Bubble: React.FC<{ t: number; line: (typeof timing.lines)[number]; x: number; y: number }> = ({ t, line, x, y }) => {
  const groups: (typeof line.words)[] = [[]];
  for (const w of line.words) {
    groups[groups.length - 1].push(w);
    if (groups[groups.length - 1].length >= 4 || /[!?।,—]$/.test(String(w[0]))) groups.push([]);
  }
  const live = groups.filter((g) => g.length && t >= Number(g[0][1]));
  const g = live[live.length - 1];
  if (!g) return null;
  const s = pop(t, Number(g[0][1]), 12);
  const left = Math.min(Math.max(x, 320), 760);
  return (
    <div style={{ position: "absolute", left, top: y, transform: `translate(-50%,-100%) scale(${0.6 + 0.4 * s})`, transformOrigin: "50% 100%" }}>
      <div style={{ background: "#fff", border: `7px solid ${INK}`, borderRadius: 44, padding: "12px 34px 18px", fontSize: 60, lineHeight: 1.25, fontWeight: 800, color: INK, textAlign: "center", width: "max-content", maxWidth: 580 }}>
        {g.map((w, i) => (
          <span key={i} style={{ opacity: t >= Number(w[1]) ? 1 : 0.12, color: t >= Number(w[1]) && t < Number(w[2]) ? "#d8323c" : INK }}>{w[0]} </span>
        ))}
      </div>
      <svg width={60} height={46} style={{ position: "absolute", left: `calc(50% + ${x - left}px - 30px)`, top: "calc(100% - 8px)" }}>
        <path d="M4 3 L30 40 L56 3" fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

const outlined = (fill: string, stroke: number): React.CSSProperties => ({ color: fill, WebkitTextStroke: `${stroke}px ${INK}`, paintOrder: "stroke fill", textShadow: "0 10px 0 #0004" });

const BigWords: React.FC<{ t: number }> = ({ t }) => {
  const w = timing.big.find((b) => t >= b.a && t < b.b);
  if (!w) return null;
  const s = pop(t, w.a, 9);
  const shake = Math.sin((t - w.a) * 55) * 12 * Math.exp(-(t - w.a) * 6);
  const fill = w.c === "yellow" ? "#ffd62e" : w.c === "red" ? "#ff3d4a" : w.c === "green" ? "#5fd35a" : "#fff";
  return (
    <div style={{ position: "absolute", top: w.text.includes(String.fromCharCode(10)) ? 315 : 360, left: 0, width: 1080, textAlign: "center", whiteSpace: "pre-line", fontSize: w.text.includes(String.fromCharCode(10)) ? 108 : 124, lineHeight: 1.12, fontWeight: 900, transform: `translate(${shake}px, -50%) rotate(-3deg) scale(${interpolate(s, [0, 1], [1.55, 1])})`, opacity: Math.min(1, s * 3) * (1 - ramp(t, w.b - 0.12, w.b)), ...outlined(fill, 22) }}>
      {w.text}
    </div>
  );
};

const Caption: React.FC<{ t: number }> = ({ t }) => {
  const line = timing.lines.find((l) => l.who === "narrator" && t >= l.a && t < l.b);
  if (!line) return null;
  const idx = Math.max(0, line.words.findIndex((w) => t < Number(w[2])));
  const start = Math.floor(idx / 3) * 3;
  const group = line.words.slice(start, start + 3);
  return (
    <div style={{ position: "absolute", top: 1590, width: 1080, textAlign: "center", fontSize: 88, fontWeight: 900, transform: `scale(${0.85 + 0.15 * pop(t, Number(group[0][1]))})` }}>
      {group.map((w, i) => <span key={i} style={outlined(start + i === idx ? "#ffd62e" : "#fff", 16)}>{w[0]} </span>)}
    </div>
  );
};

const Countdown: React.FC<{ t: number }> = ({ t }) => {
  if (t < 6.4) return null;
  const s = pop(t, 6.4);
  return (
    <div style={{ position: "absolute", left: 36, top: 70, display: "flex", alignItems: "center", gap: 14, background: "#1c2350", border: `6px solid ${INK}`, borderRadius: 50, padding: "8px 28px 12px 14px", color: "#fff", fontSize: 36, fontWeight: 800, transform: `scale(${s})`, transformOrigin: "0 50%" }}>
      <svg width={58} height={58} viewBox="-30 -30 60 60">
        <circle r={26} fill="#fff" stroke={INK} strokeWidth={4} />
        <path d="M0 0 V-17" stroke={INK} strokeWidth={5} strokeLinecap="round" transform={`rotate(${t * 150})`} />
        <path d="M0 0 H12" stroke="#e8333f" strokeWidth={5} strokeLinecap="round" transform={`rotate(${t * 20})`} />
      </svg>
      {t >= Wd(31, "কিন্তু") && t < L(32) ? <span style={{ color: "#ffd62e" }}>ঈদ মোবারক!</span> : <span>ঈদ আসতে বাকি <span style={{ color: "#ffd62e" }}>১২ ঘণ্টা</span></span>}
    </div>
  );
};

const Title: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.14 || t >= 3.78) return null;
  return (
    <>
      <Tag text="দর্জি মামার" x={540} y={150} s={pop(t, 2.14)} bg="#fffaf0" size={66} rot={-2} />
      <Tag text="অদ্ভুত ডেলিভারি" x={540} y={270} s={pop(t, 2.3)} bg="#ffd53d" size={82} rot={2} />
    </>
  );
};

export const DorjiDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const [, make] = [...SHOTS].reverse().find(([a]) => t >= a)!;
  const shot = make(t);
  const { cam } = shot;
  const line = timing.lines.find((l) => l.who !== "narrator" && t >= l.a && t < l.b + 0.12 && shot.at[l.who]);
  const toScreen = (p: Anchor) => ({ x: 540 + (p.x - cam.x) * cam.z, y: 960 + DROP + (p.y - cam.y) * cam.z - 20 });
  const anchor = line ? toScreen(shot.at[line.who]) : null;
  const cut = timing.cuts.find((c) => Math.abs(t - c) < 0.1);
  return (
    <AbsoluteFill style={{ fontFamily: FONT, background: "#f7dfb4" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540 ${960 + DROP}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>{shot.world}</g>
      </svg>
      <AbsoluteFill style={{ boxShadow: "inset 0 0 220px #5a2a0040" }} />
      {line && anchor && <Bubble t={t} line={line} x={anchor.x} y={Math.min(Math.max(anchor.y, 640), 1700)} />}
      {shot.over}
      <BigWords t={t} />
      <Caption t={t} />
      <Title t={t} />
      <Countdown t={t} />
      {cut !== undefined && <AbsoluteFill style={{ background: "#fff", opacity: 0.75 * (1 - Math.abs(t - cut) / 0.1) }} />}
      <AbsoluteFill style={{ background: "#000", opacity: ramp(t, DORJI_FRAMES / FPS - 1.6, DORJI_FRAMES / FPS - 0.05) }} />
      <Audio src={staticFile("dorji/mix.wav")} />
    </AbsoluteFill>
  );
};
