import { color, ease, mix, type Scene } from "./kit";

/** All names and figures are invented for illustration. */
const rows = [
  { time: "09:14:02", payee: "Northwind Supplies", amount: "4,200" },
  { time: "09:14:19", payee: "City Utilities", amount: "1,180" },
  { time: "09:14:47", payee: "Payroll batch 12", amount: "36,540" },
  { time: "09:15:03", payee: "Harbour Trading Co", amount: "98,000" },
  { time: "09:15:21", payee: "Office Lease", amount: "7,900" },
  { time: "09:15:40", payee: "Metro Couriers", amount: "310" },
  { time: "09:15:58", payee: "Cloud Hosting", amount: "2,450" },
];
const flagged = 3;
const reasons = [
  { text: "First payment to this payee", weight: 0.86 },
  { text: "Amount 21× the usual size", weight: 0.72 },
  { text: "Outside normal payment hours", weight: 0.44 },
];
const summary = ["New payee and unusual amount.", "Confirm the invoice with the", "account owner before release."];
/** Daily payment volume, ending in the spike. */
const volume = [12, 15, 11, 18, 14, 16, 13, 19, 15, 17, 14, 16, 12, 18, 15, 13, 17, 52, 16, 14];

function Text({ x, y, children, size = 8.5, fill = color.text, anchor = "start", weight = 500, opacity = 1 }: { x: number; y: number; children: React.ReactNode; size?: number; fill?: string; anchor?: "start" | "middle" | "end"; weight?: number; opacity?: number }) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} fontWeight={weight} opacity={opacity}>
      {children}
    </text>
  );
}

const Panel = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => <rect x={x} y={y} width={w} height={h} rx={6} fill={color.panel} stroke={color.line} strokeWidth={0.8} />;

/** A payment monitoring screen: one transaction is flagged, explained and sent to an analyst. */
export const financeScreen: Scene = {
  story: ["Payments are scored as they arrive.", "One is flagged, with the reasons why.", "An analyst gets a summary and decides."],
  draw: (t) => {
    const spot = ease(t, 3, 3.6);
    const score = 0.91 * ease(t, 3.6, 5);
    const typed = Math.floor(ease(t, 6.6, 8.4) * summary.join("").length);
    const sent = ease(t, 8.6, 9);
    return (
      <>
        {/* Window bar */}
        <Panel x={8} y={6} w={464} h={22} />
        <circle cx={20} cy={17} r={3} fill={color.accent} opacity={0.6 + 0.4 * Math.sin(t * 5)} />
        <Text x={28} y={20} weight={700}>Payment monitoring</Text>
        <Text x={462} y={20} anchor="end" size={7.5} fill={color.soft}>Illustrative data</Text>

        {/* Transaction feed */}
        <Panel x={8} y={34} w={270} h={170} />
        <Text x={18} y={49} size={7.5} fill={color.soft}>TIME</Text>
        <Text x={68} y={49} size={7.5} fill={color.soft}>PAYEE</Text>
        <Text x={222} y={49} size={7.5} fill={color.soft} anchor="end">AMOUNT</Text>
        <Text x={268} y={49} size={7.5} fill={color.soft} anchor="end">STATUS</Text>
        {rows.map((row, i) => {
          const v = ease(t, 0.3 + i * 0.32, 0.8 + i * 0.32);
          const hit = i === flagged ? spot : 0;
          const y = 55 + i * 21;
          return (
            <g key={row.time} opacity={v * (i === flagged ? 1 : mix(1, 0.4, spot))} transform={`translate(0 ${(1 - v) * 8})`}>
              <rect x={12} y={y} width={262} height={18} rx={4} fill={color.gold} opacity={hit * 0.18} />
              <rect x={12} y={y} width={2} height={18} fill={color.gold} opacity={hit} />
              <Text x={18} y={y + 12} fill={color.soft}>{row.time}</Text>
              <Text x={68} y={y + 12}>{row.payee}</Text>
              <Text x={222} y={y + 12} anchor="end" weight={600}>{row.amount}</Text>
              <Text x={268} y={y + 12} anchor="end" fill={hit > 0.5 ? color.gold : color.soft} weight={hit > 0.5 ? 700 : 500}>
                {hit > 0.5 ? "Review" : "Cleared"}
              </Text>
            </g>
          );
        })}

        {/* Case review */}
        <Panel x={284} y={34} w={188} h={170} />
        <Text x={294} y={49} size={7.5} fill={color.soft}>RISK SCORE</Text>
        {spot === 0 ? (
          <Text x={378} y={122} anchor="middle" fill={color.soft}>Watching the feed…</Text>
        ) : (
          <g opacity={spot}>
            <Text x={294} y={75} size={24} weight={700} fill={color.gold}>{score.toFixed(2)}</Text>
            <rect x={354} y={64} width={108} height={5} rx={2.5} fill={color.line} />
            <rect x={354} y={64} width={108 * score} height={5} rx={2.5} fill={color.gold} />
            <Text x={294} y={96} size={7.5} fill={color.soft}>WHY IT WAS FLAGGED</Text>
            {reasons.map((reason, i) => {
              const v = ease(t, 4.4 + i * 0.55, 5.2 + i * 0.55);
              const y = 112 + i * 28;
              return (
                <g key={reason.text} opacity={v}>
                  <Text x={294} y={y}>{reason.text}</Text>
                  <rect x={294} y={y + 6} width={168} height={3} rx={1.5} fill={color.line} />
                  <rect x={294} y={y + 6} width={168 * reason.weight * v} height={3} rx={1.5} fill={color.accent} />
                </g>
              );
            })}
          </g>
        )}

        {/* Volume chart */}
        <Panel x={8} y={210} w={270} h={82} />
        <Text x={18} y={224} size={7.5} fill={color.soft}>PAYMENT VALUE, LAST 20 DAYS</Text>
        <line x1={18} x2={268} y1={258} y2={258} stroke={color.soft} strokeWidth={0.6} strokeDasharray="3 3" />
        <Text x={268} y={224} size={7} anchor="end" fill={color.soft}>dashed = usual limit</Text>
        {volume.map((value, i) => {
          const h = value * 1.15 * ease(t, 0.4 + i * 0.08, 1.2 + i * 0.08);
          return <rect key={i} x={19 + i * 12.5} y={284 - h} width={8} height={h} rx={1.5} fill={value > 40 && spot > 0.5 ? color.gold : color.accent} opacity={value > 40 ? 1 : 0.55} />;
        })}

        {/* AI summary */}
        <Panel x={284} y={210} w={188} h={82} />
        <Text x={294} y={224} size={7.5} fill={color.soft}>AI SUMMARY</Text>
        {summary.map((line, i) => {
          const before = summary.slice(0, i).join("").length;
          return <Text key={line} x={294} y={239 + i * 11}>{line.slice(0, Math.max(0, typed - before))}</Text>;
        })}
        <g opacity={ease(t, 8.4, 8.8)}>
          <rect x={294} y={270} width={168} height={16} rx={4} fill={sent > 0.5 ? color.accent : "none"} stroke={color.accent} />
          <Text x={378} y={281} anchor="middle" weight={700} fill={sent > 0.5 ? color.back : color.text}>
            {sent > 0.5 ? "Sent to analyst" : "Send to analyst"}
          </Text>
        </g>

        <rect x={12} y={55 + ((t * 70) % 147)} width={262} height={1} fill={color.accent} opacity={0.5 * (1 - spot)} />
      </>
    );
  },
};
