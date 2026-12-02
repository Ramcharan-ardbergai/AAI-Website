// Building blocks for the product screens. All names and figures shown are invented.
import { color, ease, type Scene } from "../kit";

export { color, ease };
export const mix = (a: number, b: number, v: number) => a + (b - a) * v;
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export function Text({ x, y, children, size = 8.5, fill = color.text, anchor = "start", bold, opacity = 1 }: { x: number; y: number; children: React.ReactNode; size?: number; fill?: string; anchor?: "start" | "middle" | "end"; bold?: boolean; opacity?: number }) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} fontWeight={bold ? 700 : 500} opacity={opacity}>
      {children}
    </text>
  );
}

/** A small heading inside a panel. */
export const Cap = ({ x, y, children, anchor }: { x: number; y: number; children: string; anchor?: "end" | "middle" }) => (
  <Text x={x} y={y} size={7} fill={color.soft} anchor={anchor} bold>{children.toUpperCase()}</Text>
);

export const Panel = ({ x, y, w, h, lit = 0, tone = color.accent }: { x: number; y: number; w: number; h: number; lit?: number; tone?: string }) => (
  <>
    <rect x={x} y={y} width={w} height={h} rx={6} fill={color.panel} stroke={color.line} strokeWidth={0.8} />
    {lit > 0 && <rect x={x} y={y} width={w} height={h} rx={6} fill="none" stroke={tone} strokeWidth={1.2} opacity={lit} />}
  </>
);

export const Meter = ({ x, y, w, v, tone = color.accent }: { x: number; y: number; w: number; v: number; tone?: string }) => (
  <>
    <rect x={x} y={y} width={w} height={4} rx={2} fill={color.line} />
    <rect x={x} y={y} width={Math.max(0.1, w * v)} height={4} rx={2} fill={tone} />
  </>
);

/** A button that fills in once `done` reaches 1. */
export const Action = ({ x, y, w, label, after, show, done }: { x: number; y: number; w: number; label: string; after: string; show: number; done: number }) => (
  <g opacity={show}>
    <rect x={x} y={y} width={w} height={17} rx={4} fill={done > 0.5 ? color.accent : "none"} stroke={color.accent} />
    <Text x={x + w / 2} y={y + 11.5} anchor="middle" bold fill={done > 0.5 ? color.back : color.text}>{done > 0.5 ? after : label}</Text>
  </g>
);

/** Lines typed out one character at a time as `v` goes from 0 to 1. */
export function Typed({ x, y, lines, v, gap = 11.5 }: { x: number; y: number; lines: string[]; v: number; gap?: number }) {
  let left = Math.floor(v * lines.join("").length);
  return lines.map((line, i) => {
    const shown = line.slice(0, Math.max(0, left));
    left -= line.length;
    return <Text key={i} x={x} y={y + i * gap}>{shown}</Text>;
  });
}

/** A scene with the shared window bar on top. */
export const screen = (title: string, story: Scene["story"], body: (t: number) => React.ReactNode): Scene => ({
  story,
  draw: (t) => (
    <>
      <Panel x={8} y={6} w={464} h={22} />
      <circle cx={20} cy={17} r={3} fill={color.accent} opacity={0.6 + 0.4 * Math.sin(t * 5)} />
      <Text x={28} y={20} bold>{title}</Text>
      <Text x={462} y={20} anchor="end" size={7.5} fill={color.soft}>Illustrative data</Text>
      {body(t)}
    </>
  ),
});
