import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import {
  EditorialMediaPlate,
  LUXURY_EASE,
  LuxuryReveal,
  MagneticControl,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import { SiteFooter, SiteHeader } from "@/components/site";
import { DRIVE_PHOTOS } from "@/lib/drive-highlights";
import { enquirySchema, eventTypes } from "@/lib/enquiry";
import { resolveContactPrefill } from "@/lib/events-data";

const contactHeroImage =
  "/images/diamond/official/thematic-events/victorian-rose-candelabra-portrait.webp";

const CONSULTATION_MODES = [
  { id: "in-person", label: "In-Person Tasting", note: "Mumbai studio appointment" },
  { id: "phone", label: "Phone Consultation", note: "Direct planner call" },
  { id: "whatsapp", label: "WhatsApp Concierge", note: "Quick brief & dates" },
] as const;

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>) => ({
    event: typeof search["event"] === "string" ? search["event"] : undefined,
    occasion: typeof search["occasion"] === "string" ? search["occasion"] : undefined,
  }),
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
  "mt-3 block min-h-[48px] w-full border-0 border-b border-ink/20 bg-transparent px-0 pb-3 pt-2 text-[16px] text-ink outline-none transition-colors duration-300 placeholder:text-ink/35 focus:border-gold aria-[invalid=true]:border-destructive";

