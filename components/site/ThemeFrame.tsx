"use client";

import { useEffect, type ReactNode } from "react";
import { modeClass, useColorMode } from "@/lib/color-mode";
import { ContactChat } from "./ContactChat";
import { ContactDialog } from "./ContactDialog";
import { Footer } from "./Footer";
import { GuidedSectionNavigation } from "./GuidedSectionNavigation";
import { Header } from "./Header";
import "./section-headings.css";

export function ThemeFrame({ children }: { children: ReactNode }) {
  const mode = useColorMode();

  // Canvases read their colours once, so tell them when the mode changes.
  useEffect(() => {
    window.dispatchEvent(new Event("nano-theme"));
  }, [mode]);

  return (
    <div className={`orbit-world ${modeClass[mode]} flex min-h-screen flex-1 flex-col bg-background text-foreground`}>
      <Header />
      <main className="flex-1">{children}</main>
      <GuidedSectionNavigation />
      <Footer />
      <ContactDialog />
      <ContactChat />
    </div>
  );
}
