"use client";

import { useEffect, useRef, useState } from "react";
import { PlayIcon } from "lucide-react";
import { Container } from "@/components/version2/site/Container";
import { Eyebrow } from "@/components/version2/site/Section";
import { approach, palette3ApproachDetails } from "@/lib/version2-content";
import { cn } from "@/lib/utils";
import { approachScreens } from "@/components/version2/clips/screens/services";
import { Clip } from "@/components/version2/clips/Clip";
import { useInView, useMedia } from "./motion";
import { Spotlight } from "./Spotlight";
import "./Cards.css";

/** One photograph per step, same order as approach.steps. Files live in public/approach. */
const photos = ["understand.jpg", "match.jpg", "connect.jpg"];

/** The photograph for the current step, fading from one to the next. */
function Photos({ stage }: { stage: number }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-3xl border border-line bg-panel" aria-hidden="true">
      {photos.map((file, i) => (
        <div key={file} className={cn("absolute inset-0 transition-opacity duration-700", stage === i ? "opacity-100" : "opacity-0")}>
          {/* The animated screen shows until a photograph is added, which then covers it. */}
          {stage === i && (
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="w-full">
                <Clip scene={approachScreens[i]} />
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(/approach/${file})` }} />
        </div>
      ))}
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
              <Photos stage={stage} />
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
