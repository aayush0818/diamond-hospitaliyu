import { EMPANELLED_VENUES, type EmpanelledVenue } from "@/lib/venues-data";

export interface VenueComparisonRow {
  readonly id: string;
  readonly number: string;
  readonly name: string;
  readonly area: string;
  readonly settingSummary: string;
  readonly capacitySummary: string;
}

function summarizeVenueRow(venue: EmpanelledVenue): VenueComparisonRow {
  const shortArea = venue.locationLabel.split("/")[0]?.trim() ?? venue.locationLabel;

  switch (venue.id) {
    case "asian-banquets":
      return {
        id: venue.id,
        number: venue.number,
        name: venue.name,
        area: "Bhandup West, Mumbai",
        settingSummary: "3 modular halls · 20,000 sq. ft.",
        capacitySummary: "100–1,200 guests",
      };
    case "adara-banquets":
      return {
        id: venue.id,
        number: venue.number,
        name: venue.name,
        area: "Thane West · The Thane Club",
        settingSummary: "4 banquet spaces · ~8,500 sq. ft.",
        capacitySummary: "Confirmed on enquiry",
      };
    case "samarambh-lawn":
      return {
        id: venue.id,
        number: venue.number,
        name: venue.name,
        area: "Ghodbunder Rd, Thane",
        settingSummary: "5 spaces (2 lawns, 2 halls, tent)",
        capacitySummary: "Up to 1,300 (Grand Lawn)",
      };
    case "welcome-lawns":
      return {
        id: venue.id,
        number: venue.number,
        name: venue.name,
        area: "Owala, Thane West",
        settingSummary: "Outdoor lawn + AC hall",
        capacitySummary: "Confirmed on enquiry",
      };
    default:
      return {
        id: venue.id,
        number: venue.number,
        name: venue.name,
        area: shortArea,
        settingSummary: venue.facts[0]?.value ?? "Banquet & event spaces",
        capacitySummary: "Confirmed on enquiry",
      };
  }
}

export function getEmpanelledComparisonRows(): readonly VenueComparisonRow[] {
  return EMPANELLED_VENUES.map(summarizeVenueRow);
}
