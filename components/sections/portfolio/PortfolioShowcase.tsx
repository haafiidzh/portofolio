"use client";

import { useState } from "react";
import type { PortfolioProject } from "./PortfolioCard";
import PortfolioFan from "./PortfolioFan";
import PortfolioGrid from "./PortfolioGrid";
import PortfolioModal from "./PortfolioModal";

/**
 * Portfolio showcase (docs/11): the fan from 1024px up, the paginated grid below.
 * Both branches are rendered and toggled with CSS (display:none drops the hidden one from the
 * a11y tree, find-in-page and lazy image loading) so there is no hydration flash or CLS.
 * Owns the case-study modal so either branch can open it.
 */
export default function PortfolioShowcase({ projects }: { projects: PortfolioProject[] }) {
  const [active, setActive] = useState<PortfolioProject | null>(null);

  return (
    <>
      <div className="hidden lg:block">
        <PortfolioFan projects={projects} onOpen={setActive} />
      </div>
      <div className="lg:hidden">
        <PortfolioGrid projects={projects} onOpen={setActive} />
      </div>
      <PortfolioModal project={active} onClose={() => setActive(null)} />
    </>
  );
}
