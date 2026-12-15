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
 * Verified real photographs of the three selected Mumbai five-star hotels:
 * The Westin Mumbai Powai Lake, Hotel Sahara Star, and JW Marriott Mumbai.
 */
export const HOTEL_MEDIA: Record<HotelMediaKey, VenueMediaAsset> = {
  "hotel-westin": {
    src: "/images/venues/five-star/westin-powai-ext.jpg",
    alt: "The Westin Mumbai Powai Lake exterior reflecting across Powai Lake at dusk",
    objectPosition: "50% 48%",
    isActualVenuePhoto: true,
  },
  "hotel-sahara-star": {
    src: "/images/venues/five-star/sahara-star-atrium.webp",
    alt: "Hotel Sahara Star Mumbai tropical glass-domed lagoon atrium prepared for a grand evening wedding",
    objectPosition: "50% 48%",
    isActualVenuePhoto: true,
  },
  "hotel-jw-marriott": {
    src: "/images/venues/five-star/jw-marriott-mumbai.jpg",
    alt: "JW Marriott Mumbai illuminated architectural facade and arrival porch at twilight",
    objectPosition: "50% 42%",
    isActualVenuePhoto: true,
  },
};
