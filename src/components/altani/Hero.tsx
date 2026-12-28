import { useEffect, useState } from "react";
import { useT } from "@/lib/i18n";
import blackFrontUrl from "@/assets/altani/black-front.jpg";

export function Hero() {
  const t = useT();
  const [mounted, setMounted] = useState(false);
  const [y, setY] = useState(0);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setY(Math.min(window.scrollY, 560));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Staged rise-in on load (no scroll dependency); static classes merge in.
  const rise = (delay: number, cls = "") => {
    const anim = mounted ? "hero-anim hero-anim-on" : "hero-anim";
    return {
      className: cls ? `${anim} ${cls}` : anim,
      style: { animationDelay: `${delay}ms` },
    };
  };

  return (
    <section id="p1" className="relative overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-32 text-center sm:px-8 sm:pt-40">
        <span
          {...rise(
            0,
            "tracked inline-flex items-center gap-2 text-[0.78rem] font-semibold text-foreground/70",
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--neon)]" aria-hidden="true" />
          {t.hero.eyebrow}
        </span>

        <h1
          {...rise(
            90,
            "mx-auto mt-8 text-balance text-[clamp(3.75rem,12vw,9.25rem)] font-extrabold leading-[0.9] tracking-[-0.03em]",
          )}
        >
          <span className="bg-gradient-to-b from-foreground via-foreground to-foreground/55 bg-clip-text text-transparent">
            {t.hero.title}
          </span>
          <span className="block pt-3 text-[0.4em] font-light tracking-[0.3em] text-foreground/80">
            {t.hero.titleSub}
          </span>
        </h1>

        <p
          {...rise(
            190,
            "mx-auto mt-7 max-w-2xl text-balance text-xl font-light text-foreground/80 sm:text-2xl",
          )}
        >
          {t.hero.motto}
        </p>

        <div {...rise(280, "mt-10 flex flex-wrap items-center justify-center gap-3")}>
          <a
            href="#reserve"
            className="rounded-full bg-[var(--neon)] px-9 py-4 text-base font-semibold text-black transition duration-200 hover:-translate-y-0.5 hover:brightness-[0.96]"
          >
            {t.hero.cta1}
          </a>
          <a
            href="#specs"
            className="rounded-full border border-border bg-white px-9 py-4 text-base font-medium text-foreground transition duration-200 hover:border-foreground/50 hover:bg-secondary"
          >
            {t.hero.cta2}
          </a>
        </div>
        <p {...rise(350, "mt-6 text-base font-medium text-foreground/75 sm:text-lg")}>
          {t.hero.price}
        </p>
      </div>

      {/* Product stage — soft lime glow behind, gentle parallax while scrolling */}
      <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
        <div {...rise(420)}>
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-5 -z-10 rounded-[3.5rem] bg-[radial-gradient(58%_58%_at_50%_42%,color-mix(in_oklab,var(--neon)_26%,transparent),transparent_72%)] blur-2xl"
            />
            <div
              className="relative overflow-hidden rounded-[2.5rem] bg-secondary shadow-[0_60px_140px_-60px_rgba(0,0,0,0.32)] will-change-transform"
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
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/85 px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.24em] text-foreground backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--ember)]" aria-hidden="true" />
                P1 · ELECTRIC
              </div>
              <div className="absolute bottom-5 right-5 hidden rounded-2xl border border-border bg-white/90 px-4 py-3 text-right shadow-sm backdrop-blur sm:block">
                <p className="text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground">
                  Top Speed
                </p>
                <p className="mt-0.5 text-2xl font-bold">
                  105 <span className="text-sm font-medium text-muted-foreground">km/h</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
