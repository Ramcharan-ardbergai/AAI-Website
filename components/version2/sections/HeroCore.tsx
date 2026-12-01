"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowDownIcon, ArrowUpRightIcon } from "lucide-react";
import { Container } from "@/components/version2/site/Container";
import { about, contact, hero } from "@/lib/version2-content";
import { cn } from "@/lib/utils";
import { startIntelligenceCore } from "./intelligence-core";
import "./HeroCore.css";

const motionQuery = "(prefers-reduced-motion: reduce)";
const allowsMotion = () => !window.matchMedia(motionQuery).matches;
const subscribeMotion = (onChange: () => void) => {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/**
 * Palette3 hero: the headline beside a living 3D network that moves from
 * scattered, to connected, to working. The three cards below drive it.
 */
export function HeroCore() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const core = useRef<ReturnType<typeof startIntelligenceCore> | null>(null);
  const stages = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const [picked, setPicked] = useState(false);
  const [inView, setInView] = useState(false);
  const motion = useSyncExternalStore(subscribeMotion, allowsMotion, () => false);
  const touring = motion && inView && !picked;

  useEffect(() => {
    if (!canvas.current) return;
    const started = startIntelligenceCore(canvas.current, hero.stageTags);
    core.current = started;
    return started.stop;
  }, []);

  useEffect(() => core.current?.setStage(stage), [stage]);

  useEffect(() => {
    if (!stages.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(stages.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="hero-core-aurora absolute -left-48 -top-48 size-[42rem] rounded-full bg-lavender/20 blur-[120px]" />
        <div className="hero-core-aurora hero-core-aurora-late absolute -bottom-56 right-0 size-[38rem] rounded-full bg-gold/10 blur-[120px]" />
        <div className="hero-core-floor absolute inset-x-[-50%] bottom-0 h-1/2" />
      </div>

      <div className="relative flex flex-1 flex-col justify-center">
        <canvas ref={canvas} className="order-last -mt-4 h-[22rem] w-full font-sans sm:h-[28rem] lg:absolute lg:inset-0 lg:mt-0 lg:h-full" aria-hidden="true" />

        <Container className="pointer-events-none relative max-w-7xl pt-10 lg:py-6">
          <div className="pointer-events-auto lg:w-[54%]">
            <p className="hero-core-rise flex w-fit items-center gap-2.5 rounded-full border border-line bg-panel/70 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-gold backdrop-blur">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full rounded-full bg-lavender opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-lavender" />
              </span>
              {hero.badge}
            </p>

            <h1 className="mt-5 font-heading text-[2.6rem] font-bold leading-[1.04] tracking-[-0.045em] text-mist sm:text-6xl lg:text-[clamp(2.5rem,min(4.4vw,7.2vh),4.5rem)]">
              <span className="hero-core-rise block" style={{ animationDelay: "120ms" }}>{about.title}</span>
              <span className="hero-core-rise mt-2 block" style={{ animationDelay: "320ms" }}>
                <span className="hero-core-shine">{about.lead}</span>
              </span>
            </h1>

            <p className="hero-core-rise mt-4 max-w-lg text-base leading-relaxed sm:text-lg text-muted-foreground" style={{ animationDelay: "520ms" }}>
              {hero.body}
            </p>

            <div className="hero-core-rise mt-6 flex flex-wrap items-center gap-3" style={{ animationDelay: "680ms" }}>
              <a href="#contact" className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-lavender px-7 font-semibold text-graphite shadow-[0_18px_50px_-18px_var(--lavender)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender">
                {contact.cta} <ArrowUpRightIcon className="size-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
              </a>
              <a href="#approach" className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-panel/60 px-7 font-semibold text-mist backdrop-blur transition-colors hover:border-lavender focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender">
                {hero.secondaryCta} <ArrowDownIcon className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Container>
      </div>

      <Container className="max-w-7xl pb-4">
        <div ref={stages} role="group" aria-label={hero.stagesLabel} className="grid gap-3 md:grid-cols-3">
          {about.columns.map(({ label, title, body }, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={stage === index}
              onClick={() => {
                setStage(index);
                setPicked(true);
              }}
              className={cn("relative overflow-hidden rounded-2xl border px-5 py-3.5 text-left backdrop-blur transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender", stage === index ? "border-lavender bg-lavender/10" : "border-line bg-panel/60 hover:border-lavender/60")}
            >
              <span className="absolute inset-x-0 top-0 h-0.5 bg-line" aria-hidden="true">
                {stage === index && (
                  <span
                    key={`${stage}-${touring}`}
                    className={cn("block h-full origin-left bg-lavender", touring && "hero-core-timer")}
                    onAnimationEnd={() => setStage((current) => (current + 1) % about.columns.length)}
                  />
                )}
              </span>
              <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-gold">
                0{index + 1} · {label}
              </span>
              <span className="mt-1.5 block font-heading text-lg font-semibold text-mist">{title}</span>
              <span className="mt-1 block text-[13px] leading-snug text-muted-foreground">{body}</span>
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}
