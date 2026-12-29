import { useT } from "@/lib/i18n";
import { useReveal } from "@/hooks/use-reveal";
import { SectionHeading } from "./Section";

export function Specs() {
  const t = useT();
  const { ref, seen } = useReveal<HTMLDivElement>(0.15);
  return (
    <section id="specs" className="bg-secondary/60 py-24 sm:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.specs.eyebrow} title={t.specs.heading} />

        <div className="mt-14 grid gap-px overflow-hidden rounded-[1rem] border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {t.specs.groups.map((g, gi) => (
            <div
              key={gi}
              className={`bg-white p-8 ${seen ? "revealed" : "reveal"}`}
              style={{ animationDelay: `${gi * 110}ms` }}
            >
              <p className="kicker font-medium text-muted-foreground">{g.name}</p>
              <dl className="mt-6 space-y-5">
                {g.rows.map(([k, v], ri) => (
                  <div key={ri} className="border-b border-border pb-4 last:border-0">
                    <dt className="kicker text-[0.62rem] font-normal text-muted-foreground">{k}</dt>
                    <dd className="mt-2 text-lg font-semibold tracking-tight">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
