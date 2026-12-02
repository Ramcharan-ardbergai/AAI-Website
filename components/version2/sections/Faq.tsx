import { ArrowUpRightIcon, PlusIcon } from "lucide-react";
import { Eyebrow, Section } from "@/components/version2/site/Section";
import { faq } from "@/lib/version2-content";
import "./Faq.css";

/** Palette3 questions: one answer open at a time, in place. */
export function Faq() {
  return (
    <Section id="questions">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{faq.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">{faq.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{faq.lead}</p>
          <a href="#contact" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full border border-lavender px-6 text-sm font-semibold text-lavender transition-colors hover:bg-lavender hover:text-graphite focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender">
            {faq.cta} <ArrowUpRightIcon className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid content-start gap-3">
          {faq.items.map(({ question, answer }, i) => (
            <details key={question} name="faq" open={i === 0} className="faq-item group rounded-2xl border border-line bg-panel transition-colors open:border-lavender/70 hover:border-lavender/60">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-heading text-base font-semibold text-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender sm:text-lg [&::-webkit-details-marker]:hidden">
                {question}
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-lavender/15 text-lavender transition-[rotate,background-color,color] duration-300 group-open:rotate-45 group-open:bg-lavender group-open:text-graphite" aria-hidden="true">
                  <PlusIcon className="size-4" />
                </span>
              </summary>
              <p className="px-5 pb-5 text-base leading-relaxed text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
