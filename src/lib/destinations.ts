export type DestinationCity = {
  id: string;
  label: string;
  country: string;
  /** Nearest served airport used to generate flight results for this destination. */
  airportCode: string;
};

export const DESTINATION_CITIES: DestinationCity[] = [
  { id: "makkah", label: "Makkah", country: "Saudi Arabia", airportCode: "JED" },
  { id: "madinah", label: "Madinah", country: "Saudi Arabia", airportCode: "MED" },
];

export function findDestinationCity(id: string): DestinationCity | undefined {
  return DESTINATION_CITIES.find((d) => d.id === id);
}
