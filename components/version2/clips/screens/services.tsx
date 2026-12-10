// Screens for "What we offer", the approach steps and the "how we work" cards.
import { Action, Cap, color, ease, Meter, mix, Panel, range, screen, Text, Typed } from "./parts";

const platform = screen("Your platform", ["Your systems are connected.", "Models work on the data together.", "Teams use one product built for them."], (t) => {
  const model = ease(t, 3.4, 4.2);
  const app = ease(t, 6.4, 7.2);
  return (
    <>
      {["ERP records", "Documents", "Sensor feeds", "Spreadsheets"].map((name, i) => {
        const y = 40 + i * 63;
        return (
          <g key={name} opacity={ease(t, 0.3 + i * 0.35, 0.9 + i * 0.35)}>
            <Panel x={8} y={y} w={96} h={52} />
            <Text x={18} y={y + 22} bold>{name}</Text>
            <Meter x={18} y={y + 34} w={76} v={ease(t, 1 + i * 0.35, 3 + i * 0.2)} />
            <path d={`M104 ${y + 26}C130 ${y + 26} 124 165 150 165`} fill="none" stroke={color.accent} strokeDasharray="4 5" strokeDashoffset={-t * 22} />
          </g>
        );
      })}
      <Panel x={150} y={100} w={92} h={130} lit={model} />
      <Cap x={196} y={118} anchor="middle">Model layer</Cap>
      {["Extract", "Predict", "Explain"].map((step, i) => {
        const on = model * (Math.floor(t * 2) % 3 === i ? 1 : 0.35);
        return (
          <g key={step}>
            <rect x={160} y={130 + i * 31} width={72} height={23} rx={4} fill={color.accent} opacity={0.12 + on * 0.35} />
            <Text x={196} y={145 + i * 31} anchor="middle" bold>{step}</Text>
          </g>
        );
      })}
      <path d="M242 165H262" stroke={color.accent} strokeDasharray="4 5" strokeDashoffset={-t * 22} />
      <Panel x={262} y={40} w={210} h={241} lit={app} />
      <g opacity={mix(0.15, 1, app)}>
        <Cap x={274} y={57}>Operations workspace</Cap>
        {[["Open items", "24"], ["At risk", "3"], ["Resolved", "91"]].map(([name, value], i) => (
          <g key={name}>
            <rect x={274 + i * 64} y={66} width={58} height={40} rx={5} fill={color.back} />
            <Text x={282 + i * 64} y={85} size={14} bold fill={i === 1 ? color.gold : color.text}>{value}</Text>
            <Text x={282 + i * 64} y={99} size={7} fill={color.soft}>{name}</Text>
          </g>
        ))}
        {range(12).map((i) => {
          const h = (22 + 34 * Math.abs(Math.sin(i * 0.8 + 1))) * ease(t, 6.8 + i * 0.08, 7.6 + i * 0.08);
          return <rect key={i} x={275 + i * 15.6} y={178 - h} width={10} height={h} rx={2} fill={color.accent} />;
        })}
        {["Review supplier delay", "Approve price change", "Check quality alert"].map((task, i) => (
          <g key={task}>
            <circle cx={279} cy={200 + i * 20} r={3} fill={i ? color.accent : color.gold} />
            <Text x={290} y={203 + i * 20}>{task}</Text>
          </g>
        ))}
        <Action x={274} y={256} w={186} label="Ask the assistant" after="3 actions suggested" show={app} done={ease(t, 8.6, 9)} />
      </g>
    </>
  );
});

