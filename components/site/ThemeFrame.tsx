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

export function ThemeFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isPalette1 = pathname === "/" || pathname.startsWith("/palette/");
  const activePalette = palette1.find((option) => option.href === pathname)?.slug ?? "graphite";

  if (isPalette1 || pathname === "/palette2") {
    return (
      <div className={`nano-world flex-1 ${isPalette1 ? `nano-palette-${activePalette}` : ""}`}>
        <NanoHeader pathname={pathname} />
        <main>{children}</main>
        <NanoFooter />
      </div>
    );
  }

  const palette = [...palette1, ...palette3].find((option) => option.href === pathname)?.slug ?? "graphite";
  const version = pathname.startsWith("/palette3") ? 3 : 1;

  return (
    <div className={`palette-${palette} flex min-h-screen flex-1 flex-col bg-background text-foreground`}>
      <Header palette={palette} version={version} />
      <main className="flex-1">{children}</main>
      <Footer />
      {version === 3 && (
        <>
          <ContactDialog palette={palette} />
          <ContactChat />
        </>
      )}
    </div>
  );
}
