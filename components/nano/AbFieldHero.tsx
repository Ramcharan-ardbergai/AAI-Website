import { about, contact } from "@/lib/version2-content";
import { AbFieldCanvas } from "./AbFieldCanvas";
import { AbFieldControl } from "./AbFieldControl";
import "./AbFieldHero.css";

const accentAt = about.lead.indexOf("connected intelligence");
const leadStart = accentAt >= 0 ? about.lead.slice(0, accentAt) : about.lead;
const leadAccent = accentAt >= 0 ? about.lead.slice(accentAt) : "";

export function AbFieldHero() {
  return (
    <section id="about" className="ab-field-hero" aria-labelledby="ab-field-heading">
      <AbFieldCanvas />
      <div className="ab-field-hero-shade" aria-hidden="true" />
      <div className="nano-wrap ab-field-hero-inner">
        <div className="ab-field-hero-copy">
          <p className="nano-situation">{about.title}</p>
          <h1 id="ab-field-heading" className="nano-h1 ab-field-hero-title">
            {leadStart}<span className="nano-accent">{leadAccent}</span>
          </h1>
          <div className="nano-actions">
            <a href="#contact" className="nano-btn">{contact.cta} <span aria-hidden="true">↗</span></a>
            <a href="#approach" className="nano-btn nano-btn-ghost">Our approach <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="ab-field-hero-visual-label">
          <span>AB / PARTICLE FIELD</span>
          <AbFieldControl />
        </div>
      </div>
      <a href="#intro" className="ab-field-hero-scroll">Explore the story <span aria-hidden="true">↓</span></a>
    </section>
  );
}
