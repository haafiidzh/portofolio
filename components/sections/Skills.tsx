import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import SkillsScene from "./skills/SkillsScene";
import SkillTags from "./skills/SkillTags";

const GROUPS = [
  {
    label: "Frontend",
    items: ["TypeScript", "React", "Next.js", "Vue", "Nuxt", "Tailwind CSS", "anime.js", "Framer Motion", "Three.js"],
  },
  {
    label: "Backend",
    items: ["Laravel","Python","Node.js", "PostgreSQL", "Redis", "Prisma", "GraphQL", "REST"],
  },
  {
    label: "Infrastructure",
    items: ["AWS", "Vercel", "Docker", "GitHub Actions", "Azure"],
  },
  {
    label: "Practice",
    items: ["System design", "Code review", "Consultation"],
  },
];

/** Request Trace copy (spec 12 §3, DRAFT), index-aligned with GROUPS. Kept apart so the tool lists stay byte-identical. */
const TRACE = [
  { hop: "Browser", why: "Typed, component-based, and fast by default. Motion only where it earns attention." },
  { hop: "Server", why: "Boring, well-understood data layer. Pick the framework the team can hire for." },
  { hop: "Cloud", why: "Managed first, containers when needed. Deploys are a button, not a ritual." },
  { hop: "Hand-over", why: "The hand-over: design reviews, code review and a written record so the team runs without me." },
];

const LEFT_OUT = [
  "Microservices before product-market fit",
  "Kubernetes for a small team",
  "A new framework every quarter",
];

export default function Skills() {
  const row = (group: (typeof GROUPS)[number], i: number) => (
    <SkillTags
      key={group.label}
      index={String(i + 1).padStart(2, "0")}
      hop={TRACE[i].hop}
      label={group.label}
      items={group.items}
      why={TRACE[i].why}
    />
  );

  return (
    <SkillsScene>
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="03"
          eyebrow="Skills"
          title="The stack I reach for."
          lede="Deliberately narrow. I'd rather go deep on tools that stay boring under load than collect logos."
        />

        {/* Track wrapper: gets the pin distance as a trailing spacer in scene mode (globals.css). */}
        <div className="skills-track">
          <div data-scene-pin className="skills-pin flex flex-col">
            {/* The rail runs from the first row's top to the last row's top (= last station), so
                the last row sits outside this wrapper. */}
            <div className="skills-stations">
              <span aria-hidden className="skills-rail" />
              <span aria-hidden className="skills-dot" />
              {GROUPS.slice(0, -1).map(row)}
            </div>
            {row(GROUPS[GROUPS.length - 1], GROUPS.length - 1)}
          </div>
        </div>

        {/* Outside the pin (and after the track spacer) so the pinned height does not grow. */}
        <Reveal>
          <div
            data-reveal
            className="hairline-t grid grid-cols-1 gap-5 py-8 pl-7 md:grid-cols-[200px_1fr] md:gap-10 md:pl-10"
          >
            <p className="eyebrow pt-1">Left out on purpose</p>
            <ul className="flex flex-wrap gap-2.5">
              {LEFT_OUT.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-dashed border-[var(--hairline)] px-4 py-2 text-sm text-muted-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </SkillsScene>
  );
}
