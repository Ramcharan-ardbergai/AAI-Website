import { PalettesMenu } from "@/components/site/PalettesMenu";
import { footer, site } from "@/lib/version2-content";
import { ThemePicker } from "./ThemePicker";

const links = [
  { label: "Approach", href: "#approach" },
  { label: "What we offer", href: "#offer" },
  { label: "Industries", href: "#industries" },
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
          <PalettesMenu />
          <ThemePicker key={pathname} design={pathname === "/palette4" ? 4 : 2} />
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
