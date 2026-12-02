"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRightIcon, PlayIcon } from "lucide-react";
import { industries, industryAnchor, palette3IndustryDetails, spotlight } from "@/lib/version2-content";
import { industryScreens } from "@/components/version2/clips/screens/industries";
import { cn } from "@/lib/utils";
import { industryShapes } from "./industry-shapes";
import { Spotlight } from "./Spotlight";

const count = industries.items.length;
const total = 2600;
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lavender";
const noise = (n: number) => Math.abs(Math.sin(n * 91.7) * 43758.5453) % 1;

/** Places for the points, from 0 to 1, taken from one industry's silhouette. */
function sample(index: number) {
  const sheet = document.createElement("canvas");
  sheet.width = sheet.height = 400;
  const pen = sheet.getContext("2d", { willReadFrequently: true });
  if (!pen) return [];
  industryShapes[index](pen);
  const pixels = pen.getImageData(0, 0, 400, 400).data;
  const inked: [number, number][] = [];
  for (let y = 0; y < 400; y += 3) {
    for (let x = 0; x < 400; x += 3) if (pixels[(y * 400 + x) * 4 + 3] > 128) inked.push([x / 400, y / 400]);
  }
  // Shuffled, so points cross paths as one shape turns into the next.
  return Array.from({ length: total }, (_, i) => inked[Math.floor(noise(i + index * 7000) * inked.length)]);
}

/**
 * Palette3 industries: one cloud of light that becomes each industry in turn as
 * the page is scrolled.
 */
