import { color, Draw, ease, Label, mix, range, Tag, Tick, type Scene } from "./kit";

/** An answer sends threads down to the exact line in each source page. */
const evidence: Scene = {
  story: ["An answer is only a start.", "Follow it back to the exact line.", "Now your team can check it and trust it."],
  draw: (t) => (
    <>
      <g opacity={ease(t, 0.2, 1)}>
        <rect x={110} y={18} width={260} height={58} rx={12} fill={color.panel} stroke={color.accent} strokeWidth={1.5} />
        <Label x={240} y={44}>The answer</Label>
        {[170, 120].map((w, i) => (
          <rect key={w} x={240 - w / 2} y={54 + i * 9} width={w * ease(t, 0.8 + i * 0.4, 1.8 + i * 0.4)} height={4} rx={2} fill={color.soft} />
        ))}
      </g>
      {["Study report", "Change log", "Review notes"].map((name, i) => {
        const x = 90 + i * 150;
        const hit = 168 + i * 22;
        const lit = ease(t, 4.6 + i * 0.5, 5.4 + i * 0.5);
        return (
          <g key={name}>
            <g transform={`translate(0 ${mix(30, 0, ease(t, 1 + i * 0.25, 2 + i * 0.25))})`} opacity={ease(t, 1 + i * 0.25, 2 + i * 0.25)}>
              <rect x={x - 55} y={140} width={110} height={120} rx={8} fill={color.panel} stroke={color.line} />
              {range(5).map((row) => (
                <rect key={row} x={x - 40} y={156 + row * 22} width={row % 2 ? 62 : 80} height={5} rx={2.5} fill={color.line} />
              ))}
              <rect x={x - 44} y={hit - 17} width={88 * lit} height={15} rx={4} fill={color.gold} opacity={0.75} />
              <Label x={x} y={284} size={14} fill={color.soft}>{name}</Label>
            </g>
            <Draw d={`M240 76 C240 118 ${x} 100 ${x} ${hit - 17}`} v={ease(t, 3.5 + i * 0.5, 4.7 + i * 0.5)} />
          </g>
        );
      })}
      <Tick x={370} y={22} v={ease(t, 7, 7.7)} r={18} />
    </>
  ),
};

/** A scan line turns a dashed sketch into working software. */
const production: Scene = {
  story: ["It starts as a rough sketch.", "We engineer every layer of it.", "Then it runs in the real world."],
  draw: (t) => {
    const sweep = ease(t, 3, 6.8);
    const live = ease(t, 6.8, 7.6);
    const edge = mix(80, 400, sweep);
    const screen = (solid: boolean) => (
      <g fill={solid ? color.panel : "none"} stroke={solid ? color.line : color.soft} strokeWidth={1.5} strokeDasharray={solid ? undefined : "5 6"}>
        <rect x={80} y={34} width={320} height={216} rx={14} />
        <rect x={96} y={70} width={70} height={164} rx={8} fill={solid ? color.raised : "none"} />
        {range(3).map((i) => (
          <rect key={i} x={180 + i * 70} y={70} width={62} height={46} rx={8} fill={solid ? color.raised : "none"} />
        ))}
        <rect x={180} y={128} width={202} height={106} rx={8} fill={solid ? color.raised : "none"} />
      </g>
    );
    return (
      <>
        <defs>
          <clipPath id="built">
            <rect x={70} y={20} width={edge - 70} height={250} />
          </clipPath>
        </defs>
        <g opacity={ease(t, 0.2, 1.4) * (1 - sweep)}>{screen(false)}</g>
        <g clipPath="url(#built)">
          {screen(true)}
          {range(3).map((i) => (
            <circle key={i} cx={100 + i * 14} cy={52} r={4} fill={i ? color.line : color.accent} />
          ))}
          {range(5).map((i) => (
            <rect key={i} x={108} y={86 + i * 24} width={46} height={7} rx={3.5} fill={i ? color.line : color.accent} />
          ))}
          {range(3).map((i) => (
            <rect key={i} x={192 + i * 70} y={98} width={38 * (0.6 + 0.4 * Math.sin(t * 2 + i))} height={8} rx={4} fill={color.accent} />
          ))}
          {range(9).map((i) => {
            const h = 28 + 52 * Math.abs(Math.sin(i * 1.3 + live * t * 1.4));
            return <rect key={i} x={194 + i * 20} y={222 - h} width={12} height={h} rx={4} fill={i === 6 ? color.gold : color.accent} />;
          })}
        </g>
        {sweep > 0 && sweep < 1 && (
          <>
            <rect x={edge - 30} y={26} width={30} height={232} fill={color.accent} opacity={0.18} />
            <line x1={edge} x2={edge} y1={20} y2={264} stroke={color.accent} strokeWidth={3} />
          </>
        )}
        <g opacity={live}>
          <Tag x={240} y={276} w={96} text="●  Live" tone="accent" />
        </g>
      </>
    );
  },
};

/** Two teams, two strands, braiding into one. */
const together: Scene = {
  story: ["Your team knows the problem.", "Ours knows how to build it.", "Together they move as one."],
  draw: (t) => {
    const join = ease(t, 3.4, 7);
    const strand = (side: 1 | -1) =>
      range(81)
        .map((i) => {
          const x = 30 + i * 5.25;
          const near = Math.min(1, Math.max(0, (x - 120) / 220)) * join;
          const apart = side * mix(80, 0, near);
          const twist = side * Math.sin(i * 0.28 - t * 3) * 20 * near;
          return `${i ? "L" : "M"}${x} ${(150 + apart + twist).toFixed(1)}`;
        })
        .join(" ");
    const grow = ease(t, 0.3, 3);
    return (
      <>
        <Draw d={strand(-1)} v={grow} width={6} />
        <Draw d={strand(1)} v={ease(t, 1.6, 4)} stroke={color.gold} width={6} />
        <Tag x={90} y={34} w={110} text="Your team" tone="accent" opacity={ease(t, 0.5, 1.2)} />
        <Tag x={90} y={268} w={110} text="Our team" tone="gold" opacity={ease(t, 3.4, 4.1)} />
        <g opacity={ease(t, 7, 7.8)}>
          <Tag x={380} y={92} w={140} text="One release" tone="accent" />
          <Tick x={450} y={150} v={ease(t, 7.3, 8)} r={20} />
        </g>
      </>
    );
  },
};

export const aboutScenes = [evidence, production, together];
