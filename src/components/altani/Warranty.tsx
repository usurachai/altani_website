import { useT } from "@/lib/i18n";
import { useReveal } from "@/hooks/use-reveal";
import { SectionHeading } from "./Section";

export function Warranty() {
  const t = useT();
  const { ref, seen } = useReveal<HTMLDivElement>(0.2);
  return (
    <section id="warranty" className="bg-white py-24 sm:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t.warranty.eyebrow}
          title={t.warranty.heading}
          sub={t.warranty.sub}
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.warranty.items.map((it, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-[1.5rem] border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-[0_30px_60px_-50px_rgba(0,0,0,0.3)] ${
                seen ? "revealed" : "reveal"
              }`}
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <div className="tracked text-[0.68rem] text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="mt-6 text-xl font-semibold tracking-tight">{it.t}</div>
              <div className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{it.v}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[1.75rem] bg-foreground p-7 text-white sm:p-10">
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--neon)] text-black">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <path d="M5 12l4 4 10-10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <p className="text-lg font-semibold sm:text-xl">{t.warranty.promo}</p>
          </div>
          <a
            href="#reserve"
            className="rounded-full bg-[var(--neon)] px-6 py-3 text-sm font-semibold text-black transition duration-200 hover:-translate-y-0.5 hover:brightness-[0.96]"
          >
            {t.nav.reserve} →
          </a>
        </div>
      </div>
    </section>
  );
}
