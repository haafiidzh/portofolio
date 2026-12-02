import Image from "next/image";
import type { ReactNode } from "react";

// Case-study covers (first image of each project in Portfolio.tsx), shown as tiny proof thumbnails.
const PROOF_THUMBS = [
  "/images/Image Porto - 4.jpeg",
  "/images/Image Porto - Invoice.jpeg",
  "/images/web-portfolio-mockup_11.png",
];

/**
 * Hero text pieces. Fragment of grid items: placement lives in globals.css
 * (.hero-grid areas), DOM order is the reading order. `portrait` slots in
 * after the pill. Static markup only: the entrance is CSS (html.motion-ok),
 * so nothing here is hidden until JS runs (LCP).
 */
export default function HeroCopy({ portrait }: { portrait: ReactNode }) {
  return (
    <>
      <h1 data-hero className="hero-title">
        <span className="hero-title__l1">Hi, I&apos;m Hafidz</span>
        <span className="sr-only">, </span>{" "}
        <span className="hero-title__l2">
          AI Full-Stack <br className="lg:hidden" />
          Engineer
        </span>
      </h1>

      <p data-hero className="hero-pill">
        <span className="hero-pill__dot" aria-hidden />
        Available for freelance projects
      </p>

      {portrait}

      <p data-hero className="hero-desc">
        I help founders ship production-grade products: architecture, delivery, and the
        engineering discipline that keeps them running.
      </p>

      <div data-hero className="hero-cta">
        <a
          href="#projects"
          className="group inline-flex h-12 items-center gap-3 rounded-full bg-accent pl-2 pr-6 text-sm font-medium text-accent-foreground transition-[background-color,transform] duration-300 hover:bg-accent-mid active:scale-[0.98]"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10">
            <svg
              viewBox="0 0 16 16"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className="transition-transform duration-200 group-hover:translate-x-[3px] motion-reduce:transition-none"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </span>
          View my work
        </a>
        <a
          href="#contact"
          className="inline-flex h-12 items-center rounded-full border border-[var(--hairline)] px-6 text-sm font-medium text-foreground transition-colors duration-300 hover:border-accent-bright/50 hover:text-accent-bright"
        >
          Start a conversation
        </a>
      </div>

      <div data-hero className="hero-proof">
        <div className="hero-proof__thumbs" aria-hidden>
          {PROOF_THUMBS.map((src) => (
            <Image
              key={src}
              src={src}
              alt=""
              width={36}
              height={36}
              sizes="36px"
              className="hero-proof__thumb"
            />
          ))}
        </div>
        <p>
          <span className="hero-proof__title block">3 case studies</span>
          <span className="hero-proof__sub block">AI chatbot · automation workflows</span>
        </p>
      </div>
    </>
  );
}
