import { useState } from "react";
import { useT } from "@/lib/i18n";
import { SectionHeading } from "./Section";

export function FAQ() {
  const t = useT();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="mb-12">
          <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.heading} align="center" />
        </div>
        <div className="divide-y divide-border border-y border-border">
          {t.faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i}>
                <button
                  id={`faq-trigger-${i}`}
                  className="flex w-full items-start justify-between gap-6 py-6 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                >
                  <span className="text-lg font-medium tracking-tight sm:text-xl">{item.q}</span>
                  <span
                    className={`mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition duration-300 ${
                      isOpen
                        ? "rotate-45 border-foreground bg-foreground text-white"
                        : "border-border text-foreground"
                    }`}
                    aria-hidden="true"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${i}`}
                  className="grid overflow-hidden transition-[grid-template-rows,opacity] duration-500"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr", opacity: isOpen ? 1 : 0 }}
                >
                  <div className="min-h-0">
                    <p className="pb-7 pr-12 text-muted-foreground">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
