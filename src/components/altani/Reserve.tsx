import { useState, type FormEvent, type FocusEvent, type ReactNode } from "react";
import { z } from "zod";
import { useT, useLang } from "@/lib/i18n";
import { COLORS } from "./Colors";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z
    .string()
    .trim()
    .min(8)
    .max(20)
    .regex(/^[0-9+\-\s]+$/),
  email: z.string().trim().email().max(200),
  color: z.string().min(1),
  province: z.string().trim().min(2).max(80),
});

type FieldName = keyof typeof schema.shape;

function localError(name: FieldName, t: ReturnType<typeof useT>): string {
  return t.reserve.errors[name];
}

export function Reserve() {
  const t = useT();
  const { lang } = useLang();
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});

  const validateField = (name: FieldName, value: FormDataEntryValue | string) => {
    const res = schema.shape[name].safeParse(value);
    return res.success ? undefined : localError(name, t);
  };

  const handleBlur = (name: FieldName) => (e: FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    setErrors((prev) => ({ ...prev, [name]: validateField(name, e.target.value) }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) {
      const fieldErrors: Partial<Record<FieldName, string>> = {};
      parsed.error.issues.forEach((iss) => {
        const k = iss.path[0] as FieldName | undefined;
        if (k && !fieldErrors[k]) fieldErrors[k] = localError(k, t);
      });
      setErrors(fieldErrors);
      setStatus("error");
      return;
    }
    setErrors({});
    setStatus("loading");
    // TODO: wire to backend / email endpoint. Demo submit until then.
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus("ok");
    (e.target as HTMLFormElement).reset();
  };

  const fieldClass =
    "h-12 w-full rounded-xl border border-border bg-white px-4 text-foreground placeholder:text-muted-foreground/60 outline-none transition focus:border-[var(--foreground)]";

  return (
    <section id="reserve" className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <p className="tracked text-[0.7rem] font-semibold text-muted-foreground">
            {t.reserve.eyebrow}
          </p>
          <h2 className="mt-3 text-balance text-4xl font-bold tracking-tight sm:text-6xl">
            {t.reserve.heading}
          </h2>
          <div className="mt-10">
            <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">Price</p>
            <p className="display mt-2 text-5xl font-bold tracking-tight sm:text-6xl">
              {t.reserve.price}
            </p>
          </div>
          <ul className="mt-10 space-y-3">
            {t.reserve.includes.map((i, idx) => (
              <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                <span className="mt-1.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--neon)] text-black">
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    aria-hidden="true"
                  >
                    <path d="M5 12l4 4 10-10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {i}
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-[1.75rem] border border-border bg-card p-6 shadow-[0_30px_80px_-50px_rgba(0,0,0,0.25)] sm:p-10"
          noValidate
        >
          {status === "error" && Object.keys(errors).length > 0 && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {t.reserve.errors.invalid}
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t.reserve.form.name} error={errors.name} errorId="name-error">
              <input
                name="name"
                required
                maxLength={80}
                className={fieldClass}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                onBlur={handleBlur("name")}
              />
            </Field>
            <Field label={t.reserve.form.phone} error={errors.phone} errorId="phone-error">
              <input
                name="phone"
                required
                maxLength={20}
                className={fieldClass}
                inputMode="tel"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                onBlur={handleBlur("phone")}
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label={t.reserve.form.email} error={errors.email} errorId="email-error">
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={200}
                  className={fieldClass}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  onBlur={handleBlur("email")}
                />
              </Field>
            </div>
            <Field label={t.reserve.form.color} error={errors.color} errorId="color-error">
              <select
                name="color"
                required
                className={fieldClass}
                defaultValue=""
                aria-invalid={Boolean(errors.color)}
                aria-describedby={errors.color ? "color-error" : undefined}
                onBlur={handleBlur("color")}
              >
                <option value="" disabled>
                  —
                </option>
                {COLORS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {lang === "en" ? c.nameEn : c.nameTh}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={t.reserve.form.province} error={errors.province} errorId="province-error">
              <input
                name="province"
                required
                maxLength={80}
                className={fieldClass}
                aria-invalid={Boolean(errors.province)}
                aria-describedby={errors.province ? "province-error" : undefined}
                onBlur={handleBlur("province")}
              />
            </Field>
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--neon)] text-sm font-semibold text-black transition duration-200 hover:-translate-y-0.5 hover:brightness-[0.96] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
          >
            {status === "loading" ? (
              <>
                <span
                  aria-hidden="true"
                  className="h-4 w-4 animate-spin rounded-full border-2 border-black/25 border-t-black"
                />
                {t.reserve.form.submitting}
              </>
            ) : (
              t.reserve.form.submit
            )}
          </button>
          {status === "ok" && (
            <p
              role="status"
              className="mt-4 rounded-xl border border-[var(--neon)]/40 bg-[var(--neon)]/15 px-4 py-3 text-sm font-medium"
            >
              {t.reserve.success}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  errorId,
  children,
}: {
  label: string;
  error?: string;
  errorId?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </span>
      {children}
      {error && (
        <span id={errorId} role="alert" className="mt-1.5 block text-xs text-red-600">
          {error}
        </span>
      )}
    </label>
  );
}
