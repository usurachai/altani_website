import { useState } from "react";
import { useT, useLang } from "@/lib/i18n";
import { SectionHeading } from "./Section";
import greyFrontUrl from "@/assets/altani/grey-front.jpg";
import greySideUrl from "@/assets/altani/grey-side.jpg";
import greenFrontUrl from "@/assets/altani/green-front.jpg";
import greenSideUrl from "@/assets/altani/green-side.jpg";
import blackFrontUrl from "@/assets/altani/black-front.jpg";
import blackSideUrl from "@/assets/altani/black-side.jpg";
import whiteFrontUrl from "@/assets/altani/white-front.jpg";
import whitePinkSideUrl from "@/assets/altani/white-pink-side.jpg";

// Colorways (used here for the gallery and by the Reserve form for its select).
export const COLORS = [
  { id: "grey", nameTh: "เทา", nameEn: "Grey", front: greyFrontUrl, side: greySideUrl },
  { id: "black", nameTh: "ดำ", nameEn: "Black", front: blackFrontUrl, side: blackSideUrl },
  { id: "white", nameTh: "ขาว", nameEn: "White", front: whiteFrontUrl, side: whitePinkSideUrl },
  { id: "green", nameTh: "เขียว", nameEn: "Green", front: greenFrontUrl, side: greenSideUrl },
];

function Check({ className = "" }: { className?: string }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12l4 4 10-10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Colors() {
  const t = useT();
  const { lang } = useLang();
  const [active, setActive] = useState(0);
  const [view, setView] = useState<"front" | "side">("side");
  const c = COLORS[active];

  return (
    <section id="colors" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow={t.colors.eyebrow} title={t.colors.heading} sub={t.colors.sub} />
          <div className="flex items-center gap-1 rounded-full border border-border bg-secondary p-1 text-xs font-semibold">
            {(["side", "front"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`rounded-full px-4 py-1.5 capitalize transition ${
                  view === v
                    ? "bg-foreground text-white"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                aria-pressed={view === v}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          {/* Gallery — crossfades between colorways and views */}
          <div className="relative overflow-hidden rounded-[2rem] bg-secondary shadow-[0_40px_100px_-60px_rgba(0,0,0,0.25)]">
            <img
              key={`${c.id}-${view}`}
              src={view === "front" ? c.front : c.side}
              alt={`ALTANI P1 — ${c.nameEn} (${view})`}
              loading="lazy"
              className="revealed-fade aspect-[5/4] w-full object-contain p-6 sm:p-12"
            />
            <div className="absolute bottom-5 left-5 flex items-end gap-3">
              <div className="rounded-xl bg-white/90 px-4 py-2 shadow-sm backdrop-blur">
                <p className="text-[0.6rem] uppercase tracking-[0.28em] text-muted-foreground">
                  Colorway
                </p>
                <p className="mt-0.5 text-lg font-semibold leading-tight">
                  {lang === "en" ? c.nameEn : c.nameTh}
                </p>
              </div>
            </div>
            <span className="absolute right-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[0.7rem] font-semibold tracking-widest text-muted-foreground shadow-sm backdrop-blur">
              {String(active + 1).padStart(2, "0")} / {String(COLORS.length).padStart(2, "0")}
            </span>
          </div>

          {/* Picker */}
          <div className="space-y-3">
            {COLORS.map((opt, i) => {
              const isActive = i === active;
              return (
                <button
                  key={opt.id}
                  onClick={() => setActive(i)}
                  aria-pressed={isActive}
                  className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                    isActive
                      ? "border-foreground bg-secondary"
                      : "border-border bg-card hover:border-foreground/40"
                  }`}
                >
                  <span
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full ring-1 ring-black/10"
                    style={{ background: swatchFor(opt.id) }}
                  >
                    <span
                      className="block h-4 w-7 rounded-sm"
                      style={{ background: seatFor(opt.id) }}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{opt.nameEn}</span>
                    <span className="block text-xs text-muted-foreground">{opt.nameTh}</span>
                  </span>
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border transition">
                    {isActive && (
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--neon)] text-black">
                        <Check />
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// Decorative swatches kept in sync with the real finishes.
function swatchFor(id: string): string {
  const tones: Record<string, string> = {
    grey: "#8a8d92",
    black: "#1a1a1a",
    white: "#ececea",
    green: "#5a6648",
  };
  return tones[id] ?? "#aaa";
}

function seatFor(id: string): string {
  const tones: Record<string, string> = {
    grey: "#1a1a1a",
    black: "#5a3a22",
    white: "#d99aa8",
    green: "#4a5236",
  };
  return tones[id] ?? "#333";
}
