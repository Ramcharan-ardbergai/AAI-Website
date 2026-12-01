import { color, Draw, ease, Label, mix, range, Tag, Tick, type Scene } from "./kit";

/** A radar sweep uncovers the systems, and the one that is blocked. */
const radar: Scene = {
  story: ["We look across your whole business.", "Hidden sources come to light.", "The blocker is found before we build."],
  draw: (t) => {
    const angle = t * 100;
    const found = [
      { name: "Spreadsheets", x: 330, y: 70, at: 1 },
      { name: "Old ERP", x: 360, y: 215, at: 2.2 },
      { name: "Email", x: 120, y: 220, at: 4 },
      { name: "PDF archive", x: 120, y: 74, at: 5 },
    ];
    const gap = ease(t, 6.6, 7.4);
    return (
      <>
        {[45, 90, 135].map((r) => (
          <circle key={r} cx={240} cy={148} r={r} fill="none" stroke={color.line} />
        ))}
        <g transform={`rotate(${angle} 240 148)`}>
          {range(14).map((i) => (
            <line key={i} x1={240} y1={148} x2={240 + 135 * Math.cos((-i * 3 * Math.PI) / 180)} y2={148 + 135 * Math.sin((-i * 3 * Math.PI) / 180)} stroke={color.accent} strokeWidth={4} opacity={0.55 * (1 - i / 14)} />
          ))}
        </g>
        <circle cx={240} cy={148} r={7} fill={color.accent} />
        {found.map((item, i) => {
          const v = ease(t, item.at, item.at + 0.6);
          const blocked = i === 3 && gap > 0;
          return (
            <g key={item.name} opacity={v}>
              {blocked && <circle cx={item.x} cy={item.y} r={34 + 22 * ((t * 1.2) % 1)} fill="none" stroke={color.gold} strokeWidth={2} opacity={1 - ((t * 1.2) % 1)} />}
              <Tag x={item.x} y={item.y} w={128} text={item.name} tone={blocked ? "gold" : "plain"} />
            </g>
          );
        })}
        <g opacity={gap}>
          <Tag x={150} y={274} w={196} text="Gap: scanned files" tone="gold" />
        </g>
      </>
    );
  },
};

/** Many ideas on a value and effort map; one is lifted out as release one. */
const pick: Scene = {
  story: ["Every team has many ideas.", "We weigh value against effort.", "One clear winner goes first."],
  draw: (t) => {
    const sort = ease(t, 3.2, 5.4);
    const choose = ease(t, 6.6, 7.8);
    const ideas = [
      [90, 80, 330, 190], [200, 210, 370, 130], [330, 60, 190, 215], [400, 190, 300, 95], [150, 140, 110, 200], [290, 160, 150, 120], [250, 90, 390, 220],
    ];
    return (
      <>
        <g opacity={sort}>
          <path d="M60 25 V252 H440" fill="none" stroke={color.soft} strokeWidth={1.5} />
          <Label x={68} y={38} size={14} fill={color.soft} anchor="start">More value ↑</Label>
          <Label x={440} y={274} size={14} fill={color.soft} anchor="end">More effort →</Label>
          <rect x={72} y={50} width={150} height={92} rx={14} fill={color.accent} opacity={0.14} />
        </g>
        {ideas.map(([x, y, toX, toY], i) => (
          <circle key={i} cx={mix(x, toX, sort) + Math.sin(t * 2 + i) * 6 * (1 - sort)} cy={mix(y, toY, sort) + Math.cos(t * 1.7 + i * 2) * 6 * (1 - sort)} r={15 * ease(t, i * 0.2, i * 0.2 + 0.6)} fill={color.raised} stroke={color.soft} strokeWidth={1.5} opacity={1 - choose * 0.6} />
        ))}
        <circle cx={mix(mix(240, 135, sort), 240, choose)} cy={mix(mix(150, 96, sort), 132, choose)} r={mix(15, 62, choose) * ease(t, 1.4, 2)} fill={color.accent} />
        <g opacity={choose}>
          <Label x={240} y={128} size={17} fill={color.back}>Release</Label>
          <Label x={240} y={150} size={17} fill={color.back}>one</Label>
          <circle cx={240} cy={132} r={76 + 5 * Math.sin(t * 4)} fill="none" stroke={color.accent} strokeWidth={2} />
        </g>
      </>
    );
  },
};

/** Scattered tools fly into one core and come out as an action. */
const connected: Scene = {
  story: ["Your tools sit apart today.", "We connect them to one core.", "Your team gets one clear next move."],
  draw: (t) => {
    const gather = ease(t, 1, 3.4);
    const out = ease(t, 6.4, 7.6);
    const tools = ["Files", "ERP", "Sheets", "Mail", "CRM"];
    return (
      <>
        {tools.map((name, i) => {
          const y = 40 + i * 55;
          const x = 70;
          const startX = 90 + ((i * 137) % 310);
          const startY = 40 + ((i * 89) % 220);
          const path = `M${x + 45} ${y} C170 ${y} 150 150 222 150`;
          const pulse = (t * 0.7 + i * 0.2) % 1;
          return (
            <g key={name}>
              <Draw d={path} v={ease(t, 3.4 + i * 0.2, 4.6 + i * 0.2)} stroke={color.line} />
              {t > 4.8 && <path d={path} pathLength={1} fill="none" stroke={color.accent} strokeWidth={6} strokeLinecap="round" strokeDasharray="0.08 2" strokeDashoffset={-pulse * 0.92} />}
              <Tag x={mix(startX, x, gather)} y={mix(startY, y, gather)} w={90} text={name} />
            </g>
          );
        })}
        <g transform={`translate(240 150) scale(${ease(t, 2.4, 3.6)})`}>
          <circle r={44 + 4 * Math.sin(t * 5)} fill={color.accent} opacity={0.2} />
          <circle r={32} fill={color.accent} />
          <g transform={`rotate(${t * 60})`}>
            <path d="M0 -17 L15 9 L-15 9 Z" fill="none" stroke={color.back} strokeWidth={3} strokeLinejoin="round" />
          </g>
        </g>
        <Draw d="M284 150 H320" v={out} width={4} />
        <g opacity={out} transform={`translate(${mix(-20, 0, out)} 0)`}>
          <rect x={322} y={104} width={140} height={92} rx={14} fill={color.panel} stroke={color.accent} strokeWidth={2} />
          <Label x={392} y={134}>Order at risk</Label>
          <Label x={392} y={158} size={14} fill={color.soft}>Call supplier</Label>
          <Tick x={392} y={196} v={ease(t, 7.8, 8.5)} r={16} />
        </g>
      </>
    );
  },
};

export const approachScenes = [radar, pick, connected];
