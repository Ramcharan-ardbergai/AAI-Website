import Link from "next/link";
import { footer, site } from "@/lib/version2-content";
import { ThemePicker } from "./ThemePicker";

const links = [
  { label: "Approach", href: "#approach" },
  { label: "What we offer", href: "#offer" },
  { label: "Industries", href: "#industries" },
];

const versionLinks = [
  { href: "/palette4", label: "Palette 4 - Original Lab" },
  { href: "/", label: "Palette 1 · Lab" },
  { href: "/palette/violet", label: "Palette 1 · Violet" },
  { href: "/palette/signal", label: "Palette 1 · Signal" },
  { href: "/palette/navy", label: "Palette 1 · Navy" },
  { href: "/palette2", label: "Palette 2 · Nanobots" },
  { href: "/palette3", label: "Palette 3 · Orbit" },
];

export function NanoHeader({ pathname }: { pathname: string }) {
  return (
    <header className="nano-header">
      <div className="nano-wrap nano-header-row">
        <a href="#about" className="nano-logo" aria-label="ArdbergAI home">
          {/* The PNG is used as a stencil so the mark takes the theme's Logo colour. */}
          <span className="nano-logo-mark" aria-hidden="true" />
          <span className="site-brand-name">
            Ardberg<span className="nano-accent">AI</span>
          </span>
        </a>
        <nav aria-label="Main" className="nano-nav">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nano-header-actions">
          <details className="nano-version-menu">
            <summary className="nano-theme-trigger">
              {pathname === "/palette4" ? "Palette 4" : pathname === "/palette2" ? "Palette 2" : "Palette 1"}
              <span aria-hidden="true">▾</span>
            </summary>
            <nav aria-label="Design palettes" className="nano-version-options">
              {versionLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </details>
          {pathname === "/palette2" && <ThemePicker />}
          <a href="#contact" className="nano-btn nano-btn-small">
            Contact us
          </a>
        </div>
      </div>
    </header>
  );
}

export function NanoFooter() {
  return (
    <footer className="nano-footer">
      <div className="nano-wrap nano-footer-row">
        <p>
          © {site.name} · {footer.tagline}
        </p>
        <p>
          {site.domain} · {site.location}
        </p>
      </div>
    </footer>
  );
}
