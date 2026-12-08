// Three scenes drawn only for the introduction: an x-ray through source pages,
// a day-and-night dial, and a double helix.
import { color, ease, mix, range, type Scene } from "./kit";

/** A stable pseudo-random number from 0 to 1. */
const noise = (n: number) => Math.abs(Math.sin(n * 127.1) * 43758.5453) % 1;

function Text({ x, y, children, size = 10, fill = color.text, anchor = "middle", opacity = 1, spacing = 0 }: { x: number; y: number; children: React.ReactNode; size?: number; fill?: string; anchor?: "start" | "middle" | "end"; opacity?: number; spacing?: number }) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} fontWeight={600} opacity={opacity} letterSpacing={spacing}>
      {children}
    </text>
  );
}

/** Evidence: a beam falls from an answer through floating pages to the exact lines. */
const lineage: Scene = {
  story: ["Every answer has a history.", "We look straight through to it.", "Down to the page and the line."],
  draw: (t) => {
    const pages = [
      { name: "REPORT", y: 104, hit: -26 },
      { name: "STUDY RECORD", y: 170, hit: 14 },
      { name: "RAW DATA", y: 236, hit: -6 },
    ];
    const beam = ease(t, 2.6, 7);
    const tip = mix(46, 236, beam);
    return (
      <>
        {/* Pages are drawn bottom first, so upper ones overlap lower ones. */}
        {[...pages].reverse().map((page, r) => {
          const i = pages.length - 1 - r;
          const arrive = ease(t, 0.3 + i * 0.4, 1.8 + i * 0.4);
          const lit = ease(tip, page.y - 12, page.y + 6);
          const y = page.y + Math.sin(t * 1.4 + i) * 2.5 + (1 - arrive) * 40;
          return (
            <g key={page.name} opacity={arrive}>
              {/* A square grid skewed into a flat page seen from above. */}
              <g transform={`translate(240 ${y}) scale(1 0.34) rotate(45)`}>
                <rect x={-92} y={-92} width={184} height={184} rx={8} fill={color.panel} fillOpacity={0.88} stroke={lit > 0.5 ? color.accent : color.line} strokeWidth={2} />
                {range(11).map((row) => (
                  <rect key={row} x={-74} y={-72 + row * 14} width={70 + noise(i * 20 + row) * 76} height={4} rx={2} fill={color.line} />
                ))}
                <rect x={-78} y={page.hit - 6} width={156 * lit} height={12} rx={3} fill={color.gold} />
              </g>
              <path d={`M372 ${y}H${372 + 8 * lit}`} stroke={color.gold} />
              <Text x={384} y={y + 3} anchor="start" size={8} spacing={0.3} opacity={lit}>{page.name}</Text>
            </g>
          );
        })}
        <rect x={236} y={46} width={8} height={tip - 46} fill={color.gold} opacity={0.18 * beam} />
        <line x1={240} x2={240} y1={46} y2={tip} stroke={color.gold} strokeWidth={1.6} opacity={beam > 0 ? 1 : 0} />
        {beam > 0 && <circle cx={240} cy={tip} r={4 + Math.sin(t * 8)} fill={color.gold} />}
        {range(16).map((i) => {
          const rise = (t * 0.45 + noise(i)) % 1;
          return <circle key={i} cx={240 + (noise(i + 9) - 0.5) * 26} cy={tip - rise * (tip - 46)} r={1.4} fill={color.gold} opacity={beam * (1 - rise)} />;
        })}
        <g opacity={ease(t, 0.2, 1)}>
          <rect x={142} y={16} width={196} height={30} rx={15} fill={color.accent} />
          <Text x={240} y={35} size={11} fill={color.back}>“The batch met specification.”</Text>
        </g>
        <g opacity={ease(t, 7.4, 8.2)}>
          <Text x={80} y={142} size={26}>3</Text>
          <Text x={80} y={158} size={9} fill={color.soft} spacing={1.5}>LAYERS TRACED</Text>
        </g>
      </>
    );
  },
};

