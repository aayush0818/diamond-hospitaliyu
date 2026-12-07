import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site";
import { HeroLines } from "@/components/internal";
import { enquirySchema, eventTypes } from "@/lib/enquiry";
import { resolveContactPrefill } from "@/lib/events-data";

const contactHeroImage = "/images/diamond/official/thematic-events/twilight-pavilion-hospitality.webp";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>) => ({
    event: typeof search["event"] === "string" ? search["event"] : undefined,
    occasion:
      typeof search["occasion"] === "string" ? search["occasion"] : undefined,
  }),
  head: () => ({ meta: [
    { title: "Plan Your Event | Diamond Hospitality" },
    { name: "description", content: "Share your date, venue and guest count to begin planning your occasion with Diamond Hospitality." },
    { property: "og:title", content: "Plan Your Event | Diamond Hospitality" },
    { property: "og:description", content: "Tell us what you're planning. We'll take it from there." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ContactPage,
});

type Field = { name: string; label: string; type?: string; wide?: boolean; optional?: boolean; area?: boolean };
const fields: Field[] = [
  { name: "name", label: "Name" },
  { name: "phone", label: "Phone / WhatsApp", type: "tel" },
  { name: "email", label: "Email", type: "email" },
  { name: "eventType", label: "Event type" },
  { name: "eventDate", label: "Event date", type: "date" },
  { name: "location", label: "Location / Venue" },
  { name: "guests", label: "Approximate guest count", type: "text", wide: true },
  { name: "cuisine", label: "Cuisine / menu requirements", wide: true, optional: true, area: true },
  { name: "notes", label: "Anything else Diamond should know", wide: true, optional: true, area: true },
];

const inputClass = "mt-3 block w-full border-0 border-b border-ivory/25 bg-transparent px-0 pb-3 pt-1 text-base text-ivory outline-none transition-colors duration-300 placeholder:text-ivory/30 focus:border-ivory aria-[invalid=true]:border-destructive";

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
      parsed.error.issues.forEach((issue) => { const key = String(issue.path[0]); if (!next[key]) next[key] = issue.message; });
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

  return <main className="bg-ink text-ivory"><SiteHeader />
    <section className="grid min-h-screen lg:grid-cols-[.85fr_1.15fr]">
      <div className="relative min-h-[60vh] overflow-hidden lg:sticky lg:top-0 lg:h-screen">
        <img src={contactHeroImage} alt="Twilight outdoor hospitality dining pavilion with uniformed Diamond Hospitality service staff and candlelit tables" className="ih-img absolute inset-0 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/40" />
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
          <p className="eyebrow ih-fade text-gold" style={{ animationDelay: "100ms" }}>Contact</p>
          <h1 className="display-xl mt-5 text-[clamp(3rem,6vw,5.4rem)]"><HeroLines lines={["Let's plan", "the occasion."]} /></h1>
          <p className="ih-fade mt-6 max-w-[430px] text-base leading-7 text-ivory/80" style={{ animationDelay: "500ms" }}>Tell us what you are gathering for, how many people you expect, where it is happening and what you want the experience to feel like.</p>
        </div>
      </div>
      <div className="px-6 pb-24 pt-32 md:px-14 lg:px-20 lg:pt-40">
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[.14em] text-ivory/45">Phone, email and address pending confirmation</p>
          {prefill.categoryName ? (
            <p className="mt-4 border-b border-gold/30 pb-3 text-xs uppercase tracking-[.14em] text-gold" data-testid="contact-prefill-context">
              Enquiry context · {prefill.categoryName}{prefill.occasionTitle ? ` / ${prefill.occasionTitle}` : ""}
            </p>
          ) : null}
          {status === "sent" ? (
            <div role="status" className="mt-16 border-t border-gold/60 pt-10">
              <p className="eyebrow text-gold">Thank you</p>
              <h2 className="display-lg mt-5 text-[clamp(2.4rem,4vw,3.6rem)]">Your enquiry is ready.</h2>
              <p className="mt-6 max-w-md text-base leading-8 text-ivory/70">Online delivery of enquiries is not connected yet, so this message has not been sent to the Diamond team.</p>
              <button type="button" onClick={() => setStatus("idle")} className="mt-9 border-b border-gold pb-2 text-xs uppercase tracking-[.14em] text-gold">Start another enquiry</button>
            </div>
          ) : (
            <form noValidate onSubmit={submit} className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2" aria-busy={status === "sending"}>
              {fields.map((field) => {
                const error = errors[field.name];
                const common = { id: field.name, name: field.name, "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${field.name}-error` : undefined, className: inputClass } as const;
                return <div key={field.name} className={field.wide ? "sm:col-span-2" : ""}>
                  <label htmlFor={field.name} className="block text-[11px] uppercase tracking-[.14em] text-ivory/70">{field.label}{field.optional ? <span className="ml-2 normal-case tracking-normal text-ivory/35">optional</span> : null}</label>
                  {field.name === "eventType" ? (
                    <select {...common} value={selectedEventType} onChange={(e) => setSelectedEventType(e.target.value)}><option value="" disabled className="bg-ink">Choose one</option>{eventTypes.map((type) => <option key={type} value={type} className="bg-ink">{type}</option>)}</select>
                  ) : field.name === "notes" ? (
                    <textarea {...common} value={notesValue} onChange={(e) => setNotesValue(e.target.value)} rows={5} className={`${inputClass} min-h-36 resize-y border border-ivory/25 px-3 pt-3`} />
                  ) : field.area ? (
                    <textarea {...common} rows={5} className={`${inputClass} min-h-36 resize-y border border-ivory/25 px-3 pt-3`} />
                  ) : (
                    <input {...common} type={field.type ?? "text"} inputMode={field.name === "guests" ? "numeric" : undefined} autoComplete={field.name === "name" ? "name" : field.name === "email" ? "email" : field.name === "phone" ? "tel" : undefined} />
                  )}
                  {error ? <p id={`${field.name}-error`} className="mt-2 text-sm text-destructive">{error}</p> : null}
                </div>;
              })}
              <div className="sm:col-span-2">
                {status === "error" ? <p role="alert" className="mb-5 text-sm text-destructive">Something went wrong. Please try again.</p> : null}
                <button type="submit" disabled={status === "sending"} className="group inline-flex items-center gap-4 border border-gold bg-gold px-7 py-4 text-xs uppercase tracking-[.14em] text-ink transition-colors duration-300 hover:bg-transparent hover:text-gold disabled:opacity-60">
                  {status === "sending" ? "Sending…" : "Plan your event"} <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
    <SiteFooter />
  </main>;
}
