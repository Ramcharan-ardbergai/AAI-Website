"use client";

import { useEffect, useRef, type RefObject } from "react";

type Bot = {
  x: number; y: number; vx: number; vy: number;
  logoX: number; logoY: number; fieldX: number; fieldY: number;
  u: number; v: number; depth: number; seed: number; charge: number;
};
type FieldPoint = { x: number; y: number; seed: number };

const fract = (value: number) => value - Math.floor(value);
const smooth = (start: number, end: number, value: number) => {
  const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
};

export function AbFieldCanvas({ scrollProgress }: { scrollProgress?: RefObject<number> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const started = performance.now();
    let width = 0;
    let height = 0;
    let dpr = 1;
    let visible = true;
    let raf = 0;
    let manualMode: boolean | null = null;
    let mask: ImageData | null = null;
    let bots: Bot[] = [];
    let field: FieldPoint[] = [];
    let ink = "#121318";
    let violet = "#6a3df5";
    let sweepColor = "";
    const pointer = { x: -9999, y: -9999, active: false };

    const request = () => {
      if (!raf && visible) raf = requestAnimationFrame(draw);
    };
    const readColors = () => {
      const style = getComputedStyle(host);
      ink = style.getPropertyValue("--ink").trim() || ink;
      violet = style.getPropertyValue("--violet").trim() || violet;
      // Optional colour for the band that travels across the mark.
      sweepColor = style.getPropertyValue("--sweep").trim();
      request();
    };

    const build = () => {
      const mobile = width < 760;
      const columns = mobile ? 38 : 66;
      const rows = mobile ? 25 : 37;
      field = [];
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          const index = row * columns + column;
          const seed = fract(index * 0.61803398875);
          field.push({
            x: (column + (seed - 0.5) * 0.32) / (columns - 1) * width,
            y: (row + (fract(index * 0.754877666) - 0.5) * 0.34) / (rows - 1) * height,
            seed,
          });
        }
      }

      if (!mask) return;
      const markWidth = Math.min(width * (mobile ? 1.18 : 0.82), mobile ? 520 : 1220);
      const markHeight = markWidth * mask.height / mask.width;
      const centerX = width * (mobile ? 0.52 : 0.54);
      const centerY = height * (mobile ? 0.42 : 0.5);
      const step = mobile ? 7.8 : 4.8;
      const next: Bot[] = [];
      for (let y = step / 2; y < mask.height; y += step) {
        for (let x = step / 2; x < mask.width; x += step) {
          const alpha = mask.data[(Math.floor(y) * mask.width + Math.floor(x)) * 4 + 3];
          if (alpha < 170) continue;
          const index = next.length;
          const seed = fract(index * 0.61803398875);
          const u = x / mask.width - 0.5;
          const v = y / mask.height - 0.5;
          const fieldU = fract(index * 0.75487766625);
          const fieldV = fract(index * 0.56984029099);
          const angle = fieldU * Math.PI * 2;
          const radius = Math.sqrt(fieldV);
          const depth = Math.sin((u + 0.5) * Math.PI) * 0.3 + Math.cos((v + 0.5) * Math.PI) * 0.13 + (seed - 0.5) * 0.08;
          const jitterX = (fract(index * 0.41421356237) - 0.5) * step * 0.28;
          const jitterY = (fract(index * 0.73205080757) - 0.5) * step * 0.28;
          const logoX = centerX + (u + jitterX / mask.width) * markWidth;
          const logoY = centerY + (v + jitterY / mask.height) * markHeight;
          next.push({
            x: logoX, y: logoY, vx: 0, vy: 0, logoX, logoY,
            fieldX: centerX + Math.cos(angle) * radius * markWidth * (mobile ? 0.62 : 0.85) + u * markWidth * 0.16,
            fieldY: centerY + Math.sin(angle) * radius * markHeight * (mobile ? 0.58 : 0.82) + v * markHeight * 0.13,
            u, v, depth, seed, charge: 0,
          });
        }
      }
      bots = next;
    };

    const draw = (now: number) => {
      raf = 0;
      if (!visible || !width || !height) return;
      const mobile = width < 760;
      const time = reduced.matches ? 0 : (now - started) / 1000;
      const cycle = time % 16;
      const automatic = smooth(4.6, 7.5, cycle) * (1 - smooth(9.3, 12.7, cycle));
      const disperse = scrollProgress ? scrollProgress.current : manualMode === null ? automatic : manualMode ? 1 : 0;
      const transition = disperse * (1 - disperse);
      const markWidth = Math.min(width * (mobile ? 1.18 : 0.82), mobile ? 520 : 1220);
      const floatX = Math.sin(time * 0.3) * (mobile ? 3 : 9);
      const floatY = (Math.cos(time * 0.35) - 1) * (mobile ? 2 : 6);
      const yaw = Math.sin(time * 0.23) * 0.2;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // A slow, low contrast current makes the mark feel native to the site's swarm.
      for (const point of field) {
        const wave = Math.sin(point.x / width * 7.2 + time * 0.37 + point.y / height * 1.8);
        const x = point.x + wave * (mobile ? 3 : 8);
        const y = point.y + wave * (mobile ? 6 : 14);
        const copyFade = mobile ? smooth(0.22, 0.76, y / height) : smooth(0.15, 0.76, x / width);
        const density = 0.046 + copyFade * (0.075 + disperse * 0.055);
        ctx.fillStyle = point.seed > 0.94 ? violet : ink;
        ctx.globalAlpha = density * (point.seed > 0.94 ? 2 : 1);
        const size = point.seed > 0.94 ? 1.8 : 1.3;
        ctx.fillRect(x, y, size, size);
      }

      const pointerRadius = mobile ? 55 : 100;
      const sweep = fract(time * 0.085);
      for (let index = 0; index < bots.length; index++) {
        const bot = bots[index];
        const microX = Math.sin(time * 1.05 + bot.seed * 19) * (mobile ? 0.3 : 0.6);
        const microY = Math.cos(time * 0.9 + bot.seed * 23) * (mobile ? 0.3 : 0.6);
        const logoX = bot.logoX + floatX + bot.depth * markWidth * yaw * 0.18 + microX;
        const logoY = bot.logoY + floatY + bot.u * yaw * markWidth * 0.025 + microY;
        const flowX = (scrollProgress ? width * (mobile ? 0.5 : 0.775) + (bot.fieldX - width * (mobile ? 0.52 : 0.54)) * (mobile ? 0.65 : 0.32) : bot.fieldX) + Math.sin(time * 0.42 + bot.seed * 6.28) * (mobile ? 5 : 12);
        const flowY = bot.fieldY + Math.sin(bot.fieldX / width * 6.8 + time * 0.31) * height * 0.027;
        const burst = Math.sin(bot.seed * 21 + time * 1.6) * transition * (mobile ? 9 : 21);
        const targetX = logoX * (1 - disperse) + flowX * disperse + burst;
        const targetY = logoY * (1 - disperse) + flowY * disperse + burst * 0.52;
        if (reduced.matches) {
          bot.x = targetX;
          bot.y = targetY;
        } else {
          const spring = 0.02 + bot.seed * 0.024;
          bot.vx = (bot.vx + (targetX - bot.x) * spring) * 0.82;
          bot.vy = (bot.vy + (targetY - bot.y) * spring) * 0.82;
          if (pointer.active) {
            const dx = bot.x - pointer.x;
            const dy = bot.y - pointer.y;
            const distance = Math.hypot(dx, dy);
            if (distance < pointerRadius && distance > 0.001) {
              const force = (1 - distance / pointerRadius) * 2.1;
              bot.vx += dx / distance * force;
              bot.vy += dy / distance * force;
              bot.charge = 1;
            }
          }
          bot.x += bot.vx;
          bot.y += bot.vy;
          bot.charge *= 0.96;
        }

        const scan = Math.abs(bot.u + 0.5 + (bot.v + 0.5) * 0.22 - sweep);
        const highlighted = scan < 0.09 || bot.seed > 0.9 || bot.charge > 0.15;
        const copyFade = mobile ? smooth(0.2, 0.75, bot.y / height) : smooth(0.18, 0.75, bot.x / width);
        const size = (mobile ? 2.1 : 2.55) + bot.depth * 0.9 + (highlighted ? 0.3 : 0);
        if (index % 4 === 0 && disperse < 0.4) {
          ctx.fillStyle = violet;
          ctx.globalAlpha = 0.08 * (1 - disperse) * copyFade;
          ctx.fillRect(bot.x + 10 + bot.depth * 7, bot.y + 7, size, size);
        }
        ctx.fillStyle = highlighted ? (scan < 0.09 && sweepColor) || violet : ink;
        ctx.globalAlpha = (highlighted ? 0.9 : 0.55 + bot.depth * 0.36) * (0.36 + copyFade * 0.64);
        ctx.fillRect(bot.x - size / 2, bot.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
      if (!reduced.matches) raf = requestAnimationFrame(draw);
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      build();
      request();
    };
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = host.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };
    const onPointerLeave = () => { pointer.active = false; };
    const onToggle = () => {
      const cycle = ((performance.now() - started) / 1000) % 16;
      const automatic = reduced.matches ? 0 : smooth(4.6, 7.5, cycle) * (1 - smooth(9.3, 12.7, cycle));
      manualMode = manualMode === null ? automatic < 0.5 : !manualMode;
      request();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) request();
      else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    const resizeObserver = new ResizeObserver(resize);
    const image = new window.Image();
    image.onload = () => {
      const source = document.createElement("canvas");
      source.width = image.naturalWidth;
      source.height = image.naturalHeight;
      const sourceContext = source.getContext("2d");
      if (!sourceContext) return;
      sourceContext.drawImage(image, 0, 0);
      mask = sourceContext.getImageData(0, 0, source.width, source.height);
      build();
      request();
    };
    image.src = "/logo.png";
    readColors();
    resize();
    observer.observe(host);
    resizeObserver.observe(host);
    host.addEventListener("pointermove", onPointer);
    host.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("ab-field-toggle", onToggle);
    window.addEventListener("nano-theme", readColors);
    reduced.addEventListener("change", request);
    return () => {
      cancelAnimationFrame(raf);
      image.onload = null;
      observer.disconnect();
      resizeObserver.disconnect();
      host.removeEventListener("pointermove", onPointer);
      host.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("ab-field-toggle", onToggle);
      window.removeEventListener("nano-theme", readColors);
      reduced.removeEventListener("change", request);
    };
  }, [scrollProgress]);

  return <canvas ref={ref} className="ab-field-hero-canvas" aria-hidden="true" />;
}