export function IndustryMorph() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const target = useRef(0);
  const [active, setActive] = useState(0);
  const [opened, setOpened] = useState<number | null>(null);
  const item = industries.items[active];

  // Scroll position within the tall wrapper chooses the industry.
  useEffect(() => {
    const read = () => {
      const box = root.current?.getBoundingClientRect();
      const stage = root.current?.lastElementChild?.getBoundingClientRect();
      if (!box || !stage) return;
      const progress = Math.min(1, Math.max(0, (64 - box.top) / (box.height - stage.height)));
      target.current = Math.round(progress * (count - 1));
      setActive(target.current);
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  useEffect(() => {
    const surface = canvas.current;
    const context = surface?.getContext("2d");
    if (!surface || !context) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const styles = getComputedStyle(surface);
    const accent = styles.getPropertyValue("--lavender").trim();
    const gold = styles.getPropertyValue("--gold").trim();
    const shapes = industries.items.map((_, i) => sample(i));
    const motes = Array.from({ length: total }, (_, i) => ({ x: noise(i + 1), y: noise(i + 5001), vx: 0, vy: 0 }));
    const pointer = { x: -999, y: -999 };
    let frame = 0;
    let visible = false;

    const draw = (stamp: number) => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = surface.clientWidth;
      const height = surface.clientHeight;
      if (surface.width !== Math.round(width * ratio) || surface.height !== Math.round(height * ratio)) {
        surface.width = Math.round(width * ratio);
        surface.height = Math.round(height * ratio);
      }
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);
      const side = Math.min(width, height) * 0.92;
      const time = stamp / 1000;
      motes.forEach((mote, i) => {
        const [px, py] = shapes[target.current][i];
        const tx = (width - side) / 2 + px * side;
        const ty = (height - side) / 2 + py * side;
        if (still) {
          mote.x = tx;
          mote.y = ty;
        } else {
          // Positions start as shares of the canvas and become pixels on the first frame.
          if (mote.x <= 1 && mote.y <= 1) {
            mote.x *= width;
            mote.y *= height;
          }
          const pull = 0.01 + noise(i) * 0.025;
          mote.vx = (mote.vx + (tx + Math.sin(time * 1.6 + i) * 1.6 - mote.x) * pull) * 0.84;
          mote.vy = (mote.vy + (ty + Math.cos(time * 1.3 + i) * 1.6 - mote.y) * pull) * 0.84;
          const dx = mote.x - pointer.x;
          const dy = mote.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 80 && distance > 0.1) {
            const push = (1 - distance / 80) ** 2 * 6;
            mote.vx += (dx / distance) * push;
            mote.vy += (dy / distance) * push;
          }
          mote.x += mote.vx;
          mote.y += mote.vy;
        }
        context.fillStyle = i % 6 ? accent : gold;
        context.globalAlpha = 0.5 + noise(i + 3) * 0.5;
        const size = 1.4 + noise(i + 9) * 1.8;
        context.fillRect(mote.x, mote.y, size, size);
      });
      if (visible && !still) frame = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };
    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    sight.observe(surface);
    const move = (event: PointerEvent) => {
      const box = surface.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };
    const leave = () => {
      pointer.x = pointer.y = -999;
    };
    surface.addEventListener("pointermove", move);
    surface.addEventListener("pointerleave", leave);
    // Without motion, a scroll redraws the finished shape.
    if (still) window.addEventListener("scroll", start, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      sight.disconnect();
      surface.removeEventListener("pointermove", move);
      surface.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", start);
    };
  }, []);

  /** Scrolls to the point where an industry is showing. */
  const go = (index: number) => document.getElementById(industryAnchor(industries.items[index].title))?.scrollIntoView({ behavior: "smooth" });

  return (
    <div ref={root} className="relative mt-10" style={{ height: `calc(100svh + ${(count - 1) * 55}svh)` }}>
      {/* Header menu links land here, at the matching scroll position. */}
      {industries.items.map((entry, i) => (
        <span key={entry.title} id={industryAnchor(entry.title)} className="absolute scroll-mt-16" style={{ top: `${i * 55}svh` }} aria-hidden="true" />
      ))}

      <div className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col py-6">
        <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto] items-center gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:grid-rows-1 lg:gap-10">
          <div aria-live="polite" className="order-2 lg:order-1">
            <div key={active} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="font-heading text-3xl font-bold leading-[1.05] tracking-tight text-mist sm:text-5xl lg:text-6xl">{item.title}</h3>
              <p className="mt-4 max-w-md font-serif text-xl italic text-mist">{palette3IndustryDetails[active].tease}</p>
              <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">{item.body}</p>
              <p className="mt-4 font-mono text-xs text-gold">{item.signals.join("  ·  ")}</p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-semibold">
              <button type="button" aria-haspopup="dialog" onClick={() => setOpened(active)} className={`inline-flex min-h-11 items-center gap-2 rounded-full bg-lavender px-6 text-graphite transition-colors hover:bg-[var(--lavender-hover)] ${focusRing}`}>
                <PlayIcon className="size-3.5 fill-current" aria-hidden="true" /> {spotlight.watch}
              </button>
              <a href="#contact" data-contact-industry={item.title} className={`inline-flex items-center gap-2 text-lavender hover:underline ${focusRing}`}>
                Discuss this industry <ArrowUpRightIcon className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <canvas ref={canvas} className="order-1 size-full min-h-0 lg:order-2" aria-hidden="true" />
        </div>

        {/* A progress line, one stretch per industry. */}
        <div role="group" aria-label={industries.eyebrow} className="mt-4 flex gap-1.5">
          {industries.items.map((entry, i) => (
            <button key={entry.title} type="button" aria-label={entry.title} title={entry.title} aria-pressed={i === active} onClick={() => go(i)} className={`flex-1 py-3 ${focusRing}`}>
              <span className={cn("block h-0.5 transition-colors duration-300", i <= active ? "bg-lavender" : "bg-line")} />
            </button>
          ))}
        </div>
      </div>

      <Spotlight
        label={industries.eyebrow}
        index={opened}
        onChange={setOpened}
        items={industries.items.map((entry, i) => ({
          tab: entry.title,
          title: entry.title,
          lead: entry.body,
          points: palette3IndustryDetails[i].provide,
          note: palette3IndustryDetails[i].outcome,
          scene: industryScreens[i],
          contact: { industry: entry.title },
        }))}
      />
    </div>
  );
}
