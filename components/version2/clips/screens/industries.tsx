import { financeScreen } from "../finance-screen";
import { Action, Cap, color, ease, Meter, mix, Panel, range, screen, Text, Typed } from "./parts";

const pharma = screen("Research search", ["A researcher asks a question.", "The answer is built from your studies.", "Every claim links to its source page."], (t) => {
  const asked = ease(t, 0.3, 2);
  const cite = ease(t, 6.6, 7.4);
  const docs = [["Stability study ST-14", "p. 22", 0.94], ["Formulation notes", "p. 7", 0.88], ["Batch review 031", "p. 3", 0.71], ["Method validation", "p. 15", 0.42]] as const;
  return (
    <>
      <Panel x={8} y={34} w={464} h={28} lit={1 - ease(t, 2, 3)} />
      <Typed x={18} y={51} v={asked} lines={["Which conditions affected stability of compound A?"]} />
      <Panel x={8} y={68} w={196} h={224} />
      <Cap x={18} y={83}>Sources ranked</Cap>
      {docs.map(([name, page, match], i) => {
        const v = ease(t, 2.2 + i * 0.3, 2.8 + i * 0.3);
        const y = 92 + i * 49;
        return (
          <g key={name} opacity={v * (i === 3 ? mix(1, 0.4, cite) : 1)}>
            <Panel x={16} y={y} w={180} h={42} lit={i < 2 ? cite : 0} tone={color.gold} />
            <Text x={24} y={y + 16} bold>{name}</Text>
            <Text x={188} y={y + 16} anchor="end" fill={color.soft}>{page}</Text>
            <Meter x={24} y={y + 28} w={130} v={match * v} />
            <Text x={188} y={y + 33} anchor="end" size={7.5} fill={color.soft}>{Math.round(match * 100)}%</Text>
          </g>
        );
      })}
      <Panel x={210} y={68} w={262} h={224} />
      <Cap x={222} y={83}>Answer</Cap>
      <Typed x={222} y={101} gap={14} v={ease(t, 3.6, 6.4)} lines={["Stability fell mainly at high humidity.", "Samples held above 75% RH degraded", "faster than dry-stored samples.", "Temperature had a smaller effect."]} />
      <g opacity={cite}>
        <rect x={222} y={162} width={238} height={76} rx={5} fill={color.back} stroke={color.gold} strokeWidth={0.8} />
        <Cap x={232} y={177}>Source: ST-14, page 22</Cap>
        {range(4).map((i) => (
          <g key={i}>
            {i === 1 && <rect x={230} y={192} width={210 * ease(t, 7.2, 8)} height={11} fill={color.gold} opacity={0.3} />}
            <rect x={232} y={185 + i * 12} width={[196, 208, 170, 130][i]} height={3.5} rx={1.7} fill={i === 1 ? color.text : color.line} />
          </g>
        ))}
      </g>
      <Action x={222} y={264} w={238} label="Add to evidence file" after="Added with citations" show={cite} done={ease(t, 8.4, 8.9)} />
    </>
  );
});

