import { useT } from "@/lib/i18n";
import { useReveal } from "@/hooks/use-reveal";
import greySideUrl from "@/assets/altani/grey-side.jpg";
import campaignUrl from "@/assets/altani/campaign.jpg";

function Block({
  img,
  alt,
  tag,
  h,
  p,
  reverse,
}: {
  img: string;
  alt: string;
  tag: string;
  h: string;
  p: string;
  reverse?: boolean;
}) {
  const { ref, seen } = useReveal<HTMLDivElement>(0.2);
  return (
    <div
      ref={ref}
      className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${
        reverse ? "lg:[&>div:first-child]:order-2" : ""
      }`}
    >
      <div
        className={`overflow-hidden rounded-[2rem] bg-secondary ${seen ? "revealed" : "reveal"}`}
      >
        <img
          src={img}
          alt={alt}
          loading="lazy"
          className="aspect-[4/3] w-full object-contain p-8 transition-transform duration-[1.4s] hover:scale-[1.02] sm:p-14"
        />
      </div>
      <div className={seen ? "revealed" : "reveal"} style={{ animationDelay: "120ms" }}>
        <p className="tracked text-[0.7rem] font-semibold text-muted-foreground">{tag}</p>
        <h3 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-5xl">{h}</h3>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
          {p}
        </p>
      </div>
    </div>
  );
}

export function Lifestyle() {
  const t = useT();
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-24 px-5 sm:gap-32 sm:px-8">
        <Block
          img={greySideUrl}
          alt="ALTANI P1 side profile in Urban Grey"
          tag={t.lifestyle.tag1}
          h={t.lifestyle.h1}
          p={t.lifestyle.p1}
        />
        <Block
          img={campaignUrl}
          alt="ALTANI P1 lineup — four colorways"
          tag={t.lifestyle.tag2}
          h={t.lifestyle.h2}
          p={t.lifestyle.p2}
          reverse
        />
      </div>

      <MottoBanner />
    </section>
  );
}

function MottoBanner() {
  const t = useT();
  const { ref, seen } = useReveal<HTMLDivElement>(0.3);
  return (
    <div ref={ref} className="mt-24 bg-black py-28 sm:mt-32 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
        <p className="tracked text-[0.7rem] font-semibold text-[var(--neon)]">ALTANI · MOTTO</p>
        <h3
          className={`mt-5 text-balance text-[clamp(2rem,6vw,5rem)] font-bold leading-tight text-white ${
            seen ? "revealed" : "reveal"
          }`}
        >
          {t.lifestyle.banner}
        </h3>
        <p className="mt-6 text-sm tracking-[0.28em] text-white/60 sm:text-base">
          {t.lifestyle.bannerSub}
        </p>
      </div>
    </div>
  );
}
