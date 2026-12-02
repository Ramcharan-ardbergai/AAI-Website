"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRightIcon, CheckIcon, MessageCircleIcon, PenLineIcon } from "lucide-react";
import { Container } from "@/components/version2/site/Container";
import { Eyebrow } from "@/components/version2/site/Section";
import { openChatEvent } from "@/lib/contact";
import { contact, finale, site } from "@/lib/version2-content";
import { cn } from "@/lib/utils";
import { useMedia } from "./motion";
import { startWordScene } from "./word-scene";
import "./Cards.css";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender";

/** The opening words of a long description, short enough to stay readable in points of light. */
const excerpt = (text: string, limit = 60) => {
  const line = text.trim().replace(/\s+/g, " ");
  if (line.length <= limit) return line;
  const cut = line.slice(0, limit);
  const space = cut.lastIndexOf(" ");
  return `${space > limit / 2 ? cut.slice(0, space) : cut}…`;
};

/**
 * Palette3 closing call: the headline is written in points of light, and so is
 * whatever problem the visitor types, ready to send with the contact form.
 */
export function Finale() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const send = useRef<HTMLAnchorElement>(null);
  const scene = useRef<ReturnType<typeof startWordScene> | null>(null);
  const [problem, setProblem] = useState("");
  // Without motion the headline stays as ordinary text.
  const motion = useMedia("(prefers-reduced-motion: no-preference)");
  const typed = problem.trim();

  useEffect(() => {
    if (!motion || !canvas.current || !stage.current) return;
    const started = startWordScene(canvas.current, stage.current, contact.title);
    scene.current = started;
    return () => {
      started.stop();
      scene.current = null;
    };
  }, [motion]);

  // Waits for a pause in typing before rearranging.
  useEffect(() => {
    const timer = window.setTimeout(() => scene.current?.say(excerpt(problem)), 280);
    return () => window.clearTimeout(timer);
  }, [problem, motion]);

  const powerUp = () => scene.current?.power(true);
  const powerDown = () => scene.current?.power(false);

  return (
    <section id="contact" className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden border-t border-line bg-panel py-14 text-center">
      <canvas ref={canvas} className={cn("pointer-events-none absolute inset-0 -z-10 size-full", !motion && "hidden")} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_60%_50%_at_50%_35%,color-mix(in_srgb,var(--lavender)_16%,transparent),transparent_75%)]" aria-hidden="true" />
      <Container>
        <Eyebrow>{finale.eyebrow}</Eyebrow>
        <div ref={stage} className="mx-auto mt-4 flex h-[clamp(11rem,34vh,20rem)] max-w-5xl items-center justify-center font-heading">
          <h2 className={cn("text-4xl font-bold tracking-tight text-mist sm:text-7xl", motion && "opacity-0")}>{contact.title}</h2>
        </div>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">{contact.body}</p>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            send.current?.click();
          }}
          className="beam mx-auto mt-7 flex max-w-2xl flex-col gap-2 rounded-3xl border border-line bg-graphite p-2 shadow-[0_30px_80px_-40px_var(--lavender)] focus-within:border-lavender sm:flex-row sm:items-end sm:rounded-[2rem]"
        >
          <label htmlFor="finale-problem" className="sr-only">{finale.inputLabel}</label>
          <span className="flex min-w-0 flex-1 items-center gap-3 pl-4">
            <PenLineIcon className="size-5 shrink-0 text-lavender" aria-hidden="true" />
            {/* Grows with longer descriptions; Enter sends, Shift+Enter adds a line. */}
            <textarea id="finale-problem" value={problem} onChange={(event) => setProblem(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); event.currentTarget.form?.requestSubmit(); } }} rows={1} maxLength={1200} autoComplete="off" placeholder={finale.placeholder} className="field-sizing-content max-h-40 w-full min-w-0 resize-none bg-transparent py-3 text-left text-base text-mist outline-none placeholder:text-muted-foreground" />
          </span>
          <a ref={send} href="#contact" data-contact-challenge={typed || undefined} data-contact-replace={typed ? "" : undefined} onPointerEnter={powerUp} onPointerLeave={powerDown} onFocus={powerUp} onBlur={powerDown} className={`group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-lavender px-7 text-base font-semibold text-graphite transition-colors hover:bg-[var(--lavender-hover)] ${focusRing}`}>
            {typed ? finale.send : contact.cta} <ArrowUpRightIcon className="size-5 transition-transform group-hover:rotate-45" aria-hidden="true" />
          </a>
        </form>

        <div role="group" aria-label={finale.suggestionsLabel} className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="text-sm text-muted-foreground" aria-hidden="true">{finale.suggestionsLabel}</span>
          {finale.suggestions.map((suggestion) => (
            <button key={suggestion} type="button" aria-pressed={problem === suggestion} onClick={() => setProblem(problem === suggestion ? "" : suggestion)} className={cn("rounded-full border px-4 py-2 text-sm font-medium transition-colors", focusRing, problem === suggestion ? "border-lavender bg-lavender text-graphite" : "border-line bg-panel text-mist hover:border-lavender")}>
              {suggestion}
            </button>
          ))}
          <button type="button" onClick={() => window.dispatchEvent(new Event(openChatEvent))} className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-lavender hover:underline ${focusRing}`}>
            <MessageCircleIcon className="size-4" aria-hidden="true" /> {finale.chat}
          </button>
        </div>

        <ul className="mt-8 flex flex-wrap justify-center gap-x-7 gap-y-2">
          {finale.promises.map((promise) => (
            <li key={promise} className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckIcon className="size-4 text-lavender" strokeWidth={2.5} aria-hidden="true" />
              {promise}
            </li>
          ))}
        </ul>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-gold">
          {site.domain} · {site.location}
        </p>
      </Container>
    </section>
  );
}
