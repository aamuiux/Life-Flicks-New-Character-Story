// The kitchen, drawn in vector. Origin is the 1080x1920 frame; the floor starts at y 1710 and the counter top is y 1420.
import React from "react";
import { INK } from "../rafi/art";

const ink = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const };

export const Kitchen: React.FC<{ t: number; flame?: number; glow?: number }> = ({ t, flame = 1, glow = 1 }) => {
  const puffs = [0, 1, 2, 3, 4].map((i) => {
    const p = (t * 0.32 + i / 5) % 1;
    return { x: 640 + Math.sin((p + i) * 5) * 28, y: 1200 - p * 420, r: 22 + p * 46, o: Math.sin(p * Math.PI) * 0.5 };
  });
  const fl = Math.max(0.12, flame);
  const flick = 1 + Math.sin(t * 19) * 0.06 + Math.sin(t * 31) * 0.04;
  return (
    <g>
      <defs>
        <linearGradient id="kwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7e6c6" /><stop offset="1" stopColor="#efcf9f" /></linearGradient>
        <linearGradient id="kfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#94705a" /><stop offset="1" stopColor="#6f4f40" /></linearGradient>
        <linearGradient id="ksky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe3f6" /><stop offset="1" stopColor="#fff0cf" /></linearGradient>
        <linearGradient id="kdoor" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4a3434" /><stop offset="1" stopColor="#2b1f26" /></linearGradient>
      </defs>
      <rect x={-200} y={-100} width={1480} height={1830} fill="url(#kwall)" />
      {/* tiled back-splash */}
      <rect x={-200} y={1120} width={1080} height={300} fill="#f3ead6" />
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-200 + i * 62},1120 v300`} stroke="#d9c9a6" strokeWidth={3} />)}
      {[1180, 1240, 1300, 1360].map((y) => <path key={y} d={`M-200,${y} H880`} stroke="#d9c9a6" strokeWidth={3} />)}
      <rect x={-200} y={1108} width={1080} height={16} fill="#6aa7a0" stroke={INK} strokeWidth={5} />
      {/* window */}
      <g>
        <rect x={50} y={230} width={410} height={610} fill="#7a5236" stroke={INK} strokeWidth={8} />
        <rect x={76} y={256} width={358} height={558} fill="url(#ksky)" stroke={INK} strokeWidth={6} />
        <circle cx={330} cy={380} r={66} fill="#fff6c9" opacity={0.85} />
        <path d="M76,700 C150,640 210,690 270,650 C330,620 380,670 434,640 V814 H76 Z" fill="#7fb77a" opacity={0.85} />
        <path d="M255,256 V814 M76,535 H434" stroke="#7a5236" strokeWidth={14} />
        <path d="M255,256 V814 M76,535 H434" stroke={INK} strokeWidth={3} />
        <rect x={36} y={826} width={438} height={26} fill="#946540" stroke={INK} strokeWidth={6} />
      </g>
      {/* shelves */}
      <g>
        <rect x={520} y={640} width={340} height={20} fill="#946540" stroke={INK} strokeWidth={6} />
        {[["#e3735a", 540, 80], ["#7fb0d8", 626, 64], ["#f1c453", 698, 90], ["#8fc47a", 794, 60]].map(([c, x, h]) => (
          <g key={x as number}>
            <rect x={x as number} y={640 - (h as number)} width={52} height={h as number} rx={8} fill={c as string} {...ink} />
            <rect x={(x as number) + 4} y={640 - (h as number) - 14} width={44} height={16} rx={5} fill="#d8cdbd" {...ink} strokeWidth={5} />
          </g>
        ))}
        <rect x={520} y={860} width={340} height={20} fill="#946540" stroke={INK} strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={620} cy={852 - i * 14} rx={74} ry={12} fill={i % 2 ? "#f5f1e8" : "#9fc9e0"} {...ink} strokeWidth={5} />)}
        <path d="M740,850 q0,-60 50,-60 q50,0 50,60 Z" fill="#c9693f" {...ink} />
      </g>
      {/* clock */}
      <g transform="translate(700,390)">
        <circle r={74} fill="#fffaf0" {...ink} strokeWidth={8} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <path key={i} d="M0,-60 V-50" stroke={INK} strokeWidth={5} transform={`rotate(${i * 30})`} />)}
        <path d="M0,0 L-26,-26" stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <path d="M0,0 L10,-48" stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${Math.sin(t) * 0})`} />
        <circle r={7} fill={INK} />
      </g>
      {/* hanging utensils */}
      <g>
        <path d="M120,960 H440" stroke={INK} strokeWidth={9} strokeLinecap="round" />
        {[[170, "#b9c2cc"], [250, "#b9c2cc"], [330, "#a8714a"], [410, "#b9c2cc"]].map(([x, c], i) => (
          <g key={i}>
            <path d={`M${x},960 v${70 + i * 8}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
            <path d={`M${x},960 v${70 + i * 8}`} stroke={c as string} strokeWidth={6} strokeLinecap="round" />
            <ellipse cx={x as number} cy={1050 + i * 8} rx={26} ry={32} fill={c as string} {...ink} strokeWidth={5} />
          </g>
        ))}
      </g>
      {/* doorway on the right */}
      <rect x={870} y={300} width={260} height={1430} fill="#6e4a33" stroke={INK} strokeWidth={8} />
      <rect x={896} y={326} width={240} height={1400} fill="url(#kdoor)" />
      <path d="M896,326 H1136 V900 Q1010,980 896,900 Z" fill="#fff0cf" opacity={0.08} />
      {/* counter */}
      <rect x={-200} y={1420} width={1080} height={40} fill="#d9b68a" {...ink} />
      <rect x={-200} y={1460} width={1080} height={254} fill="#a8714a" stroke={INK} strokeWidth={7} />
      {[-20, 220, 460, 700].map((x) => (
        <g key={x}>
          <rect x={x + 20} y={1484} width={200} height={206} rx={10} fill="#b98259" stroke={INK} strokeWidth={5} />
          <rect x={x + 100} y={1500} width={40} height={10} rx={5} fill="#e8d6b4" stroke={INK} strokeWidth={3} />
        </g>
      ))}
      {[600, 690].map((x, i) => (
        <g key={x}><circle cx={x} cy={1478} r={22} fill="#cfd6dd" {...ink} strokeWidth={5} /><path d={`M${x},1462 V1476`} stroke={INK} strokeWidth={5} strokeLinecap="round" transform={`rotate(${i ? 0 : -50 + (1 - fl) * 90},${x},1478)`} /></g>
      ))}
      {/* cooking things on the counter */}
      <g>
        <rect x={150} y={1402} width={190} height={20} rx={6} fill="#c79a62" {...ink} strokeWidth={5} />
        <circle cx={200} cy={1388} r={16} fill="#e3735a" {...ink} strokeWidth={5} /><circle cx={246} cy={1392} r={14} fill="#8fc47a" {...ink} strokeWidth={5} /><circle cx={292} cy={1388} r={15} fill="#f1c453" {...ink} strokeWidth={5} />
        <path d="M420,1420 v-72 q0,-26 28,-26 h46 q28,0 28,26 v72 Z" fill="#6aa7a0" {...ink} />
        <path d="M522,1352 q38,0 38,32" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      </g>
      {/* stove + pot */}
      <rect x={560} y={1404} width={180} height={18} rx={5} fill="#3c3a44" {...ink} strokeWidth={5} />
      {fl > 0 && (
        <g transform={`translate(650,1404) scale(${(0.55 + fl * 0.6) * flick},${(0.5 + fl * 0.7) * flick})`}>
          <path d="M-60,0 C-50,-26 -44,-6 -34,-40 C-28,-6 -20,-30 -12,0 Z M12,0 C22,-30 28,-8 36,-44 C44,-8 50,-26 62,0 Z" fill="#ff9a2e" stroke="none" />
          <path d="M-46,0 C-38,-16 -32,-4 -26,-24 C-20,-4 -14,-14 -8,0 Z M20,0 C28,-18 34,-6 40,-28 C46,-4 50,-12 54,0 Z" fill="#6fc3ff" stroke="none" />
        </g>
      )}
      <g>
        <path d="M570,1404 q-6,-150 40,-158 h80 q46,8 40,158 Z" fill="#c4ccd6" {...ink} />
        <path d="M584,1300 q60,16 132,0" stroke="#fff" strokeOpacity={0.5} strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d="M556,1262 h-30 M744,1262 h30" stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <path d="M575,1246 q75,-64 150,0 Z" fill="#b2bbc6" {...ink} />
        <circle cx={650} cy={1196} r={12} fill={INK} />
      </g>
      {puffs.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="#fff" opacity={p.o * (0.45 + 0.55 * Math.min(1, fl * 1.4))} />)}
      {/* floor */}
      <rect x={-200} y={1710} width={1480} height={260} fill="url(#kfloor)" stroke={INK} strokeWidth={7} />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-200 + i * 130},1714 L${-300 + i * 190},1960`} stroke="#5c3f33" strokeOpacity={0.5} strokeWidth={4} />)}
      <path d="M-200,1810 H1280 M-200,1900 H1280" stroke="#5c3f33" strokeOpacity={0.45} strokeWidth={4} />
      {/* morning light from the window */}
      <path d="M76,814 L434,814 L930,1710 L470,1710 Z" fill="#fff3bd" opacity={0.2 * glow} />
      <path d="M76,256 L434,256 L560,300 L180,300 Z" fill="#fff3bd" opacity={0.0} />
    </g>
  );
};
