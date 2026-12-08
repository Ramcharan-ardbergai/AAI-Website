"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, CheckIcon, XIcon } from "lucide-react";
import { Clip } from "@/components/version2/clips/Clip";
import type { Scene } from "@/components/version2/clips/kit";
import { spotlight } from "@/lib/version2-content";
import { palette1, palette3 } from "@/lib/palettes";
import { cn } from "@/lib/utils";

export type SpotlightItem = {
  /** Short name used on the switcher. */
  tab: string;
  title: string;
  lead: string;
  points?: readonly string[];
  note?: string;
  scene: Scene;
  /** Pre-fills the contact form. */
  contact?: { help?: string; industry?: string };
};

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender";
const round = `flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-mist transition-colors hover:border-lavender hover:text-lavender ${focusRing}`;

type Props = {
  label: string;
  items: SpotlightItem[];
  /** The open item, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
};

/**
 * Shows more about a card on top of the page, so it is in view the moment it is
 * clicked. Visitors can move between sibling cards without closing it.
 */
export function Spotlight({ label, items, index, onChange }: Props) {
  const pathname = usePathname();
  const palette = [...palette1, ...palette3].find((option) => option.href === pathname)?.slug ?? "graphite";
  // Remembers the last item so the closing animation still has something to show.
  const [shown, setShown] = useState(0);
  if (index !== null && index !== shown) setShown(index);
  const current = index ?? shown;
  const item = items[current];
  const go = (step: number) => onChange((current + step + items.length) % items.length);

  return (
    <Dialog.Root open={index !== null} onOpenChange={(open) => !open && onChange(null)}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") go(1);
            if (event.key === "ArrowLeft") go(-1);
          }}
          className={`${pathname === "/" || pathname.startsWith("/palette/") ? `nano-company nano-company-${palette}` : `palette-${palette}`} fixed inset-2 z-50 m-auto flex h-fit max-h-[calc(100dvh-1rem)] max-w-6xl flex-col overflow-hidden rounded-3xl border border-lavender/40 bg-panel font-sans text-mist shadow-[0_50px_140px_-40px_var(--lavender)] transition duration-300 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:translate-y-8 data-starting-style:scale-90 data-starting-style:opacity-0 sm:inset-6 sm:max-h-[calc(100dvh-3rem)]`}
        >
          <div className="flex items-center gap-3 border-b border-line px-4 py-3 sm:px-6">
            <p className="hidden shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-gold md:block">{label}</p>
            <div role="group" aria-label={label} className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto p-1 [scrollbar-width:none] md:flex-wrap md:justify-center">
              {items.map(({ tab }, i) => (
                <button key={tab} type="button" aria-pressed={i === current} onClick={() => onChange(i)} ref={(node) => { if (node && i === current) node.scrollIntoView({ block: "nearest", inline: "nearest" }); }} className={cn("shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors", focusRing, i === current ? "border-lavender bg-lavender text-graphite" : "border-line text-muted-foreground hover:border-lavender hover:text-mist")}>
                  {tab}
                </button>
              ))}
            </div>
            <Dialog.Close aria-label={spotlight.close} className={round}>
              <XIcon className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </div>

          {item && (
            <div className="min-h-0 overflow-y-auto">
              <div key={current} className="grid items-center gap-6 p-4 animate-in fade-in slide-in-from-right-6 duration-500 sm:p-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-10">
                {/* Sized so the whole picture fits in a short window. */}
                <div className="mx-auto w-full max-w-[max(20rem,calc((100dvh-17rem)*1.5))] lg:order-last">
                  <Clip scene={item.scene} />
                </div>
                <div>
                  <Dialog.Title className="font-heading text-2xl font-bold leading-tight tracking-tight text-mist sm:text-3xl">{item.title}</Dialog.Title>
                  <Dialog.Description className="mt-3 text-base leading-relaxed text-muted-foreground">{item.lead}</Dialog.Description>
                  {item.points && (
                    <ul className="mt-5 grid gap-3">
                      {item.points.map((point, i) => (
                        <li key={point} className="flex gap-3 text-sm leading-relaxed text-mist animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-500" style={{ animationDelay: `${200 + i * 140}ms` }}>
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-lavender/20 text-lavender">
                            <CheckIcon className="size-3" strokeWidth={3} aria-hidden="true" />
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                  {item.note && <p className="mt-5 border-l-2 border-gold pl-4 text-sm font-semibold leading-relaxed text-mist">{item.note}</p>}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a href="#contact" data-contact-help={item.contact?.help} data-contact-industry={item.contact?.industry} onClick={() => onChange(null)} className={`inline-flex min-h-11 items-center gap-2 rounded-full bg-lavender px-6 text-sm font-semibold text-graphite transition-colors hover:bg-[var(--lavender-hover)] ${focusRing}`}>
                      {spotlight.cta} <ArrowUpRightIcon className="size-4" aria-hidden="true" />
                    </a>
                    <button type="button" onClick={() => go(-1)} aria-label={spotlight.previous} className={`${round} ml-auto`}>
                      <ArrowLeftIcon className="size-4" aria-hidden="true" />
                    </button>
                    <button type="button" onClick={() => go(1)} aria-label={spotlight.next} className={round}>
                      <ArrowRightIcon className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
