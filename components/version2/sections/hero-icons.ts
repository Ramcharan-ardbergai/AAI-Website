/** Small outline symbols for the hero's connected labels (24-unit canvas paths). */
const stages = [
  [
    ["M5 3h14v18H5Z M5 9h14 M10 9v12 M5 15h14"],
    ["M5 3h9l5 5v13H5Z M14 3v6h5 M8 13h8 M8 17h6"],
    ["M4 4h16v6H4Z M4 14h16v6H4Z M7 7h1 M7 17h1"],
    ["M3 5h18v14H3Z M3 5l9 8 9-8"],
  ],
  [
    ["M4 6c0-4 16-4 16 0s-16 4-16 0 M4 6v12c0 4 16 4 16 0V6 M4 12c0 4 16 4 16 0"],
    ["M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z"],
    ["M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18"],
    ["M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M2 21v-3c0-6 14-6 14 0v3 M17 4c5 0 5 7 0 7 M20 21v-3c0-2-1-3-3-4"],
  ],
  [
    ["M4 4h16v16H4Z M7 12l3 3 7-7"],
    ["M12 3L2 21h20Z M12 9v5 M12 17v1"],
    ["M3 17l6-6 4 4 8-11 M14 4h7v7"],
  ],
];

export function drawHeroIcon(context: CanvasRenderingContext2D, stage: number, index: number, x: number, y: number, color: string) {
  context.save();
  context.translate(x, y);
  context.scale(14 / 24, 14 / 24);
  context.strokeStyle = color;
  context.lineWidth = 1.7;
  context.lineJoin = "round";
  context.lineCap = "round";
  for (const path of stages[stage]?.[index] ?? stages[0][0]) context.stroke(new Path2D(path));
  context.restore();
}
