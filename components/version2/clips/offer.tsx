import { color, Draw, ease, Label, mix, range, Tag, Tick, type Scene } from "./kit";

/** Isometric layers stack into a platform, then light runs up through them. */
const platform: Scene = {
  story: ["We lay your data as the base.", "Models and workflows stack on top.", "One platform, shaped around you."],
  draw: (t) => {
    const layers = ["Your data", "AI models", "Workflows", "Your screens"];
    const starts = [0.3, 3.2, 4.4, 6.4];
    return (
      <>
        {layers.map((name, i) => {
          const v = ease(t, starts[i], starts[i] + 1.1);
          const y = 222 - i * 52 - (1 - v) * 90;
          const glow = t > 7.6 && Math.floor(t * 4) % 4 === i;
          return (
            <g key={name} opacity={v}>
              <path d={`M60 ${y} L175 ${y + 38} L175 ${y + 52} L60 ${y + 14} Z`} fill={color.panel} stroke={color.accent} />
              <path d={`M290 ${y} L175 ${y + 38} L175 ${y + 52} L290 ${y + 14} Z`} fill={color.raised} stroke={color.accent} />
              <path d={`M60 ${y} L175 ${y - 38} L290 ${y} L175 ${y + 38} Z`} fill={glow || i === 3 ? color.accent : color.raised} stroke={color.accent} strokeWidth={1.5} />
              <Draw d={`M296 ${y + 4} H336`} v={v} stroke={color.line} />
              <Label x={346} y={y + 9} size={16} anchor="start">{name}</Label>
            </g>
          );
        })}
        {t > 7.4 &&
          range(6).map((i) => {
            const rise = (t * 0.8 + i / 6) % 1;
            return <circle key={i} cx={110 + ((i * 47) % 135)} cy={245 - rise * 215} r={4} fill={color.gold} opacity={1 - rise} />;
          })}
      </>
    );
  },
};

/** A winding road from first workshop to launch. */
const journey: Scene = {
  story: ["We begin in a room with you.", "We prototype, build and test together.", "We stay with you through launch."],
  draw: (t) => {
    const road = "M45 235 C150 235 120 130 200 140 S270 250 335 200 S340 60 430 55";
    const go = ease(t, 0.6, 8.4);
    const stops = [
      { name: "Workshop", x: 45, y: 235, labelY: 272, at: 0.4 },
      { name: "Prototype", x: 200, y: 140, labelY: 108, at: 3 },
      { name: "Build", x: 335, y: 200, labelY: 240, at: 5.3 },
      { name: "Launch", x: 430, y: 55, labelY: 25, at: 8.2 },
    ];
    return (
      <>
        <path d={road} fill="none" stroke={color.raised} strokeWidth={22} strokeLinecap="round" />
        <path d={road} fill="none" stroke={color.line} strokeWidth={2} strokeDasharray="6 10" />
        <Draw d={road} v={go} width={6} />
        {stops.map((stop) => {
          const here = ease(t, stop.at, stop.at + 0.5);
          return (
            <g key={stop.name}>
              <circle cx={stop.x} cy={stop.y} r={15} fill={color.panel} stroke={color.line} strokeWidth={2} />
              <Tick x={stop.x} y={stop.y} v={here} r={17} />
              <Label x={Math.min(430, Math.max(55, stop.x))} y={stop.labelY} size={16} fill={here > 0.5 ? color.text : color.soft}>{stop.name}</Label>
            </g>
          );
        })}
        {/* You and us, travelling side by side. */}
        {go < 1 && (
          <g style={{ offsetPath: `path("${road}")`, offsetDistance: `${go * 100}%`, offsetRotate: "0deg" }}>
            <circle cx={-8} r={11} fill={color.accent} stroke={color.back} strokeWidth={3} />
            <circle cx={8} r={11} fill={color.gold} stroke={color.back} strokeWidth={3} />
          </g>
        )}
        {t > 8.4 &&
          range(10).map((i) => {
            const burst = ease(t, 8.4, 9.6);
            const a = (i / 10) * Math.PI * 2;
            return <circle key={i} cx={430 + Math.cos(a) * 55 * burst} cy={55 + Math.sin(a) * 55 * burst} r={4} fill={i % 2 ? color.gold : color.accent} opacity={1 - burst} />;
          })}
      </>
    );
  },
};

/** Gaps in a turning team ring are filled by new engineers, and it speeds up. */
const embed: Scene = {
  story: ["Your roadmap is ahead of your team.", "Our engineers step into the gaps.", "The whole team picks up speed."],
  draw: (t) => {
    const fast = Math.max(0, t - 6.4);
    const turn = t * 0.2 + fast * fast * 0.28;
    const seats = range(8).map((i) => {
      const a = (i / 8) * Math.PI * 2 + turn;
      return { i, x: 240 + Math.cos(a) * 112, y: 148 + Math.sin(a) * 112, gap: i === 1 || i === 4 || i === 6 };
    });
    return (
      <>
        <circle cx={240} cy={148} r={112} fill="none" stroke={color.line} strokeWidth={2} />
        <circle cx={240} cy={148} r={112} fill="none" stroke={color.accent} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${0.45 * ease(t, 6.4, 9)} 1`} transform={`rotate(${(turn * 180) / Math.PI} 240 148)`} />
        {seats.map(({ i, x, y, gap }) => {
          const order = i === 1 ? 0 : i === 4 ? 1 : 2;
          const join = gap ? ease(t, 3.4 + order * 0.8, 4.6 + order * 0.8) : 1;
          const fromX = x < 240 ? -40 : 520;
          return (
            <g key={i}>
              {gap && <circle cx={x} cy={y} r={20} fill={color.back} stroke={color.gold} strokeWidth={2} strokeDasharray="5 5" opacity={1 - join} />}
              <g transform={`translate(${mix(fromX, x, join)} ${y})`} opacity={gap ? join : ease(t, i * 0.1, i * 0.1 + 0.5)}>
                <circle r={22} fill={gap ? color.gold : color.accent} />
                <circle cy={-6} r={6} fill={color.back} />
                <path d="M-11 12 a11 10 0 0 1 22 0 Z" fill={color.back} />
              </g>
            </g>
          );
        })}
        <Label x={240} y={145} size={22}>Your sprint</Label>
        <Label x={240} y={172} size={15} fill={color.soft}>{t > 6.4 ? "Moving faster" : t > 3.4 ? "Joining in" : "Short of hands"}</Label>
        <Tag x={60} y={274} w={104} text="Your team" tone="accent" />
        <Tag x={415} y={274} w={118} text="Our engineers" tone="gold" opacity={ease(t, 3.6, 4.4)} />
      </>
    );
  },
};

export const offerScenes = [platform, journey, embed];
