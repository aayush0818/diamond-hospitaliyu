import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, Copy } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  EditorialMediaPlate,
  LUXURY_EASE,
  LuxuryReveal,
  MagneticControl,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import { SiteFooter, SiteHeader } from "@/components/site";
import { enquirySchema, eventTypes, type Enquiry } from "@/lib/enquiry";
import { resolveContactPrefill } from "@/lib/events-data";
import { useClientReducedMotion } from "@/lib/use-hydrated";

const contactHeroImage =
  "/images/diamond/official/thematic-events/victorian-rose-candelabra-portrait.webp";

const CONSULTATION_MODES = [
  { id: "in-person", label: "In-Person Tasting", note: "Mumbai studio appointment" },
  { id: "phone", label: "Phone Consultation", note: "Direct planner call" },
  { id: "whatsapp", label: "WhatsApp Concierge", note: "Quick brief & dates" },
] as const;

export interface ContactSearch {
  event?: string | undefined;
  occasion?: string | undefined;
}

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): ContactSearch => {
    const out: ContactSearch = {};
    if (typeof search["event"] === "string" && search["event"].length > 0) {
      out.event = search["event"];
    }
    if (typeof search["occasion"] === "string" && search["occasion"].length > 0) {
      out.occasion = search["occasion"];
    }
    return out;
  },
  head: () => ({
    meta: [
      { title: "Plan Your Event | Diamond Hospitality" },
      {
        name: "description",
        content:
          "Share your date, venue and guest count to begin planning your occasion with Diamond Hospitality.",
      },
      { property: "og:title", content: "Plan Your Event | Diamond Hospitality" },
      {
        property: "og:description",
        content: "Tell us what you're planning. We'll take it from there.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

type Field = {
  name: string;
  label: string;
  type?: string;
  wide?: boolean;
  optional?: boolean;
  area?: boolean;
};

const fields: Field[] = [
  { name: "name", label: "Name" },
  { name: "phone", label: "Phone / WhatsApp", type: "tel" },
  { name: "email", label: "Email", type: "email" },
  { name: "eventType", label: "Event type" },
  { name: "eventDate", label: "Event date", type: "date" },
  { name: "location", label: "Location / Venue" },
  { name: "guests", label: "Approximate guest count", type: "text", wide: true },
  { name: "cuisine", label: "Cuisine / menu requirements", wide: true, optional: true, area: true },
  {
    name: "notes",
    label: "Anything else Diamond should know",
    wide: true,
    optional: true,
    area: true,
  },
];

const inputClass =
  "mt-2.5 block min-h-[48px] w-full border-0 border-b border-ink/22 bg-transparent px-0 pb-3 pt-2 text-[16px] text-ink outline-none transition-colors duration-300 placeholder:text-ink/40 focus:border-gold aria-[invalid=true]:border-destructive";

function formatEnquiryBrief(data: Enquiry, consultationLabel: string): string {
  const lines = [
    `Consultation: ${consultationLabel}`,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Event type: ${data.eventType}`,
    `Event date: ${data.eventDate}`,
    `Location / Venue: ${data.location}`,
    `Guests: ${data.guests}`,
  ];
  if (data.cuisine) lines.push(`Cuisine / menu notes: ${data.cuisine}`);
  if (data.notes) lines.push(`Additional notes: ${data.notes}`);
  return lines.join("\n");
}

function ContactPage() {
  const search = Route.useSearch();
  const prefill = resolveContactPrefill(search);
  const prefersReducedMotion = useClientReducedMotion();

  const [selectedEventType, setSelectedEventType] = useState<string>(prefill.eventType);
  const [notesValue, setNotesValue] = useState<string>(prefill.prefilledNotes);
  const [consultationMode, setConsultationMode] = useState<string>(CONSULTATION_MODES[0].id);
  const [status, setStatus] = useState<"idle" | "ready">("idle");
  const [submittedBrief, setSubmittedBrief] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitAttemptCount, setSubmitAttemptCount] = useState(0);

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const next = resolveContactPrefill(search);
    if (next.eventType) setSelectedEventType(next.eventType);
    if (next.prefilledNotes) setNotesValue(next.prefilledNotes);
  }, [search.event, search.occasion]);

  const errorEntries = fields
    .map((field) => {
      const msg = errors[field.name];
      return msg ? { name: field.name, label: field.label, message: msg } : null;
    })
    .filter((item): item is { name: string; label: string; message: string } => item !== null);

  useEffect(() => {
    if (submitAttemptCount === 0 || errorEntries.length === 0) return;
    const rafId = window.requestAnimationFrame(() => {
      const firstInvalid = formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']");
      firstInvalid?.focus();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [submitAttemptCount, errorEntries.length]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const parsed = enquirySchema.safeParse(data);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0]);
        if (!next[key]) next[key] = issue.message;
      });
      setErrors(next);
      setSubmitAttemptCount((c) => c + 1);
      return;
    }

    setErrors({});
    const modeLabel =
      CONSULTATION_MODES.find((m) => m.id === consultationMode)?.label ?? consultationMode;
    setSubmittedBrief(formatEnquiryBrief(parsed.data, modeLabel));
    setCopied(false);
    setStatus("ready");
  };

  const handleCopyBrief = async () => {
    if (!submittedBrief || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="internal-page bg-ivory text-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-14 border-b border-ink/10 bg-ivory/95 backdrop-blur-md lg:h-[82px]"
      />
      <SiteHeader internal light />

      {/* Responsive Split: Mobile places Enquiry Studio first (`order-1`), Studio Dossier second (`order-2`) */}
      <section
        data-header-theme="light"
        className="grid min-h-screen pt-14 lg:grid-cols-12 lg:pt-[82px]"
      >
        {/* ENQUIRY STUDIO (60% right on desktop, FIRST on mobile for immediate thumb access) */}
        <div className="order-1 bg-ivory px-5 py-9 text-ink md:px-14 md:py-16 lg:order-2 lg:col-span-7 lg:px-16 xl:px-20">
          <LuxuryReveal y={14} className="mx-auto max-w-2xl">
            <div className="border-b border-ink/12 pb-6">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-7 bg-antique-gold" />
                <p className="eyebrow text-antique-gold">CHAPTER 08 · PRIVATE CONSULTATION</p>
              </div>
              <MaskedEditorialLines
                as="h1"
                immediate
                lines={["Let’s plan", "the occasion."]}
                className="t-h1 mt-3.5 text-balance text-ink"
              />
              <p className="t-body mt-3 max-w-[48ch] text-ink/72">
                Share your celebration format, date, location, and guest count. Fields marked{" "}
                <span className="font-semibold text-antique-gold">*</span> are required.
              </p>
            </div>

            {prefill.categoryName ? (
              <p
                className="mt-4 border-b border-antique-gold/30 pb-3 text-xs uppercase tracking-[0.14em] text-antique-gold"
                data-testid="contact-prefill-context"
              >
                Enquiry context · {prefill.categoryName}
                {prefill.occasionTitle ? ` / ${prefill.occasionTitle}` : ""}
              </p>
            ) : null}

            <AnimatePresence mode="wait" initial={false}>
              {status === "ready" ? (
                <motion.div
                  key="contact-ready"
                  role="status"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: prefersReducedMotion ? 0.01 : 0.35, ease: LUXURY_EASE }}
                  className="mt-10 border border-antique-gold/40 bg-linen/50 p-6 md:p-8"
                >
                  <p className="eyebrow text-antique-gold">Prepared Enquiry Summary</p>
                  <h2 className="t-h2 mt-3 text-ink">Your enquiry is ready.</h2>
                  <p className="t-body mt-4 text-ink/76">
                    Online delivery of enquiries is not connected yet, so this message has not been
                    sent to the Diamond team automatically. Copy your brief below to share directly.
                  </p>

                  <pre className="mt-6 overflow-x-auto whitespace-pre-wrap border border-ink/12 bg-ivory p-4 font-sans text-[14px] leading-relaxed text-ink/85">
                    {submittedBrief}
                  </pre>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => void handleCopyBrief()}
                      className="t-button inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 bg-ink px-6 py-3 font-semibold text-ivory transition-colors hover:bg-antique-gold"
                    >
                      {copied ? (
                        <>
                          <Check className="size-4" aria-hidden="true" />
                          <span>Copied brief</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-4" aria-hidden="true" />
                          <span>Copy brief</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="inline-flex min-h-[44px] cursor-pointer items-center border-b border-antique-gold px-1 text-xs font-medium uppercase tracking-[0.14em] text-antique-gold transition-colors hover:border-ink hover:text-ink"
                    >
                      Edit or start another enquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  ref={formRef}
                  key="contact-form"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: prefersReducedMotion ? 0.01 : 0.3, ease: LUXURY_EASE }}
                  noValidate
                  onSubmit={submit}
                  className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 sm:gap-y-8"
                >
                  {errorEntries.length > 0 ? (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="border border-destructive/40 bg-destructive/[0.06] p-4 sm:col-span-2"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-destructive">
                        Please review {errorEntries.length}{" "}
                        {errorEntries.length === 1 ? "field" : "fields"} below
                      </p>
                      <ul className="mt-2 space-y-1 text-sm text-ink/85">
                        {errorEntries.map((item) => (
                          <li key={item.name}>
                            <a
                              href={`#${item.name}`}
                              className="underline decoration-destructive/60 underline-offset-4 hover:text-destructive"
                            >
                              {item.label}: {item.message}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {/* Consultation Mode Radio Selector */}
                  <fieldset className="sm:col-span-2">
                    <legend className="block text-[11px] font-medium uppercase tracking-[0.16em] text-ink/70">
                      Preferred Consultation Mode
                    </legend>
                    <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {CONSULTATION_MODES.map((mode) => {
                        const checked = consultationMode === mode.id;
                        return (
                          <label
                            key={mode.id}
                            className={`flex min-h-[48px] cursor-pointer flex-col justify-between border px-4 py-3.5 transition-colors duration-200 ${
                              checked
                                ? "border-antique-gold bg-linen text-ink"
                                : "border-ink/15 bg-transparent text-ink/70 hover:border-ink/35"
                            }`}
                          >
                            <input
                              type="radio"
                              name="consultationMode"
                              value={mode.id}
                              checked={checked}
                              onChange={() => setConsultationMode(mode.id)}
                              className="sr-only"
                            />
                            <span className="flex items-center justify-between gap-2 text-[12px] font-semibold uppercase tracking-[0.12em]">
                              <span>{mode.label}</span>
                              <span
                                aria-hidden="true"
                                className={`size-2 rotate-45 transition-colors ${
                                  checked ? "bg-antique-gold" : "border border-ink/30"
                                }`}
                              />
                            </span>
                            <span className="mt-1.5 text-[12px] text-ink/55">{mode.note}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {fields.map((field) => {
                    const error = errors[field.name];
                    const common = {
                      id: field.name,
                      name: field.name,
                      "aria-required": !field.optional || undefined,
                      "aria-invalid": error ? true : undefined,
                      "aria-describedby": error ? `${field.name}-error` : undefined,
                      className: inputClass,
                    } as const;
                    return (
                      <div key={field.name} className={field.wide ? "sm:col-span-2" : ""}>
                        <label
                          htmlFor={field.name}
                          className="block text-[11px] font-medium uppercase tracking-[0.16em] text-ink/75"
                        >
                          <span>{field.label}</span>
                          {field.optional ? (
                            <span className="ml-2 font-normal normal-case tracking-normal text-ink/55">
                              (Optional)
                            </span>
                          ) : (
                            <span aria-hidden="true" className="ml-1 text-antique-gold">
                              *
                            </span>
                          )}
                        </label>
                        {field.name === "eventType" ? (
                          <div className="relative">
                            <select
                              {...common}
                              value={selectedEventType}
                              onChange={(e) => setSelectedEventType(e.target.value)}
                              className={`${inputClass} cursor-pointer appearance-none pr-8`}
                            >
                              <option value="" disabled className="bg-ivory text-ink/50">
                                Choose one
                              </option>
                              {eventTypes.map((type) => (
                                <option key={type} value={type} className="bg-ivory text-ink">
                                  {type}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              aria-hidden="true"
                              className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-antique-gold"
                            />
                          </div>
                        ) : field.name === "notes" ? (
                          <textarea
                            {...common}
                            value={notesValue}
                            onChange={(e) => setNotesValue(e.target.value)}
                            rows={3}
                            className={`${inputClass} min-h-28 resize-y border border-ink/15 bg-linen/40 px-3.5 pt-3 focus:border-gold sm:min-h-32`}
                          />
                        ) : field.area ? (
                          <textarea
                            {...common}
                            rows={3}
                            className={`${inputClass} min-h-28 resize-y border border-ink/15 bg-linen/40 px-3.5 pt-3 focus:border-gold sm:min-h-32`}
                          />
                        ) : (
                          <input
                            {...common}
                            type={field.type ?? "text"}
                            inputMode={field.name === "guests" ? "numeric" : undefined}
                            autoComplete={
                              field.name === "name"
                                ? "name"
                                : field.name === "email"
                                  ? "email"
                                  : field.name === "phone"
                                    ? "tel"
                                    : undefined
                            }
                          />
                        )}
                        {error ? (
                          <p id={`${field.name}-error`} className="mt-2 text-sm text-destructive">
                            {error}
                          </p>
                        ) : null}
                      </div>
                    );
                  })}

                  <div className="pt-2 sm:col-span-2">
                    <MagneticControl>
                      <button
                        type="submit"
                        className="t-button group inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-4 bg-ink px-8 py-4 font-semibold text-ivory transition-colors duration-300 hover:bg-antique-gold sm:w-auto"
                      >
                        <span>Prepare enquiry brief</span>
                        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    </MagneticControl>
                    <p className="mt-3 text-xs text-ink/55">
                      Online form transmission is not yet active; preparing your brief validates all
                      details for easy sharing.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </LuxuryReveal>
        </div>

        {/* MUMBAI STUDIO DOSSIER (40% left sticky on desktop, SECOND on mobile) */}
        <aside className="order-2 flex flex-col justify-between bg-ink px-6 py-10 text-ivory md:px-12 md:py-12 lg:sticky lg:top-[82px] lg:order-1 lg:col-span-5 lg:h-[calc(100vh-82px)] lg:overflow-y-auto lg:px-10 lg:py-8 xl:px-14 xl:py-10">
          <div>
            <p className="eyebrow text-gold">MUMBAI HOSPITALITY STUDIO</p>
            <h2 className="t-h3 mt-3 text-ivory">
              Crafted in Mumbai since 1981 for weddings, civic galas, and private tables.
            </h2>
            <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-ivory/78">
              From intimate tastings to multi-day celebrations across Mumbai, Thane, and destination
              estates, every brief is shaped directly with our kitchen and floor directors.
            </p>

            <div className="mt-6">
              <EditorialMediaPlate
                src={contactHeroImage}
                alt="Warm candlelit dining table styled by Diamond Hospitality with brass lanterns, silver chargers, and cobalt linen napkins"
                aspectClass="aspect-[16/10]"
                figureCode="FIG. 01"
                caption="Mumbai Hospitality Studio"
                metaRight="EST. 1981"
                tone="dark"
                priority
              />
            </div>
          </div>

          <dl className="mt-6 divide-y divide-ivory/15 border-t border-ivory/15 pt-1 text-[11px]">
            <div className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="uppercase tracking-[0.16em] text-gold">Founded</dt>
              <dd className="t-num text-right text-ivory/75">Matunga, Mumbai · Est. 1981</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="uppercase tracking-[0.16em] text-gold">Service Regions</dt>
              <dd className="text-right text-ivory/75">
                Mumbai · Thane · Destination Celebrations
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="uppercase tracking-[0.16em] text-gold">Private Tastings</dt>
              <dd className="text-right text-ivory/75">Arranged by appointment</dd>
            </div>
          </dl>
        </aside>
      </section>

      <SiteFooter internal />
    </main>
  );
}
