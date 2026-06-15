const items = [
  "Frontend Developer",
  "UI/UX Designer",
  "React",
  "Next.js",
  "Figma",
  "Branding",
  "TypeScript",
  "Design System",
  "Creative Code",
  "Madagascar",
];

export function SkillMarquee() {
  const doubled = [...items, ...items];

  return (
    <div className="relative mt-12 w-full overflow-hidden mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="animate-marquee flex w-max gap-6">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="shrink-0 text-sm font-medium tracking-wide text-text-secondary/60 uppercase"
          >
            {item}
            <span className="mx-3 text-accent/40">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
