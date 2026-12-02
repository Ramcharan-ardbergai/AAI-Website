// One silhouette per industry, drawn on a 400 × 400 canvas. The points of light
// settle wherever these drawings leave ink.
type Pen = CanvasRenderingContext2D;

const line = (pen: Pen, points: number[], width = 14) => {
  pen.lineWidth = width;
  pen.beginPath();
  for (let i = 0; i < points.length; i += 2) pen[i ? "lineTo" : "moveTo"](points[i], points[i + 1]);
  pen.stroke();
};
const dot = (pen: Pen, x: number, y: number, r: number) => {
  pen.beginPath();
  pen.arc(x, y, r, 0, Math.PI * 2);
  pen.fill();
};
const ring = (pen: Pen, x: number, y: number, rx: number, ry = rx, width = 12, from = 0, to = Math.PI * 2) => {
  pen.lineWidth = width;
  pen.beginPath();
  pen.ellipse(x, y, rx, ry, 0, from, to);
  pen.stroke();
};

/** A double helix. */
const helix = (pen: Pen) => {
  for (const side of [1, -1]) {
    const strand: number[] = [];
    for (let y = 30; y <= 370; y += 5) strand.push(200 + side * Math.sin(y / 48) * 90, y);
    line(pen, strand, 18);
  }
  for (let y = 40; y <= 370; y += 30) line(pen, [200 - Math.sin(y / 48) * 90, y, 200 + Math.sin(y / 48) * 90, y], 7);
};

/** A gear. */
const gear = (pen: Pen) => {
  pen.beginPath();
  for (let i = 0; i < 48; i++) {
    const angle = (i / 48) * Math.PI * 2;
    const r = i % 4 < 2 ? 175 : 138;
    pen[i ? "lineTo" : "moveTo"](200 + Math.cos(angle) * r, 200 + Math.sin(angle) * r);
  }
  pen.closePath();
  pen.arc(200, 200, 66, 0, Math.PI * 2);
  pen.fill("evenodd");
  dot(pen, 200, 200, 28);
};

/** Rising bars with a trend arrow. */
const growth = (pen: Pen) => {
  [90, 140, 120, 200, 250].forEach((h, i) => pen.fillRect(40 + i * 68, 360 - h, 44, h));
  line(pen, [45, 210, 130, 150, 200, 175, 350, 50]);
  line(pen, [290, 48, 352, 48, 352, 112]);
};

/** A lightning bolt inside a ring. */
const bolt = (pen: Pen) => {
  ring(pen, 200, 200, 178);
  pen.beginPath();
  [225, 45, 115, 225, 190, 225, 165, 355, 290, 160, 212, 160].forEach((value, i, all) => {
    if (i % 2 === 0) pen[i ? "lineTo" : "moveTo"](value, all[i + 1]);
  });
  pen.fill();
};

/** A heart crossed by its trace. */
const heart = (pen: Pen) => {
  pen.lineWidth = 18;
  pen.beginPath();
  pen.moveTo(200, 355);
  pen.bezierCurveTo(-40, 200, 60, 20, 200, 120);
  pen.bezierCurveTo(340, 20, 440, 200, 200, 355);
  pen.stroke();
  line(pen, [60, 205, 140, 205, 170, 150, 215, 270, 245, 205, 340, 205], 12);
};

/** A shopping bag. */
const bag = (pen: Pen) => {
  pen.beginPath();
  pen.moveTo(80, 140);
  pen.lineTo(320, 140);
  pen.lineTo(345, 370);
  pen.lineTo(55, 370);
  pen.fill();
  ring(pen, 200, 140, 65, 95, 20, Math.PI, Math.PI * 2);
};

/** A globe with a route around it. */
const globe = (pen: Pen) => {
  ring(pen, 200, 200, 150);
  ring(pen, 200, 200, 65, 150, 8);
  line(pen, [50, 200, 350, 200], 8);
  line(pen, [75, 120, 325, 120], 8);
  line(pen, [75, 280, 325, 280], 8);
  pen.save();
  pen.translate(200, 200);
  pen.rotate(-0.45);
  ring(pen, 0, 0, 195, 70, 8);
  dot(pen, 195, 0, 18);
  dot(pen, -195, 0, 18);
  pen.restore();
};

/** A mast sending signal both ways. */
const mast = (pen: Pen) => {
  line(pen, [135, 375, 200, 130, 265, 375]);
  line(pen, [160, 285, 240, 285], 9);
  line(pen, [160, 285, 252, 330, 148, 330, 240, 285], 7);
  dot(pen, 200, 120, 24);
  for (const r of [70, 120, 170]) {
    ring(pen, 200, 120, r, r, 11, -0.65, 0.65);
    ring(pen, 200, 120, r, r, 11, Math.PI - 0.65, Math.PI + 0.65);
  }
};

/** A car in profile. */
const car = (pen: Pen) => {
  line(pen, [60, 275, 25, 275, 30, 215, 95, 198, 140, 130, 265, 130, 320, 200, 372, 215, 375, 275, 340, 275]);
  line(pen, [160, 275, 240, 275]);
  line(pen, [95, 200, 320, 200], 9);
  line(pen, [205, 132, 205, 198], 9);
  for (const x of [110, 290]) {
    ring(pen, x, 275, 40, 40, 16);
    dot(pen, x, 275, 12);
  }
};

/** Same order as industries.items. */
export const industryShapes = [helix, gear, growth, bolt, heart, bag, globe, mast, car];
