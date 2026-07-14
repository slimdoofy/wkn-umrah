import type { Hotel, RoomOption } from "@/lib/flight-types";

function rooms(basePrice: number, seed: string): RoomOption[] {
  const specs: { id: string; name: string; guests: number; bed: string; mult: number; refundable: boolean }[] = [
    { id: "standard", name: "Standard Room", guests: 2, bed: "Queen bed", mult: 1, refundable: false },
    { id: "deluxe", name: "Deluxe Room", guests: 2, bed: "King bed", mult: 1.18, refundable: true },
    { id: "executive", name: "Executive Suite", guests: 3, bed: "King bed", mult: 1.42, refundable: false },
    { id: "family", name: "Family Room", guests: 4, bed: "2 Queen beds", mult: 1.68, refundable: true },
  ];
  return specs.map((s) => ({
    id: `${seed}-${s.id}`,
    name: s.name,
    guests: s.guests,
    bed: s.bed,
    refundable: s.refundable,
    pricePerNight: Math.round((basePrice * s.mult) / 500) * 500,
    image: `https://picsum.photos/seed/${seed}-${s.id}/500/360`,
  }));
}

export const MADINAH_HOTELS: Hotel[] = [
  {
    id: "madinah-hilton",
    name: "Madinah Hilton",
    location: "100m from Al-Masjid an-Nabawi, Madinah",
    city: "Madinah",
    rating: 4.7,
    ratingLabel: "Exceptional",
    reviewCount: 3241,
    amenities: ["Pool", "Free WiFi", "Gym", "Room Service"],
    image: "https://picsum.photos/seed/madinah-hilton/800/500",
    pricePerNight: 220_000,
    description:
      "Steps from the Prophet's Mosque, offering elegant rooms, an executive lounge and dedicated pilgrim services.",
    rooms: rooms(220_000, "madinah-hilton"),
  },
  {
    id: "anwar-al-madinah-movenpick",
    name: "Anwar Al Madinah Mövenpick",
    location: "150m from Al-Masjid an-Nabawi, Madinah",
    city: "Madinah",
    rating: 4.6,
    ratingLabel: "Exceptional",
    reviewCount: 2765,
    amenities: ["Pool", "Free WiFi", "Gym", "Breakfast"],
    image: "https://picsum.photos/seed/anwar-movenpick/800/500",
    pricePerNight: 195_000,
    description:
      "A landmark tower hotel with panoramic Haram views, spacious rooms and an all-day dining restaurant.",
    rooms: rooms(195_000, "anwar-movenpick"),
  },
  {
    id: "dar-al-taqwa",
    name: "Dar Al Taqwa Hotel",
    location: "200m from Al-Masjid an-Nabawi, Madinah",
    city: "Madinah",
    rating: 4.4,
    ratingLabel: "Excellent",
    reviewCount: 2210,
    amenities: ["Free WiFi", "Room Service", "Air Conditioning"],
    image: "https://picsum.photos/seed/dar-al-taqwa/800/500",
    pricePerNight: 140_000,
    description: "Comfortable, well-priced rooms with a short covered walkway straight to the Haram plaza.",
    rooms: rooms(140_000, "dar-al-taqwa"),
  },
  {
    id: "elaf-taiba",
    name: "Elaf Taiba Hotel",
    location: "250m from Al-Masjid an-Nabawi, Madinah",
    city: "Madinah",
    rating: 4.5,
    ratingLabel: "Excellent",
    reviewCount: 1980,
    amenities: ["Free WiFi", "Gym", "Breakfast", "Room Service"],
    image: "https://picsum.photos/seed/elaf-taiba/800/500",
    pricePerNight: 168_000,
    description: "Modern rooms with a rooftop restaurant overlooking the Haram and a dedicated ladies' floor.",
    rooms: rooms(168_000, "elaf-taiba"),
  },
  {
    id: "crowne-plaza-madinah",
    name: "Crowne Plaza Madinah",
    location: "300m from Al-Masjid an-Nabawi, Madinah",
    city: "Madinah",
    rating: 4.3,
    ratingLabel: "Very good",
    reviewCount: 1544,
    amenities: ["Pool", "Free WiFi", "Gym", "Bar"],
    image: "https://picsum.photos/seed/crowne-plaza-madinah/800/500",
    pricePerNight: 151_200,
    description: "A reliable international brand with spacious family rooms and easy Haram shuttle access.",
    rooms: rooms(151_200, "crowne-plaza-madinah"),
  },
  {
    id: "al-aqeeq-golden",
    name: "Al Aqeeq Golden Hotel",
    location: "500m from Al-Masjid an-Nabawi, Madinah",
    city: "Madinah",
    rating: 3.6,
    ratingLabel: "Good",
    reviewCount: 902,
    amenities: ["Free WiFi", "Room Service", "Bar"],
    image: "https://picsum.photos/seed/al-aqeeq-golden/800/500",
    pricePerNight: 85_000,
    description: "Budget-friendly rooms a short walk from the Haram, ideal for value-conscious travellers.",
    rooms: rooms(85_000, "al-aqeeq-golden"),
  },
];

export function findMadinahHotel(id: string): Hotel | undefined {
  return MADINAH_HOTELS.find((h) => h.id === id);
}
