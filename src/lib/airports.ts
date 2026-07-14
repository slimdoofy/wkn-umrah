import type { Airport } from "@/lib/flight-types";

export const AIRPORTS: Airport[] = [
  { code: "LOS", city: "Lagos", name: "Murtala Muhammed International", country: "Nigeria" },
  { code: "ABV", city: "Abuja", name: "Nnamdi Azikiwe International", country: "Nigeria" },
  { code: "ENU", city: "Enugu", name: "Akanu Ibiam International", country: "Nigeria" },
  { code: "PHC", city: "Port Harcourt", name: "Port Harcourt International", country: "Nigeria" },
  { code: "KAN", city: "Kano", name: "Mallam Aminu Kano International", country: "Nigeria" },
  { code: "JED", city: "Jeddah", name: "King Abdulaziz International", country: "Saudi Arabia" },
  { code: "MED", city: "Madinah", name: "Prince Mohammad Bin Abdulaziz International", country: "Saudi Arabia" },
  { code: "RUH", city: "Riyadh", name: "King Khalid International", country: "Saudi Arabia" },
  { code: "DXB", city: "Dubai", name: "Dubai International", country: "United Arab Emirates" },
  { code: "DOH", city: "Doha", name: "Hamad International", country: "Qatar" },
  { code: "CAI", city: "Cairo", name: "Cairo International", country: "Egypt" },
  { code: "ACC", city: "Accra", name: "Kotoka International", country: "Ghana" },
  { code: "ADD", city: "Addis Ababa", name: "Bole International", country: "Ethiopia" },
  { code: "CMN", city: "Casablanca", name: "Mohammed V International", country: "Morocco" },
  { code: "CPT", city: "Cape Town", name: "Cape Town International", country: "South Africa" },
  { code: "LHR", city: "London", name: "Heathrow Airport", country: "United Kingdom" },
  { code: "LGW", city: "London", name: "Gatwick Airport", country: "United Kingdom" },
  { code: "CDG", city: "Paris", name: "Charles de Gaulle", country: "France" },
  { code: "AMS", city: "Amsterdam", name: "Amsterdam Airport Schiphol", country: "Netherlands" },
  { code: "FCO", city: "Rome", name: "Fiumicino Airport", country: "Italy" },
  { code: "IAD", city: "Washington", name: "Dulles International", country: "United States" },
  { code: "SIN", city: "Singapore", name: "Changi Airport", country: "Singapore" },
];

/** Restricted departure list for the Packages vertical: Lagos, Abuja, Kano only. */
export const DEPARTURE_AIRPORTS: Airport[] = [
  { code: "LOS", city: "Lagos", name: "Lagos Airport", country: "Nigeria" },
  { code: "ABV", city: "Abuja", name: "Abuja Airport", country: "Nigeria" },
  { code: "KAN", city: "Kano", name: "Kano Airport", country: "Nigeria" },
];

export function findAirport(code: string): Airport | undefined {
  return AIRPORTS.find((a) => a.code === code);
}

export function searchAirports(query: string): Airport[] {
  const q = query.trim().toLowerCase();
  if (!q) return AIRPORTS;
  return AIRPORTS.filter(
    (a) =>
      a.city.toLowerCase().includes(q) ||
      a.name.toLowerCase().includes(q) ||
      a.code.toLowerCase().includes(q) ||
      a.country.toLowerCase().includes(q),
  );
}
