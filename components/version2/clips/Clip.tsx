"use client";

import { useEffect, useRef, useState } from "react";
import { PlayIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { beats, loop, type Scene } from "./kit";

/** The frame shown to visitors who prefer reduced motion. */
const stillAt = 9;

/**
 * Plays one scene on a seamless loop while it is on screen, with a sentence
 * saying what is happening. Clicking the clip pauses or resumes it. Visitors
 * who prefer reduced motion get the finished frame until they press play.
 */
export function Clip({ scene, className }: { scene: Scene; className?: string }) {
  const [t, setT] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    // Decided after mount: the server cannot know the visitor's motion setting.
    const frame = requestAnimationFrame(() => {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setT(still ? stillAt : 0);
      setPlaying(!still);
    });
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    if (root.current) observer.observe(root.current);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    let frame = 0;
    let last: number | null = null;
    const step = (now: number) => {
      const passed = last === null ? 0 : (now - last) / 1000;
      last = now;
      setT((value) => ((value ?? 0) + passed) % loop);
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [playing, inView]);

  const time = t ?? 0;
  const beat = time >= beats[1] ? 2 : time >= beats[0] ? 1 : 0;
  // The picture fades out and back in where the loop restarts.
  const fade = playing ? Math.min(1, time / 0.4, (loop - time) / 0.4) : 1;

  return (
    <figure ref={root} className={cn("relative min-w-0 self-start overflow-hidden rounded-2xl border border-line bg-graphite", className)}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_65%,color-mix(in_srgb,var(--lavender)_16%,transparent),transparent_65%)]" aria-hidden="true" />

      <figcaption className="relative grid px-5 pt-5 text-center">
        <span className="sr-only">{scene.story.join(" ")}</span>
        {/* All three share one cell, so the height never jumps. */}
        {scene.story.map((line, i) => (
          <span key={line} aria-hidden="true" className={cn("col-start-1 row-start-1 text-balance font-heading text-lg font-bold leading-snug text-mist transition-[opacity,translate] duration-500 sm:text-xl", i === beat ? "opacity-100" : i < beat ? "-translate-y-2 opacity-0" : "translate-y-2 opacity-0")}>
            {line}
          </span>
        ))}
      </figcaption>

      <svg viewBox="0 0 480 300" className="relative block aspect-[8/5] w-full font-sans" aria-hidden="true" style={{ opacity: fade }}>
        {t !== null && scene.draw(time)}
      </svg>

      <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause animation" : "Play animation"} className="absolute inset-0 flex cursor-pointer items-end justify-end rounded-2xl p-3 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-lavender">
        {!playing && t !== null && (
          <span className="flex size-10 items-center justify-center rounded-full bg-lavender text-graphite">
            <PlayIcon className="size-4 fill-current" aria-hidden="true" />
          </span>
        )}
      </button>
    </figure>
  );
}
