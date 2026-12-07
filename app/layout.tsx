import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Header } from "@/components/site/header";
import { ChromeGate } from "@/components/site/chrome-gate";
import { KitTray } from "@/components/site/kit-tray";
import { themeScript } from "@/components/site/theme-toggle";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], variable: "--font-bricolage" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Ombak UI: Motion components for React", template: "%s · Ombak UI" },
  description: site.description,
  openGraph: { title: "Ombak UI", description: site.description, url: site.url, siteName: "Ombak UI", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`dark ${sans.variable} ${mono.variable} ${serif.variable} ${display.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen font-sans">
        <ChromeGate>
          <Header />
        </ChromeGate>
        {children}
        <KitTray />
      </body>
    </html>
  );
}