const partnership = screen("Shared delivery plan", ["We shape the problem with you.", "Work ships in focused stages.", "It reaches production with your team."], (t) => {
  const now = ease(t, 0.5, 8.6);
  const stages = [["Discovery", 0, 0.24], ["Prototype", 0.18, 0.46], ["Build and test", 0.4, 0.82], ["Rollout", 0.76, 1]] as const;
  const x = (v: number) => 116 + v * 340;
  return (
    <>
      <Panel x={8} y={34} w={464} h={154} />
      <Cap x={18} y={50}>Roadmap</Cap>
      {stages.map(([name, from, to], i) => {
        const y = 62 + i * 29;
        const done = Math.min(1, Math.max(0, (now - from) / (to - from)));
        return (
          <g key={name}>
            <Text x={18} y={y + 13} bold>{name}</Text>
            <rect x={x(from)} y={y} width={x(to) - x(from)} height={19} rx={4} fill={color.back} stroke={color.line} />
            <rect x={x(from)} y={y} width={Math.max(0.1, (x(to) - x(from)) * done)} height={19} rx={4} fill={color.accent} opacity={0.75} />
            {done === 1 && <circle cx={x(to)} cy={y + 9.5} r={5} fill={color.gold} />}
          </g>
        );
      })}
      <line x1={x(now)} x2={x(now)} y1={56} y2={182} stroke={color.gold} strokeWidth={1.2} />
      <Panel x={8} y={194} w={228} h={98} />
      <Cap x={18} y={210}>Decisions made together</Cap>
      {["Success measure agreed", "First use case chosen", "Release approved"].map((item, i) => {
        const v = ease(now, 0.18 + i * 0.3, 0.26 + i * 0.3);
        return (
          <g key={item}>
            <rect x={18} y={220 + i * 22} width={11} height={11} rx={2.5} fill={v > 0.5 ? color.accent : "none"} stroke={color.accent} />
            {v > 0.5 && <path d={`M20.5 ${226 + i * 22}l2.5 2.5 4-5`} fill="none" stroke={color.back} strokeWidth={1.5} />}
            <Text x={36} y={229 + i * 22}>{item}</Text>
          </g>
        );
      })}
      <Panel x={242} y={194} w={230} h={98} />
      <Cap x={252} y={210}>Weekly update</Cap>
      <Typed x={252} y={229} gap={14} v={ease(t, 3.4, 7.5)} lines={["Prototype tested with real records.", "Next: connect the order system.", "One decision needed from your team."]} />
      <Text x={252} y={281} bold fill={color.gold} opacity={ease(t, 8.6, 9)}>Live in production</Text>
    </>
  );
});

const embed = screen("Your sprint board", ["Your team has more work than hands.", "Our engineers join your sprint.", "Cards move and code gets merged."], (t) => {
  const join = ease(t, 3.4, 4.4);
  const flow = ease(t, 4.8, 9);
  const cards = ["Data pipeline", "Search API", "Review screen", "Model evaluation", "Access control"];
  return (
    <>
      {["To do", "In progress", "Merged"].map((name, i) => (
        <g key={name}>
          <Panel x={8 + i * 106} y={34} w={100} h={258} />
          <Cap x={16 + i * 106} y={50}>{name}</Cap>
        </g>
      ))}
      {cards.map((card, i) => {
        const step = ease(flow, i * 0.13, i * 0.13 + 0.2) + ease(flow, i * 0.13 + 0.28, i * 0.13 + 0.48);
        const x = 14 + step * 106;
        const y = 58 + i * 45;
        const ours = i % 2 === 0;
        return (
          <g key={card}>
            <rect x={x} y={y} width={88} height={38} rx={5} fill={color.back} stroke={step > 1.9 ? color.accent : color.line} />
            <Text x={x + 7} y={y + 15} size={8} bold>{card}</Text>
            <circle cx={x + 12} cy={y + 27} r={5.5} fill={ours ? color.gold : color.soft} opacity={ours ? join : 1} />
            <Text x={x + 22} y={y + 30} size={7} fill={color.soft} opacity={ours ? join : 1}>{ours ? "ArdbergAI" : "Your team"}</Text>
          </g>
        );
      })}
      <Panel x={326} y={34} w={146} h={126} />
      <Cap x={336} y={50}>Team</Cap>
      {["Your lead", "Your developer", "AI engineer", "Data engineer", "Full-stack engineer"].map((role, i) => {
        const ours = i > 1;
        const v = ours ? ease(t, 3.4 + (i - 2) * 0.4, 4 + (i - 2) * 0.4) : 1;
        return (
          <g key={role} opacity={v} transform={`translate(${(1 - v) * 16} 0)`}>
            <circle cx={342} cy={66 + i * 20} r={5} fill={ours ? color.gold : color.soft} />
            <Text x={353} y={69 + i * 20}>{role}</Text>
          </g>
        );
      })}
      <Panel x={326} y={166} w={146} h={126} />
      <Cap x={336} y={182}>Latest commits</Cap>
      {["add ingest job", "tune retrieval", "test edge cases", "write handover"].map((message, i) => (
        <g key={message} opacity={ease(t, 5.6 + i * 0.7, 6 + i * 0.7)}>
          <circle cx={340} cy={200 + i * 24} r={3} fill={color.accent} />
          <Text x={350} y={203 + i * 24}>{message}</Text>
        </g>
      ))}
    </>
  );
});

