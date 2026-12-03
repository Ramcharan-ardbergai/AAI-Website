"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRightIcon, CheckIcon, MessageCircleIcon } from "lucide-react";
import { Container } from "@/components/version2/site/Container";
import { Eyebrow } from "@/components/version2/site/Section";
import { openChatEvent } from "@/lib/contact";
import { contact, finale, site } from "@/lib/version2-content";
import { cn } from "@/lib/utils";
import { useMedia } from "./motion";
import { startWordScene } from "./word-scene";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender";

/** Palette3 closing call: the headline is written in points of light. */
export function Finale() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  // Without motion the headline stays as ordinary text.
  const motion = useMedia("(prefers-reduced-motion: no-preference)");

  useEffect(() => {
    if (!motion || !canvas.current || !stage.current) return;
    const scene = startWordScene(canvas.current, stage.current, contact.title);
    return () => scene.stop();
  }, [motion]);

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

        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <a href="#contact" className={`group inline-flex min-h-12 items-center gap-2 rounded-full bg-lavender px-7 text-base font-semibold text-graphite transition-colors hover:bg-[var(--lavender-hover)] ${focusRing}`}>
            {contact.cta} <ArrowUpRightIcon className="size-5 transition-transform group-hover:rotate-45" aria-hidden="true" />
          </a>
          <button type="button" onClick={() => window.dispatchEvent(new Event(openChatEvent))} className={`inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-sm font-semibold text-lavender hover:underline ${focusRing}`}>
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
