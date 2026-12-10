/**
 * Canvas animation for the Palette3 closing call. A few thousand points of light
 * gather to spell the headline inside `stage` and hold it there, while the
 * spare points drift behind as a loose network.
 */
type Mote = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Place in the word, or null while drifting free. */
  home: { x: number; y: number } | null;
  tone: number;
};

const random = (seed: number) => {
  const value = Math.sin(seed * 91.7 + 47.3) * 43758.5453;
  return value - Math.floor(value);
};
const tones = 14;

/** Blends two `#rrggbb` colours. */
const mix = (a: string, b: string, share: number) => {
  const part = (hex: string, at: number) => parseInt(hex.slice(at, at + 2), 16);
  return `rgb(${[1, 3, 5].map((at) => Math.round(part(a, at) + (part(b, at) - part(a, at)) * share)).join(" ")})`;
};

/** Splits the words into `count` lines of similar length. */
function wrap(words: string[], count: number) {
  const target = words.join(" ").length / count;
  const lines: string[] = [];
  for (const word of words) {
    const last = lines[lines.length - 1];
    if (last !== undefined && (lines.length === count || last.length + word.length / 2 < target)) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}

export function startWordScene(canvas: HTMLCanvasElement, stage: HTMLElement, headline: string, singleLine = false) {
  const context = canvas.getContext("2d");
  const sheet = document.createElement("canvas");
  const pen = sheet.getContext("2d", { willReadFrequently: true });
  if (!context || !pen) return { stop: () => {} };

  const style = getComputedStyle(stage);
  const color = (name: string) => style.getPropertyValue(name).trim();
  let accent = color("--lavender");
  let gold = color("--gold");
  const family = style.fontFamily;
  // Left to right across a word: accent, through the text colour, to gold.
  const readPalette = () => Array.from({ length: tones }, (_, i) => {
    const accent = color("--lavender"), gold = color("--gold"), text = color("--mist");
    const at = i / (tones - 1);
    return at < 0.5 ? mix(accent, text, at * 1.5) : mix(text, gold, 0.25 + (at - 0.5) * 1.5);
  });
  let palette = readPalette();
  const recolor = () => { accent = color("--lavender"); gold = color("--gold"); palette = readPalette(); };
  window.addEventListener("nano-theme", recolor);

  let width = 0;
  let height = 0;
  const motes: Mote[] = [];
  /** Size of one point in a word. */
  let grain = 2;
  let frame = 0;
  let previous = 0;
  let time = 0;
  let visible = false;
  let arrived = false;

  /** Draws the words off screen and returns the places the points should fill. */
  const trace = () => {
    const box = stage.getBoundingClientRect();
    const origin = canvas.getBoundingClientRect();
    const w = Math.round(box.width);
    const h = Math.round(box.height);
    if (!w || !h) return [];
    sheet.width = w;
    sheet.height = h;

    // The line count that allows the largest letters wins.
    const parts = headline.trim().split(/\s+/);
    pen.font = `800 100px ${family}`;
    let best = { size: 0, lines: [headline] };
    for (let count = 1; count <= (singleLine ? 1 : Math.min(4, parts.length)); count++) {
      const lines = wrap(parts, count);
      const widest = Math.max(...lines.map((line) => pen.measureText(line).width));
      const size = Math.min(150, (w * 0.96 * 100) / widest, (h * 0.96) / (lines.length * 1.08));
      if (size > best.size * 1.04) best = { size, lines };
    }

    pen.font = `800 ${best.size}px ${family}`;
    pen.textAlign = "center";
    pen.textBaseline = "middle";
    pen.fillStyle = "#000";
    best.lines.forEach((line, i) => pen.fillText(line, w / 2, h / 2 + (i - (best.lines.length - 1) / 2) * best.size * 1.08));

    const pixels = pen.getImageData(0, 0, w, h).data;
    let filled = 0;
    for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 128) filled++;
    const limit = width < 700 ? 1800 : 4200;
    const gap = Math.max(2.2, Math.sqrt(filled / limit));
    grain = gap * 0.82;

    const places: { x: number; y: number }[] = [];
    for (let y = gap / 2; y < h; y += gap) {
      for (let x = gap / 2; x < w; x += gap) {
        if (pixels[(Math.floor(y) * w + Math.floor(x)) * 4 + 3] > 128) places.push({ x: box.left - origin.left + x, y: box.top - origin.top + y });
      }
    }
    return places;
  };

  /** Sends the points to spell the current words. */
  const gather = () => {
    const places = trace();
    const spare = width < 700 ? 70 : 160;
    const needed = places.length + spare;
    while (motes.length < needed) {
      const i = motes.length;
      motes.push({ x: random(i) * width, y: random(i + 5000) * height, vx: 0, vy: 0, home: null, tone: 0 });
    }
    motes.length = needed;
    const left = Math.min(...places.map(({ x }) => x));
    const span = Math.max(1, Math.max(...places.map(({ x }) => x)) - left);
    // The first `spare` points always drift free, so the network stays spread out.
    // The rest take places in a shuffled order and cross paths between words.
    const order = places.map((_, i) => i).sort((a, b) => random(a + headline.length) - random(b + headline.length));
    motes.forEach((mote, i) => {
      const place = i < spare ? null : places[order[i - spare]];
      mote.home = place;
      mote.tone = place ? Math.min(tones - 1, Math.floor(((place.x - left) / span) * tones)) : 0;
      if (place && arrived) {
        mote.vx += (random(i + time) - 0.5) * 7;
        mote.vy += (random(i * 3 + time) - 0.5) * 7;
      }
    });
  };

  const draw = (step: number) => {
    context.clearRect(0, 0, width, height);
    const drag = 0.84 ** step;
    const free: Mote[] = [];

    for (let i = 0; i < motes.length; i++) {
      const mote = motes[i];
      if (mote.home) {
        const shimmer = 0.5;
        const tx = mote.home.x + Math.sin(time * 2.2 + i) * shimmer;
        const ty = mote.home.y + Math.cos(time * 1.8 + i * 1.3) * shimmer;
        // Each point has its own pull, so the word settles in a wave.
        const pull = 0.012 + random(i) * 0.022;
        mote.vx += (tx - mote.x) * pull * step;
        mote.vy += (ty - mote.y) * pull * step;
        mote.vx *= drag;
        mote.vy *= drag;
      } else {
        mote.vx += (Math.sin(time * 0.3 + i) * 0.012 - mote.vx * 0.02) * step;
        mote.vy += (Math.cos(time * 0.24 + i * 1.7) * 0.012 - mote.vy * 0.02) * step;
        free.push(mote);
      }
      mote.x += mote.vx * step;
      mote.y += mote.vy * step;
      if (!mote.home) {
        mote.x = (mote.x + width) % width;
        mote.y = (mote.y + height) % height;
      }
    }

    // Spare points link up when close.
    context.strokeStyle = accent;
    context.lineWidth = 1;
    for (let a = 0; a < free.length; a++) {
      for (let b = a + 1; b < free.length; b++) {
        const apart = Math.hypot(free[a].x - free[b].x, free[a].y - free[b].y);
        if (apart > 110) continue;
        context.globalAlpha = (1 - apart / 110) * 0.28;
        context.beginPath();
        context.moveTo(free[a].x, free[a].y);
        context.lineTo(free[b].x, free[b].y);
        context.stroke();
      }
      context.globalAlpha = 0.6;
      context.fillStyle = a % 4 ? accent : gold;
      context.fillRect(free[a].x - 1.2, free[a].y - 1.2, 2.4, 2.4);
    }

    // A band of light sweeps across the finished word.
    const sweep = ((time * 0.28) % 1.6) * width - width * 0.3;
    context.globalAlpha = 1;
    for (let tone = 0; tone < tones; tone++) {
      context.fillStyle = palette[tone];
      for (const mote of motes) {
        if (!mote.home || mote.tone !== tone) continue;
        // Points in flight stretch into short streaks.
        const speed = Math.abs(mote.vx) + Math.abs(mote.vy);
        if (speed > 2.5) {
          context.globalAlpha = 0.55;
          context.fillRect(mote.x - mote.vx * 1.5, mote.y - mote.vy * 1.5, grain * 0.6, grain * 0.6);
          context.globalAlpha = 1;
        }
        const lit = Math.max(0, 1 - Math.abs(mote.x + mote.y * 0.4 - sweep) / 60);
        const size = grain * (1 + lit * 0.5);
        context.fillRect(mote.x - size / 2, mote.y - size / 2, size, size);
      }
    }
    context.globalAlpha = 1;
  };

  const tick = (stamp: number) => {
    const elapsed = Math.min(0.05, (stamp - (previous || stamp)) / 1000);
    previous = stamp;
    time += elapsed;
    // Movement is tuned for 60 frames a second and scaled for other rates.
    draw(Math.min(2, elapsed * 60));
    frame = requestAnimationFrame(tick);
  };

  const run = () => {
    cancelAnimationFrame(frame);
    previous = 0;
    if (visible) frame = requestAnimationFrame(tick);
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    gather();
    run();
  };
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  sizes.observe(stage);
  // Measure again once the heading font has loaded.
  document.fonts.ready.then(() => width && gather());

  // Nothing is drawn off screen, so the words assemble as the section is reached.
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) arrived = true;
    run();
  }, { threshold: 0.2 });
  sight.observe(stage);

  return {
    stop: () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      sight.disconnect();
      window.removeEventListener("nano-theme", recolor);
    },
  };
}
