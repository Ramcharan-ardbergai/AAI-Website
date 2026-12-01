import { clamp, color, Draw, ease, Label, mix, range, Tag, Tick, type Scene } from "./kit";

/** A turning molecule; research documents lock on to it. */
const pharma: Scene = {
  story: ["One compound, years of research.", "Scattered findings connect to it.", "The evidence is in one view."],
  draw: (t) => {
    const atoms = range(6).map((i) => {
      const a = (i / 6) * Math.PI * 2 + t * 0.5;
      return { x: 240 + Math.cos(a) * 66, y: 148 + Math.sin(a) * 66 * 0.72, depth: Math.sin(a) };
    });
    const docs = [
      { name: "Lab notes", x: 75, y: 48, atom: 3 },
      { name: "Trial report", x: 405, y: 48, atom: 5 },
      { name: "Filing", x: 405, y: 250, atom: 1 },
      { name: "Study data", x: 75, y: 250, atom: 2 },
    ];
    return (
      <>
        {docs.map((doc, i) => {
          const link = ease(t, 3.4 + i * 0.6, 4.4 + i * 0.6);
          return (
            <g key={doc.name}>
              <Draw d={`M${doc.x} ${doc.y} Q240 ${doc.y} ${atoms[doc.atom].x} ${atoms[doc.atom].y}`} v={link} stroke={color.gold} width={2} />
              <Tag x={doc.x + Math.sin(t * 1.5 + i) * 7 * (1 - link)} y={doc.y + Math.cos(t * 1.2 + i) * 9 * (1 - link)} w={116} text={doc.name} tone={link > 0.9 ? "gold" : "plain"} opacity={ease(t, 0.6 + i * 0.3, 1.4 + i * 0.3)} />
            </g>
          );
        })}
        <path d={`${atoms.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ")} Z`} fill={color.accent} fillOpacity={0.12 + 0.2 * ease(t, 6.6, 8)} stroke={color.accent} strokeWidth={3} />
        {atoms.map((p, i) => (
          <g key={i}>
            <line x1={p.x} y1={p.y} x2={240 + (p.x - 240) * 1.35} y2={148 + (p.y - 148) * 1.35} stroke={color.accent} strokeWidth={2} />
            <circle cx={240 + (p.x - 240) * 1.35} cy={148 + (p.y - 148) * 1.35} r={6 + p.depth * 2} fill={color.soft} />
            <circle cx={p.x} cy={p.y} r={13 + p.depth * 4} fill={color.accent} />
          </g>
        ))}
        <Tick x={240} y={148} v={ease(t, 7.2, 8)} r={24} />
      </>
    );
  },
};

/** Parts ride a conveyor under a scanner; the faulty one is lifted off. */
const manufacturing: Scene = {
  story: ["Parts move down your line.", "Every part is checked as it passes.", "A flaw is caught before it ships."],
  draw: (t) => (
    <>
      <path d="M185 20 H295 L283 58 H197 Z" fill={color.raised} stroke={color.accent} strokeWidth={2} />
      <path d="M200 58 L170 205 H310 L280 58 Z" fill={color.accent} opacity={0.14 + 0.08 * Math.sin(t * 8)} />
      <line x1={175} x2={305} y1={70 + ((t * 90) % 130)} y2={70 + ((t * 90) % 130)} stroke={color.accent} strokeWidth={2} opacity={0.7} />
      <rect x={-10} y={206} width={500} height={34} rx={17} fill={color.panel} stroke={color.line} strokeWidth={2} />
      {range(14).map((i) => (
        <g key={i} transform={`translate(${((i * 38 + t * 55) % 532) - 20} 223) rotate(${t * 190})`}>
          <circle r={9} fill="none" stroke={color.soft} strokeWidth={2} />
          <line x1={-9} x2={9} stroke={color.soft} strokeWidth={2} />
        </g>
      ))}
      {range(6).map((i) => {
        // Part 0 reaches the scanner at 3.8s; it is the flawed one.
        const x = 240 + (t - 3.8) * 55 - i * 115 + (i > 2 ? 690 : 0);
        const bad = i === 0;
        const flagged = bad && t > 3.8;
        const lift = bad ? ease(t, 5.8, 7.4) : 0;
        const cx = bad ? mix(x, 390, lift) : x;
        const cy = mix(180, 82, lift);
        return (
          <g key={i} transform={`translate(${cx} ${cy})`}>
            <rect x={-27} y={-26} width={54} height={52} rx={9} fill={flagged ? color.gold : color.raised} stroke={flagged ? color.gold : color.soft} strokeWidth={2} />
            <circle r={11} fill="none" stroke={flagged ? color.back : color.soft} strokeWidth={3} />
            {flagged && <path d="M-20 -18 L-6 -4 L-13 5 L2 19" fill="none" stroke={color.back} strokeWidth={3} />}
            {!bad && x > 255 && <Tick x={22} y={-26} v={clamp((x - 255) / 30)} r={11} />}
          </g>
        );
      })}
      <Tag x={390} y={132} w={150} text="Inspect station 4" tone="gold" opacity={ease(t, 7.2, 8)} />
    </>
  ),
};

