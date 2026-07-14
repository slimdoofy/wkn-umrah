"use client";

import { useMemo, useState } from "react";
import { useFlightStore } from "@/lib/flight-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { NATIONALITIES } from "@/lib/nationalities";
import { BackLink } from "@/components/back-link";
import type { Traveller } from "@/lib/flight-types";

function emptyTraveller(id: string): Traveller {
  return {
    id,
    title: "Mr",
    firstName: "",
    middleName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "male",
    nationality: "",
    mobileCountryCode: "+234",
    mobileNumber: "",
    email: "",
    passportNumber: "",
    passportExpiry: "",
    passportCountry: "",
  };
}

function isComplete(t: Traveller): boolean {
  return Boolean(
    t.firstName && t.lastName && t.dateOfBirth && t.nationality && t.passportNumber && t.passportExpiry,
  );
}

export function TravellersScreen() {
  const search = useFlightStore((s) => s.search);
  const setTravellers = useFlightStore((s) => s.setTravellers);
  const confirmTravellers = useFlightStore((s) => s.confirmTravellers);
  const goBack = useFlightStore((s) => s.goBack);

  const total = search.passengers.adults + search.passengers.children;
  const count = Math.max(1, total);

  const [drafts, setDrafts] = useState<Traveller[]>(() =>
    Array.from({ length: count }, (_, i) => emptyTraveller(`t${i}`)),
  );

  const allComplete = useMemo(() => drafts.every(isComplete), [drafts]);

  function update(index: number, patch: Partial<Traveller>) {
    setDrafts((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], ...patch };
      return next;
    });
  }

  return (
    <>
      <BackLink label="Back to add-ons" onClick={goBack} />
      <div className="space-y-4 p-4">
        <p className="text-[13px] text-muted-foreground">
          Add traveller details as they appear on passport. Match your passport exactly.
        </p>

        {drafts.map((traveller, index) => (
          <div key={traveller.id} className="space-y-3 rounded-2xl border border-border bg-card p-4 shadow-sm">
            <p className="text-[14px] font-semibold text-foreground">Traveller {index + 1}</p>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[12px] text-muted-foreground">First &amp; middle name</Label>
                <Input
                  value={traveller.firstName}
                  onChange={(e) => update(index, { firstName: e.target.value })}
                  placeholder="e.g. Chidi Emeka"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[12px] text-muted-foreground">Last name</Label>
                <Input
                  value={traveller.lastName}
                  onChange={(e) => update(index, { lastName: e.target.value })}
                  placeholder="e.g. Barr"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[12px] text-muted-foreground">Date of birth</Label>
                <Input
                  type="date"
                  value={traveller.dateOfBirth}
                  onChange={(e) => update(index, { dateOfBirth: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[12px] text-muted-foreground">Gender</Label>
                <Select
                  value={traveller.gender}
                  onValueChange={(v) => update(index, { gender: v as Traveller["gender"] })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-[12px] text-muted-foreground">Nationality</Label>
              <Select
                value={traveller.nationality}
                onValueChange={(v) => update(index, { nationality: v })}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select nationality" />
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

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[12px] text-muted-foreground">Passport number</Label>
                <Input
                  value={traveller.passportNumber}
                  onChange={(e) => update(index, { passportNumber: e.target.value })}
                  placeholder="A12345678"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[12px] text-muted-foreground">Passport expiry date</Label>
                <Input
                  type="date"
                  value={traveller.passportExpiry}
                  onChange={(e) => update(index, { passportExpiry: e.target.value })}
                />
              </div>
            </div>
          </div>
        ))}

        <Button
          disabled={!allComplete}
          onClick={() => {
            setTravellers(drafts);
            confirmTravellers();
          }}
          className="h-13 w-full rounded-full text-[15px] font-bold"
        >
          Continue
        </Button>
      </div>
    </>
  );
}
