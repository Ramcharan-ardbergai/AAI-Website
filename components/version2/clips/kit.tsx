// Shared drawing tools for the clips. Every scene is drawn in a 480 × 300 frame.

export type Scene = {
  /** Three plain sentences, shown in turn while the scene plays. */
  story: [string, string, string];
  /** Draws the frame at `t` seconds. */
  draw: (t: number) => React.ReactNode;
};

export const loop = 10;
/** When the second and third sentences take over. */
export const beats = [3.4, 6.6] as const;

export const color = {
  accent: "var(--lavender)",
  gold: "var(--gold)",
  text: "var(--mist)",
  soft: "var(--muted)",
  line: "var(--line)",
  panel: "var(--panel)",
  raised: "var(--elevated)",
  back: "var(--graphite)",
};

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** Eased progress of `t` between `from` and `to`, from 0 to 1. */
export const ease = (t: number, from: number, to: number) => {
  const v = clamp((t - from) / (to - from));
  return v * v * (3 - 2 * v);
};
export const mix = (a: number, b: number, v: number) => a + (b - a) * v;
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export function Label({ x, y, children, size = 15, fill = color.text, anchor = "middle", bold = true, opacity = 1 }: { x: number; y: number; children: React.ReactNode; size?: number; fill?: string; anchor?: "start" | "middle" | "end"; bold?: boolean; opacity?: number }) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} fontWeight={bold ? 700 : 500} opacity={opacity}>
      {children}
    </text>
  );
}

/** A rounded tag with centred text. */
export function Tag({ x, y, w, text, tone = "plain", opacity = 1 }: { x: number; y: number; w: number; text: string; tone?: "plain" | "accent" | "gold"; opacity?: number }) {
  const solid = tone === "accent";
  return (
    <g opacity={opacity}>
      <rect x={x - w / 2} y={y - 15} width={w} height={30} rx={15} fill={solid ? color.accent : color.panel} stroke={tone === "gold" ? color.gold : solid ? color.accent : color.line} strokeWidth={1.5} />
      <Label x={x} y={y + 5} size={14} fill={solid ? color.back : color.text}>{text}</Label>
    </g>
  );
}

/** A line that draws itself as `v` goes from 0 to 1. */
export function Draw({ d, v, stroke = color.accent, width = 2.5 }: { d: string; v: number; stroke?: string; width?: number }) {
  if (v <= 0) return null;
  return <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(v)} fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />;
}

/** A tick inside a filled circle. */
export function Tick({ x, y, v, r = 13 }: { x: number; y: number; v: number; r?: number }) {
  if (v <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${v})`}>
      <circle r={r} fill={color.accent} />
      <path d={`M${-r * 0.45} 0 l${r * 0.3} ${r * 0.32} l${r * 0.6} ${-r * 0.62}`} fill="none" stroke={color.back} strokeWidth={r * 0.22} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}
