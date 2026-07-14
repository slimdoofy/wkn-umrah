"use client";

import { useState } from "react";
import { FieldRowGroup } from "@/components/field-row";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { NATIONALITIES } from "@/lib/nationalities";

const VISA_TYPES = [
  { id: "umrah", label: "Umrah Visa", hint: "For pilgrimage travel to Makkah & Madinah" },
  { id: "tourist", label: "Tourist Visa", hint: "Up to 90 days per entry" },
  { id: "business", label: "Business Visa", hint: "Up to 90 days per entry" },
];

export function VisaSearchForm({ onSearch }: { onSearch: () => void }) {
  const [nationality, setNationality] = useState<string>("");
  const [visaType, setVisaType] = useState("umrah");

  return (
    <div className="space-y-4 p-4">
      <div className="rounded-xl bg-accent/40 px-3 py-2 text-[12px] font-medium text-accent-foreground">
        Find out if you need a visa, what type, and what documents are required.
      </div>

      <FieldRowGroup>
        <div className="flex flex-col gap-1 px-4 py-3">
          <span className="text-[12px] font-medium text-muted-foreground">Destination</span>
          <p className="font-display text-xl font-bold leading-none text-foreground">
            Saudi Arabia
          </p>
          <p className="truncate text-[12px] text-muted-foreground">Makkah &amp; Madinah</p>
        </div>
        <div className="border-t border-border px-4 py-3">
          <span className="mb-1.5 block text-[12px] font-medium text-muted-foreground">
            Passport country
          </span>
          <Select value={nationality} onValueChange={setNationality}>
            <SelectTrigger className="w-full border-none px-0 py-0 shadow-none">
              <SelectValue placeholder="Select your passport country" />
            </SelectTrigger>
            <SelectContent className="max-h-64">
              {NATIONALITIES.map((n) => (
                <SelectItem key={n} value={n}>
                  {n}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </FieldRowGroup>

      <div>
        <p className="mb-2 text-[12px] font-medium text-muted-foreground">Visa type</p>
        <div className="space-y-2">
          {VISA_TYPES.map((option) => {
            const isActive = option.id === visaType;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setVisaType(option.id)}
                className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                  isActive
                    ? "border-primary bg-accent/40"
                    : "border-border bg-card hover:bg-accent/20"
                }`}
              >
                <div>
                  <p className="text-[13px] font-semibold text-foreground">{option.label}</p>
                  <p className="text-[11px] text-muted-foreground">{option.hint}</p>
                </div>
                <span
                  className={`flex size-5 items-center justify-center rounded-full border-2 ${
                    isActive ? "border-primary bg-primary" : "border-border"
                  }`}
                >
                  {isActive && <span className="size-2 rounded-full bg-white" />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <Button
        disabled={!nationality}
        onClick={onSearch}
        className="h-13 w-full rounded-full text-[15px] font-bold"
      >
        Check visa eligibility
      </Button>
    </div>
  );
}
