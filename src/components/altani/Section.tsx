/** Shared section header: tracked eyebrow, display title, optional sub-copy. */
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
      <p
        className={`tracked text-[0.7rem] font-semibold ${dark ? "text-[var(--neon)]" : "text-foreground/60"}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-balance text-4xl font-bold tracking-tight sm:text-5xl ${
          dark ? "text-white" : ""
        }`}
      >
        {title}
      </h2>
      {sub && <p className={`mt-4 ${dark ? "text-white/60" : "text-muted-foreground"}`}>{sub}</p>}
    </div>
  );
}