/** Transactions stream past; one is pulled into a lens with its context. */
const finance: Scene = {
  story: ["Thousands of payments flow by.", "One does not fit the pattern.", "It arrives with the context to decide."],
  draw: (t) => {
    const catchIt = ease(t, 3.4, 5);
    const context = [
      { name: "New payee", x: 100, y: 62 },
      { name: "Unusual hour", x: 380, y: 62 },
      { name: "Large amount", x: 100, y: 236 },
      { name: "Past cases", x: 380, y: 236 },
    ];
    return (
      <>
        {range(64).map((i) => {
          const lane = i % 8;
          const x = ((i * 67 + t * (55 + lane * 9)) % 520) - 20;
          return <rect key={i} x={x} y={30 + lane * 34} width={18} height={7} rx={3.5} fill={lane % 3 ? color.soft : color.accent} opacity={mix(0.75, 0.15, catchIt)} />;
        })}
        {context.map((item, i) => {
          const v = ease(t, 6.4 + i * 0.35, 7.2 + i * 0.35);
          return (
            <g key={item.name}>
              <Draw d={`M240 148 L${item.x} ${item.y}`} v={v} stroke={color.line} />
              <Tag x={item.x} y={item.y} w={130} text={item.name} opacity={v} />
            </g>
          );
        })}
        <g transform={`translate(${mix(-30, 240, catchIt)} ${mix(235, 148, catchIt)})`}>
          <rect x={-14} y={-7} width={28} height={14} rx={7} fill={color.gold} />
          <g opacity={ease(t, 4.4, 5.2)}>
            <circle r={mix(90, 46, ease(t, 4.4, 5.8))} fill="none" stroke={color.gold} strokeWidth={4} />
            <line x1={34} y1={34} x2={60} y2={60} stroke={color.gold} strokeWidth={8} strokeLinecap="round" />
          </g>
        </g>
        <Tag x={240} y={274} w={150} text="Analyst decides" tone="accent" opacity={ease(t, 8.2, 8.9)} />
      </>
    );
  },
};

/** The sun crosses the day; maintenance slides away from the demand peak. */
const energy: Scene = {
  story: ["Demand rises and falls all day.", "Planned work clashes with the peak.", "The work moves to a quiet window."],
  draw: (t) => {
    const demand = [28, 24, 22, 30, 48, 62, 70, 76, 92, 120, 132, 104, 70, 46];
    const day = ease(t, 0.3, 4.2);
    const move = ease(t, 6.6, 8.2);
    const x = mix(296, 70, move);
    const clash = t > 3.6 && move < 0.5;
    return (
      <>
        <path d="M40 150 Q240 -70 440 150" fill="none" stroke={color.line} strokeDasharray="3 8" />
        <g transform={`translate(${mix(40, 440, day)} ${150 - 440 * day * (1 - day)})`}>
          <circle r={24} fill={color.gold} opacity={0.25} />
          <circle r={13} fill={color.gold} />
        </g>
        {demand.map((h, i) => {
          const v = ease(day, i / 15, (i + 2) / 15);
          return <rect key={i} x={42 + i * 29} y={236 - h * v} width={21} height={h * v + 0.1} rx={5} fill={h > 90 ? color.gold : color.accent} opacity={0.85} />;
        })}
        <line x1={34} x2={446} y1={238} y2={238} stroke={color.soft} />
        <g transform={`translate(${x} ${mix(80, 150, move) - 45 * Math.sin(move * Math.PI)})`} opacity={ease(t, 3.2, 4)}>
          <rect width={116} height={40} rx={10} fill={color.panel} stroke={clash ? color.gold : color.accent} strokeWidth={clash ? 2 + Math.sin(t * 10) : 2.5} />
          <Label x={58} y={25}>Repair work</Label>
          <Tick x={116} y={0} v={ease(t, 8.3, 8.9)} />
        </g>
        <Label x={42} y={266} size={14} fill={color.soft} anchor="start">Morning</Label>
        <Label x={440} y={266} size={14} fill={color.soft} anchor="end">Night</Label>
      </>
    );
  },
};

