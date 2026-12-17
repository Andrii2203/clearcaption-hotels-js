export interface BookingPrice { vendor: string; isOfficialSite?: boolean; pricePerNight?: number | null; totalPrice?: number | null; freeCancellationUntil?: string | null; bookingUrl?: string; [k: string]: unknown; }
export interface Hotel { hotelId: string; name: string; stars?: number | null; rating?: number | null; reviewCount?: number | null; pricePerNight?: number | null; totalPrice?: number | null; currency?: string; checkInDate?: string; checkOutDate?: string; latitude?: number; longitude?: number; bookingPrices?: BookingPrice[] | null; [k: string]: unknown; }
// factory:input
export interface ActorInput {
  /** Google Hotels' two tabs: hotels or vacation rentals (apartments, houses). */
  "searchType"?: "hotels" | "vacation_rentals";
  /** Cities, neighbourhoods or landmarks, e.g. 'Paris', 'Kraków', 'hotels near Times Square'. */
  "locations"?: string[];
  /** Exact hotels, one per line: a Google Hotels link (https://www.google.com/travel/hotels/entity/…) or its ID (starts with 'Ch'). You get exactly these hotels, priced for your dates — no name search, so small villas that Google's name search misses work too. Filters are not applied to them. Can be used with or without 'Locations'. */
  "hotels"?: string[];
  /** Exact hotels by name, no link needed, e.g. 'Hyatt Regency Lisbon'. Add the city if the name is common. If Google's name search misses a small property, use its Google Maps or Google Hotels link in 'Specific hotels' instead. */
  "hotelNames"?: string[];
  /** YYYY-MM-DD. Prices are for this stay. */
  "checkInDate"?: string;
  /** YYYY-MM-DD, after check-in. Multi-night stays are supported (total price = whole stay). */
  "checkOutDate"?: string;
  /** Instead of fixed dates: check-in this many days from the run date. Use with 'Nights'. Ideal for daily price monitoring. */
  "checkInDaysFromToday"?: number;
  /** Stay length when using 'check-in in N days'. */
  "nights"?: number;
  /** Instead of one check-in date: price the same stay for each of these dates (YYYY-MM-DD), e.g. 2027-12-24, 2027-12-31. Stay length = check-out minus check-in, or 'Nights' (default 1). */
  "checkInDates"?: string[];
  /** 0 = only your dates. N = the same stay length repriced for each of the next N check-in days, for the same hotels (one row per hotel per day) — find the cheapest day to book. Uses Google's own hotel price calendar: fast and light for 2 adults; other group sizes are searched day by day (slower). */
  "priceCalendarDays"?: number;
  /** Any 3-letter code Google supports: USD, EUR, GBP, PLN, IDR… */
  "currency"?: string;
  /** Guests per room. Prices change with the number of guests. */
  "adults"?: number;
  /** One age per child, e.g. 8, 12. Optional. */
  "childrenAges"?: string[];
  /** Pages are followed automatically; duplicates are removed. 0 = no limit (up to 1,000 per location). */
  "maxHotelsPerLocation"?: number;
  /** Keep only hotels with at least this many stars. Hotels filtered out are not charged. */
  "minStars"?: number;
  /** Google guest rating out of 5. */
  "minRating"?: "3.5" | "4.0" | "4.5";
  /** In the chosen currency. */
  "minPricePerNight"?: number;
  /** In the chosen currency. */
  "maxPricePerNight"?: number;
  /** Only hotels with at least this many Google reviews. */
  "minReviews"?: number;
  /** Comma-separated words, e.g. 'hostel, apartment'. */
  "excludeKeywords"?: string;
  /** Google Hotels' own order for location searches. */
  "sortBy"?: "relevance" | "lowest_price" | "highest_rating" | "most_reviewed";
  /** Only these star classes, filtered by Google itself (so 'Hotels per location' counts only them). */
  "hotelClass"?: ("2" | "3" | "4" | "5")[];
  /** Only properties that have all of these, filtered by Google. */
  "amenities"?: ("Free parking" | "Parking" | "Indoor pool" | "Outdoor pool" | "Pool" | "Fitness center" | "Restaurant" | "Free breakfast" | "Spa" | "Beach access" | "Child-friendly" | "Bar" | "Pet-friendly" | "Room service" | "Free Wi-Fi" | "Air-conditioned" | "All-inclusive available" | "Wheelchair accessible" | "EV charger")[];
  /** Google's own property-type filter, e.g. Hostels or Resorts. */
  "propertyTypes"?: ("Beach hotels" | "Boutique hotels" | "Hostels" | "Inns" | "Motels" | "Resorts" | "Spa hotels" | "Bed and breakfasts" | "Other" | "Apartment hotels" | "Minshuku" | "Japanese-style business hotels" | "Ryokan")[];
  /** Google's 'Special offers' filter: hotels with a deal for your dates. */
  "specialOffers"?: boolean;
  /** Google's brand filter, e.g. Hilton Honors or Marriott Bonvoy (all sub-brands included). */
  "brands"?: ("Accor Live Limitless" | "B&B Hotels" | "Best Western International" | "Choice Hotels" | "Extended Stay America" | "Fattal Hotel Group" | "Four Seasons" | "Hilton Honors" | "Hyatt" | "IHCL" | "IHG Hotels & Resorts" | "Knights Inn" | "Louvre Hotels" | "Marriott Bonvoy" | "Melia Hotels International" | "Motel 6" | "NH Hotel Group" | "OYO" | "Omni Hotels & Resorts" | "RIU Hotels & Resorts" | "Radisson Hotel Group" | "Red Roof Inn" | "Sonesta Hotels" | "Starwood Hotels" | "Westgate Resorts" | "Wyndham Hotels & Resorts")[];
  /** Google's 'Offers for displaced individuals' filter. */
  "displacedOffers"?: boolean;
  /** Vacation rentals only: at least this many bedrooms. */
  "minBedrooms"?: number;
  /** Vacation rentals only: at least this many bathrooms. */
  "minBathrooms"?: number;
  /** Vacation rentals only: the place sleeps at least this many guests. */
  "minSleeps"?: number;
  /** As Google labels them, e.g. Apartment, House, Villa, Cabin. */
  "rentalTypes"?: string[];
  /** Google's eco-certified filter. */
  "ecoCertified"?: boolean;
  /** Only hotels that Google lists with a free-cancellation rate for your dates (the hotel-level filter on Google Hotels). 'Only free-cancellation offers' below then keeps just those offers. */
  "freeCancellation"?: boolean;
  /** For each hotel: Booking.com, Expedia, Agoda, Hotels.com, the hotel's own site and others — price per night, total and free-cancellation deadline. One extra request per hotel. */
  "includeBookingPrices"?: boolean;
  /** Adds the hotel's address and phone. Already included when booking-site prices are on. */
  "includeDetails"?: boolean;
  /** Shape of the dataset. The price does not change: you pay per hotel, however many rows it makes. 'Review' turns reviews on (charged per review), 'Booking-site offer' turns booking-site prices on. */
  "outputRows"?: "hotel" | "offer" | "review" | "photo";
  /** With booking-site prices on: keep only offers that can be cancelled for free. */
  "onlyFreeCancellation"?: boolean;
  /** Keep only offers from these sites, e.g. Booking.com, Expedia.com, Agoda. Use 'official' for the hotel's own website. Empty = all sites. */
  "offerSources"?: string[];
  /** 0 = all. N = only the N cheapest offers per hotel. */
  "maxOffersPerHotel"?: number;
  /** 0 = every hotel. N = only the first N hotels of each run get booking-site prices (keeps wide searches cheap). */
  "maxHotelsWithOffers"?: number;
  /** Add the hotel's reviews as Google Hotels shows them (Google, Tripadvisor, Booking.com, Priceline…): author, date, rating and its scale, full text, sub-ratings, photos, link. Charged per review. */
  "includeReviews"?: boolean;
  /** In the order Google shows them, 10 per request. */
  "maxReviewsPerHotel"?: number;
  /** Keep only reviews rated at least this (10-point scores are converted to 5). Applied before charging. */
  "reviewsMinRating"?: number;
  /** E.g. 2 = complaints only. Applied before charging. */
  "reviewsMaxRating"?: number;
  /** Google shows only a relative age ('3 weeks ago'), so this is approximate. Applied before charging. */
  "reviewsMaxAgeDays"?: number;
  /** Google's own review search, e.g. 'parking' or 'breakfast'. Only matching reviews are delivered and charged. */
  "reviewsSearch"?: string;
  /** Google's own review order. */
  "reviewsSort"?: "most_helpful" | "most_recent" | "highest_score" | "lowest_score";
  /** Only reviews about one topic, as Google names it on the hotel's review page, e.g. Breakfast, Service, Cleanliness, Parking. */
  "reviewsTopic"?: string;
  /** E.g. Google, Tripadvisor, Trip.com. Empty = all sites. */
  "reviewsSources"?: string[];
  /** 0 = off (rows still have the 7–9 card photos). Google's Photos tab: full-size link, category, author, upload date, photo or video. */
  "photosMax"?: number;
  /** Empty = all. Google's categories: At a glance, Bedroom, Bathroom, Exterior, Interior, Amenities, Food & Drink. */
  "photoCategories"?: string[];
  /** Google interface language (hl). */
  "language"?: string;
  /** Google country (gl). */
  "country"?: string;
  /** Datacenter Apify Proxy is used by default and is included in the price. Residential Apify Proxy is not available in this actor; you can use your own proxy URLs. */
  "proxyConfiguration"?: Record<string, unknown>;
  /** For scheduled runs: deliver (and charge) only hotels that are new or whose price or booking-site prices changed since the previous run with the same input or monitor name. */
  "onlyChanges"?: boolean;
  /** Optional name for the monitor's memory, so it survives edits to the input. */
  "monitorName"?: string;
  /** With monitoring: 0 = every change; N = only hotels whose price fell by at least N%. */
  "priceDropPercent"?: number;
  /** Google shows phones some different prices (measured: ~1 in 3 hotels differ, by a few %). */
  "device"?: "desktop" | "mobile";
  /** Higher is faster. Rows and their order stay the same. Lower it if your own proxies are slow. */
  "maxConcurrency"?: number;
  /** How many times a failed Google request is retried with a new proxy session. */
  "maxRetries"?: number;
  /** How long to wait for one Google answer before retrying. */
  "requestTimeoutSecs"?: number;
  /** Sold-out hotels or hotels no site prices for your dates come as rows with available = false. These rows are not charged. */
  "includeUnavailable"?: boolean;
  /** Also return directUrl: the booking site's own address that Google's redirect link points to (one extra light request per offer). */
  "resolveBookingUrls"?: boolean;
  /** Google Hotels' search-box suggestions for these texts, e.g. 'Krak' -> 'krakow hotels', 'krakow airport hotel'. Saved to the SUGGESTIONS record; not charged. */
  "autocompleteQueries"?: string[];
  /** Like Google's own page: when a hotel comes without a price in the list, ask for its price separately. One extra request per such hotel; hotels Google has no price for stay without one. */
  "fillMissingPrices"?: boolean;
  /** Google's 'When to visit' for each location: 12 months of temperature, weather, crowds, price level and the usual hotel price range per night, plus the season summary. Saved to the WHEN_TO_VISIT record; not charged. */
  "includeWhenToVisit"?: boolean;
  /** Google's map view for each location: up to about 90 hotels around your results with coordinates, stars and rating, in the MAP_VIEW record. Prices are shown for the hotels in your dataset. Not charged. */
  "includeMapView"?: boolean;
}
// /factory
export interface Opts extends Omit<ActorInput, 'locations' | 'hotelNames' | 'nights' | 'currency'> { token?: string; /** '2027-02-05' or a number of days from today */ checkIn?: string | number; nights?: number; checkOut?: string; currency?: string; [k: string]: unknown; }
export class ScrapeError extends Error { items: Hotel[]; }
export function run(input: ActorInput & Record<string, unknown>, opts?: { token?: string; pollMs?: number; timeoutMs?: number }): Promise<Hotel[]>;
export function search(locations: string | string[], opts?: Opts & { maxHotels?: number }): Promise<Hotel[]>;
export function hotels(names: string | string[], opts?: Opts & { bookingPrices?: boolean }): Promise<Hotel[]>;
