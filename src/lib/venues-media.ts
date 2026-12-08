import { DRIVE_PHOTOS } from "@/lib/drive-highlights";
import type { HotelMediaKey } from "@/lib/venues-data";

export interface VenueMediaAsset {
  src: string;
  alt: string;
  objectPosition?: string;
  isActualVenuePhoto: boolean;
}

export const VENUES_HERO_MEDIA: VenueMediaAsset = {
  src: "/images/diamond/official/events/grand-twilight-banquet-pavilion-buffet.webp",
  alt: "Grand twilight banquet pavilion styled by Diamond Hospitality with draped ceiling, seated dining tables and a multi-bay chafing buffet line tended by uniformed staff",
  objectPosition: "50% 48%",
  isActualVenuePhoto: true,
};

/**
 * Five-star hotel visual assets. Hotel Sahara Star uses verified official atrium
 * photography; Westin and JW Marriott use authentic official Diamond Hospitality
 * grand ballroom & formal banquet photographs from the Drive archive, transparently
 * marked illustrative of five-star hospitality settings.
 */
export const HOTEL_MEDIA: Record<HotelMediaKey, VenueMediaAsset> = {
  "hotel-westin": {
    src: DRIVE_PHOTOS.lavenderReceptionHall,
    alt: "Illustrative grand draped reception ballroom arranged for luxury hotel celebrations by Diamond Hospitality",
    objectPosition: "50% 50%",
    isActualVenuePhoto: false,
  },
  "hotel-sahara-star": {
    src: "/images/venues/five-star/sahara-star-atrium.webp",
    alt: "Hotel Sahara Star Mumbai tropical glass-domed lagoon atrium prepared for a grand evening wedding",
    objectPosition: "50% 48%",
    isActualVenuePhoto: true,
  },
  "hotel-jw-marriott": {
    src: DRIVE_PHOTOS.redRoseTwilightTables,
    alt: "Illustrative candlelit formal crimson-and-gold banquet dining pavilion for five-star celebrations by Diamond Hospitality",
    objectPosition: "50% 50%",
    isActualVenuePhoto: false,
  },
};
