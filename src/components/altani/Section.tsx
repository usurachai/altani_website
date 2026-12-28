/** Shared section header: mono technical kicker, display title, optional sub-copy. */
export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "left",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  const root = align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl";
  return (
    <div className={root}>
      <p className={`kicker font-medium ${dark ? "text-[var(--neon)]" : "text-muted-foreground"}`}>
        {eyebrow}
      </p>
      <h2
        className={`mt-4 text-balance text-4xl font-bold tracking-tight sm:text-6xl ${
          dark ? "text-white" : ""
        }`}
      >
        {title}
      </h2>
      {sub && (
        <p className={`mt-5 text-lg ${dark ? "text-white/70" : "text-muted-foreground"}`}>{sub}</p>
      )}
    </div>
  );
}
