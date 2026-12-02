"use client";

const BTN =
  "inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-[var(--hairline)] px-3 text-sm transition-colors";
const BTN_IDLE =
  "text-muted-foreground hover:border-accent-bright/50 hover:text-foreground";
const BTN_ACTIVE = "border-accent-bright/60 bg-accent-bright/10 text-foreground";
const DOTS = "w-5 select-none text-center text-muted-foreground";
const MAX_NUMBERS = 3;
const BTN_OFF = "cursor-not-allowed opacity-35";

export default function PortfolioPager({
  page,
  pageCount,
  from,
  to,
  total,
  onChange,
}: {
  page: number;
  pageCount: number;
  from: number;
  to: number;
  total: number;
  onChange: (page: number) => void;
}) {
  if (pageCount <= 1) return null;
  const atStart = page === 0;
  const atEnd = page === pageCount - 1;

  // At most 3 numbers, centred on the current page, with "…" where pages are hidden.
  const first = Math.max(0, Math.min(page - 1, pageCount - MAX_NUMBERS));
  const pages = Array.from(
    { length: Math.min(MAX_NUMBERS, pageCount) },
    (_, k) => first + k
  );
  const hasLead = first > 0;
  const hasTrail = first + MAX_NUMBERS < pageCount;

  return (
    <nav
      aria-label="Projects pagination"
      className="mt-12 flex flex-col items-center gap-4 md:mt-16"
    >
      <div className="flex items-center gap-1.5 sm:gap-3">
        <button
          type="button"
          onClick={() => onChange(page - 1)}
          disabled={atStart}
          aria-label="Previous projects"
          className={`${BTN} ${atStart ? BTN_OFF : BTN_IDLE}`}
        >
          <span aria-hidden>←</span>
        </button>

        <ul className="flex items-center gap-1.5 sm:gap-2">
          {hasLead && (
            <li aria-hidden className={DOTS}>
              …
            </li>
          )}
          {pages.map((i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => onChange(i)}
                aria-label={`Page ${i + 1}`}
                aria-current={i === page ? "page" : undefined}
                className={`${BTN} ${i === page ? BTN_ACTIVE : BTN_IDLE}`}
              >
                {i + 1}
              </button>
            </li>
          ))}
          {hasTrail && (
            <li aria-hidden className={DOTS}>
              …
            </li>
          )}
        </ul>

        <button
          type="button"
          onClick={() => onChange(page + 1)}
          disabled={atEnd}
          aria-label="Next projects"
          className={`${BTN} ${atEnd ? BTN_OFF : BTN_IDLE}`}
        >
          <span aria-hidden>→</span>
        </button>
      </div>

      <p aria-live="polite" className="text-xs text-muted-foreground">
        Showing {from === to ? from : `${from}–${to}`} of {total}
      </p>
    </nav>
  );
}