/** A heartbeat runs across; open tasks gather into one handover and clear. */
const healthcare: Scene = {
  story: ["A ward never stops moving.", "Open tasks gather into one handover.", "The next shift starts fully informed."],
  draw: (t) => {
    const beat = "M0 52 H70 L84 52 L96 24 L112 82 L126 10 L140 52 H200 L212 40 L224 52 H300 L314 52 L326 24 L342 82 L356 10 L370 52 H480";
    const sweep = (t % 2.5) / 2.5;
    const tasks = ["Blood test result", "Discharge papers", "Medication review"];
    return (
      <>
        <path d={beat} fill="none" stroke={color.accent} strokeWidth={2} opacity={0.2} />
        <path d={beat} pathLength={1} fill="none" stroke={color.accent} strokeWidth={3.5} strokeLinejoin="round" strokeDasharray="0.28 1" strokeDashoffset={0.28 - sweep * 1.28} />
        <g opacity={ease(t, 3, 3.8)}>
          <rect x={100} y={102} width={280} height={188} rx={16} fill={color.panel} stroke={color.line} />
          <Label x={240} y={130} size={17}>Shift handover</Label>
        </g>
        {tasks.map((task, i) => {
          const come = ease(t, 3.6 + i * 0.6, 4.6 + i * 0.6);
          const fromX = i === 1 ? 480 : -240;
          const y = 144 + i * 46;
          return (
            <g key={task} transform={`translate(${mix(fromX, 120, come)} ${y})`} opacity={come}>
              <rect width={240} height={38} rx={10} fill={color.raised} />
              <Label x={16} y={24} anchor="start">{task}</Label>
              <circle cx={216} cy={19} r={11} fill="none" stroke={color.gold} strokeWidth={2} />
              <Tick x={216} y={19} v={ease(t, 6.8 + i * 0.6, 7.4 + i * 0.6)} />
            </g>
          );
        })}
      </>
    );
  },
};

/** A shelf empties as shoppers buy, and refills before it runs out. */
const retail: Scene = {
  story: ["Shoppers empty a shelf fast.", "The trend is spotted early.", "Stock lands before it runs out."],
  draw: (t) => {
    // Order in which boxes sell from the middle shelf.
    const order = [4, 1, 6, 2, 5, 0, 7, 3];
    const refill = ease(t, 7, 8.6);
    return (
      <>
        {range(3).map((row) => (
          <g key={row}>
            <rect x={36} y={92 + row * 76} width={300} height={7} rx={3.5} fill={color.soft} />
            {range(8).map((i) => {
              const soldAt = 0.6 + order.indexOf(i) * 0.85;
              const sells = row === 1 && order.indexOf(i) < 6;
              const gone = sells ? ease(t, soldAt, soldAt + 0.6) : 0;
              const back = sells ? ease(refill, order.indexOf(i) / 9, order.indexOf(i) / 9 + 0.4) : 0;
              const y = 44 + row * 76;
              return (
                <g key={i}>
                  {sells && <rect x={42 + i * 37} y={y} width={29} height={46} rx={5} fill="none" stroke={color.line} strokeDasharray="4 4" />}
                  <rect x={42 + i * 37} y={y - gone * 34} width={29} height={46} rx={5} fill={row === 1 ? color.accent : color.raised} stroke={color.line} opacity={1 - gone} />
                  {back > 0 && <rect x={42 + i * 37} y={mix(-60, y, back)} width={29} height={46} rx={5} fill={color.gold} />}
                </g>
              );
            })}
          </g>
        ))}
        <g opacity={ease(t, 3.4, 4.2)}>
          <rect x={352} y={62} width={110} height={116} rx={14} fill={color.panel} stroke={color.gold} strokeWidth={2} />
          <Label x={407} y={88} size={14}>Demand</Label>
          <Draw d="M368 155 L386 148 L402 150 L420 128 L446 102" v={ease(t, 3.8, 5.6)} stroke={color.gold} width={4} />
        </g>
        <Tag x={407} y={212} w={110} text="Reorder" tone="accent" opacity={ease(t, 5.8, 6.6)} />
        <Tick x={407} y={252} v={ease(t, 8.6, 9.2)} r={18} />
      </>
    );
  },
};

