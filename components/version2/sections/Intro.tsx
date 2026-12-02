"use client";

import { useState } from "react";
import { ArrowUpRightIcon, FlaskConicalIcon, RocketIcon, UsersRoundIcon } from "lucide-react";
import { Eyebrow, Section } from "@/components/version2/site/Section";
import { aboutArdbergaiDetails, intro } from "@/lib/version2-content";
import { cn } from "@/lib/utils";
import { aboutScreens } from "@/components/version2/clips/screens/services";
import { follow, rest } from "./motion";
import { Spotlight } from "./Spotlight";
import "./Cards.css";

const icons = [FlaskConicalIcon, RocketIcon, UsersRoundIcon];

type Point = [number, number];

/** A small network: layers of nodes, every node linked to the next layer. */
function Net({ layers }: { layers: Point[][] }) {
  const links = layers.slice(1).flatMap((next, l) => layers[l].flatMap((a) => next.map((b) => `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`)));
  return (
    <>
      <path d={links.join("")} className="stroke-line" strokeWidth="0.8" />
      {layers.flat().map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" className="proof-blink fill-graphite stroke-lavender" strokeWidth="1.2" style={{ animationDelay: `${(i % 5) * 0.35}s` }} />
      ))}
    </>
  );
}

const column = (x: number, count: number): Point[] => Array.from({ length: count }, (_, i) => [x, 60 + (i - (count - 1) / 2) * 22]);

/** One path through the network stays lit, from an answer back to its source. */
function EvidenceArt() {
  return (
    <>
      <Net layers={[column(40, 4), column(100, 5), column(160, 5), column(220, 3), column(264, 1)]} />
      <path d="M264 60L220 38L160 60L100 38L40 27" pathLength="100" className="proof-pulse stroke-gold" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="60 140" />
      <circle cx="264" cy="60" r="7" className="fill-gold" />
      <circle cx="40" cy="27" r="5" className="fill-gold" />
    </>
  );
}

/** Signals running steadily through a deep model. */
function ProductionArt() {
  return (
    <>
      <Net layers={[column(30, 3), column(78, 5), column(126, 4), column(174, 4), column(222, 5), column(270, 3)]} />
      {["M30 38L78 60L126 27L174 71L222 38L270 60", "M30 82L78 38L126 93L174 49L222 104L270 82"].map((d, i) => (
        <path key={d} d={d} pathLength="100" className="proof-pulse stroke-lavender" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="30 170" style={{ animationDelay: `${i * -1.6}s` }} />
      ))}
    </>
  );
}

/** Two sources of knowledge, yours and ours, feeding one model. */
function PartnershipArt() {
  return (
    <>
      <Net layers={[column(150, 5), column(210, 4), column(262, 1)]} />
      {[27, 93].map((y, side) =>
        [-18, 0, 18].map((offset) => (
          <path key={`${y}${offset}`} d={`M30 ${y + offset}C90 ${y + offset} 90 60 150 60`} className={cn("proof-flow", side ? "stroke-gold" : "stroke-lavender")} strokeWidth="1.2" strokeDasharray="4 3" />
        )),
      )}
      <circle cx="262" cy="60" r="7" className="fill-mist" />
    </>
  );
}

const art = [EvidenceArt, ProductionArt, PartnershipArt];

/** A heading whose words light up as it is scrolled into view. */
export function Lit({ text, from = 0 }: { text: string; from?: number }) {
  return text.split(" ").map((word, i) => (
    <span key={i}>
      <span className="word-light" style={{ "--word": from + i } as React.CSSProperties}>{word}</span>{" "}
    </span>
  ));
}

export function Intro() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Section id="intro" className="relative isolate overflow-hidden bg-panel">
      <div className="pointer-events-none absolute -right-40 top-10 -z-10 size-[34rem] rounded-full bg-lavender/10 blur-[110px]" aria-hidden="true" />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end lg:gap-14">
        <div>
          <Eyebrow>{intro.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            <Lit text={intro.title} />
          </h2>
          <p className="mt-6 font-serif text-xl italic text-muted-foreground sm:text-2xl">
            <Lit text={intro.body} from={intro.title.split(" ").length} />
          </p>
        </div>
        <p className="border-l-2 border-lavender pl-5 text-base leading-relaxed text-muted-foreground">{aboutArdbergaiDetails.why}</p>
      </div>

      <ul className="mt-12 grid gap-5 md:grid-cols-3">
        {aboutArdbergaiDetails.proof.map((item, i) => {
          const Icon = icons[i];
          const Art = art[i];
          return (
            <li key={item.title} className="card-reveal flex">
              <button type="button" aria-haspopup="dialog" onClick={() => setOpen(i)} onPointerMove={follow} onPointerLeave={rest} className="card-glow group relative flex w-full flex-col items-start overflow-hidden rounded-3xl border border-line bg-elevated text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender">
                <span className="proof-art block w-full border-b border-line bg-graphite/60" aria-hidden="true">
                  <svg viewBox="0 0 300 120" className="mx-auto h-36 w-full" fill="none">
                    <Art />
                  </svg>
                </span>
                <span className="flex w-full flex-1 flex-col items-start p-6">
                  <span className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-lavender/15 text-lavender">
                      <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="font-heading text-lg font-bold text-mist">{item.title}</span>
                  </span>
                  <span className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</span>
                  <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-lavender">
                    {aboutArdbergaiDetails.revealLabel}
                    <ArrowUpRightIcon className="size-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
                  </span>
                </span>
                <span className="card-spot" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>

      <Spotlight
        label={aboutArdbergaiDetails.heading}
        index={open}
        onChange={setOpen}
        items={aboutArdbergaiDetails.proof.map((item, i) => ({
          tab: item.tab,
          title: item.title,
          lead: item.body,
          points: item.points,
          scene: aboutScreens[i],
        }))}
      />
    </Section>
  );
}
