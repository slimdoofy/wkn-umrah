"use client";

import { useState } from "react";
import { FieldRow, FieldRowGroup } from "@/components/field-row";
import { AirportPicker } from "@/components/flights/airport-picker";
import { DatePicker } from "@/components/flights/date-picker";
import { PassengerClassPicker } from "@/components/flights/passenger-class-picker";
import { SimpleListPicker } from "@/components/simple-list-picker";
import { Button } from "@/components/ui/button";
import { DEPARTURE_AIRPORTS, findAirport } from "@/lib/airports";
import { DESTINATION_CITIES, findDestinationCity } from "@/lib/destinations";
import type { CabinClass, PassengerCounts } from "@/lib/flight-types";
import type { PackageSearchParams } from "@/lib/package-store";

const CABIN_LABEL: Record<CabinClass, string> = {
  economy: "Economy",
  "premium-economy": "Premium Economy",
  business: "Business",
  first: "First Class",
};

function formatDateLabel(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export function PackagesSearchForm({
  onSearch,
}: {
  onSearch: (params: PackageSearchParams) => void;
}) {
  const [cityCode, setCityCode] = useState("LOS");
  const [destinationId, setDestinationId] = useState<string | null>(null);
  const [travelDate, setTravelDate] = useState<string | null>(null);
  const [returnDate, setReturnDate] = useState<string | null>(null);
  const [passengers, setPassengers] = useState<PassengerCounts>({
    adults: 1,
    children: 0,
    infants: 0,
  });
  const [cabinClass, setCabinClass] = useState<CabinClass>("economy");
  const [picker, setPicker] = useState<
    null | "city" | "destination" | "travelDate" | "returnDate" | "travellers"
  >(null);

  const city = DEPARTURE_AIRPORTS.find((a) => a.code === cityCode);
  const destination = destinationId ? findDestinationCity(destinationId) : undefined;
  const totalPassengers = passengers.adults + passengers.children + passengers.infants;

  return (
    <div className="space-y-4 p-4">
      <div className="rounded-xl bg-accent/40 px-3 py-2 text-[12px] font-medium text-accent-foreground">
        Build a package · Umrah packages to Makkah &amp; Madinah
      </div>

      <FieldRowGroup>
        <FieldRow
          label="Where are you departing from?"
          value={city?.name}
          hint={city ? city.code : undefined}
          placeholder="Choose a departure airport"
          onClick={() => setPicker("city")}
        />
        <FieldRow
          label="Destination City"
          value={destination?.label}
          hint={destination?.country}
          placeholder="Choose Makkah or Madinah"
          onClick={() => setPicker("destination")}
        />
        <div className="grid grid-cols-2 divide-x divide-border border-t border-border">
          <FieldRow
            label="Travelling Date"
            value={formatDateLabel(travelDate)}
            placeholder="Select date"
            onClick={() => setPicker("travelDate")}
          />
          <FieldRow
            label="Return Date"
            value={formatDateLabel(returnDate)}
            placeholder="Select date"
            onClick={() => setPicker("returnDate")}
          />
        </div>
        <FieldRow
          label="Passengers & Class"
          value={`${totalPassengers} ${totalPassengers === 1 ? "Passenger" : "Passengers"}`}
          hint={CABIN_LABEL[cabinClass]}
          placeholder="Add passengers"
          onClick={() => setPicker("travellers")}
        />
      </FieldRowGroup>

      <Button
        disabled={!city || !destination || !travelDate || !returnDate}
        onClick={() => {
          const destinationAirport = destination ? findAirport(destination.airportCode) : undefined;
          if (!city || !destinationAirport || !travelDate || !returnDate) return;
          onSearch({
            from: city,
            to: destinationAirport,
            date: travelDate,
            returnDate,
            passengers,
            cabinClass,
          });
        }}
        className="h-13 w-full rounded-full text-[15px] font-bold"
      >
        Search Packages
      </Button>

      <AirportPicker
        open={picker === "city"}
        onOpenChange={(o) => setPicker(o ? "city" : null)}
        title="Where are you departing from?"
        value={cityCode}
        onSelect={setCityCode}
        airports={DEPARTURE_AIRPORTS}
        showSearch={false}
      />
      <SimpleListPicker
        open={picker === "destination"}
        onOpenChange={(o) => setPicker(o ? "destination" : null)}
        title="Choose your destination city"
        options={DESTINATION_CITIES.map((d) => ({ id: d.id, label: d.label, hint: d.country }))}
        value={destinationId ?? undefined}
        onSelect={setDestinationId}
      />
      <DatePicker
        open={picker === "travelDate"}
        onOpenChange={(o) => setPicker(o ? "travelDate" : null)}
        title="Choose your travelling date"
        value={travelDate ?? undefined}
        onSelect={setTravelDate}
      />
      <DatePicker
        open={picker === "returnDate"}
        onOpenChange={(o) => setPicker(o ? "returnDate" : null)}
        title="Choose your return date"
        value={returnDate ?? undefined}
        onSelect={setReturnDate}
        minDate={travelDate ?? undefined}
      />
      <PassengerClassPicker
        open={picker === "travellers"}
        onOpenChange={(o) => setPicker(o ? "travellers" : null)}
        passengers={passengers}
        cabinClass={cabinClass}
        onApply={(nextPassengers, nextCabinClass) => {
          setPassengers(nextPassengers);
          setCabinClass(nextCabinClass);
        }}
      />
    </div>
  );
}
