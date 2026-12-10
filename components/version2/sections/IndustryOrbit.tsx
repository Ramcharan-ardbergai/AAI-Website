"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, CarFrontIcon, FactoryIcon, FlaskConicalIcon, HeartPulseIcon, LandmarkIcon, PlayIcon, RadioTowerIcon, ShoppingBagIcon, TruckIcon, WorkflowIcon, ZapIcon } from "lucide-react";
import Link from "next/link";
import { industries, industryAnchor, palette3IndustryDetails, spotlight } from "@/lib/version2-content";
import { cn } from "@/lib/utils";
import { industryScreens } from "@/components/version2/clips/screens/industries";
import { Spotlight } from "./Spotlight";
import "./IndustryOrbit.css";

export const industryIcons = [FlaskConicalIcon, FactoryIcon, LandmarkIcon, ZapIcon, HeartPulseIcon, ShoppingBagIcon, TruckIcon, RadioTowerIcon, CarFrontIcon];

const count = industries.items.length;
/** Nine nodes on the outer ring, the first at twelve o'clock, going clockwise. `at(r)` is the point r units from the centre of a 100-unit square. */
const nodes = industries.items.map((_, i) => {
  const angle = ((-90 + (360 / count) * i) * Math.PI) / 180;
  return { angle, at: (r: number) => ({ x: 50 + r * Math.cos(angle), y: 50 + r * Math.sin(angle) }) };
});

/** The stretch of the outer ring from node i clockwise to the next node. It draws itself as the tour waits. */
const arc = (i: number) => {
  const step = (Math.PI * 2) / count;
  const from = nodes[i].angle + 0.2;
  const to = nodes[i].angle + step - 0.2;
  const point = (a: number) => `${50 + 40 * Math.cos(a)} ${50 + 40 * Math.sin(a)}`;
  return `M ${point(from)} A 40 40 0 0 1 ${point(to)}`;
};

const pad = (n: number) => String(n).padStart(2, "0");

