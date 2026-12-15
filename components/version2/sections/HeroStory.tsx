"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowDownIcon, ArrowUpRightIcon } from "lucide-react";
import { Container } from "@/components/version2/site/Container";
import { about, contact, hero } from "@/lib/version2-content";
import { startIntelligenceCore } from "./intelligence-core";
import { useCursorTracking } from "./cursor-tracking";
import { ReactiveText } from "./ReactiveText";
import { AbFieldCanvas } from "@/components/nano/AbFieldCanvas";
import "@/components/nano/AbFieldHero.css";
import { dampScroll } from "./scroll-motion";
import "./HeroStory.css";

const query = "(prefers-reduced-motion: no-preference) and (min-height: 601px)";
const subscribe = (update: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
};
const getMotion = () => window.matchMedia(query).matches;

// Split about.lead to isolate "connected intelligence" for reactive text
const accentPhrase = "connected intelligence";
const accentIndex = about.lead.indexOf(accentPhrase);
const leadBefore = accentIndex > 0 ? about.lead.slice(0, accentIndex) : "";
const leadAccent = accentIndex > 0 ? accentPhrase : "";
const leadAfter = accentIndex > 0 ? about.lead.slice(accentIndex + accentPhrase.length) : about.lead;

/** Intro and three chapters share a pinned stage; only scroll advances the story. */
/** `orbit` is Palette3: the story opens on a dot logo that scatters into its own network canvas. */
export function HeroStory({ orbit = false }: { orbit?: boolean }) {
  const logoProgress = useRef(0);
  const track = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const motion = useSyncExternalStore(subscribe, getMotion, () => false);
  
  const [auroraPosition, setAuroraPosition] = useState({ x: -12, y: -12 });

  // Track cursor for responsive aurora blobs
  useCursorTracking(track, {
    smoothing: 0.1,
    boundToElement: false,
    onUpdate: (pos) => {
      if (motion && pos.isActive) {
        // Move aurora subtly based on cursor position
        // Keep the original offset but shift slightly with cursor
        const x = -12 + pos.normalizedX * 8;
        const y = -12 + pos.normalizedY * 6;
        setAuroraPosition({ x, y });
      } else {
        // Return to default position
        setAuroraPosition({ x: -12, y: -12 });
      }
    }
  }, [motion]);

  useEffect(() => {
    if (!canvas.current || !track.current || !viewport.current) return;
    const engine = startIntelligenceCore(canvas.current, hero.stageTags, !orbit);
    const header = track.current.closest(".nano-company, .orbit-world")?.querySelector("header");
    const panels = Array.from(viewport.current.querySelectorAll<HTMLElement>(".hero-story-scene"));
    let frame = 0;
    let previousStage = -1;
    let smoothProgress: number | null = null;
    let lastStamp = 0;
    const update = (stamp = performance.now()) => {
      frame = 0;
      if (!track.current || !viewport.current) return;
      const headerHeight = header?.getBoundingClientRect().height ?? 64;
      track.current.style.setProperty("--hero-top", `${headerHeight}px`);
      const bounds = track.current.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(viewport.current).top) || 64;
      const travel = bounds.height - viewport.current.clientHeight;
      const progress = motion ? Math.max(0, Math.min(1, (top - bounds.top) / Math.max(1, travel))) : 0;
      // Palette3 eases towards the scroll position; Palette1 follows it directly.
      const elapsed = lastStamp ? (stamp - lastStamp) / 1000 : 1 / 60;
      lastStamp = stamp;
      smoothProgress = !orbit || !motion || smoothProgress === null ? progress : dampScroll(smoothProgress, progress, elapsed);
      if (smoothProgress !== progress) frame = requestAnimationFrame(update);
      const timeline = smoothProgress * 4.2;
      // A reading pause at every chapter, with reversible scroll-linked travel between.
      let position = 0;
      for (let step = 0; step < 3; step++) {
        const fraction = Math.max(0, Math.min(1, (timeline - (0.65 + step * 1.2)) / 0.55));
        position += fraction * fraction * (3 - 2 * fraction);
      }
      if (orbit) {
        const openingProgress = Math.min(1, position);
        logoProgress.current = openingProgress;
        // First disperse the logo, then hand over to the chapter canvas.
        const handoff = Math.max(0, Math.min(1, (openingProgress - 0.35) / 0.65));
        viewport.current.style.setProperty("--hero-dots", String(handoff * handoff * (3 - 2 * handoff)));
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
    const surface = viewport.current;
    // Both input axes drive the same document-scroll timeline; vertical input
    // remains native, so the page resumes normally after the sticky sequence.
    const advance = (delta: number) => {
      if (!motion || !track.current || !delta) return false;
      const box = track.current.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(surface).top) || 64;
      if (box.top > top + 2 || box.bottom < top + surface.clientHeight - 2) return false;
      if (window.scrollY <= 0 && delta < 0) return false;
      window.scrollBy({ top: delta, behavior: "instant" });
      return true;
    };
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? surface.clientHeight : 1;
      if (advance(event.deltaX * unit)) event.preventDefault();
    };
    let touch: { x: number; y: number; lastX: number; axis: "x" | "y" | null } | null = null;
    const touchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) { touch = null; return; }
      const point = event.touches[0];
      touch = { x: point.clientX, y: point.clientY, lastX: point.clientX, axis: null };
    };
    const touchMove = (event: TouchEvent) => {
      if (!touch || event.touches.length !== 1) { touch = null; return; }
      const point = event.touches[0];
      const dx = point.clientX - touch.x;
      const dy = point.clientY - touch.y;
      if (!touch.axis && Math.max(Math.abs(dx), Math.abs(dy)) >= 8) touch.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (touch.axis === "x") {
        const distance = Math.max(1, (track.current!.offsetHeight - surface.clientHeight) / (surface.clientWidth * 3));
        if (advance((touch.lastX - point.clientX) * distance)) event.preventDefault();
        touch.lastX = point.clientX;
      }
    };
    const touchEnd = () => { touch = null; };
    surface.addEventListener("wheel", wheel, { passive: false });
    surface.addEventListener("touchstart", touchStart, { passive: true });
    surface.addEventListener("touchmove", touchMove, { passive: false });
    surface.addEventListener("touchend", touchEnd);
    surface.addEventListener("touchcancel", touchEnd);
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
      surface.removeEventListener("wheel", wheel);
      surface.removeEventListener("touchstart", touchStart);
      surface.removeEventListener("touchmove", touchMove);
      surface.removeEventListener("touchend", touchEnd);
      surface.removeEventListener("touchcancel", touchEnd);
      engine.stop();
    };
  }, [motion, orbit]);

  return (
    <section ref={track} id="about" className="hero-story border-b border-line" data-motion={motion}>
      <div ref={viewport} className="hero-story-viewport">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div 
            className="hero-core-aurora absolute size-[42rem] rounded-full bg-lavender/20 blur-[120px] transition-[top,left] duration-300 ease-out" 
            style={{
              left: `${auroraPosition.x}rem`,
              top: `${auroraPosition.y}rem`
            }}
          />
          <div className="hero-core-aurora hero-core-aurora-late absolute -bottom-56 right-0 size-[38rem] rounded-full bg-gold/10 blur-[120px]" />
          <div className="hero-core-floor absolute inset-x-[-50%] bottom-0 h-1/2" />
        </div>
        {orbit && (
          <div className="hero-story-logo ab-field-hero" aria-hidden="true">
            <AbFieldCanvas scrollProgress={logoProgress} />
          </div>
        )}
        <canvas ref={canvas} className="hero-story-canvas font-sans" aria-hidden="true" />
        {/* Smooth gradient transition to next section */}
        <div className="pointer-events-none absolute inset-x-0 -bottom-px z-10 h-32 bg-gradient-to-b from-transparent to-panel" aria-hidden="true" />
        <div className="hero-story-scene hero-story-intro">
        <Container className="hero-story-content">
          <div className="hero-story-copy">
            <h1 className="mt-5 font-heading text-[2.6rem] font-bold leading-[1.04] tracking-[-0.045em] text-mist sm:text-6xl lg:text-[clamp(2.5rem,min(4.4vw,7.2vh),4.5rem)]">
              <span className={orbit ? "hero-core-rise block font-normal" : "hero-core-rise block"} style={{ animationDelay: "120ms" }}>{about.title}</span>
              <span className="hero-core-rise mt-2 block" style={{ animationDelay: "320ms" }}>
                <span className={orbit ? "text-lavender" : "hero-core-shine"}>
                  {leadBefore}
                  <ReactiveText className="text-lavender" strength={0.6} radius={180}>
                    {leadAccent}
                  </ReactiveText>
                  {leadAfter}
                </span>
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
          {orbit && (
            <div className="hero-opening-feature" aria-label="AIDLC AI-assisted software delivery governance">
              <p className="hero-opening-feature-eyebrow">Our product: AIDLC | AI-assisted SDLC governance</p>
              <h2 className="hero-opening-feature-title">
                <span>Govern. Verify. Trust</span>
                <span>AI-Assisted <strong>Delivery.</strong></span>
              </h2>
              <p className="hero-opening-feature-description">AI governance for the complete software development lifecycle.</p>
              <div className="hero-opening-feature-grid">
                <div>
                  <h3>Governed AI Agents</h3>
                  <p>Standards, approvals and policy gates</p>
                </div>
                <div>
                  <h3>Evidence-Based Delivery</h3>
                  <p>Test runs, audit logs, deployment proof</p>
                </div>
                <div>
                  <h3>Enterprise Integrations</h3>
                  <p>MCP tools</p>
                </div>
                <div>
                  <h3>Business Value</h3>
                  <p>Less delivery risk, more transparency</p>
                </div>
              </div>
            </div>
          )}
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
