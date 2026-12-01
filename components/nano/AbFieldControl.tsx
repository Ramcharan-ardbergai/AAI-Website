"use client";

export function AbFieldControl() {
  return (
    <button
      className="ab-field-hero-control"
      type="button"
      aria-label="Disperse or reform the AB particle mark"
      onClick={() => window.dispatchEvent(new Event("ab-field-toggle"))}
    >
      Disperse / reform <span aria-hidden="true">↗</span>
    </button>
  );
}
