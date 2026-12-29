import { useT } from "@/lib/i18n";
import { useReveal } from "@/hooks/use-reveal";
import { SectionHeading } from "./Section";
import blackFrontUrl from "@/assets/altani/black-front.jpg";

const ICONS = [
  // app
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    key={0}
  >
    <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
    <path d="M11 18.5h2" />
    <path d="M9.5 8.5h5M9.5 11h5M9.5 13.5h3" />
  </svg>,
  // OTA
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    key={1}
  >
    <path d="M4 14a8 8 0 0 1 14-5.3" />
    <path d="M20 10a8 8 0 0 1-14 5.3" />
    <path d="M18 4v4.7h-4M6 19.3V14.6h4" />
  </svg>,
  // shield/anti-theft
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    key={2}
  >
    <path d="M12 3l8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3z" />
    <path d="M9.5 12.5l2 2 3.5-4" />
  </svg>,
  // network
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    key={3}
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18" />
  </svg>,
];

export function Features() {
  const t = useT();
  const { ref, seen } = useReveal<HTMLDivElement>(0.2);
  return (
    <section className="relative overflow-hidden bg-secondary py-24 sm:py-32">
      {/* Ghosted product behind the feature grid */}
      <img
        src={blackFrontUrl}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute -right-10 top-1/2 hidden h-[130%] w-auto -translate-y-1/2 object-contain opacity-[0.06] lg:block"
      />

      <div ref={ref} className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.features.eyebrow} title={t.features.heading} />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {t.features.items.map((f, i) => (
            <div
              key={i}
              className={`group relative flex flex-col gap-7 overflow-hidden rounded-[1rem] border border-border bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--blue)] hover:shadow-[0_30px_60px_-45px_color-mix(in_oklab,var(--blue)_55%,transparent)] sm:p-10 ${
                seen ? "revealed" : "reveal"
              }`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="grid h-12 w-12 place-items-center rounded-full bg-secondary text-foreground transition-colors duration-300 group-hover:bg-[var(--blue)] group-hover:text-white">
                <span aria-hidden="true" className="h-6 w-6">
                  {ICONS[i]}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{f.t}</h3>
                <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-muted-foreground">
                  {f.d}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