/** A delivery route is blocked and redrawn on the map. */
const logistics: Scene = {
  story: ["Your shipment is on its way.", "The road ahead is suddenly blocked.", "A new route keeps it moving."],
  draw: (t) => {
    const first = "M60 230 H170 V150 H330 V70 H425";
    const second = "M170 150 V230 H390 V70 H425";
    const drive = ease(t, 0.4, 3.8);
    const reroute = ease(t, 7, 9.4);
    const blocked = ease(t, 3.4, 4);
    return (
      <>
        {range(9).map((i) => (
          <line key={`v${i}`} x1={30 + i * 55} x2={30 + i * 55} y1={20} y2={280} stroke={color.line} opacity={0.5} />
        ))}
        {range(5).map((i) => (
          <line key={`h${i}`} y1={30 + i * 60} y2={30 + i * 60} x1={10} x2={470} stroke={color.line} opacity={0.5} />
        ))}
        <path d={first} fill="none" stroke={blocked > 0.5 ? color.line : color.soft} strokeWidth={7} strokeLinejoin="round" strokeDasharray="2 12" strokeLinecap="round" />
        <Draw d={second} v={ease(t, 5.4, 7)} width={7} />
        <g transform={`translate(260 150) scale(${blocked})`}>
          <circle r={22 + 14 * ((t * 1.4) % 1)} fill="none" stroke={color.gold} strokeWidth={2} opacity={1 - ((t * 1.4) % 1)} />
          <circle r={18} fill={color.gold} />
          <path d="M-7 -7 L7 7 M7 -7 L-7 7" stroke={color.back} strokeWidth={4} strokeLinecap="round" />
        </g>
        {/* Truck: first along the old route, then back along the new one. */}
        <g style={{ offsetPath: `path("${t < 7 ? first : second}")`, offsetDistance: `${t < 7 ? drive * 36 : reroute * 100}%`, offsetRotate: "0deg" }}>
          <circle r={19} fill={color.panel} stroke={color.accent} strokeWidth={3} />
          <path d="M-10 -6 H2 V5 H-10 Z M2 -2 H7 L10 2 V5 H2 Z" fill={color.accent} />
          <circle cx={-6} cy={7} r={2.5} fill={color.text} />
          <circle cx={6} cy={7} r={2.5} fill={color.text} />
        </g>
        <Tag x={60} y={266} w={84} text="Depot" />
        <Tag x={418} y={36} w={94} text="Customer" tone="accent" />
        <Tick x={455} y={70} v={ease(t, 9.1, 9.6)} />
      </>
    );
  },
};

