import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import {
  LUXURY_EASE,
  LuxuryReveal,
  MagneticControl,
} from "@/components/framer-motion-primitives";
import { SiteFooter, SiteHeader } from "@/components/site";
import { HeroLines } from "@/components/internal";
import { enquirySchema, eventTypes } from "@/lib/enquiry";
import { resolveContactPrefill } from "@/lib/events-data";

const contactHeroImage =
  "/images/diamond/official/thematic-events/twilight-pavilion-hospitality.webp";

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
  "mt-3 block min-h-[48px] w-full border-0 border-b border-ivory/25 bg-transparent px-0 pb-3 pt-2 text-[16px] text-ivory outline-none transition-colors duration-300 placeholder:text-ivory/30 focus:border-gold aria-[invalid=true]:border-destructive";

function ContactPage() {
  const search = Route.useSearch();
  const prefill = resolveContactPrefill(search);
  const [selectedEventType, setSelectedEventType] = useState<string>(prefill.eventType);
  const [notesValue, setNotesValue] = useState<string>(prefill.prefilledNotes);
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
      // Delivery destination not chosen yet — the enquiry is validated in the browser only.
      await new Promise((resolve) => setTimeout(resolve, 900));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <main className="bg-ink text-ivory">
      <SiteHeader />
      <section data-header-theme="dark" className="grid min-h-screen lg:grid-cols-[.88fr_1.12fr]">
        <div className="relative flex min-h-[48svh] flex-col justify-end overflow-hidden pt-28 lg:sticky lg:top-0 lg:h-screen lg:pt-0">
          <img
            src={contactHeroImage}
            alt="Twilight outdoor hospitality dining pavilion with uniformed Diamond Hospitality service staff and candlelit tables"
            decoding="async"
            fetchPriority="high"
            className="editorial-photo ih-img absolute inset-0 h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/42 to-ink/38" />
          <div className="relative z-10 p-6 md:p-12 lg:p-14">
            <div className="ih-fade flex items-center gap-3.5" style={{ animationDelay: "100ms" }}>
              <span aria-hidden="true" className="h-px w-7 bg-gold/75" />
              <p className="eyebrow text-gold">Private Consultation</p>
            </div>
            <h1 className="display-xl mt-5 not-italic text-[clamp(2.6rem,5.4vw,5rem)]">
              <HeroLines lines={["Let's plan", "the occasion."]} />
            </h1>
            <p
              className="ih-fade mt-5 max-w-[430px] text-[15.5px] leading-7 text-ivory/80"
              style={{ animationDelay: "500ms" }}
            >
              Tell us what you are gathering for, how many people you expect, where it is happening
              and what you want the experience to feel like.
            </p>
            <p
              className="ih-fade mt-8 border-t border-ivory/16 pt-4 text-[10.5px] uppercase tracking-[0.18em] text-ivory/55"
              style={{ animationDelay: "620ms" }}
            >
              MUMBAI · THANE · DESTINATION CELEBRATIONS
            </p>
          </div>
        </div>
        <div className="px-5 pb-20 pt-10 md:px-14 md:pt-16 lg:px-20 lg:pb-24 lg:pt-36">
          <LuxuryReveal y={16} className="max-w-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-ivory/15 pb-4">
              <p className="text-[11px] font-medium uppercase tracking-[.16em] text-gold">
                Enquiry Studio
              </p>
              <p className="text-[10.5px] uppercase tracking-[.14em] text-ivory/45">
                Direct office lines published upon confirmation
              </p>
            </div>
            {prefill.categoryName ? (
              <p
                className="mt-4 border-b border-gold/30 pb-3 text-xs uppercase tracking-[.14em] text-gold"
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
                  className="mt-16 border-t border-gold/60 pt-10"
                >
                  <p className="eyebrow text-gold">Thank you</p>
                  <h2 className="display-lg mt-5 not-italic text-[clamp(2.4rem,4vw,3.6rem)]">
                    Your enquiry is ready.
                  </h2>
                  <p className="mt-6 max-w-md text-base leading-8 text-ivory/70">
                    Online delivery of enquiries is not connected yet, so this message has not been
                    sent to the Diamond team.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-9 inline-flex min-h-[44px] items-center border-b border-gold pb-2 text-xs uppercase tracking-[.14em] text-gold"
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
                          className="block text-[11px] uppercase tracking-[.14em] text-ivory/70"
                        >
                          {field.label}
                          {field.optional ? (
                            <span className="ml-2 normal-case tracking-normal text-ivory/35">
                              optional
                            </span>
                          ) : null}
                        </label>
                        {field.name === "eventType" ? (
                          <select
                            {...common}
                            value={selectedEventType}
                            onChange={(e) => setSelectedEventType(e.target.value)}
                          >
                            <option value="" disabled className="bg-ink">
                              Choose one
                            </option>
                            {eventTypes.map((type) => (
                              <option key={type} value={type} className="bg-ink">
                                {type}
                              </option>
                            ))}
                          </select>
                        ) : field.name === "notes" ? (
                          <textarea
                            {...common}
                            value={notesValue}
                            onChange={(e) => setNotesValue(e.target.value)}
                            rows={4}
                            className={`${inputClass} min-h-32 resize-y border border-ivory/25 px-3 pt-3 sm:min-h-36`}
                          />
                        ) : field.area ? (
                          <textarea
                            {...common}
                            rows={4}
                            className={`${inputClass} min-h-32 resize-y border border-ivory/25 px-3 pt-3 sm:min-h-36`}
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
                  <div className="sm:col-span-2">
                    {status === "error" ? (
                      <p role="alert" className="mb-5 text-sm text-destructive">
                        Something went wrong. Please try again.
                      </p>
                    ) : null}
                    <MagneticControl>
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="group inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-4 border border-gold bg-gold px-7 py-4 text-xs font-semibold uppercase tracking-[.16em] text-ink transition-colors duration-300 hover:bg-transparent hover:text-gold disabled:opacity-60 sm:w-auto"
                      >
                        {status === "sending" ? "Sending…" : "Plan your event"}{" "}
                        <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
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