const manufacturing = screen("Line 2 quality inspection", ["Cameras check each part on the line.", "A surface defect is found and located.", "The likely cause is sent to maintenance."], (t) => {
  const found = ease(t, 3.4, 4);
  const cause = ease(t, 6.6, 7.2);
  const trend = range(24).map((i) => `${i ? "L" : "M"}${20 + i * 10.6} ${272 - (i < 15 ? 8 + (i % 3) * 3 : 8 + (i - 14) * 4.6)}`).join("");
  return (
    <>
      <Panel x={8} y={34} w={272} h={166} />
      <Cap x={18} y={49}>Camera 3 · part #4812</Cap>
      <circle cx={144} cy={124} r={62} fill={color.back} stroke={color.soft} strokeWidth={2} />
      <circle cx={144} cy={124} r={22} fill={color.panel} stroke={color.soft} strokeWidth={1.5} />
      {range(6).map((i) => <circle key={i} cx={144 + Math.cos((i * Math.PI) / 3) * 42} cy={124 + Math.sin((i * Math.PI) / 3) * 42} r={6} fill="none" stroke={color.soft} />)}
      <path d="M170 82l6 7-3 5 8 9" fill="none" stroke={color.gold} strokeWidth={1.5} opacity={found} />
      <line x1={20} x2={268} y1={60 + ((t * 80) % 130)} y2={60 + ((t * 80) % 130)} stroke={color.accent} opacity={1 - found} />
      <g opacity={found}>
        <rect x={162} y={76} width={30} height={34} fill="none" stroke={color.gold} strokeWidth={1.2} />
        <Text x={196} y={84} fill={color.gold} bold>Crack 0.93</Text>
      </g>
      <Panel x={286} y={34} w={186} h={166} />
      <Cap x={296} y={49}>Recent parts</Cap>
      {["#4808", "#4809", "#4810", "#4811", "#4812"].map((id, i) => {
        const bad = i === 4;
        const y = 66 + i * 26;
        return (
          <g key={id} opacity={ease(t, 0.3 + i * 0.4, 0.8 + i * 0.4)}>
            <Text x={296} y={y}>{id}</Text>
            <Meter x={332} y={y - 5} w={86} v={bad ? mix(0.2, 0.93, found) : 0.08 + (i % 3) * 0.04} tone={bad && found > 0.5 ? color.gold : color.accent} />
            <Text x={462} y={y} anchor="end" bold fill={bad && found > 0.5 ? color.gold : color.soft}>{bad ? (found > 0.5 ? "Reject" : "…") : "Pass"}</Text>
          </g>
        );
      })}
      <Panel x={8} y={206} w={272} h={86} />
      <Cap x={18} y={221}>Spindle vibration, this shift</Cap>
      <path d={trend} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ease(t, 0.5, 5)} fill="none" stroke={color.accent} strokeWidth={1.8} />
      <line x1={18} x2={270} y1={244} y2={244} stroke={color.gold} strokeDasharray="3 3" strokeWidth={0.7} />
      <Panel x={286} y={206} w={186} h={86} lit={cause} tone={color.gold} />
      <Cap x={296} y={221}>Likely cause</Cap>
      <Typed x={296} y={236} v={ease(t, 6.8, 8.2)} lines={["Tool wear on station 2.", "Vibration rose before defects."]} />
      <Action x={296} y={267} w={166} label="Raise work order" after="Work order raised" show={cause} done={ease(t, 8.6, 9)} />
    </>
  );
});

const energy = screen("Grid operations planner", ["Demand for tomorrow is forecast.", "Planned maintenance clashes with the peak.", "It moves to a safer window."], (t) => {
  const load = [38, 34, 31, 33, 40, 52, 64, 72, 70, 68, 66, 65, 69, 74, 80, 90, 104, 112, 108, 96, 82, 66, 52, 44];
  const x = (i: number) => 24 + i * 18.8;
  const line = load.map((v, i) => `${i ? "L" : "M"}${x(i)} ${170 - v}`).join("");
  const clash = ease(t, 3.4, 4);
  const move = ease(t, 6.6, 8);
  return (
    <>
      <Panel x={8} y={34} w={464} h={152} />
      <Cap x={18} y={49}>Load forecast, next 24 hours (MW)</Cap>
      <line x1={20} x2={460} y1={72} y2={72} stroke={color.gold} strokeDasharray="4 3" strokeWidth={0.8} />
      <Text x={20} y={68} size={7} fill={color.gold}>safe capacity with line 4 offline</Text>
      <clipPath id="load"><rect x={20} y={40} width={445 * ease(t, 0.3, 3)} height={140} /></clipPath>
      <g clipPath="url(#load)">
        <path d={`${line}L${x(23)} 178L${x(0)} 178Z`} fill={color.accent} opacity={0.18} />
        <path d={line} fill="none" stroke={color.accent} strokeWidth={2} />
      </g>
      {[16, 17, 18].map((i) => <circle key={i} cx={x(i)} cy={170 - load[i]} r={3.5} fill={color.gold} opacity={clash * (1 - move)} />)}
      <Panel x={8} y={192} w={300} h={100} />
      <Cap x={18} y={207}>Crew schedule</Cap>
      {["Line 4 repair", "Substation check", "Meter rollout"].map((name, i) => (
        <g key={name}>
          <Text x={18} y={227 + i * 22}>{name}</Text>
          <rect x={100} y={218 + i * 22} width={196} height={12} rx={3} fill={color.back} />
          <rect x={i === 0 ? mix(232, 114, move) : [0, 150, 186][i]} y={218 + i * 22} width={[42, 36, 60][i]} height={12} rx={3} fill={i === 0 && clash > 0.5 && move < 0.5 ? color.gold : color.accent} opacity={i ? 0.5 : 1} />
        </g>
      ))}
      <Text x={100} y={287} size={7} fill={color.soft}>00:00</Text>
      <Text x={296} y={287} size={7} fill={color.soft} anchor="end">24:00</Text>
      <Panel x={314} y={192} w={158} h={100} lit={clash} tone={color.gold} />
      <Cap x={324} y={207}>Recommendation</Cap>
      <g opacity={clash}>
        <Typed x={324} y={223} v={ease(t, 4.2, 6)} lines={["Repair overlaps the", "17:00 peak. Move it", "to 02:00–06:00."]} />
      </g>
      <Action x={324} y={266} w={138} label="Apply change" after="Schedule updated" show={ease(t, 6, 6.5)} done={ease(t, 8.2, 8.6)} />
    </>
  );
});

