import { z } from "zod";

export const eventTypes = ["Wedding", "Corporate", "Private celebration", "Community occasion", "Large-scale event", "Destination event", "Other"] as const;

/** Indian or international numbers: optional +, 10–15 digits, spaces/dashes allowed. */
const phonePattern = /^\+?[0-9][0-9\s-]{8,17}[0-9]$/;

export const enquirySchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  phone: z.string().trim().min(1, "Please enter a phone or WhatsApp number").refine((v) => phonePattern.test(v) && v.replace(/\D/g, "").length >= 10 && v.replace(/\D/g, "").length <= 15, "Please enter a valid phone number"),
  email: z.string().trim().min(1, "Please enter your email").email("Please enter a valid email").max(255),
  eventType: z.string().trim().min(1, "Please choose an event type"),
  eventDate: z.string().trim().min(1, "Please choose a date"),
  location: z.string().trim().min(1, "Please tell us the location or venue").max(200),
  guests: z.string().trim().min(1, "Please share an approximate guest count").refine((v) => /^[0-9][0-9,]*$/.test(v) && Number(v.replace(/,/g, "")) > 0, "Please enter a number"),
  cuisine: z.string().trim().max(1000).optional().default(""),
  notes: z.string().trim().max(2000).optional().default(""),
});

export type Enquiry = z.infer<typeof enquirySchema>;
