"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import type { PortfolioProject } from "./PortfolioCard";
import { useReducedMotion } from "@/components/sections/hero/useMediaQuery";

/**
 * Desktop Portfolio "fan" (docs/11): one big active card, every other card a narrow
 * vertical strip. The list is rendered three times (-1, 0, 1) so the carousel loops;
 * after each move the state is re-based (origin = active, shift = 0) with transitions
 * off for one frame, which makes the loop seamless. Geometry lives in globals.css
 * (.pf-fan*), driven by --carousel-offset / --carousel-side per card.
 */

type Phase = "idle" | "moving" | "resetting";
type Intro = "waiting" | "first" | "settled";
type Carousel = { activeCard: number; origin: number; shift: number; phase: Phase };

const COPIES = [-1, 0, 1] as const;
const BASE_MS = 450;
const EXTRA_MS = 140;
const INTRO_MS = 520;

export default function PortfolioFan({
  projects,
  onOpen,
}: {
  projects: PortfolioProject[];
  onOpen: (project: PortfolioProject) => void;
}) {
  const n = projects.length;
  const reduced = useReducedMotion();
  const uid = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const interacted = useRef(false);
  const focusWithin = useRef(false);

  const [{ activeCard, origin, shift, phase }, setCarousel] = useState<Carousel>({
    activeCard: 0,
    origin: 0,
    shift: 0,
    phase: "idle",
  });
  const [introState, setIntro] = useState<Intro>("settled");
  const intro: Intro = reduced ? "settled" : introState;

  // Signed slot distance of card e from card t, wrapped to [-n/2, n/2).
  const slot = (e: number, t: number) =>
    (((e - t + n + Math.floor(n / 2)) % n) + n) % n - Math.floor(n / 2);

  const finishMove = useCallback(() => {
    setCarousel((c) =>
      c.phase === "moving"
        ? { ...c, origin: c.activeCard, shift: 0, phase: "resetting" }
        : c
    );
  }, []);

  const goTo = (target: number) => {
    if (phase !== "idle" || target === activeCard) return;
    interacted.current = true;
    setIntro("settled");
    focusWithin.current = !!rootRef.current?.contains(document.activeElement);
    const t = (target + n) % n;
    if (reduced) {
      setCarousel({ activeCard: t, origin: t, shift: 0, phase: "resetting" });
      return;
    }
    setCarousel({ activeCard: t, origin: activeCard, shift: -slot(t, activeCard), phase: "moving" });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    goTo((activeCard + (e.key === "ArrowRight" ? 1 : -1) + n) % n);
  };

  // Focus follows the new active card as soon as it is shown (the old one loses its link), so
  // keyboard users can keep pressing arrows through the move.
  useEffect(() => {
    if (phase === "idle" || !focusWithin.current) return;
    focusWithin.current = false;
    rootRef.current
      ?.querySelector<HTMLElement>(
        `[data-carousel-copy="0"][data-card-index="${activeCard}"] .pf-fan-card-link`
      )
      ?.focus({ preventScroll: true });
  }, [phase, activeCard]);

  // transitionend is not guaranteed (hidden tab, interrupted transition): land the move on a timer too.
  useEffect(() => {
    if (phase !== "moving") return;
    const id = window.setTimeout(
      finishMove,
      BASE_MS + Math.max(0, Math.abs(shift) - 1) * EXTRA_MS + 250
    );
    return () => window.clearTimeout(id);
  }, [phase, shift, finishMove]);

  // Re-base finished: re-enable transitions two frames later.
  useEffect(() => {
    if (phase !== "resetting") return;
    let r2 = 0;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => setCarousel((c) => ({ ...c, phase: "idle" })));
    });
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
    };
  }, [phase]);

  // Reduced motion turned on mid-move: transitions vanish, so no transitionend would land the move.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      if (mq.matches) finishMove();
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [finishMove]);

  // Intro: hidden until the fan is 16% in view, then fade in, then fan out.
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (reduced || !el || interacted.current || typeof IntersectionObserver === "undefined") return;
    setIntro("waiting");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || interacted.current) return;
        interacted.current = true;
        setIntro("first");
        io.disconnect();
      },
      { threshold: 0.16 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  useEffect(() => {
    if (intro !== "first") return;
    const id = window.setTimeout(() => setIntro("settled"), INTRO_MS);
    return () => window.clearTimeout(id);
  }, [intro]);

  if (n === 0) return null;

  const rootStyle = {
    "--carousel-duration": `${BASE_MS + Math.max(0, Math.abs(shift) - 1) * EXTRA_MS}ms`,
    // Slots on each side = floor(n/2), so the strips fill the track exactly (12 -> 12, 7 -> 6).
    "--carousel-count": 2 * Math.floor(n / 2) || 1,
  } as CSSProperties;

  return (
    <div
      ref={rootRef}
      className="pf-fan"
      data-intro-phase={intro}
      data-carousel-phase={phase}
      style={rootStyle}
      onFocusCapture={() => {
        interacted.current = true;
        setIntro("settled");
      }}
    >
      <div className="pf-fan-track">
        {COPIES.flatMap((copy) =>
          projects.map((project, i) => {
            const offset = slot(i, origin) + copy * n + shift;
            const isActive = offset === 0;
            const hidden = copy !== 0;
            return (
              <article
                key={`${project.slug}-${copy}`}
                className={`pf-fan-card${isActive ? " is-active" : ""}`}
                data-card-index={i}
                data-carousel-copy={copy}
                aria-hidden={hidden || undefined}
                inert={hidden || undefined}
                style={
                  {
                    "--carousel-offset": offset,
                    "--carousel-side": Math.sign(offset),
                  } as CSSProperties
                }
                onTransitionEnd={(e) => {
                  if (e.target === e.currentTarget && e.propertyName === "transform" && isActive) {
                    finishMove();
                  }
                }}
              >
                {(project.fanImage ?? project.images?.[0]) && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.fanImage ?? project.images?.[0]}
                    alt=""
                    loading="lazy"
                    style={{ objectPosition: project.fanPosition ?? "50% 50%" }}
                  />
                )}
                <button
                  type="button"
                  className="pf-fan-card-link"
                  aria-label={`Read case study: ${project.title}`}
                  aria-haspopup="dialog"
                  onClick={() => onOpen(project)}
                  onKeyDown={onKeyDown}
                >
                  <span className="pf-fan-card-cta" aria-hidden="true">
                    Read case study
                  </span>
                </button>
                <button
                  type="button"
                  className="pf-fan-card-selector"
                  aria-label={project.title}
                  aria-expanded={isActive}
                  aria-controls={`${uid}-${i}-${copy}`}
                  onClick={() => goTo(i)}
                  onKeyDown={onKeyDown}
                >
                  <span className="pf-fan-card-tab" aria-hidden="true">
                    {project.title}
                  </span>
                </button>
                <div className="pf-fan-card-detail" id={`${uid}-${i}-${copy}`}>
                  <div className="pf-fan-card-header">
                    <span className="pf-fan-card-eyebrow">{project.category}</span>
                  </div>
                  <div className="pf-fan-card-copy">
                    <h3>{project.title}</h3>
                    <p>{project.impact}</p>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