function ContactPage() {
  const search = Route.useSearch();
  const prefill = resolveContactPrefill(search);
  const [selectedEventType, setSelectedEventType] = useState<string>(prefill.eventType);
  const [notesValue, setNotesValue] = useState<string>(prefill.prefilledNotes);
  const [consultationMode, setConsultationMode] = useState<string>(CONSULTATION_MODES[0].id);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const next = resolveContactPrefill(search);
    if (next.eventType) setSelectedEventType(next.eventType);
    if (next.prefilledNotes) setNotesValue(next.prefilledNotes);
  }, [search.event, search.occasion]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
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
      event.currentTarget.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      await new Promise((resolve) => setTimeout(resolve, 900));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <main className="bg-ivory text-ink">
      {/* Crisp ivory translucent header backdrop so Navigation13 reads cleanly above the 40/60 split */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-16 border-b border-ink/10 bg-ivory/95 backdrop-blur-md lg:h-[82px]"
      />
      <SiteHeader light />

      {/* Architectural 40% Obsidian / 60% Warm Ivory Split-Screen */}
      <section
        data-header-theme="light"
        className="grid min-h-screen pt-16 lg:grid-cols-12 lg:pt-[82px]"
      >
        {/* LEFT 40% (5 cols): Sticky Obsidian Architectural Dossier */}
        <aside className="flex flex-col justify-between bg-ink px-6 py-10 text-ivory md:px-12 md:py-12 lg:sticky lg:top-[82px] lg:col-span-5 lg:h-[calc(100vh-82px)] lg:overflow-y-auto lg:px-10 lg:py-8 xl:px-14 xl:py-10">
          <div>
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
              <p className="eyebrow text-gold">CHAPTER 08 · PRIVATE CONSULTATION</p>
            </div>

            <MaskedEditorialLines
              as="h1"
              immediate
              lines={["Let’s plan", "the occasion."]}
              className="t-h1 mt-4 text-balance text-ivory"
            />

            <p className="mt-3.5 max-w-[44ch] text-[15px] leading-relaxed text-ivory/80">
              Tell us what you are gathering for, how many guests you expect, where it is taking
              place, and the mood you want around the table.
            </p>

            <div className="mt-6">
              <EditorialMediaPlate
                src={contactHeroImage}
                alt="Warm candlelit dining table styled by Diamond Hospitality with brass lanterns, silver chargers, and cobalt linen napkins"
                aspectClass="aspect-[16/10]"
                figureCode="FIG. 01"
                caption="Mumbai Hospitality Studio"
                metaRight="EST. 1979"
                tone="dark"
                priority
              />
            </div>
          </div>

          <dl className="mt-6 divide-y divide-ivory/15 border-t border-ivory/15 pt-1 text-[11px]">
            <div className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="uppercase tracking-[0.16em] text-gold">Mumbai HQ</dt>
              <dd className="t-num text-ivory/75">18.9220° N, 72.8347° E</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="uppercase tracking-[0.16em] text-gold">Studio Hours</dt>
              <dd className="text-right text-ivory/75">Mon – Sat · 10:00 AM – 7:30 PM IST</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="uppercase tracking-[0.16em] text-gold">Concierge</dt>
              <dd className="text-right text-ivory/75">
                Mumbai · Thane · Destination Celebrations
              </dd>
            </div>
          </dl>
        </aside>

        {/* RIGHT 60% (7 cols): Warm Ivory Editorial Enquiry Studio */}
        <div className="bg-ivory px-6 py-14 text-ink md:px-14 md:py-20 lg:col-span-7 lg:px-16 xl:px-20">
          <LuxuryReveal y={14} className="mx-auto max-w-2xl">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink/10 pb-4">
              <p className="eyebrow text-antique-gold">Enquiry Studio</p>
              <p className="t-caption uppercase tracking-[0.14em] text-ink/50">
                Private menu tastings arranged by appointment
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
              {status === "sent" ? (
                <motion.div
                  key="contact-sent"
                  role="status"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  className="mt-16 border-t border-antique-gold/50 pt-10"
                >
                  <p className="eyebrow text-antique-gold">Thank you</p>
                  <h2 className="t-h2 mt-5 text-ink">Your enquiry is ready.</h2>
                  <p className="t-body mt-6 max-w-md text-ink/70">
                    Online delivery of enquiries is not connected yet, so this message has not been
                    sent to the Diamond team.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-9 inline-flex min-h-[44px] cursor-pointer items-center border-b border-antique-gold pb-2 text-xs font-medium uppercase tracking-[0.14em] text-antique-gold transition-colors hover:border-ink hover:text-ink"
                  >
                    Start another enquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                  noValidate
                  onSubmit={submit}
                  className="mt-10 grid gap-x-10 gap-y-8 sm:mt-12 sm:grid-cols-2 sm:gap-y-10"
                  aria-busy={status === "sending"}
                >
                  {/* Custom Consultation Mode Radio Selector */}
                  <fieldset className="sm:col-span-2">
                    <legend className="block text-[11px] font-medium uppercase tracking-[0.16em] text-ink/65">
                      Preferred Consultation Mode
                    </legend>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {CONSULTATION_MODES.map((mode) => {
                        const checked = consultationMode === mode.id;
                        return (
                          <label
                            key={mode.id}
                            className={`flex cursor-pointer flex-col justify-between border px-4 py-3.5 transition-colors duration-200 ${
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
                      "aria-invalid": error ? true : undefined,
                      "aria-describedby": error ? `${field.name}-error` : undefined,
                      className: inputClass,
                    } as const;
                    return (
                      <div key={field.name} className={field.wide ? "sm:col-span-2" : ""}>
                        <label
                          htmlFor={field.name}
                          className="block text-[11px] font-medium uppercase tracking-[0.16em] text-ink/65"
                        >
                          {field.label}
                          {field.optional ? (
                            <span className="ml-2 font-normal normal-case tracking-normal text-ink/40">
                              optional
                            </span>
                          ) : null}
                        </label>
                        {field.name === "eventType" ? (
                          <div className="relative">
                            <select
                              {...common}
                              value={selectedEventType}
                              onChange={(e) => setSelectedEventType(e.target.value)}
                              className={`${inputClass} appearance-none pr-8 cursor-pointer`}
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
                            rows={4}
                            className={`${inputClass} min-h-32 resize-y border border-ink/15 bg-linen/40 px-3.5 pt-3 focus:border-gold sm:min-h-36`}
                          />
                        ) : field.area ? (
                          <textarea
                            {...common}
                            rows={4}
                            className={`${inputClass} min-h-32 resize-y border border-ink/15 bg-linen/40 px-3.5 pt-3 focus:border-gold sm:min-h-36`}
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
                    {status === "error" ? (
                      <p role="alert" className="mb-5 text-sm text-destructive">
                        Something went wrong. Please try again.
                      </p>
                    ) : null}
                    <MagneticControl>
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="t-button group inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-4 bg-ink px-8 py-4 font-semibold text-ivory transition-colors duration-300 hover:bg-antique-gold disabled:opacity-60 sm:w-auto"
                      >
                        <span>{status === "sending" ? "Sending…" : "Plan your event"}</span>
                        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    </MagneticControl>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </LuxuryReveal>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
