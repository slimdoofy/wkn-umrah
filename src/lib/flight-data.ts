import type { Airport, CabinClass, Flight, FlightSegment } from "@/lib/flight-types";

type Airline = { name: string; code: string };

const AIRLINES: Airline[] = [
  { name: "Air Peace", code: "P4" },
  { name: "Arik Air", code: "W3" },
  { name: "Saudia", code: "SV" },
  { name: "flynas", code: "XY" },
  { name: "Emirates", code: "EK" },
  { name: "Ethiopian Airlines", code: "ET" },
  { name: "British Airways", code: "BA" },
  { name: "Qatar Airways", code: "QR" },
];

const LAYOVER_HUBS: Airport[] = [
  { code: "KGL", city: "Kigali", name: "Kigali International", country: "Rwanda" },
  { code: "CAI", city: "Cairo", name: "Cairo International", country: "Egypt" },
  { code: "DXB", city: "Dubai", name: "Dubai International", country: "United Arab Emirates" },
  { code: "DOH", city: "Doha", name: "Hamad International", country: "Qatar" },
  { code: "ADD", city: "Addis Ababa", name: "Bole International", country: "Ethiopia" },
  { code: "NBO", city: "Nairobi", name: "Jomo Kenyatta International", country: "Kenya" },
];

const CLASS_CODE: Record<CabinClass, string> = {
  economy: "V",
  "premium-economy": "W",
  business: "J",
  first: "F",
};

const CABIN_MULT: Record<CabinClass, number> = {
  economy: 1,
  "premium-economy": 1.6,
  business: 2.8,
  first: 4.2,
};

function hashString(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h * 31 + input.charCodeAt(i)) >>> 0;
  }
  return h;
}

function mulberry32(seed: number) {
  let a = seed;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function routeBasePrice(from: Airport, to: Airport): number {
  if (from.country === to.country) return 65_000;
  const bothWestAfrica = ["Nigeria", "Ghana"].includes(from.country) && ["Nigeria", "Ghana"].includes(to.country);
  if (bothWestAfrica) return 140_000;
  const toSaudi = to.country === "Saudi Arabia";
  if (toSaudi) return 620_000;
  const gulf = ["United Arab Emirates", "Qatar"].includes(to.country);
  if (gulf) return 480_000;
  const africa = ["Egypt", "Ethiopia", "Morocco", "South Africa"].includes(to.country);
  if (africa) return 390_000;
  return 780_000;
}

function formatClock(minutesFromMidnight: number): string {
  const h = Math.floor(minutesFromMidnight / 60) % 24;
  const m = minutesFromMidnight % 60;
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
}

function addMinutes(clock: string, minutes: number): string {
  const [h, m] = clock.split(":").map(Number);
  return formatClock(h * 60 + m + minutes);
}

function buildSegments(
  from: Airport,
  to: Airport,
  departTime: string,
  durationMinutes: number,
  stops: number,
  random: () => number,
): { segments: FlightSegment[]; layoverCity?: string; layoverMinutes?: number } {
  if (stops === 0) {
    return {
      segments: [
        {
          from,
          to,
          departTime,
          arriveTime: addMinutes(departTime, durationMinutes),
          durationMinutes,
        },
      ],
    };
  }

  const layoverMinutes = 60 + Math.floor(random() * 120);
  const hub = LAYOVER_HUBS[Math.floor(random() * LAYOVER_HUBS.length)];
  const remaining = durationMinutes - layoverMinutes;
  const leg1Duration = Math.max(45, Math.round(remaining * (0.4 + random() * 0.2)));
  const leg2Duration = Math.max(45, remaining - leg1Duration);

  const leg1Arrive = addMinutes(departTime, leg1Duration);
  const leg2Depart = addMinutes(leg1Arrive, layoverMinutes);
  const leg2Arrive = addMinutes(leg2Depart, leg2Duration);

  return {
    segments: [
      { from, to: hub, departTime, arriveTime: leg1Arrive, durationMinutes: leg1Duration },
      { from: hub, to, departTime: leg2Depart, arriveTime: leg2Arrive, durationMinutes: leg2Duration },
    ],
    layoverCity: hub.city,
    layoverMinutes,
  };
}

export function generateFlights(
  from: Airport,
  to: Airport,
  date: string | null,
  cabinClass: CabinClass,
): Flight[] {
  const seed = hashString(`${from.code}-${to.code}-${date ?? ""}-${cabinClass}`);
  const random = mulberry32(seed);
  const base = routeBasePrice(from, to) * CABIN_MULT[cabinClass];
  const count = 5 + Math.floor(random() * 3);

  const flights: Flight[] = Array.from({ length: count }, (_, i) => {
    const airline = AIRLINES[Math.floor(random() * AIRLINES.length)];
    const stops = random() < 0.55 ? 0 : random() < 0.85 ? 1 : 2;
    const departMinutes = Math.floor(random() * 24 * 60);
    const departTime = formatClock(departMinutes);
    const baseDuration = 90 + (hashString(`${from.code}${to.code}`) % 480);
    const durationMinutes = baseDuration + stops * (60 + Math.floor(random() * 90));
    const arriveTime = addMinutes(departTime, durationMinutes);
    const priceJitter = 0.85 + random() * 0.4;
    const stopsPenalty = stops === 0 ? 1.08 : stops === 1 ? 1 : 0.92;
    const price = Math.round((base * priceJitter * stopsPenalty) / 500) * 500;
    const refundable = random() < 0.25;
    const { segments, layoverCity, layoverMinutes } = buildSegments(
      from,
      to,
      departTime,
      durationMinutes,
      stops,
      random,
    );

    return {
      id: `${airline.code}-${i}-${seed}`,
      airline: airline.name,
      airlineCode: airline.code,
      flightNumber: `${airline.code}${100 + Math.floor(random() * 800)}`,
      from,
      to,
      departTime,
      arriveTime,
      durationMinutes,
      stops,
      price,
      cabinClass,
      tags: [],
      refundable,
      segments,
      layoverCity,
      layoverMinutes,
      baggage: cabinClass === "business" || cabinClass === "first" ? "2 x 32Kg" : "1 x 20Kg",
      classCode: CLASS_CODE[cabinClass],
    };
  });

  const cheapest = flights.reduce((a, b) => (b.price < a.price ? b : a));
  const fastest = flights.reduce((a, b) => (b.durationMinutes < a.durationMinutes ? b : a));
  cheapest.tags.push("cheapest");
  if (fastest.id !== cheapest.id) fastest.tags.push("fastest");

  return flights.sort((a, b) => a.price - b.price);
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}m`;
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export function nightsBetween(start: string, end: string): number {
  const ms = new Date(end).getTime() - new Date(start).getTime();
  return Math.max(1, Math.round(ms / (1000 * 60 * 60 * 24)));
}

export function formatDateLabel(iso: string, style: "short" | "long" = "long"): string {
  const d = new Date(iso);
  if (style === "short") {
    return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  }
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export const AIRLINE_NAMES = AIRLINES.map((a) => a.name);
