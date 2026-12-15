import Link from "next/link";
import { MapPin } from "lucide-react";
import { Container } from "@/components/version2/site/Container";
import { footer, industries, industryAnchor, navGroups, offer, site } from "@/lib/version2-content";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/ardberg-ai/", mark: "in" },
];

const footerColumns = [
  {
    title: "What we do",
    links: [
      { label: "Approach", href: "/#approach" },
      { label: "Services", href: "/#offer" },
      ...offer.items.map(({ title }) => ({ label: title.replace(/\.$/, ""), href: "/#offer" })),
    ],
  },
  {
    title: "Industries",
    links: industries.items.slice(0, 6).map(({ title }) => ({ label: title, href: `/#${industryAnchor(title)}` })),
  },
  {
    title: "Company",
    links: (navGroups.find(({ label }) => label === "Company")?.items ?? []).map(({ label, href }) => ({ label, href })),
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-graphite">
      <Container className="py-10 sm:py-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2fr]">
          <h2 className="max-w-xs font-heading text-3xl font-bold leading-tight tracking-tight text-mist sm:text-4xl">
            Build AI responsibly to benefit every team
          </h2>
          <div className="grid gap-10 sm:grid-cols-3">
            {footerColumns.map(({ title, links }) => (
              <div key={title}>
                <h3 className="font-heading text-lg font-semibold text-mist">{title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {links.map(({ label, href }) => (
                    <li key={`${title}-${label}`}>
                      <Link href={href} className="text-sm text-muted-foreground transition-colors hover:text-lavender focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lavender">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* data-contact-panel makes these plain links, not openers of the contact window. */}
        <address data-contact-panel="" className="mt-10 grid items-start gap-6 border-t border-line pt-8 text-sm not-italic text-muted-foreground sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)]">
          <div>
            <h3 className="font-heading text-lg font-semibold text-mist">Email</h3>
            <a href={`mailto:${site.email}`} className="mt-2 inline-block hover:text-lavender focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lavender">{site.email}</a>
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold text-mist">Phone</h3>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-2 inline-block hover:text-lavender focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lavender">{site.phone}</a>
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold text-mist">Address</h3>
            <p className="mt-2 max-w-sm leading-relaxed">{site.address}</p>
            <a
              href="https://maps.app.goo.gl/Laayj5VdMij1tjtP7"
              target="_blank"
              rel="noreferrer"
              aria-label="Maps"
              className="mt-3 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-lavender focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lavender"
            >
              <MapPin aria-hidden="true" size={18} />
              <span>Maps</span>
            </a>
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold text-mist">Follow us</h3>
            <ul className="mt-2 flex items-center gap-3">
              {socialLinks.map(({ label, href, mark }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={`Follow ${site.name} on ${label}`}
                    target={href.startsWith("https://") ? "_blank" : undefined}
                    rel={href.startsWith("https://") ? "noreferrer" : undefined}
                    className="flex size-11 items-center justify-center text-mist transition-colors hover:text-lavender focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender"
                  >
                    <span className="font-sans text-3xl font-semibold tracking-tight" aria-hidden="true">{mark}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </address>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            (c) {site.name} - {footer.tagline}
          </p>
          <p>
            {site.domain} - {site.location}
          </p>
        </div>
      </Container>
    </footer>
  );
}
