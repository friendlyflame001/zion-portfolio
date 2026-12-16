const ITEMS = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Supabase",
  "Tailwind CSS",
  "Figma",
  "Brand Identity",
  "Motion Design",
  "Product Thinking",
  "UI/UX",
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {ITEMS.map((item) => (
        <li key={item}>
          <span>{item}</span>
          <i aria-hidden />
        </li>
      ))}
    </ul>
  );
}

/** Endless skills ribbon. Pauses on hover and stops entirely for reduced motion. */
export function Marquee() {
  return (
    <section className="marquee" aria-label="Tools and disciplines">
      <div className="marquee-track">
        {/* Four copies so the loop (-50%) stays seamless even on ultra-wide screens. */}
        <Row />
        <Row hidden />
        <Row hidden />
        <Row hidden />
      </div>
    </section>
  );
}
