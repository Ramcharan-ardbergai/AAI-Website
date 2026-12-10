"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { NanoFooter, NanoHeader } from "@/components/nano/NanoChrome";
import { palette1, palette3 } from "@/lib/palettes";
import { ContactChat } from "./ContactChat";
import { ContactDialog } from "./ContactDialog";
import { Footer } from "./Footer";
import { Header } from "./Header";
import "@/components/nano/nano.css";
import "@/components/nano/company.css";
import "./section-headings.css";

export function ThemeFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isPalette1 = pathname === "/" || pathname.startsWith("/palette/");
  if (pathname === "/palette2" || pathname === "/palette4") {
    return (
      <div className="nano-world flex-1">
        <NanoHeader pathname={pathname} />
        <main>{children}</main>
        <NanoFooter />
      </div>
    );
  }

  const palette = [...palette1, ...palette3].find((option) => option.href === pathname)?.slug ?? "graphite";
  const version = pathname.startsWith("/palette3") ? 3 : 1;

  return (
    <div className={`${isPalette1 ? `nano-company nano-company-${palette}` : `orbit-world palette-${palette}`} flex min-h-screen flex-1 flex-col bg-background text-foreground`}>
      <Header palette={palette} version={version} />
      <main className="flex-1">{children}</main>
      <Footer />
      {(isPalette1 || version === 3) && (
        <>
          <ContactDialog palette={palette} nanobots={isPalette1} />
          <ContactChat />
        </>
      )}
    </div>
  );
}
