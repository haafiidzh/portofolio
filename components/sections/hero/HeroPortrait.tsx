import Image from "next/image";

/**
 * Cut-out portrait (docs/10 §3). The OUTER div is the scroll scene's target
 * (transform/opacity, Hero.tsx); the entrance keyframes and the static
 * translate/mask live on the inner <img>, so they never conflict. Never
 * opacity-prehidden: it is an LCP candidate.
 */
export default function HeroPortrait() {
  return (
    <div data-hero-portrait className="hero-portrait">
      <Image
        src="/images/hero-portrait.webp"
        alt="Portrait of Hafidz"
        width={1000}
        height={1333}
        preload
        fetchPriority="high"
        sizes="(min-width: 1024px) min(39vw, 564px), (min-width: 768px) 360px, 192px"
        className="hero-portrait__img"
      />
    </div>
  );
}
