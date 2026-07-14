"use client";

import { useState } from "react";
import { FieldRow, FieldRowGroup } from "@/components/field-row";
import { AirportPicker } from "@/components/flights/airport-picker";
import { DatePicker } from "@/components/flights/date-picker";
import { Button } from "@/components/ui/button";
import { findAirport } from "@/lib/airports";

const CATEGORIES = ["City Tours", "Day Trips", "Food & Culture", "Adventure"];

function formatDateLabel(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export function ToursSearchForm({ onSearch }: { onSearch: () => void }) {
  const [cityCode, setCityCode] = useState("MED");
  const [category, setCategory] = useState("City Tours");
  const [date, setDate] = useState<string | null>(null);
  const [picker, setPicker] = useState<null | "city" | "date">(null);

  const city = findAirport(cityCode);

  return (
    <div className="space-y-4 p-4">
      <div>
        <p className="mb-2 text-[12px] font-medium text-muted-foreground">Category</p>
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                category === c
                  ? "border-primary bg-accent text-accent-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <FieldRowGroup>
        <FieldRow
          label="City"
          value={city?.city}
          hint={city ? city.country : undefined}
          placeholder="Choose a destination"
          onClick={() => setPicker("city")}
        />
        <FieldRow
          label="Date"
          value={formatDateLabel(date)}
          placeholder="Any date"
          onClick={() => setPicker("date")}
        />
      </FieldRowGroup>

      <Button disabled={!city} onClick={onSearch} className="h-13 w-full rounded-full text-[15px] font-bold">
        Search Tours
      </Button>

      <AirportPicker
        open={picker === "city"}
        onOpenChange={(o) => setPicker(o ? "city" : null)}
        title="Choose a destination"
        value={cityCode}
        onSelect={setCityCode}
      />
      <DatePicker
        open={picker === "date"}
        onOpenChange={(o) => setPicker(o ? "date" : null)}
        title="Choose a tour date"
        value={date ?? undefined}
        onSelect={setDate}
      />
    </div>
  );
}
