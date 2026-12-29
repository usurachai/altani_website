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

  // Staged rise-in on load; static classes merge in.
  const rise = (delay: number, cls = "") => {
    const anim = mounted ? "hero-anim hero-anim-on" : "hero-anim";
    return {
      className: cls ? `${anim} ${cls}` : anim,
      style: { animationDelay: `${delay}ms` },
    };
  };

  return (
    <section id="p1" className="relative overflow-hidden bg-background">
      <div className="mx-auto grid min-h-[100svh] w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 pb-16 pt-24 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        {/* Copy — left on desktop, above the product on mobile */}
        <div className="text-center lg:text-left">
          <span
            {...rise(0, "kicker inline-flex items-center gap-2 font-medium text-muted-foreground")}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--neon)]" aria-hidden="true" />
            {t.hero.eyebrow}
          </span>

          <h1
            {...rise(
              90,
              "mx-auto mt-6 text-balance text-[clamp(3rem,8vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.02em] lg:mx-0",
            )}
          >
            <span className="bg-gradient-to-b from-foreground via-foreground to-foreground/60 bg-clip-text text-transparent">
              {t.hero.title}
            </span>
            <span className="kicker mt-5 block text-[1.1rem] font-medium tracking-[0.3em] text-foreground/75">
              {t.hero.titleSub}
            </span>
          </h1>

          <p
            {...rise(
              190,
              "mx-auto mt-6 max-w-xl text-balance text-xl font-light text-foreground/80 sm:text-2xl lg:mx-0",
            )}
          >
            {t.hero.motto}
          </p>

          <div
            {...rise(280, "mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start")}
          >
            <a
              href="#reserve"
              className="rounded-full bg-[var(--blue)] px-9 py-4 text-base font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[var(--blue-deep)]"
            >
              {t.hero.cta1}
            </a>
            <a
              href="#specs"
              className="rounded-full border border-border bg-white px-9 py-4 text-base font-medium text-foreground transition duration-200 hover:border-foreground/60 hover:bg-secondary"
            >
              {t.hero.cta2}
            </a>
          </div>
          <p {...rise(350, "mt-6 text-base font-medium text-foreground/75 sm:text-lg")}>
            {t.hero.price}
          </p>
        </div>

        {/* Product — right on desktop, immediately visible on load */}
        <div className="min-w-0">
          <div {...rise(200)}>
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-5 -z-10 rounded-[3rem] bg-[radial-gradient(58%_58%_at_50%_42%,color-mix(in_oklab,var(--blue)_22%,transparent),transparent_72%)] blur-2xl"
              />
              <div
                className="relative overflow-hidden rounded-[1.5rem] bg-secondary shadow-[0_40px_100px_-55px_rgba(0,0,0,0.3)] will-change-transform"
                style={{
                  transform: `translate3d(0, ${y * -0.05}px, 0)`,
                }}
              >
                <img
                  src={blackFrontUrl}
                  alt="ALTANI P1 — matte black"
                  className="mx-auto aspect-square w-full object-contain p-5 sm:p-10 lg:aspect-[5/4]"
                  loading="eager"
                  fetchPriority="high"
                />
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 backdrop-blur">
                  <span className="kicker text-sm font-normal">
                    <span
                      className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--ember)]"
                      aria-hidden="true"
                    />
                    P1 · ELECTRIC
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 hidden rounded-2xl border border-border bg-white/90 px-4 py-3 text-right shadow-sm backdrop-blur sm:block">
                  <p className="kicker text-[0.6rem] font-normal text-muted-foreground">
                    Top Speed
                  </p>
                  <p className="mt-0.5 text-2xl font-bold">
                    105{" "}
                    <span className="kicker text-xs font-normal text-muted-foreground">km/h</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
