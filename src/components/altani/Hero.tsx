import { useEffect, useState } from "react";
import { useT } from "@/lib/i18n";
import blackFrontUrl from "@/assets/altani/black-front.jpg";

export function Hero() {
  const t = useT();
  const [y, setY] = useState(0);

  useEffect(() => {
    const onScroll = () => setY(Math.min(window.scrollY, 560));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Apple-style hero: centered statement, product stage below, gentle parallax.
  return (
    <section id="p1" className="relative overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-32 text-center sm:px-8 sm:pt-40">
        <span className="tracked inline-flex items-center gap-2 text-[0.72rem] font-semibold text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--neon)]" aria-hidden="true" />
          {t.hero.eyebrow}
        </span>
        <h1 className="mx-auto mt-7 text-balance text-[clamp(3.2rem,9vw,7rem)] font-extrabold leading-[0.95] tracking-tight">
          {t.hero.title}
          <span className="block font-light text-muted-foreground">{t.hero.titleSub}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-balance text-lg font-light text-muted-foreground sm:text-xl">
          {t.hero.motto}
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#reserve"
            className="rounded-full bg-[var(--neon)] px-8 py-3.5 text-[0.95rem] font-semibold text-black transition duration-200 hover:-translate-y-0.5 hover:brightness-[0.96]"
          >
            {t.hero.cta1}
          </a>
          <a
            href="#specs"
            className="rounded-full border border-border px-8 py-3.5 text-[0.95rem] font-medium text-foreground transition duration-200 hover:border-foreground/50 hover:bg-secondary"
          >
            {t.hero.cta2}
          </a>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">{t.hero.price}</p>
      </div>

      {/* Product stage — slows down as the page scrolls beneath it */}
      <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
        <div
          className="relative overflow-hidden rounded-[2.5rem] bg-secondary shadow-[0_50px_120px_-60px_rgba(0,0,0,0.30)] will-change-transform"
          style={{
            transform: `translate3d(0, ${y * -0.06}px, 0) scale(${1 - (y / 560) * 0.03})`,
          }}
        >
          <img
            src={blackFrontUrl}
            alt="ALTANI P1 — matte black"
            className="mx-auto aspect-[4/3] w-full object-contain p-6 sm:p-14"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/85 px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.24em] text-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--ember)]" aria-hidden="true" />
            P1 · ELECTRIC
          </div>
          <div className="absolute bottom-5 right-5 hidden rounded-2xl border border-border bg-white/90 px-4 py-3 text-right shadow-sm backdrop-blur sm:block">
            <p className="text-[0.6rem] uppercase tracking-[0.24em] text-muted-foreground">
              Top Speed
            </p>
            <p className="mt-0.5 text-2xl font-bold">
              105 <span className="text-sm font-medium text-muted-foreground">km/h</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
