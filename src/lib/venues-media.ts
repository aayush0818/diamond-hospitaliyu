import heroWeddingImg from "@/assets/diamond-wedding.jpg";
import westinIllustrativeImg from "@/assets/diamond-hall.jpg";
import jwIllustrativeImg from "@/assets/diamond-hero.jpg";
import type { HotelMediaKey } from "@/lib/venues-data";

export interface VenueMediaAsset {
  src: string;
  alt: string;
  objectPosition?: string;
  isActualVenuePhoto: boolean;
}

export const VENUES_HERO_MEDIA: VenueMediaAsset = {
  src: heroWeddingImg,
  alt: "Evening banquet venue prepared beneath warm festoon lights with candlelit long dining tables",
  objectPosition: "50% 48%",
  isActualVenuePhoto: false,
};

/**
 * Five-star hotel visual assets. Hotel Sahara Star uses verified official atrium
 * photography; Marriott properties use curated local Diamond Hospitality
 * illustrative imagery transparently documented in /public/images/venues/manifest.json.
 */
export const HOTEL_MEDIA: Record<HotelMediaKey, VenueMediaAsset> = {
  "hotel-westin": {
    src: westinIllustrativeImg,
    alt: "Illustrative candlelit formal dining hall setting for luxury hotel celebrations",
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
    src: jwIllustrativeImg,
    alt: "Illustrative formal five-star banquet dining table arranged with warm candles and floral centrepieces",
    objectPosition: "50% 50%",
    isActualVenuePhoto: false,
  },
};