const healthcare = screen("Care coordination", ["The ward list is watched together.", "One patient's readings start to drift.", "The team gets a summary and next step."], (t) => {
  const warn = ease(t, 3.4, 4);
  const beds = [["Bed 04", "Stable"], ["Bed 07", "Review"], ["Bed 09", "Stable"], ["Bed 12", "Discharge due"], ["Bed 15", "Stable"]];
  const vitals = (name: string, y: number, values: number[], tone: string, i: number) => (
    <g key={name}>
      <Text x={150} y={y}>{name}</Text>
      <path d={values.map((v, j) => `${j ? "L" : "M"}${232 + j * 20} ${y + 6 - v}`).join("")} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ease(t, 0.5 + i * 0.4, 3.8 + i * 0.4)} fill="none" stroke={tone} strokeWidth={1.8} />
      <line x1={150} x2={462} y1={y + 14} y2={y + 14} stroke={color.line} strokeWidth={0.6} />
    </g>
  );
  return (
    <>
      <Panel x={8} y={34} w={128} h={258} />
      <Cap x={18} y={49}>Ward B</Cap>
      {beds.map(([bed, state], i) => {
        const hot = i === 1 ? warn : 0;
        const y = 58 + i * 45;
        return (
          <g key={bed} opacity={ease(t, 0.2 + i * 0.2, 0.7 + i * 0.2)}>
            <Panel x={14} y={y} w={116} h={38} lit={hot} tone={color.gold} />
            <Text x={22} y={y + 16} bold>{bed}</Text>
            <Text x={22} y={y + 29} size={7.5} fill={hot > 0.5 ? color.gold : color.soft}>{i === 1 && hot < 0.5 ? "Stable" : state}</Text>
          </g>
        );
      })}
      <Panel x={142} y={34} w={330} h={132} />
      <Cap x={150} y={49}>Bed 07 · last 12 hours</Cap>
      {vitals("Heart rate", 74, [4, 5, 4, 6, 5, 7, 9, 11, 14, 16, 18, 19], color.gold, 0)}
      {vitals("Oxygen", 108, [14, 14, 13, 14, 13, 12, 11, 9, 8, 6, 5, 4], color.gold, 1)}
      {vitals("Temperature", 142, [6, 7, 6, 7, 6, 7, 7, 8, 7, 8, 8, 9], color.accent, 2)}
      <Panel x={142} y={172} w={330} h={120} lit={warn} />
      <Cap x={154} y={188}>Summary for the care team</Cap>
      <Typed x={154} y={205} gap={14} v={ease(t, 4.4, 7.6)} lines={["Heart rate rising and oxygen falling since 06:00.", "Last review was 9 hours ago.", "Suggested: bedside assessment by the duty nurse."]} />
      <Action x={154} y={262} w={150} label="Notify duty nurse" after="Nurse notified" show={ease(t, 7.6, 8)} done={ease(t, 8.5, 8.9)} />
      <Text x={462} y={273} anchor="end" size={7.5} fill={color.soft}>Clinician makes the decision</Text>
    </>
  );
});

