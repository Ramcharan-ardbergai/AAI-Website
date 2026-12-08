"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { ArrowDownIcon, ArrowUpRightIcon } from "lucide-react";
import { Container } from "@/components/version2/site/Container";
import { about, contact, hero } from "@/lib/version2-content";
import { startIntelligenceCore } from "./intelligence-core";
import "./HeroStory.css";

const query = "(prefers-reduced-motion: no-preference)";
const subscribe = (update: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
};
const getMotion = () => window.matchMedia(query).matches;

/** Intro and three chapters share a pinned stage; only scroll advances the story. */
export function HeroStory() {
  const track = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const motion = useSyncExternalStore(subscribe, getMotion, () => false);

  useEffect(() => {
    if (!canvas.current || !track.current || !viewport.current) return;
    const engine = startIntelligenceCore(canvas.current, hero.stageTags, true);
    const header = track.current.closest(".nano-company")?.querySelector("header");
    const panels = Array.from(viewport.current.querySelectorAll<HTMLElement>(".hero-story-scene"));
    let frame = 0;
    let previousStage = -1;
    const update = () => {
      frame = 0;
      if (!track.current || !viewport.current) return;
      const headerHeight = header?.getBoundingClientRect().height ?? 64;
      track.current.style.setProperty("--hero-top", `${headerHeight}px`);
      const bounds = track.current.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(viewport.current).top) || 64;
      const travel = bounds.height - viewport.current.clientHeight;
      const progress = motion ? Math.max(0, Math.min(1, (top - bounds.top) / Math.max(1, travel))) : 0;
      const timeline = progress * 4.2;
      // A reading pause at every chapter, with reversible scroll-linked travel between.
      let position = 0;
      for (let step = 0; step < 3; step++) {
        const fraction = Math.max(0, Math.min(1, (timeline - (0.65 + step * 1.2)) / 0.55));
        position += fraction * fraction * (3 - 2 * fraction);
      }
      const active = Math.round(position);
      panels.forEach((panel, index) => {
        const offset = index - position;
        panel.style.transform = motion ? `translate3d(${offset * 100}%, 0, 0)` : "none";
        panel.style.opacity = motion ? String(Math.max(0, 1 - Math.abs(offset) * 2)) : "1";
        panel.inert = motion && active !== index;
        panel.setAttribute("aria-hidden", String(motion && active !== index));
      });
      viewport.current.dataset.scene = String(active);
      const stage = Math.max(0, active - 1);
      if (stage !== previousStage) {
        engine.setStage(stage);
        previousStage = stage;
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    if (header) observer.observe(header);
    observer.observe(track.current);
    observer.observe(viewport.current);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      engine.stop();
    };
  }, [motion]);

  return (
    <section ref={track} id="about" className="hero-story border-b border-line" data-motion={motion}>
      <div ref={viewport} className="hero-story-viewport">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div className="hero-core-aurora absolute -left-48 -top-48 size-[42rem] rounded-full bg-lavender/20 blur-[120px]" />
          <div className="hero-core-aurora hero-core-aurora-late absolute -bottom-56 right-0 size-[38rem] rounded-full bg-gold/10 blur-[120px]" />
          <div className="hero-core-floor absolute inset-x-[-50%] bottom-0 h-1/2" />
        </div>
        <canvas ref={canvas} className="hero-story-canvas font-sans" aria-hidden="true" />
        <div className="hero-story-scene hero-story-intro">
        <Container className="hero-story-content">
          <div className="hero-story-copy">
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
        {about.columns.map(({ label, title, body }, index) => (
          <article className="hero-story-scene hero-story-chapter" key={label} aria-label={label}>
            <Container className="hero-story-content">
              <div className="hero-story-copy">
                <p className="hero-story-label font-mono text-gold">0{index + 1} {"\u00b7"} {label}</p>
                <h2 className="font-heading text-mist">{title}</h2>
                <p className="hero-story-description text-muted-foreground">{body}</p>
              </div>
            </Container>
          </article>
        ))}
      </div>
    </section>
  );
}
