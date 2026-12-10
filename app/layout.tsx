import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Barlow_Condensed,
  DM_Sans,
  Geist,
  Geist_Mono,
  IBM_Plex_Sans,
  Inter,
  Instrument_Sans,
  Instrument_Serif,
  JetBrains_Mono,
  Manrope,
  Schibsted_Grotesk,
  Poppins,
} from "next/font/google";
import { ThemeFrame } from "@/components/site/ThemeFrame";
import "./globals.css";

const supplySans = Poppins({ variable: "--font-supply-sans", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
const instrumentSans = Instrument_Sans({ variable: "--font-instrument-sans", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});
const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jetbrainsMono =JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] });
// Palette2 (nanobots) fonts.
const display = Schibsted_Grotesk({ variable: "--font-display", subsets: ["latin"] });
const nanoMono = Geist_Mono({ variable: "--font-mono-nano", subsets: ["latin"] });
const companyFont = Barlow_Condensed({ variable: "--font-company", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "ArdbergAI - Where intelligence becomes impact",
  // TODO: placeholder description
  description: "ArdbergAI designs and builds AI systems and software that connect your data, tools and teams. Based in Hyderabad, India.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${supplySans.variable} ${instrumentSans.variable} ${instrumentSerif.variable} ${ibmPlexSans.variable} ${dmSans.variable} ${manrope.variable} ${geist.variable} ${inter.variable} ${jetbrainsMono.variable} ${display.variable} ${nanoMono.variable} ${companyFont.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <Suspense fallback={null}>
          <ThemeFrame>{children}</ThemeFrame>
        </Suspense>
      </body>
    </html>
  );
}