const retail = screen("Demand and stock", ["Sales and signals are read per store.", "One product will run out this week.", "A transfer is suggested before it does."], (t) => {
  const risk = ease(t, 3.4, 4);
  const fix = ease(t, 8.2, 9);
  const cover = [[0.8, 0.7, 0.9, 0.6], [0.6, 0.15, 0.7, 0.95], [0.7, 0.8, 0.5, 0.7], [0.9, 0.6, 0.8, 0.5]];
  return (
    <>
      <Panel x={8} y={34} w={244} h={166} />
      <Cap x={18} y={49}>Stock cover by store</Cap>
      {["North", "Central", "East", "South"].map((s, j) => <Text key={s} x={96 + j * 40} y={66} anchor="middle" size={7.5} fill={color.soft}>{s}</Text>)}
      {["Cold drinks", "Sunscreen", "Snacks", "Umbrellas"].map((product, i) => (
        <g key={product}>
          <Text x={18} y={89 + i * 30}>{product}</Text>
          {cover[i].map((v, j) => {
            const low = i === 1 && j === 1;
            const value = low ? mix(v, 0.7, fix) : v;
            return <rect key={j} x={78 + j * 40} y={73 + i * 30} width={36} height={26} rx={4} fill={low && fix < 0.5 && risk > 0.5 ? color.gold : color.accent} opacity={(low && risk > 0.5 ? 1 : 0.2 + value * 0.7) * ease(t, 0.3 + (i + j) * 0.2, 1 + (i + j) * 0.2)} />;
          })}
        </g>
      ))}
      <Panel x={258} y={34} w={214} h={166} />
      <Cap x={268} y={49}>Sunscreen, Central: units</Cap>
      {range(10).map((i) => {
        const past = i < 6;
        const h = [30, 34, 33, 45, 58, 66, 78, 88, 92, 96][i] * ease(t, 0.5 + i * 0.25, 1.2 + i * 0.25);
        return <rect key={i} x={270 + i * 19.5} y={186 - h} width={13} height={h} rx={2} fill={past ? color.accent : "none"} stroke={color.accent} strokeDasharray={past ? undefined : "3 2"} />;
      })}
      <Text x={462} y={66} anchor="end" size={7.5} fill={color.soft}>dashed = forecast</Text>
      <Panel x={8} y={206} w={464} h={86} lit={risk} tone={color.gold} />
      <Cap x={20} y={222}>Suggested action</Cap>
      <g opacity={risk}>
        <Typed x={20} y={240} gap={14} v={ease(t, 4.4, 7)} lines={["Central runs out of sunscreen in about 3 days. A heatwave is forecast.", "East has surplus. Transfer 120 units on the next delivery."]} />
      </g>
      <Action x={20} y={265} w={150} label="Approve transfer" after="Transfer booked" show={ease(t, 7, 7.5)} done={fix} />
    </>
  );
});

