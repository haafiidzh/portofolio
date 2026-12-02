"use client";

import { useRef } from "react";
import { createTimeline, type ScrollObserver } from "animejs";
import { useScrollScene } from "@/components/ui/useScrollScene";
import { SCRUB_SYNC } from "@/components/ui/useScrollScrub";
import HeroCopy from "./hero/HeroCopy";
import HeroMarquee from "./hero/HeroMarquee";
import HeroPortrait from "./hero/HeroPortrait";
import { HERO_SCENE_MQ } from "./hero/sceneQuery";

/**
 * Hero exit scene (docs/10 §7.3). Not pinned (K5). One timeline with ONE scroll
 * observer; progress p runs 0 -> 1 from "hero top at viewport top" until "hero
 * bottom at viewport top"; the timeline is 1000 ms long so 1 ms = 0.1 % of p.
 *   E1 0-100 %   portrait lingers: translateY (+ slight scale on D/T)
 *   E2 45-85 %   portrait fades out (M: 55-90 %), relaying the About hairline draw
 *   E3 0-60 %    glow dims and sinks (M: opacity only)
 * Only the OUTER [data-hero-portrait] / [data-hero-glow] wrappers move; the
 * text, CTAs, proof and marquee never do (M9). Nothing is built under reduced
 * motion / short viewports: static = p 0.
 */

const PORTRAIT = {
  wide: { y: 10, scale: 0.97, fade: [450, 850] },
  mobile: { y: 4, scale: 1, fade: [550, 900] },
} as const;

function buildHeroExit(el: HTMLElement, autoplay: ScrollObserver) {
  const portrait = el.querySelector<HTMLElement>("[data-hero-portrait]");
  const glow = el.querySelector<HTMLElement>("[data-hero-glow]");
  if (!portrait) return { revert() {} };

  const vh = window.innerHeight / 100;
  const wide = window.innerWidth >= 768;
  const p = wide ? PORTRAIT.wide : PORTRAIT.mobile;

  el.setAttribute("data-hero-live", "");
  const tl = createTimeline({ autoplay, defaults: { ease: "linear" } });

  // E1
  tl.add(
    portrait,
    wide
      ? { translateY: [0, p.y * vh], scale: [1, p.scale], duration: 1000 }
      : { translateY: [0, p.y * vh], duration: 1000 },
    0
  );
  // E2: load-bearing, a transformed element paints above later content, so it must be
  // fully transparent before it gets near About text.
  tl.add(portrait, { opacity: [1, 0], duration: p.fade[1] - p.fade[0] }, p.fade[0]);
  // E3
  if (glow) {
    tl.add(
      glow,
      wide
        ? { opacity: [1, 0.3], translateY: [0, 6 * vh], duration: 600 }
        : { opacity: [1, 0.3], duration: 600 },
      0
    );
  }

  // Stretch the timeline to exactly p = 1.
  tl.add({ v: 0 }, { v: 1, duration: 1 }, 999);

  return {
    revert() {
      tl.revert();
      el.removeAttribute("data-hero-live");
    },
  };
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useScrollScene(sectionRef, {
    fallbackSync: SCRUB_SYNC.hero,
    enter: "top top",
    leave: "top bottom", // container top meets hero bottom (<container> <target>)
    build: (el, autoplay) => {
      if (!window.matchMedia(HERO_SCENE_MQ).matches) return { revert() {} };
      return buildHeroExit(el, autoplay);
    },
  });

  return (
    <section id="hero" ref={sectionRef} data-hero-scene>
      <div data-hero-glow className="hero-glow-wrap" aria-hidden>
        <div className="hero-glow" />
      </div>
      <div className="hero-stage mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="hero-grid">
          <HeroCopy portrait={<HeroPortrait />} />
        </div>
      </div>
      <HeroMarquee />
    </section>
  );
}
