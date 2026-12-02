import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import AmbientBackground from "@/components/layout/AmbientBackground";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import ScrollProgress from "@/components/layout/ScrollProgress";
import "./globals.css";

// Inter variable font — weights 400-800 used across the site.
const fontSans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Hero role line only (docs/10-spec-hero-redesign.md D3): one static italic style, no other use.
const fontSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hafidz | AI Full-Stack Engineer",
  description:
    "AI full-stack engineer. Building calm, durable software from Semarang.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${fontSans.variable} ${fontSerif.variable} h-full antialiased`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'var m=matchMedia("(prefers-reduced-motion: reduce)"),d=document.documentElement,f=function(){d.classList.toggle("motion-ok",!m.matches)};f();m.addEventListener("change",f)',
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <SmoothScroll />
        <AmbientBackground />
        <ScrollProgress />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
