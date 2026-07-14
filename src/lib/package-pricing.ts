import { ADDONS } from "@/lib/addons";
import type { Flight, RoomOption } from "@/lib/flight-types";

export function computePackageTotal({
  outboundFlight,
  returnFlight,
  selectedRoom,
  nights,
  selectedAddonIds,
  totalPassengers,
}: {
  outboundFlight: Flight | null;
  returnFlight: Flight | null;
  selectedRoom: RoomOption | null;
  nights: number;
  selectedAddonIds: string[];
  totalPassengers: number;
}) {
  const pax = Math.max(1, totalPassengers);
  const flightTotal = ((outboundFlight?.price ?? 0) + (returnFlight?.price ?? 0)) * pax;
  const hotelTotal = (selectedRoom?.pricePerNight ?? 0) * Math.max(1, nights);
  const addonsTotal = ADDONS.filter((a) => selectedAddonIds.includes(a.id)).reduce(
    (sum, a) => sum + a.price * (a.perPassenger ? pax : 1),
    0,
  );
  const grandTotal = flightTotal + hotelTotal + addonsTotal;

  return { flightTotal, hotelTotal, addonsTotal, grandTotal };
}