const logistics = screen("Fleet control", ["Every shipment is tracked on one map.", "A road closure will delay a delivery.", "A new route is proposed and sent."], (t) => {
  const block = ease(t, 3.4, 4);
  const reroute = ease(t, 6.6, 7.8);
  const route = "M40 250 L96 208 L150 190 L214 134 L284 76";
  return (
    <>
      <Panel x={8} y={34} w={308} h={258} />
      {range(7).map((i) => <path key={i} d={`M12 ${58 + i * 36}L312 ${40 + i * 36}`} stroke={color.line} strokeWidth={0.6} />)}
      {range(7).map((i) => <path key={i} d={`M${30 + i * 44} 38L${52 + i * 44} 288`} stroke={color.line} strokeWidth={0.6} />)}
      <path d={route} fill="none" stroke={color.accent} strokeWidth={3} opacity={mix(1, 0.25, reroute)} />
      <path d="M96 208 L122 128 L190 80 L284 76" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - reroute} fill="none" stroke={color.gold} strokeWidth={3} />
      <circle r={6} fill={color.text} stroke={color.accent} strokeWidth={3} style={{ offsetPath: `path("${route}")`, offsetDistance: `${ease(t, 0, 5) * 22}%` }} />
      <g opacity={block}>
        <circle cx={182} cy={162} r={10 + 3 * Math.sin(t * 6)} fill={color.gold} opacity={0.3} />
        <path d="M177 157l10 10m0-10l-10 10" stroke={color.gold} strokeWidth={2.5} />
        <Text x={196} y={172} fill={color.gold} bold>Road closed</Text>
      </g>
      <Text x={36} y={270} bold>Depot</Text>
      <circle cx={284} cy={76} r={5} fill={color.gold} />
      <Text x={284} y={64} anchor="middle" bold>Customer</Text>
      <Panel x={322} y={34} w={150} h={122} />
      <Cap x={332} y={49}>Shipments today</Cap>
      {[["TR-18", "On time"], ["TR-22", "At risk"], ["TR-31", "On time"], ["TR-40", "On time"]].map(([id, state], i) => {
        const bad = i === 1 && block > 0.5 && reroute < 0.9;
        return (
          <g key={id}>
            <Text x={332} y={72 + i * 23} bold>{id}</Text>
            <Text x={462} y={72 + i * 23} anchor="end" fill={bad ? color.gold : color.soft}>{i === 1 && !bad ? (reroute > 0.5 ? "Rerouted" : "On time") : state}</Text>
          </g>
        );
      })}
      <Panel x={322} y={162} w={150} h={130} lit={block} tone={color.gold} />
      <Cap x={332} y={177}>TR-22 arrival</Cap>
      <Text x={332} y={200} size={20} bold fill={block > 0.5 && reroute < 0.5 ? color.gold : color.text}>{reroute > 0.5 ? "14:25" : block > 0.5 ? "15:40" : "14:10"}</Text>
      <g opacity={block}>
        <Typed x={332} y={218} v={ease(t, 4.4, 6.4)} lines={["Alternate route saves", "75 minutes."]} />
      </g>
      <Action x={332} y={262} w={130} label="Send to driver" after="Driver updated" show={ease(t, 6.4, 6.8)} done={ease(t, 8.3, 8.7)} />
    </>
  );
});

const telecom = screen("Network operations", ["Signals stream in from every site.", "A fault is traced back to one node.", "Teams see who is affected first."], (t) => {
  const fault = ease(t, 3.2, 3.8);
  const trace = ease(t, 3.8, 5.8);
  const nodes = [[160, 62], [80, 114], [160, 120], [244, 114], [40, 176], [104, 180], [170, 180], [226, 176], [286, 176]];
  const edges = [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [2, 6], [3, 7], [3, 8]];
  const down = [3, 7, 8];
  return (
    <>
      <Panel x={8} y={34} w={316} h={170} />
      <Cap x={18} y={49}>Topology</Cap>
      {edges.map(([a, b]) => {
        const hit = down.includes(a) || (a === 0 && b === 3);
        return <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={hit && trace > 0.4 ? color.gold : color.line} strokeWidth={1.4} />;
      })}
      {nodes.map(([x, y], i) => {
        const hit = i === 3 ? fault : down.includes(i) ? trace : 0;
        return (
          <g key={i}>
            {i === 3 && <circle cx={x} cy={y} r={9 + ((t * 14) % 14)} fill="none" stroke={color.gold} opacity={fault * (1 - ((t * 14) % 14) / 14)} />}
            <circle cx={x} cy={y} r={i ? 8 : 11} fill={hit > 0.5 ? color.gold : color.back} stroke={hit > 0.5 ? color.gold : color.accent} strokeWidth={1.8} />
          </g>
        );
      })}
      <Text x={258} y={104} fill={color.gold} bold opacity={fault}>Node E-03</Text>
      <Panel x={330} y={34} w={142} h={170} lit={trace} tone={color.gold} />
      <Cap x={340} y={49}>Impact</Cap>
      <Text x={340} y={84} size={24} bold fill={color.gold}>{Math.round(2140 * trace).toLocaleString("en-US")}</Text>
      <Text x={340} y={98} fill={color.soft}>customers affected</Text>
      {[["Hospital link", 0.9], ["Business park", 0.7], ["Residential", 0.45]].map(([name, v], i) => (
        <g key={name} opacity={ease(t, 5 + i * 0.4, 5.6 + i * 0.4)}>
          <Text x={340} y={124 + i * 26}>{name}</Text>
          <Meter x={340} y={130 + i * 26} w={122} v={v as number} tone={i ? color.accent : color.gold} />
        </g>
      ))}
      <Panel x={8} y={210} w={464} h={82} />
      <Cap x={18} y={225}>Packet loss, site E</Cap>
      <path d={range(44).map((i) => `${i ? "L" : "M"}${20 + i * 5} ${278 - (i < 28 ? 4 + (i % 4) * 2 : 30 + (i % 3) * 5)}`).join("")} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ease(t, 0.3, 3.8)} fill="none" stroke={color.accent} strokeWidth={1.6} />
      <Typed x={254} y={240} v={ease(t, 6.6, 8)} lines={["Probable cause: power unit fault.", "Priority 1: restore hospital link."]} />
      <Action x={254} y={265} w={208} label="Dispatch field team" after="Team dispatched" show={ease(t, 7.8, 8.2)} done={ease(t, 8.6, 9)} />
    </>
  );
});