/** One mast fails, the people it serves are shown, and it is restored. */
const telecom: Scene = {
  story: ["Your network serves a whole city.", "One mast fails. See who is affected.", "The biggest impact is fixed first."],
  draw: (t) => {
    const fault = t > 3.4 && t < 7.8;
    const masts = [90, 240, 390];
    return (
      <>
        {range(21).map((i) => (
          <rect key={i} x={12 + i * 22} y={262 - ((i * 37) % 48)} width={17} height={((i * 37) % 48) + 20} fill={color.raised} />
        ))}
        {masts.map((x, i) => {
          const down = i === 1 && fault;
          const tone = down ? color.gold : color.accent;
          return (
            <g key={x}>
              {!down &&
                range(3).map((wave) => {
                  const v = (t * 0.6 + wave / 3 + i * 0.2) % 1;
                  return <circle key={wave} cx={x} cy={92} r={10 + v * 78} fill="none" stroke={color.accent} strokeWidth={2} opacity={(1 - v) * 0.8} />;
                })}
              <path d={`M${x - 24} 232 L${x} 92 L${x + 24} 232 M${x - 17} 190 H${x + 17} M${x - 10} 148 H${x + 10}`} fill="none" stroke={down ? color.gold : color.soft} strokeWidth={3} />
              <circle cx={x} cy={92} r={down ? 10 + 3 * Math.sin(t * 12) : 10} fill={tone} />
            </g>
          );
        })}
        {range(18).map((i) => {
          const mast = Math.floor(i / 6);
          const x = masts[mast] - 55 + (i % 6) * 22;
          const hit = mast === 1 && fault;
          return <circle key={i} cx={x} cy={248 + (i % 2) * 18} r={7} fill={hit ? color.gold : color.accent} stroke={color.back} strokeWidth={2} />;
        })}
        <Tag x={240} y={40} w={180} text={t < 7.8 ? "6 users affected" : "Service restored"} tone={t < 7.8 ? "gold" : "accent"} opacity={ease(t, 4, 4.6)} />
        <Tick x={282} y={92} v={ease(t, 7.8, 8.5)} r={16} />
      </>
    );
  },
};

/** Warnings from cars on the road trace back to one production batch. */
const automotive: Scene = {
  story: ["Cars report back from the road.", "The same warning keeps appearing.", "It traces back to one factory batch."],
  draw: (t) => {
    const cars = [80, 240, 400];
    const trace = ease(t, 6.6, 7.8);
    return (
      <>
        <line x1={0} x2={480} y1={106} y2={106} stroke={color.soft} strokeWidth={2} />
        {range(10).map((i) => (
          <rect key={i} x={((i * 60 - t * 80) % 600 + 600) % 600 - 40} y={118} width={30} height={4} rx={2} fill={color.line} />
        ))}
        {cars.map((x, i) => {
          const warn = ease(t, 2.4 + i * 0.9, 3 + i * 0.9);
          return (
            <g key={x} transform={`translate(${x} ${Math.sin(t * 7 + i * 2) * 1.5})`}>
              <path d="M-48 90 V74 L-30 70 L-16 50 H18 L34 70 L48 76 V90 Z" fill={color.panel} stroke={warn > 0.5 ? color.gold : color.accent} strokeWidth={2.5} strokeLinejoin="round" />
              {[-27, 27].map((w) => (
                <g key={w} transform={`translate(${w} 92) rotate(${t * 260})`}>
                  <circle r={12} fill={color.back} stroke={color.text} strokeWidth={3} />
                  <line x1={-12} x2={12} stroke={color.text} strokeWidth={2} />
                </g>
              ))}
              <g transform={`translate(0 24) scale(${warn})`}>
                <path d="M0 -17 L18 13 H-18 Z" fill={color.gold} />
                <path d="M0 -6 V3 M0 8 V9" stroke={color.back} strokeWidth={3} strokeLinecap="round" />
              </g>
              <Draw d={`M0 104 C0 160 ${240 - x} 140 ${240 - x} 190`} v={ease(t, 5 + i * 0.2, 6.6 + i * 0.2)} stroke={color.gold} />
            </g>
          );
        })}
        {range(5).map((i) => {
          const found = i === 2 && trace > 0;
          return (
            <g key={i} transform={`translate(${60 + i * 90} 220)`}>
              <rect x={-36} y={-26} width={72} height={52} rx={9} fill={found ? color.gold : color.raised} opacity={i === 2 ? 1 : 1 - trace * 0.55} />
              <Label x={0} y={5} fill={found ? color.back : color.soft}>{`B-${i + 11}`}</Label>
            </g>
          );
        })}
        <Tag x={240} y={276} w={196} text="Check batch B-13" tone="accent" opacity={ease(t, 7.8, 8.5)} />
      </>
    );
  },
};

/** Same order as `industries.items`. */
export const industryScenes = [pharma, manufacturing, finance, energy, healthcare, retail, logistics, telecom, automotive];
