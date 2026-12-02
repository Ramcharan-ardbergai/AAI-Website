"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, PlayIcon } from "lucide-react";
import { Container } from "@/components/version2/site/Container";
import { Eyebrow } from "@/components/version2/site/Section";
import { approach, palette3ApproachDetails } from "@/lib/version2-content";
import { cn } from "@/lib/utils";
import { approachScreens } from "@/components/version2/clips/screens/services";
import { useInView, useMedia } from "./motion";
import { Spotlight } from "./Spotlight";
import "./ApproachJourney.css";
import "./Cards.css";

/** Position on the board in %, with an optional lean in degrees. */
type Spot = [x: number, y: number, lean?: number];

/** Where each of `approach.cluster` sits: scattered, sorted, connected. */
const pieces: [Spot, Spot, Spot][] = [
  [[24, 18, -9], [50, 42], [17, 10]],
  [[72, 12, 7], [82, 42], [83, 90]],
  [[40, 47, 5], [50, 59], [50, 8]],
  [[76, 68, -6], [50, 76], [83, 10]],
  [[28, 82, 8], [82, 59], [52, 90]],
];

/** Where each of `approach.solutions` sits. They appear from step two. */
const blocks: [Spot, Spot, Spot][] = [
  [[50, 50], [18, 22], [20, 43]],
  [[50, 50], [50, 22], [50, 26]],
  [[50, 50], [82, 22], [80, 43]],
];

/** Which piece feeds which block: Data takes files, Software takes tools. */
const feeds = [1, 2, 1, 1, 2];
const core: Spot = [50, 65];

/** Loose ends drawn while everything is still scattered. */
const tangles = ["M24 18 C46 6 38 38 56 30", "M72 12 C60 34 88 40 70 50", "M40 47 C22 56 62 62 46 74", "M76 68 C58 56 66 90 52 84", "M28 82 C10 66 34 58 14 44"];

const at = ([x, y, lean = 0]: Spot) => ({ left: `${x}%`, top: `${y}%`, rotate: `${lean}deg` });

/** The picture that turns a cluster into one system. */
function Board({ stage }: { stage: number }) {
  return (
    <div data-stage={stage} className="journey-board relative h-full w-full overflow-hidden rounded-3xl border border-lavender/30 bg-panel" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
        <g className={cn("transition-opacity duration-700", stage === 0 ? "opacity-60" : "opacity-0")}>
          {tangles.map((d) => <path key={d} d={d} className="journey-tangle stroke-muted-foreground" strokeWidth="1" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />)}
        </g>
        <g className={cn("transition-opacity delay-300 duration-700", stage === 1 ? "opacity-100" : "opacity-0")}>
          {pieces.map(([, sorted], i) => {
            const [x, y] = blocks[feeds[i]][1];
            return <path key={i} d={`M${sorted[0]} ${sorted[1]} L${x} ${y}`} className="journey-flow stroke-lavender/70" strokeWidth="1.5" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />;
          })}
        </g>
        <g className={cn("transition-opacity delay-300 duration-700", stage === 2 ? "opacity-100" : "opacity-0")}>
          {pieces.map(([, , linked], i) => {
            const [x, y] = blocks[feeds[i]][2];
            return <path key={i} d={`M${linked[0]} ${linked[1]} L${x} ${y}`} className="journey-flow stroke-lavender/70" strokeWidth="1.5" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />;
          })}
          {blocks.map(([, , [x, y]], i) => <path key={i} d={`M${x} ${y} L${core[0]} ${core[1]}`} className="journey-flow stroke-gold" strokeWidth="2.5" strokeDasharray="6 4" vectorEffect="non-scaling-stroke" />)}
        </g>
      </svg>

      {pieces.map((spots, i) => (
        <span key={approach.cluster[i]} className="journey-node" style={{ ...at(spots[stage]), transitionDelay: `${i * 60}ms` }}>
          <span className={cn("journey-drift block whitespace-nowrap rounded-lg border bg-elevated px-2 py-1.5 text-[11px] font-medium transition-colors duration-700 sm:px-3 sm:text-sm", stage === 0 ? "border-dashed border-muted-foreground/70 text-muted-foreground" : "border-line text-mist")} style={{ animationDelay: `${i * -1.1}s` }}>
            {approach.cluster[i]}
          </span>
        </span>
      ))}

      {blocks.map((spots, i) => (
        <span key={approach.solutions[i]} className={cn("journey-node", stage === 0 && "scale-0 opacity-0")} style={{ ...at(spots[stage]), transitionDelay: `${150 + i * 90}ms` }}>
          <span className="block whitespace-nowrap rounded-xl border border-lavender bg-graphite px-3 py-2 font-heading text-sm font-bold text-mist shadow-[0_14px_40px_-18px_var(--lavender)] sm:px-5 sm:text-base">
            {approach.solutions[i]}
          </span>
        </span>
      ))}

      <span className={cn("journey-node z-10", stage < 2 && "scale-0 opacity-0")} style={{ ...at(core), transitionDelay: stage === 2 ? "420ms" : "0ms" }}>
        <span className="relative flex items-center justify-center">
          <span className="journey-ring absolute inset-0 rounded-2xl border-2 border-lavender" />
          <span className="journey-ring absolute inset-0 rounded-2xl border-2 border-lavender [animation-delay:-1.2s]" />
          <span className="relative flex items-center gap-2 whitespace-nowrap rounded-2xl bg-lavender px-4 py-3 font-heading text-sm font-bold text-graphite sm:px-6 sm:py-4 sm:text-lg">
            <CheckIcon className="size-5 shrink-0" strokeWidth={2.5} />
            {approach.resultLabel}
          </span>
        </span>
      </span>
    </div>
  );
}

