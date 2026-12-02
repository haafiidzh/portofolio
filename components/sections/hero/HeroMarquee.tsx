// Every item already appears in Skills or in a case-study stack (no new claims).
const TOOLS = [
  "Next.js",
  "React",
  "TypeScript",
  "Python",
  "FastAPI",
  "Laravel",
  "Node.js",
  "PostgreSQL",
  "n8n",
  "Notion API",
  "RAG",
  "Vector DB",
  "Docker",
  "Vercel",
  "AWS",
];

function Group({ duplicate = false }: { duplicate?: boolean }) {
  const items = TOOLS.map((tool) => (
    <li key={tool} className="hero-marquee__item">
      {tool}
    </li>
  ));
  return duplicate ? (
    <ul className="hero-marquee__group" aria-hidden>
      {items}
    </ul>
  ) : (
    <ul className="hero-marquee__group" aria-label="Tools I work with">
      {items}
    </ul>
  );
}

// Pure CSS loop (see .hero-marquee* in globals.css). Two identical groups, track
// translates -50% = seamless. Without html.motion-ok only the readable group
// shows, static. Track is data-ambient (continuous motion, audit skips it).
export default function HeroMarquee() {
  return (
    <div className="hero-marquee">
      <div className="hero-marquee__track" data-ambient>
        <Group />
        <Group duplicate />
      </div>
    </div>
  );
}
