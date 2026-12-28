import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { AltaniLogo } from "./Logo";

const NAV_KEYS = ["p1", "specs", "colors", "warranty", "testride", "contact"] as const;
const SECTION_IDS: Record<(typeof NAV_KEYS)[number], string> = {
  p1: "p1",
  specs: "specs",
  colors: "colors",
  warranty: "warranty",
  testride: "reserve",
  contact: "footer",
};

export function NavBar() {
  const { lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<(typeof NAV_KEYS)[number]>("p1");
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const ids = NAV_KEYS.map((k) => SECTION_IDS[k]);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          const key = NAV_KEYS.find((k) => SECTION_IDS[k] === id);
          if (key) setActive(key);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Focus + Escape behavior for the mobile menu.
  useEffect(() => {
    if (!open) return;
    const firstItem = menuRef.current?.querySelector<HTMLAnchorElement>("a");
    firstItem?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const labels =
    lang === "th"
      ? {
          p1: "P1",
          specs: "สเปก",
          colors: "สี",
          warranty: "การรับประกัน",
          testride: "ทดลองขับ",
          contact: "ติดต่อ",
          reserve: "จองเลย",
        }
      : {
          p1: "The P1",
          specs: "Specs",
          colors: "Colors",
          warranty: "Warranty",
          testride: "Test Ride",
          contact: "Contact",
          reserve: "Reserve Now",
        };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-nav text-foreground" : "text-foreground"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="text-foreground" aria-label="ALTANI — back to top">
          <AltaniLogo />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV_KEYS.map((k) => {
            const isActive = active === k;
            return (
              <a
                key={k}
                href={`#${SECTION_IDS[k]}`}
                aria-current={isActive ? "true" : undefined}
                className={`relative text-[0.85rem] font-medium transition ${
                  isActive ? "text-foreground" : "text-foreground/55 hover:text-foreground"
                }`}
              >
                {labels[k]}
                <span
                  aria-hidden
                  className={`absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-[var(--foreground)] transition-all duration-300 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-1 rounded-full border border-border bg-white/70 p-1 text-[0.7rem] font-semibold tracking-wider sm:flex">
            {(["th", "en"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`rounded-full px-3 py-1.5 transition ${
                  lang === l
                    ? "bg-foreground text-white"
                    : "text-foreground/60 hover:text-foreground"
                }`}
                aria-label={l === "th" ? "ภาษาไทย" : "English"}
                aria-pressed={lang === l}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <a
            href="#reserve"
            className="hidden rounded-full bg-[var(--neon)] px-5 py-2.5 text-[0.82rem] font-semibold text-black transition duration-200 hover:-translate-y-0.5 hover:brightness-[0.96] sm:inline-flex"
          >
            {labels.reserve}
          </a>
          <button
            className="grid h-11 w-11 place-items-center rounded-full border border-border bg-white/70 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" ref={menuRef} className="glass-nav border-t border-border lg:hidden">
          <div className="flex flex-col gap-1 px-4 py-4">
            {NAV_KEYS.map((k) => (
              <a
                key={k}
                href={`#${SECTION_IDS[k]}`}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm text-foreground/85 hover:bg-secondary"
              >
                {labels[k]}
              </a>
            ))}
            <div className="mt-3 flex items-center gap-2 px-3">
              {(["th", "en"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`min-h-11 rounded-full border px-4 py-2 text-xs font-semibold ${
                    lang === l
                      ? "border-foreground bg-foreground text-white"
                      : "border-border text-foreground/60"
                  }`}
                  aria-pressed={lang === l}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