const count = approach.steps.length;
const pinQuery = "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

/**
 * Palette3 "Our approach". On a large screen the section holds still while
 * scrolling moves the picture from cluster to clarity. Elsewhere it plays by
 * itself until a step is picked.
 */
export function ApproachJourney() {
  const pinned = useMedia(pinQuery);
  const motion = useMedia("(prefers-reduced-motion: no-preference)");
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [view, inView] = useInView<HTMLDivElement>(0.15);
  const [stage, setStage] = useState(0);
  const [picked, setPicked] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  // How far through the track the page is decides the step.
  useEffect(() => {
    if (!pinned) return;
    const update = () => {
      const box = track.current?.getBoundingClientRect();
      if (!box) return;
      const room = box.height - (window.innerHeight - 64);
      const progress = Math.min(1, Math.max(0, (64 - box.top) / room));
      bar.current?.style.setProperty("scale", `1 ${progress}`);
      setStage(Math.min(count - 1, Math.floor(progress * count)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pinned]);

  const playing = !pinned && motion && inView && !picked && open === null;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setStage((current) => (current + 1) % count), 4200);
    return () => window.clearInterval(timer);
  }, [playing]);

  const choose = (index: number) => {
    setPicked(true);
    if (!pinned || !track.current) {
      setStage(index);
      return;
    }
    // Scroll to the middle of that step's share of the track.
    const box = track.current.getBoundingClientRect();
    const room = box.height - (window.innerHeight - 64);
    window.scrollTo({ top: window.scrollY + box.top - 64 + room * ((index + 0.5) / count), behavior: "smooth" });
  };

  return (
    <section id="approach">
      <div ref={track} className={cn("relative", pinned && "h-[260vh]")}>
        <div ref={view} className={cn(pinned ? "sticky top-16 flex h-[calc(100vh-4rem)] items-center py-5" : "py-20 sm:py-28")}>
          <Container className={cn("grid gap-8", pinned && "h-full max-w-7xl grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] grid-rows-1 gap-12")}>
            {/* Unpinned, the picture sits between the heading and the steps so a tap is seen. */}
            <div className={pinned ? "flex min-h-0 flex-col justify-center" : "contents"}>
              <div className="order-1">
                <Eyebrow>{approach.eyebrow}</Eyebrow>
                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">{approach.title}</h2>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">{approach.lead}</p>
              </div>

              <div className={cn("relative order-3 pl-5", pinned && "mt-6")}>
                <span className="absolute inset-y-0 left-0 w-0.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
                  <span ref={bar} className="block size-full origin-top bg-lavender" style={pinned ? undefined : { scale: `1 ${(stage + 1) / count}` }} />
                </span>
                <ol className="grid gap-1.5">
                  {approach.steps.map(({ title, body, output }, i) => {
                    const on = stage === i;
                    return (
                      <li key={title} className={cn("rounded-2xl border transition-colors duration-300", on ? "border-lavender/60 bg-panel" : "border-transparent")}>
                        <h3>
                          <button type="button" aria-expanded={on} onClick={() => choose(i)} className="flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender">
                            <span className={cn("font-mono text-xs font-bold", on ? "text-lavender" : "text-muted-foreground")}>0{i + 1}</span>
                            <span className={cn("text-base font-bold sm:text-lg", on ? "text-mist" : "text-muted-foreground")}>{title}</span>
                          </button>
                        </h3>
                        <div className={cn("grid transition-[grid-template-rows,visibility] duration-500", on ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]")}>
                          <div className="min-h-0 overflow-hidden">
                            <div className="px-4 pb-4 pl-11">
                              <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
                              <p className="mt-2 text-sm font-semibold leading-relaxed text-mist">
                                <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">{approach.outputLabel}</span>
                                {output}
                              </p>
                              <button type="button" aria-haspopup="dialog" onClick={() => setOpen(i)} className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full border border-lavender px-4 text-sm font-semibold text-lavender transition-colors hover:bg-lavender hover:text-graphite focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender">
                                <PlayIcon className="size-3.5 fill-current" aria-hidden="true" />
                                {palette3ApproachDetails[i].clickLabel}
                              </button>
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>

            <div className={cn(pinned ? "min-h-0 self-center [height:min(100%,36rem)]" : "order-2 h-[22rem] sm:h-[30rem]")}>
              <Board stage={stage} />
            </div>
          </Container>
        </div>
      </div>

      <Spotlight
        label={approach.eyebrow}
        index={open}
        onChange={setOpen}
        items={approach.steps.map(({ title, body, output }, i) => ({
          tab: palette3ApproachDetails[i].tab,
          title,
          lead: body,
          points: palette3ApproachDetails[i].provide,
          note: `${approach.outputLabel}: ${output}`,
          scene: approachScreens[i],
        }))}
      />
    </section>
  );
}
