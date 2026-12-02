"use client";

import { useState } from "react";
import { ArrowUpRightIcon, BellRingIcon, CheckIcon, FileSearchIcon, WorkflowIcon } from "lucide-react";
import { Eyebrow, Section } from "@/components/version2/site/Section";
import { industries, palette3IndustryDetails, sketcher } from "@/lib/version2-content";
import { cn } from "@/lib/utils";
import { industryIcons } from "./IndustryOrbit";
import "./Sketcher.css";
import "./Cards.css";

const painIcons = [FileSearchIcon, BellRingIcon, WorkflowIcon];
const label = "font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-gold";
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender";

/** Lines carrying data from one column of the sketch to the next. */
function Wires({ from }: { from: "many" | "one" }) {
  const ys = from === "many" ? [18, 50, 82] : [50];
  return (
    <div className="relative h-10 md:h-auto" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 hidden size-full md:block" fill="none">
        {ys.map((y) => <path key={y} d={`M0 ${y} C50 ${y} 50 50 100 50`} className="sketch-wire stroke-lavender" strokeWidth="2" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />)}
      </svg>
      <span className="sketch-drop absolute left-1/2 top-1 h-8 w-0.5 -translate-x-1/2 md:hidden" />
    </div>
  );
}

/**
 * A new Palette3 feature: the visitor picks an industry and a problem, sees how
 * a first release could look, and can send it with the contact form.
 */
export function Sketcher() {
  const [industry, setIndustry] = useState(0);
  const [pain, setPain] = useState(0);
  const world = industries.items[industry];
  const idea = sketcher.pains[pain];
  const Icon = painIcons[pain];
  const key = `${industry}-${pain}`;
  const challenge = `${idea.label}. We are interested in ${idea.name.toLowerCase()} for ${world.title}.`;

  return (
    <Section id="sketch" className="relative isolate overflow-hidden border-t border-line bg-panel">
      <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 size-[34rem] rounded-full bg-lavender/10 blur-[110px]" aria-hidden="true" />
      <Eyebrow>{sketcher.eyebrow}</Eyebrow>
      <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">{sketcher.title}</h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{sketcher.lead}</p>

      <div className="mt-10 grid gap-6">
        <fieldset>
          <legend className={label}>1 · {sketcher.industryLabel}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {industries.items.map(({ title }, i) => {
              const IndustryIcon = industryIcons[i];
              return (
                <button key={title} type="button" aria-pressed={industry === i} onClick={() => setIndustry(i)} className={cn("inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors", focusRing, industry === i ? "border-lavender bg-lavender text-graphite" : "border-line bg-elevated text-mist hover:border-lavender")}>
                  <IndustryIcon className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  {title}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className={label}>2 · {sketcher.painLabel}</legend>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {sketcher.pains.map((option, i) => {
              const PainIcon = painIcons[i];
              return (
                <button key={option.label} type="button" aria-pressed={pain === i} onClick={() => setPain(i)} className={cn("flex min-h-16 items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold text-mist transition-colors", focusRing, pain === i ? "border-lavender bg-lavender/15" : "border-line bg-elevated hover:border-lavender")}>
                  <PainIcon className="size-5 shrink-0 text-lavender" strokeWidth={1.75} aria-hidden="true" />
                  {option.label}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="beam mt-8 rounded-3xl border border-line bg-graphite">
        <div aria-live="polite" className="p-5 sm:p-8">
          <p className="font-heading text-2xl font-bold tracking-tight text-mist sm:text-3xl">
            {idea.name} <span className="text-muted-foreground">· {world.title}</span>
          </p>

          <div key={key} className="mt-6 grid md:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)_4rem_minmax(0,1fr)]">
            <div className="flex flex-col justify-center">
              <p className={label}>{sketcher.sourcesLabel}</p>
              <ul className="mt-3 grid gap-2">
                {world.signals.map((signal, i) => (
                  <li key={signal} className="rounded-xl border border-dashed border-muted-foreground/60 bg-panel px-4 py-3 text-sm font-medium text-mist animate-in fade-in slide-in-from-left-6 fill-mode-both duration-500" style={{ animationDelay: `${i * 100}ms` }}>
                    {signal}
                  </li>
                ))}
              </ul>
            </div>
            <Wires from="many" />
            <div className="flex flex-col items-center justify-center rounded-2xl border border-lavender/50 bg-panel p-5 text-center animate-in fade-in zoom-in-75 fill-mode-both delay-300 duration-500">
              <span className="relative flex size-20 items-center justify-center" aria-hidden="true">
                <span className="sketch-spin absolute inset-0 rounded-full border-2 border-dashed border-lavender/60" />
                <span className="flex size-14 items-center justify-center rounded-full bg-lavender/20 text-lavender">
                  <Icon className="size-7" strokeWidth={1.5} />
                </span>
              </span>
              <p className={`${label} mt-4`}>{sketcher.engineLabel}</p>
              <p className="mt-1 font-heading text-lg font-bold text-mist">{idea.engine}</p>
            </div>
            <Wires from="one" />
            <div className="flex flex-col items-center justify-center rounded-2xl bg-lavender p-5 text-center text-graphite animate-in fade-in slide-in-from-right-6 fill-mode-both delay-500 duration-500">
              <CheckIcon className="size-10" strokeWidth={2} aria-hidden="true" />
              <p className="mt-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em]">{sketcher.resultLabel}</p>
              <p className="mt-1 font-heading text-xl font-bold">{idea.result}</p>
            </div>
          </div>

          <div className="mt-8 grid gap-8 border-t border-line pt-6 lg:grid-cols-2">
            <div>
              <p className={label}>{sketcher.planLabel}</p>
              <ol className="mt-3 grid gap-3">
                {idea.steps.map((step, i) => (
                  <li key={step} className="flex gap-3 text-sm leading-relaxed text-mist">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-lavender/20 font-mono text-[11px] font-bold text-lavender">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
            <div className="flex flex-col">
              <p className={label}>{sketcher.ideasLabel} {world.title}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {palette3IndustryDetails[industry].provide.map((item) => (
                  <li key={item} className="rounded-lg border border-line px-3 py-2 text-sm text-muted-foreground">{item}</li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col items-start gap-3 pt-6">
                <a href="#contact" data-contact-industry={world.title} data-contact-challenge={challenge} className={`inline-flex min-h-12 items-center gap-2 rounded-full bg-lavender px-7 font-semibold text-graphite transition-colors hover:bg-[var(--lavender-hover)] ${focusRing}`}>
                  {sketcher.cta} <ArrowUpRightIcon className="size-4" aria-hidden="true" />
                </a>
                <p className="text-xs text-muted-foreground">{sketcher.note}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