const understand = screen("Discovery map", ["We list where your information lives.", "Gaps and owners become visible.", "The problem is stated plainly."], (t) => {
  const gap = ease(t, 3.4, 4.2);
  const systems = [["ERP", 24, 48], ["Shared drive", 200, 42], ["CRM", 372, 54], ["Email", 40, 144], ["Lab system", 356, 140]] as const;
  return (
    <>
      <Panel x={8} y={34} w={464} h={166} />
      {systems.map(([name, x, y], i) => {
        const broken = i === 1 || i === 3;
        return (
          <g key={name} opacity={ease(t, 0.3 + i * 0.35, 0.9 + i * 0.35)}>
            <path data-discovery-link={i} d={`M240 140L${x + 40} ${y + 17}`} pathLength={1} stroke={broken && gap > 0.5 ? color.gold : color.accent} strokeWidth={1.6} strokeDasharray="1 1" strokeDashoffset={1 - ease(t, 1.2 + i * 0.5, 6.5 + i * 0.5)} />
            <circle cx={mix(240, x + 40, ease(t, 1.2 + i * 0.5, 6.5 + i * 0.5))} cy={mix(140, y + 17, ease(t, 1.2 + i * 0.5, 6.5 + i * 0.5))} r={2.5} fill={color.accent} opacity={t > 1.2 + i * 0.5 ? 1 : 0} />
            <Panel x={x} y={y} w={80} h={34} lit={broken ? gap : 0} tone={color.gold} />
            <Text x={x + 40} y={y + 21} anchor="middle" bold>{name}</Text>
          </g>
        );
      })}
      <circle cx={240} cy={140} r={30} fill={color.back} stroke={color.accent} strokeWidth={1.5} />
      <Text x={240} y={137} anchor="middle" bold>Your</Text>
      <Text x={240} y={149} anchor="middle" bold>process</Text>
      <g opacity={gap}>
        <Text x={240} y={94} anchor="middle" fill={color.gold}>no clear owner</Text>
        <Text x={142} y={184} anchor="middle" fill={color.gold}>manual copy</Text>
      </g>
      <Panel x={8} y={206} w={464} h={86} lit={ease(t, 6.4, 7)} />
      <Cap x={20} y={222}>Problem statement</Cap>
      <Typed x={20} y={241} gap={15} v={ease(t, 6.6, 8.6)} lines={["Reports take days because two sources are copied by hand.", "Success: the same report, with sources, in under an hour."]} />
      <Text x={20} y={281} size={7.5} fill={color.soft}>Example only</Text>
    </>
  );
});

