"use client";

import { useState } from "react";
import { FieldRow, FieldRowGroup } from "@/components/field-row";
import { AirportPicker } from "@/components/flights/airport-picker";
import { DatePicker } from "@/components/flights/date-picker";
import { CountPicker } from "@/components/count-picker";
import { Button } from "@/components/ui/button";
import { findAirport } from "@/lib/airports";

function formatDateLabel(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export function HotelsSearchForm({ onSearch }: { onSearch: () => void }) {
  const [cityCode, setCityCode] = useState("JED");
  const [checkIn, setCheckIn] = useState<string | null>(null);
  const [checkOut, setCheckOut] = useState<string | null>(null);
  const [guests, setGuests] = useState({ adults: 2, children: 0, rooms: 1 });
  const [picker, setPicker] = useState<null | "city" | "checkin" | "checkout" | "guests">(null);

  const city = findAirport(cityCode);

  return (
    <div className="space-y-4 p-4">
      <FieldRowGroup>
        <FieldRow
          label="City or hotel"
          value={city?.city}
          hint={city ? `${city.country}` : undefined}
          placeholder="Choose a destination"
          onClick={() => setPicker("city")}
        />
        <div className="grid grid-cols-2 divide-x divide-border border-t border-border">
          <FieldRow
            label="Check-in"
            value={formatDateLabel(checkIn)}
            placeholder="Select date"
            onClick={() => setPicker("checkin")}
          />
          <FieldRow
            label="Check-out"
            value={formatDateLabel(checkOut)}
            placeholder="Select date"
            onClick={() => setPicker("checkout")}
          />
        </div>
        <FieldRow
          label="Guests & Rooms"
          value={`${guests.adults + guests.children} guests`}
          hint={`${guests.rooms} room${guests.rooms > 1 ? "s" : ""}`}
          placeholder="Add guests"
          onClick={() => setPicker("guests")}
        />
      </FieldRowGroup>

      <Button
        disabled={!city || !checkIn || !checkOut}
        onClick={onSearch}
        className="h-13 w-full rounded-full text-[15px] font-bold"
      >
        Search Hotels
      </Button>

      <AirportPicker
        open={picker === "city"}
        onOpenChange={(o) => setPicker(o ? "city" : null)}
        title="Choose a destination city"
        value={cityCode}
        onSelect={setCityCode}
      />
      <DatePicker
        open={picker === "checkin"}
        onOpenChange={(o) => setPicker(o ? "checkin" : null)}
        title="Check-in date"
        value={checkIn ?? undefined}
        onSelect={setCheckIn}
      />
      <DatePicker
        open={picker === "checkout"}
        onOpenChange={(o) => setPicker(o ? "checkout" : null)}
        title="Check-out date"
        value={checkOut ?? undefined}
        onSelect={setCheckOut}
      />
      <CountPicker
        open={picker === "guests"}
        onOpenChange={(o) => setPicker(o ? "guests" : null)}
        title="Guests & Rooms"
        values={guests}
        fields={[
          { key: "adults", label: "Adults", hint: "Age 12+", min: 1 },
          { key: "children", label: "Children", hint: "Age 2-11", min: 0 },
          { key: "rooms", label: "Rooms", hint: "Number of rooms", min: 1 },
        ]}
        onApply={(v) => setGuests(v as typeof guests)}
      />
    </div>
  );
}