const automotive = screen("Vehicle lifecycle", ["Vehicles report faults from the road.", "A pattern links them to one batch.", "The factory acts before it spreads."], (t) => {
  const link = ease(t, 3.4, 5.4);
  const act = ease(t, 6.6, 7.2);
  return (
    <>
      <Panel x={8} y={34} w={146} h={198} />
      <Cap x={18} y={49}>Fault reports</Cap>
      {range(6).map((i) => (
        <g key={i} opacity={ease(t, 0.3 + i * 0.4, 0.8 + i * 0.4)}>
          <Text x={18} y={70 + i * 29} bold>{`VH-${2041 + i * 17}`}</Text>
          <Text x={18} y={81 + i * 29} size={7.5} fill={color.soft}>Brake sensor warning</Text>
          <circle cx={142} cy={72 + i * 29} r={3} fill={color.gold} />
        </g>
      ))}
      <Panel x={160} y={34} w={312} h={198} />
      <Cap x={170} y={49}>Traced to production</Cap>
      {range(6).map((i) => (
        <path key={i} d={`M170 ${72 + i * 29}C230 ${72 + i * 29} 230 ${i === 4 ? 90 : 140} 292 ${i === 4 ? 90 : 140}`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - link} fill="none" stroke={i === 4 ? color.line : color.gold} strokeWidth={1.2} />
      ))}
      {["B-11", "B-12", "B-13"].map((batch, i) => {
        const y = [74, 124, 188][i];
        const hot = i === 1 ? link : 0;
        return (
          <g key={batch}>
            <Panel x={292} y={y} w={66} h={32} lit={hot} tone={color.gold} />
            <Text x={325} y={y + 20} anchor="middle" bold>{`Batch ${batch}`}</Text>
          </g>
        );
      })}
      <g opacity={ease(t, 5.4, 6)}>
        <path d="M358 140H384" stroke={color.gold} strokeWidth={1.2} />
        <Panel x={384} y={118} w={80} h={46} />
        <Text x={424} y={137} anchor="middle" bold>Supplier lot</Text>
        <Text x={424} y={152} anchor="middle" fill={color.gold}>5 of 6 faults</Text>
      </g>
      <Panel x={8} y={238} w={464} h={54} lit={act} />
      <Typed x={20} y={260} gap={14} v={ease(t, 6.8, 8.4)} lines={["Hold remaining parts from this lot.", "Inspect 38 vehicles built from batch B-12."]} />
      <Action x={316} y={256} w={144} label="Open quality action" after="Action opened" show={act} done={ease(t, 8.6, 9)} />
    </>
  );
});

/** Same order as industries.items. */
export const industryScreens = [pharma, manufacturing, financeScreen, energy, healthcare, retail, logistics, telecom, automotive];