const match = screen("Use case selection", ["Ideas are compared side by side.", "Value and effort decide the order.", "One focused first release is chosen."], (t) => {
  const pick = ease(t, 6.4, 7.2);
  const ideas = [["A", "Document search", 70, 74], ["B", "Demand forecast", 76, 34], ["C", "Auto reports", 34, 62], ["D", "Chat assistant", 60, 48]] as const;
  const x = (effort: number) => 36 + (100 - effort) * 2.3;
  return (
    <>
      <Panel x={8} y={34} w={274} h={258} />
      <Cap x={18} y={50}>Value against effort</Cap>
      <path d="M36 62V268H270" fill="none" stroke={color.soft} />
      <path d="M153 62V268M36 165H270" stroke={color.line} strokeDasharray="3 3" />
      <Text x={270} y={282} anchor="end" size={7.5} fill={color.soft}>easier to deliver →</Text>
      <Text x={22} y={70} size={7.5} fill={color.soft} anchor="middle">↑</Text>
      {ideas.map(([id, , value, effort], i) => {
        const v = ease(t, 1 + i * 0.35, 6.5 + i * 0.5);
        const cx = mix(153, x(effort), v);
        const cy = mix(165, 268 - value * 2.4, v);
        const win = i === 1 ? pick : 0;
        return (
          <g key={id} opacity={v * (i === 1 ? 1 : mix(1, 0.4, pick))}>
            <circle cx={cx} cy={cy} r={11 + win * 7} fill={win > 0.5 ? color.gold : color.accent} />
            <Text x={cx} y={cy + 3} anchor="middle" bold fill={color.back}>{id}</Text>
          </g>
        );
      })}
      <Panel x={288} y={34} w={184} h={146} />
      <Cap x={298} y={50}>Candidates</Cap>
      {ideas.map(([id, name, value], i) => (
        <g key={id}>
          <Text x={298} y={71 + i * 28} bold={i === 1 && pick > 0.5}>{`${id}  ${name}`}</Text>
          <Meter x={298} y={78 + i * 28} w={164} v={(value / 100) * ease(t, 1.2 + i * 0.4, 7.2 + i * 0.5)} tone={i === 1 && pick > 0.5 ? color.gold : color.accent} />
        </g>
      ))}
      <Panel x={288} y={186} w={184} h={106} lit={pick} tone={color.gold} />
      <Cap x={298} y={202}>First release</Cap>
      <g opacity={pick}>
        <Typed x={298} y={219} v={ease(t, 7, 8.6)} lines={["B: Demand forecast", "Needs: sales and stock data", "Check: error against last year"]} />
      </g>
      <Action x={298} y={266} w={164} label="Confirm scope" after="Scope confirmed" show={pick} done={ease(t, 8.7, 9)} />
    </>
  );
});

const connect = screen("Deployment", ["The build is tested end to end.", "It connects to the tools you use.", "Your team starts working in it."], (t) => {
  const live = ease(t, 6.6, 7.4);
  return (
    <>
      <Panel x={8} y={34} w={200} h={150} />
      <Cap x={18} y={50}>Release checks</Cap>
      {["Data connections", "Answer quality tests", "Access control", "Load test", "Monitoring set up"].map((check, i) => {
        const done = ease(t, 1 + i * 0.4, 6.6 + i * 0.55);
        return (
          <g key={check}>
            <Text x={18} y={72 + i * 24}>{check}</Text>
            <Text x={198} y={72 + i * 24} anchor="end" bold fill={done > 0.9 ? color.gold : color.soft}>{done > 0.9 ? "Passed" : "Running"}</Text>
            <Meter x={18} y={78 + i * 24} w={180} v={done} />
          </g>
        );
      })}
      <Panel x={214} y={34} w={258} h={150} />
      <Cap x={224} y={50}>Connected tools</Cap>
      {["Email", "CRM", "Database", "Single sign-on"].map((tool, i) => {
        const y = 62 + i * 30;
        const v = ease(t, 1.8 + i * 0.5, 7.2 + i * 0.5);
        return (
          <g key={tool}>
            <Panel x={224} y={y} w={90} h={23} lit={v} />
            <Text x={269} y={y + 15} anchor="middle">{tool}</Text>
            <path d={`M314 ${y + 11}C350 ${y + 11} 350 117 384 117`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - v} fill="none" stroke={color.accent} />
          </g>
        );
      })}
      <circle cx={424} cy={117} r={38} fill={color.accent} opacity={0.15 + 0.1 * Math.sin(t * 3)} />
      <Text x={424} y={120} anchor="middle" bold>Your system</Text>
      <Panel x={8} y={190} w={464} h={102} lit={live} />
      <Cap x={20} y={206}>Usage after launch</Cap>
      <path d={range(30).map((i) => `${i ? "L" : "M"}${22 + i * 10} ${280 - i * i * 0.065 - (i % 3) * 3}`).join("")} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ease(t, 3, 8.8)} fill="none" stroke={color.accent} strokeWidth={2} />
      <circle cx={350} cy={226} r={4} fill={color.gold} opacity={live} />
      <Text x={360} y={229} bold opacity={live}>Live</Text>
      <Text x={350} y={248} fill={color.soft} opacity={live}>Your team is using it</Text>
    </>
  );
});