const motionQuery = "(prefers-reduced-motion: reduce)";
const allowsMotion = () => !window.matchMedia(motionQuery).matches;
const subscribeMotion = (onChange: () => void) => {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

const roundButton = "flex size-11 items-center justify-center rounded-full border border-line text-mist transition-colors hover:border-lavender hover:text-lavender focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender";

/**
 * Industries as a numbered list beside the selected one. Once on screen it moves
 * from industry to industry on its own (3 seconds each). Pointing at a
 * name shows it and holds the tour until the pointer leaves; clicking one stops
 * the tour.
 */
export function IndustryOrbit() {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const motion = useSyncExternalStore(subscribeMotion, allowsMotion, () => false);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState<number | null>(null);
  const touring = motion && !picked && inView && opened === null;
  const { title, body, signals } = industries.items[active];
  const detail = palette3IndustryDetails[active];

  const pick = (index: number) => {
    setActive((index + count) % count);
    setPicked(true);
  };

  /** Selects an industry and shows it up close. */
  const show = (index: number) => {
    pick(index);
    setOpened(index);
  };

  const pointing = (index: number) => ({
    onPointerEnter: (event: React.PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      setActive(index);
      setHeld(true);
    },
    onPointerLeave: () => setHeld(false),
  });

  // The tour runs only while the section is on screen, so it starts on arrival.
  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  // Header menu links point at #industry-…: select that industry. Router links
  // don't fire "hashchange", so clicks on those anchors are watched as well.
  useEffect(() => {
    const select = (hash: string) => {
      const index = industries.items.findIndex((item) => `#${industryAnchor(item.title)}` === hash);
      if (index < 0) return;
      setActive(index);
      setPicked(true);
    };
    const onHash = () => select(window.location.hash);
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a[href*='#']");
      if (link instanceof HTMLAnchorElement) select(link.hash);
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div ref={root} className="industry-orbit relative mt-12 border-y border-line py-10">
      {industries.items.map((item) => (
        <span key={item.title} id={industryAnchor(item.title)} className="absolute top-0 scroll-mt-24" aria-hidden="true" />
      ))}

      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div className="relative mx-auto aspect-square w-full max-w-[34rem]" role="group" aria-label={industries.eyebrow}>
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" fill="none" aria-hidden="true">
            <circle cx="50" cy="50" r="40" stroke="var(--line)" strokeWidth="0.3" />
            <circle cx="50" cy="50" r="29" stroke="var(--line)" strokeWidth="0.3" strokeDasharray="0.3 1.4" strokeLinecap="round" />
            <circle cx="50" cy="50" r="25" stroke="var(--lavender)" strokeOpacity="0.45" strokeWidth="0.5" />
            {nodes.map((node, i) => (
              <line key={i} x1={node.at(15).x} y1={node.at(15).y} x2={node.at(40).x} y2={node.at(40).y} stroke="var(--line)" strokeWidth="0.3" strokeOpacity={i === active ? 0 : 1} />
            ))}
            <circle cx="50" cy="50" r="15" fill="var(--panel)" stroke="var(--line)" strokeWidth="0.3" />
            {/* The active spoke, with a gold signal travelling in to the core. */}
            <line x1={nodes[active].at(34).x} y1={nodes[active].at(34).y} x2={nodes[active].at(15).x} y2={nodes[active].at(15).y} stroke="var(--lavender)" strokeWidth="0.7" strokeDasharray="1.6 1.2" />
            {motion && nodes.map((node, i) => i !== active && (
              <circle
                key={i}
                className="industry-orbit-flow"
                cx={node.at(38).x}
                cy={node.at(38).y}
                r="0.8"
                fill="var(--lavender)"
                style={{ "--dx": node.at(16).x - node.at(38).x, "--dy": node.at(16).y - node.at(38).y, animationDelay: `${-((i * 1.3) % 4)}s` } as React.CSSProperties}
              />
            ))}
            <circle key={`pulse-${active}`} className="industry-orbit-pulse" cx="50" cy="50" r="15" stroke="var(--lavender)" strokeWidth="0.5" />
            <path
              key={`arc-${active}-${touring}`}
              d={arc(active)}
              pathLength={1}
              className={touring ? "industry-orbit-arc" : undefined}
              stroke="var(--mist, #fff)"
              strokeOpacity="0.85"
              strokeWidth="0.7"
              strokeLinecap="round"
              strokeDasharray={touring ? undefined : "0.12 1"}
              style={{ animationPlayState: held ? "paused" : undefined }}
            />
            <circle
              key={`${active}-${touring}`}
              className={touring ? "industry-orbit-travel" : undefined}
              cx={nodes[active].at(33).x}
              cy={nodes[active].at(33).y}
              r="1.3"
              fill="var(--gold)"
              style={{
                "--dx": nodes[active].at(17).x - nodes[active].at(33).x,
                "--dy": nodes[active].at(17).y - nodes[active].at(33).y,
                transform: touring ? undefined : `translate(${(nodes[active].at(24).x - nodes[active].at(33).x)}px, ${(nodes[active].at(24).y - nodes[active].at(33).y)}px)`,
                animationPlayState: held ? "paused" : undefined,
              } as React.CSSProperties}
              onAnimationEnd={() => setActive((current) => (current + 1) % count)}
            />
          </svg>

          <div key={active} className="pointer-events-none absolute left-1/2 top-1/2 flex size-[26%] -translate-x-1/2 -translate-y-1/2 items-center justify-center text-lavender animate-in fade-in zoom-in-95 duration-300" aria-hidden="true">
            {(() => {
              const Icon = industryIcons[active] ?? WorkflowIcon;
              return <Icon className="size-1/2" strokeWidth={1.25} />;
            })()}
          </div>

          {industries.items.map((item, i) => {
            const Icon = industryIcons[i] ?? WorkflowIcon;
            const on = i === active;
            const { x, y } = nodes[i].at(40);
            return (
              <button
                key={item.title}
                type="button"
                aria-label={item.title}
                aria-pressed={on}
                aria-haspopup="dialog"
                onClick={() => show(i)}
                {...pointing(i)}
                style={{ left: `${x}%`, top: `${y}%` }}
                className={cn(
                  "absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender",
                  on ? "size-[14%] border-lavender bg-lavender text-graphite" : "size-[12%] border-line bg-panel text-mist hover:border-lavender hover:text-lavender",
                )}
              >
                <Icon className="size-[40%]" strokeWidth={1.5} aria-hidden="true" />
              </button>
            );
          })}
        </div>

        <div aria-live={picked ? "polite" : "off"} className="min-w-0">
          <div key={active} className="min-h-[23rem] animate-in fade-in slide-in-from-bottom-2 duration-200">
            <p className="font-mono text-6xl font-bold leading-none text-lavender/25 sm:text-7xl" aria-hidden="true">{pad(active + 1)}</p>
            <h3 className="mt-3 font-heading text-3xl font-bold tracking-tight text-mist sm:text-4xl">{title}</h3>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">{body}</p>
            <p className="mt-7 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-gold">Signals we connect</p>
            <ul className="mt-3">
              {signals.map((signal, i) => (
                <li key={signal} className="relative flex items-center gap-3 py-1.5 text-sm font-medium text-mist">
                  {i < signals.length - 1 && <span className="absolute left-[4.5px] top-1/2 h-full w-px bg-lavender/50" aria-hidden="true" />}
                  <span className="relative size-2.5 rounded-full border-2 border-lavender bg-graphite" aria-hidden="true" />
                  {signal}
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-lg font-serif text-lg italic text-mist">{detail.tease}</p>
            <button type="button" aria-haspopup="dialog" onClick={() => show(active)} className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-full bg-lavender py-1.5 pl-2 pr-6 text-sm font-semibold text-graphite transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender">
              <span className="flex size-9 items-center justify-center rounded-full bg-graphite text-lavender">
                <PlayIcon className="size-3.5 fill-current" aria-hidden="true" />
              </span>
              {spotlight.watch}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
            <Link href="#contact" data-contact-industry={title} className="inline-flex min-h-11 items-center gap-2 border-b border-lavender font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-lavender transition-colors hover:text-mist focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lavender">
              Discuss this industry <ArrowUpRightIcon className="size-4" aria-hidden="true" />
            </Link>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => pick(active - 1)} className={roundButton} aria-label="Previous industry">
                <ArrowLeftIcon className="size-4" aria-hidden="true" />
              </button>
              <span className="font-mono text-xs text-muted-foreground">{pad(active + 1)} / {pad(count)}</span>
              <button type="button" onClick={() => pick(active + 1)} className={roundButton} aria-label="Next industry">
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <Spotlight
        label={industries.eyebrow}
        index={opened}
        onChange={(index) => (index === null ? setOpened(null) : show(index))}
        items={industries.items.map((item, i) => ({
          tab: item.title,
          title: item.title,
          lead: item.body,
          points: palette3IndustryDetails[i].provide,
          note: palette3IndustryDetails[i].outcome,
          scene: industryScreens[i],
          contact: { industry: item.title },
        }))}
      />
    </div>
  );
}
