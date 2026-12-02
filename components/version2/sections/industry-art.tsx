// One moving artwork per industry, drawn in a 200 × 120 frame. Motion is in IndustryMosaic.css.
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const delay = (seconds: number) => ({ animationDelay: `${-seconds}s` });
const round = (v: number) => Math.round(v * 10) / 10;
const hex = (x: number, y: number, r: number) => range(6).map((i) => [round(x + Math.cos((i * Math.PI) / 3) * r), round(y + Math.sin((i * Math.PI) / 3) * r)]);

/** Linked molecular rings. */
function Molecule() {
  return [[62, 60], [101, 37.5], [101, 82.5], [140, 60]].map(([x, y], ring) => (
    <g key={ring}>
      <path d={`M${hex(x, y, 26).join("L")}Z`} className="stroke-lavender" />
      {hex(x, y, 26).map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="3" className="art-blink fill-gold" style={delay(ring + i * 0.4)} />)}
    </g>
  ));
}

/** Meshed gears turning against each other. */
function Gears() {
  return [[68, 62, 34, 12], [124, 46, 22, 8], [146, 86, 18, 7]].map(([x, y, r, teeth], g) => (
    <g key={g} className="art-spin" style={{ animationDirection: g % 2 ? "reverse" : "normal", animationDuration: `${teeth * 1.2}s` }}>
      <circle cx={x} cy={y} r={r} className={g === 1 ? "stroke-gold" : "stroke-lavender"} strokeWidth="6" strokeDasharray={round((Math.PI * r) / teeth)} />
      <circle cx={x} cy={y} r={r - 6} className="stroke-lavender" />
      <circle cx={x} cy={y} r="4" className="fill-gold" />
    </g>
  ));
}

/** Price movement, bar by bar. */
function Market() {
  const mid = [78, 70, 74, 62, 66, 54, 60, 48, 52, 40, 58, 34, 38, 28];
  return (
    <>
      {mid.map((y, i) => (
        <g key={i} className="art-breathe" style={delay(i * 0.25)}>
          <path d={`M${14 + i * 13} ${y - 16}v34`} className={i === 10 ? "stroke-gold" : "stroke-lavender"} />
          <rect x={10 + i * 13} y={y - 7} width="8" height="16" rx="1.5" className={i === 10 ? "fill-gold" : "fill-lavender"} />
        </g>
      ))}
      <path d={`M${mid.map((y, i) => `${14 + i * 13} ${y + 20}`).join("L")}`} pathLength="100" className="art-run stroke-gold" />
    </>
  );
}

/** Power waveforms crossing the grid. */
function Waves() {
  return range(5).map((w) => {
    const d = range(81).map((i) => `${i ? "L" : "M"}${i * 2.5} ${round(60 + Math.sin(i * 0.2 + w * 0.9) * (34 - w * 5))}`).join("");
    return <path key={w} d={d} pathLength="100" className={`art-run ${w === 2 ? "stroke-gold" : "stroke-lavender"}`} style={delay(w * 0.6)} opacity={1 - w * 0.12} />;
  });
}

/** A heartbeat trace inside a soft pulse. */
function Heartbeat() {
  const beat = "M0 62H42l8-8 8 8h10l8-40 12 66 10-34 8 8h26l8-8 8 8h52";
  return (
    <>
      {range(3).map((i) => <circle key={i} cx="100" cy="60" r="46" className="art-ripple stroke-lavender" style={delay(i)} />)}
      <path d={beat} className="stroke-line" />
      <path d={beat} pathLength="100" className="art-run stroke-gold" strokeWidth="2.5" />
    </>
  );
}

/** Demand moving across a shelf of products. */
function Demand() {
  return range(6).flatMap((row) =>
    range(12).map((col) => <rect key={`${row}-${col}`} x={16 + col * 14.5} y={14 + row * 16} width="9" height="10" rx="2" className={`art-blink ${(row * 5 + col * 3) % 11 === 0 ? "fill-gold" : "fill-lavender"}`} style={delay((col + row) * 0.22)} />),
  );
}

/** Routes arcing between hubs on a globe. */
function Routes() {
  return (
    <>
      <circle cx="100" cy="60" r="52" className="stroke-line" />
      {[18, 36].map((rx) => <ellipse key={rx} cx="100" cy="60" rx={rx} ry="52" className="stroke-line" />)}
      <path d="M48 60h104M58 32h84M58 88h84" className="stroke-line" />
      {["M62 78Q80 10 132 38", "M70 34Q128 40 138 82", "M62 78Q104 112 138 82"].map((d, i) => (
        <path key={d} d={d} pathLength="100" className={`art-run ${i ? "stroke-lavender" : "stroke-gold"}`} strokeWidth="2.2" style={delay(i * 1.1)} />
      ))}
      {[[62, 78], [132, 38], [70, 34], [138, 82]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.5" className="fill-gold" />)}
    </>
  );
}

/** A mast sending signal outward. */
function Signal() {
  return (
    <>
      {range(4).map((i) => <circle key={i} cx="100" cy="46" r="54" className="art-ripple stroke-lavender" style={delay(i * 0.75)} />)}
      <path d="M82 112L100 46l18 66M88 90h24M94 68h12M88 90l18-22M112 90l-18-22" className="stroke-lavender" />
      <circle cx="100" cy="46" r="5" className="fill-gold" />
    </>
  );
}

/** A road running to the horizon. */
function Road() {
  return (
    <>
      <path d="M0 42h200" className="stroke-line" />
      {[-60, 0, 60, 140, 200, 260].map((x) => <path key={x} d={`M100 42L${x} 120`} className="stroke-lavender" opacity="0.7" />)}
      <path d="M100 42V120" className="art-drive stroke-gold" strokeWidth="3" strokeDasharray="10 12" />
      <path d="M66 42a34 34 0 0 1 68 0" className="stroke-gold" />
      {range(5).map((i) => <path key={i} d={`M${30 + i * 35} 42v-${10 + ((i * 13) % 18)}`} className="art-blink stroke-lavender" strokeWidth="3" style={delay(i * 0.5)} />)}
    </>
  );
}

/** Same order as industries.items. */
export const industryArt = [Molecule, Gears, Market, Waves, Heartbeat, Demand, Routes, Signal, Road];