const evidence = screen("Answer with evidence", ["An answer is drafted.", "Each sentence is tied to a source.", "A reviewer checks and approves it."], (t) => {
  const lines = ["The change was approved on 4 March.", "Testing covered all three sites.", "One deviation is still open."];
  const sources = ["Change log, entry 18", "Test report, p. 12", "Review notes, p. 3"];
  const done = ease(t, 8.2, 8.7);
  return (
    <>
      <Panel x={8} y={34} w={250} h={220} />
      <Cap x={20} y={50}>Draft answer</Cap>
      <Panel x={300} y={34} w={172} h={220} />
      <Cap x={310} y={50}>Sources</Cap>
      {lines.map((line, i) => {
        const y = 82 + i * 62;
        const link = ease(t, 3.4 + i * 0.8, 4.2 + i * 0.8);
        return (
          <g key={line}>
            <rect x={16} y={y - 14} width={234 * link} height={22} rx={4} fill={color.gold} opacity={0.18} />
            <Typed x={20} y={y} lines={[line]} v={ease(t, 0.4 + i * 0.9, 1.3 + i * 0.9)} />
            <path d={`M250 ${y - 3}H308`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - link} stroke={color.gold} strokeWidth={1.4} />
            <g opacity={mix(0.25, 1, link)}>
              <Panel x={308} y={y - 22} w={156} h={44} lit={link} tone={color.gold} />
              <Text x={316} y={y - 6} bold>{sources[i]}</Text>
              <rect x={316} y={y + 2} width={136} height={3} rx={1.5} fill={color.line} />
              <rect x={316} y={y + 10} width={96} height={3} rx={1.5} fill={color.line} />
            </g>
          </g>
        );
      })}
      <Action x={8} y={266} w={464} label="Reviewer: approve answer" after="Approved by reviewer" show={ease(t, 6.4, 7)} done={done} />
    </>
  );
});

