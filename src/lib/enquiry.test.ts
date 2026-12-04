import { describe, expect, it } from "vitest";
import { enquirySchema } from "./enquiry";

const valid = { name: "Asha", phone: "+91 98200 12345", email: "asha@example.com", eventType: "Wedding", eventDate: "2027-01-10", location: "Thane", guests: "500" };

describe("enquiry form rules", () => {
  it("accepts a complete enquiry", () => { expect(enquirySchema.safeParse(valid).success).toBe(true); });
  it("rejects an invalid email", () => { expect(enquirySchema.safeParse({ ...valid, email: "asha@" }).success).toBe(false); });
  it("rejects a phone number that is too short", () => { expect(enquirySchema.safeParse({ ...valid, phone: "12345" }).success).toBe(false); });
  it("requires the guest count to be a number", () => { expect(enquirySchema.safeParse({ ...valid, guests: "lots" }).success).toBe(false); });
  it("requires a name", () => { expect(enquirySchema.safeParse({ ...valid, name: "  " }).success).toBe(false); });
});