/** Production: a 24-hour dial. The hand keeps turning; a fault is caught and healed. */
const alwaysOn: Scene = {
  story: ["Launch is not the finish line.", "It runs through the day and night.", "Problems are caught as they appear."],
  draw: (t) => {
    const cx = 240;
    const cy = 150;
    const at = (angle: number, radius: number) => [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius];
    const sweep = ease(t, 0.8, 9) * Math.PI * 2;
    const faultAt = Math.PI * 1.15;
    const caught = ease(sweep, faultAt, faultAt + 0.15);
    const healed = ease(sweep, faultAt + 0.9, faultAt + 1.2);
    return (
      <>
        {range(96).map((i) => {
          const angle = (i / 96) * Math.PI * 2;
          const passed = angle <= sweep;
          const bad = Math.abs(angle - faultAt) < 0.14;
          const height = 8 + noise(i) * 16 + (bad ? 26 * (1 - healed) : 0);
          const [x1, y1] = at(angle - Math.PI / 2, 78);
          const [x2, y2] = at(angle - Math.PI / 2, 78 + (passed ? height : 4));
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={bad && healed < 0.5 && passed ? color.gold : color.accent} strokeWidth={3} strokeLinecap="round" opacity={passed ? 0.45 + 0.55 * Math.max(0, 1 - (sweep - angle) / 2) : 0.18} />;
        })}
        {[68, 60].map((r, i) => (
          <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke={color.line} strokeDasharray={i ? "2 6" : undefined} transform={`rotate(${t * (i ? -14 : 8)} ${cx} ${cy})`} />
        ))}
        <line x1={at(sweep - Math.PI / 2, 60)[0]} y1={at(sweep - Math.PI / 2, 60)[1]} x2={at(sweep - Math.PI / 2, 118)[0]} y2={at(sweep - Math.PI / 2, 118)[1]} stroke={color.text} strokeWidth={1.5} />
        {["00:00", "06:00", "12:00", "18:00"].map((hour, i) => {
          const [x, y] = at((i * Math.PI) / 2 - Math.PI / 2, 132);
          return <Text key={hour} x={x} y={y + 3} size={8} fill={color.soft}>{hour}</Text>;
        })}
        <Text x={cx} y={cy - 2} size={22} fill={caught > 0.5 && healed < 0.5 ? color.gold : color.text}>
          {caught > 0.5 && healed < 0.5 ? "Fixing" : "Running"}
        </Text>
        <Text x={cx} y={cy + 17} size={9} fill={color.soft} spacing={2}>DAY AND NIGHT</Text>
        <g opacity={caught}>
          <Text x={20} y={206} anchor="start" size={11} fill={color.gold}>Slowdown detected</Text>
          <Text x={20} y={221} anchor="start" size={9} fill={color.soft}>Team alerted</Text>
        </g>
        <g opacity={healed}>
          <Text x={460} y={206} anchor="end" size={11}>Recovered</Text>
          <Text x={460} y={221} anchor="end" size={9} fill={color.soft}>Monitoring continues</Text>
        </g>
      </>
    );
  },
};

/** Partnership: your knowledge and our engineering twist into one double helix. */
const helix: Scene = {
  story: ["You bring what you know.", "We bring how to build it.", "Wound together, it holds."],
  draw: (t) => {
    const join = ease(t, 2.8, 7);
    const points = range(28).map((i) => {
      const x = 52 + i * 14;
      const phase = i * 0.42 - t * 1.6;
      const swing = Math.sin(phase) * 56;
      const depth = Math.cos(phase);
      // The strands start far apart and close into the twist from left to right.
      const v = ease(join, (i / 28) * 0.6, (i / 28) * 0.6 + 0.4);
      return { x, top: mix(66, 150 + swing, v), bottom: mix(234, 150 - swing, v), depth, v };
    });
    return (
      <>
        {points.map((p, i) => (
          <g key={i} opacity={ease(t, 0.2 + i * 0.05, 0.8 + i * 0.05)}>
            {i % 2 === 0 && <line x1={p.x} x2={p.x} y1={p.top} y2={p.bottom} stroke={color.soft} strokeWidth={1.2} opacity={p.v * 0.55} />}
            <circle cx={p.x} cy={p.top} r={4.5 + p.depth * 2 * p.v} fill={color.gold} opacity={0.75 + p.depth * 0.25} />
            <circle cx={p.x} cy={p.bottom} r={4.5 - p.depth * 2 * p.v} fill={color.accent} opacity={0.75 - p.depth * 0.25} />
          </g>
        ))}
        {["Your process", "Your data", "Your experts"].map((word, i) => (
          <Text key={word} x={90 + i * 150} y={34} size={11} fill={color.gold} opacity={ease(t, 0.5 + i * 0.4, 1.2 + i * 0.4)}>{word}</Text>
        ))}
        {["AI models", "Software", "Our engineers"].map((word, i) => (
          <Text key={word} x={90 + i * 150} y={276} size={11} fill={color.accent} opacity={ease(t, 1.8 + i * 0.4, 2.5 + i * 0.4)}>{word}</Text>
        ))}
        <g opacity={ease(t, 7.4, 8.2)}>
          <rect x={186} y={238} width={108} height={22} rx={11} fill="none" stroke={color.text} />
          <Text x={240} y={253} size={10}>One system</Text>
        </g>
      </>
    );
  },
};

/** Same order as the "how we work" strengths. */
export const introScenes = [lineage, alwaysOn, helix];