const production = screen("System health", ["The system runs every day.", "A slowdown is noticed early.", "It is fixed before users feel it."], (t) => {
  const alert = ease(t, 3.4, 4);
  const fixed = ease(t, 7, 7.8);
  const latency = range(40).map((i) => `${i ? "L" : "M"}${20 + i * 11.2} ${150 - (i > 16 && i < 28 ? (i - 16) * (i < 23 ? 9 : 4) : 8 + (i % 4) * 3)}`).join("");
  return (
    <>
      {[["Requests today", "18,204"], ["Response time", alert > 0.5 && fixed < 0.5 ? "2.4 s" : "0.6 s"], ["Errors", "0.02%"]].map(([name, value], i) => (
        <g key={name}>
          <Panel x={8 + i * 156} y={34} w={152} h={46} lit={i === 1 ? alert * (1 - fixed) : 0} tone={color.gold} />
          <Cap x={18 + i * 156} y={49}>{name}</Cap>
          <Text x={18 + i * 156} y={70} size={16} bold>{value}</Text>
        </g>
      ))}
      <Panel x={8} y={86} w={464} h={80} />
      <Cap x={18} y={101}>Response time, live</Cap>
      <line x1={18} x2={460} y1={112} y2={112} stroke={color.gold} strokeDasharray="3 3" strokeWidth={0.7} />
      <path d={latency} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ease(t, 0.3, 8.4)} fill="none" stroke={color.accent} strokeWidth={1.8} />
      <Panel x={8} y={172} w={464} h={120} />
      <Cap x={18} y={188}>Event log</Cap>
      {[[0.8, "09:00", "Scheduled data refresh completed"], [3.6, "11:42", "Alert: response time above limit"], [5.2, "11:43", "Cause found: queue backlog"], [6.8, "11:45", "Extra worker started"], [8.2, "11:47", "Back to normal. Team informed."]].map(([at, time, message], i) => (
        <g key={time} opacity={ease(t, at as number, (at as number) + 0.4)}>
          <Text x={18} y={207 + i * 19} fill={color.soft}>{time}</Text>
          <Text x={60} y={207 + i * 19} fill={i === 1 ? color.gold : color.text} bold={i === 1}>{message}</Text>
        </g>
      ))}
    </>
  );
});

const together = screen("Shared workspace", ["Your experts explain the problem.", "Our engineers turn it into software.", "Both sides review the result."], (t) => {
  const notes = [["Your expert", "Late batches are only seen next day."], ["Our engineer", "We can score each batch as it closes."], ["Your expert", "Show the reason, not only the score."], ["Our engineer", "Added. Please check the new view."]];
  const built = ease(t, 4, 6);
  const ok = ease(t, 8.2, 8.8);
  return (
    <>
      <Panel x={8} y={34} w={242} h={258} />
      <Cap x={18} y={50}>Working session</Cap>
      {notes.map(([who, text], i) => {
        const v = ease(t, 0.4 + i * 1.7, 1 + i * 1.7);
        const ours = i % 2 === 1;
        const y = 60 + i * 56;
        return (
          <g key={text} opacity={v} transform={`translate(0 ${(1 - v) * 10})`}>
            <rect x={ours ? 40 : 16} y={y} width={202} height={46} rx={7} fill={ours ? color.accent : color.back} fillOpacity={ours ? 0.22 : 1} stroke={color.line} />
            <Text x={ours ? 50 : 26} y={y + 17} size={7.5} bold fill={ours ? color.text : color.gold}>{who}</Text>
            <Text x={ours ? 50 : 26} y={y + 33}>{text}</Text>
          </g>
        );
      })}
      <Panel x={256} y={34} w={216} h={258} lit={ok} />
      <Cap x={266} y={50}>Batch review view</Cap>
      {["Batch 41", "Batch 42", "Batch 43", "Batch 44"].map((batch, i) => (
        <g key={batch} opacity={ease(built, i * 0.18, i * 0.18 + 0.3)}>
          <Text x={266} y={76 + i * 34} bold>{batch}</Text>
          <Meter x={318} y={70 + i * 34} w={142} v={[0.2, 0.84, 0.3, 0.15][i]} tone={i === 1 ? color.gold : color.accent} />
        </g>
      ))}
      <g opacity={ease(t, 6, 6.6)}>
        <rect x={266} y={206} width={196} height={44} rx={5} fill={color.back} stroke={color.gold} strokeWidth={0.8} />
        <Text x={274} y={223} bold>Batch 42: why flagged</Text>
        <Text x={274} y={239} fill={color.soft}>Temperature held low for 18 minutes</Text>
      </g>
      <Action x={266} y={264} w={196} label="Approve release" after="Approved together" show={ease(t, 7.4, 8)} done={ok} />
    </>
  );
});

/** Same order as offer.items, approach.steps and the "how we work" cards. */
export const offerScreens = [platform, partnership, embed];
export const approachScreens = [understand, match, connect];
export const aboutScreens = [evidence, production, together];
