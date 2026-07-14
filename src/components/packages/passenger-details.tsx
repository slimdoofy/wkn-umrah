"use client";

import { useState } from "react";
import { FlowHeader } from "@/components/flow-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { NATIONALITIES } from "@/lib/nationalities";
import { MOBILE_CODES } from "@/lib/mobile-codes";
import { toast } from "sonner";
import { IdCardIcon, UploadIcon } from "lucide-react";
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
    t.firstName && t.lastName && t.dateOfBirth && t.nationality && t.mobileNumber && t.email,
  );
}

export function PackagePassengerDetails({
  count,
  onBack,
  onContinue,
}: {
  count: number;
  onBack: () => void;
  onContinue: (travellers: Traveller[]) => void;
}) {
  const [drafts, setDrafts] = useState<Traveller[]>(() =>
    Array.from({ length: Math.max(1, count) }, (_, i) => emptyTraveller(`p${i}`)),
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [agreed, setAgreed] = useState(false);

  const traveller = drafts[activeIndex];

  function update(patch: Partial<Traveller>) {
    setDrafts((prev) => {
      const next = [...prev];
      next[activeIndex] = { ...next[activeIndex], ...patch };
      return next;
    });
  }

  const isLast = activeIndex === drafts.length - 1;
  const canProceed = isComplete(traveller) && (!isLast || agreed);

  return (
    <div>
      <FlowHeader
        title="Passenger Details"
        subtitle={`Passenger ${activeIndex + 1} of ${drafts.length}`}
        onBack={onBack}
      />
      <div className="space-y-4 p-4">
        {drafts.length > 1 && (
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {drafts.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveIndex(i)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                  i === activeIndex
                    ? "bg-primary text-primary-foreground"
                    : "border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.firstName || `Passenger ${i + 1}`}
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => toast("Passport scanning coming soon")}
          className="flex w-full items-center gap-3 rounded-2xl border border-border bg-accent/30 p-3 text-left"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <IdCardIcon className="size-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[13px] font-semibold text-foreground">
              Scan passport to auto-fill
            </span>
            <span className="block text-[11px] text-muted-foreground">
              We&apos;ll read name, DOB &amp; nationality
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-primary px-3 py-2 text-[12px] font-bold text-primary-foreground">
            <UploadIcon className="size-3.5" />
            Upload
          </span>
        </button>

        <div className="flex gap-3 rounded-2xl border border-border bg-card p-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <IdCardIcon className="size-4" />
          </span>
          <div>
            <p className="text-[13px] font-semibold text-foreground">Match your passport exactly</p>
            <p className="text-[11px] text-muted-foreground">
              Enter your name as it appears on your passport. It must be valid for at least 6 months
              from your travel date.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-[12px] text-muted-foreground">Title</Label>
            <Select value={traveller.title} onValueChange={(v) => update({ title: v })}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Mr">Mr</SelectItem>
                <SelectItem value="Mrs">Mrs</SelectItem>
                <SelectItem value="Ms">Ms</SelectItem>
                <SelectItem value="Dr">Dr</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-[12px] text-muted-foreground">First name</Label>
            <Input value={traveller.firstName} onChange={(e) => update({ firstName: e.target.value })} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-[12px] text-muted-foreground">Middle name</Label>
            <Input value={traveller.middleName} onChange={(e) => update({ middleName: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label className="text-[12px] text-muted-foreground">Last name</Label>
            <Input value={traveller.lastName} onChange={(e) => update({ lastName: e.target.value })} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-[12px] text-muted-foreground">Date of Birth</Label>
            <Input
              type="date"
              value={traveller.dateOfBirth}
              onChange={(e) => update({ dateOfBirth: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-[12px] text-muted-foreground">Gender</Label>
            <Select
              value={traveller.gender}
              onValueChange={(v) => update({ gender: v as Traveller["gender"] })}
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
          <Select value={traveller.nationality} onValueChange={(v) => update({ nationality: v })}>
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

        <div className="space-y-1.5">
          <Label className="text-[12px] text-muted-foreground">Mobile number</Label>
          <div className="flex gap-2">
            <Select
              value={traveller.mobileCountryCode}
              onValueChange={(v) => update({ mobileCountryCode: v })}
            >
              <SelectTrigger className="w-28">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {MOBILE_CODES.map((m) => (
                  <SelectItem key={m.code} value={m.code}>
                    {m.flag} {m.code}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              className="flex-1"
              value={traveller.mobileNumber}
              onChange={(e) => update({ mobileNumber: e.target.value })}
              placeholder="8012345678"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label className="text-[12px] text-muted-foreground">Email address</Label>
          <Input
            type="email"
            value={traveller.email}
            onChange={(e) => update({ email: e.target.value })}
          />
        </div>

        {isLast && (
          <div
            role="checkbox"
            aria-checked={agreed}
            tabIndex={0}
            onClick={() => setAgreed((v) => !v)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setAgreed((v) => !v);
            }}
            className="flex cursor-pointer items-start gap-2 text-[12px] text-muted-foreground"
          >
            <Checkbox checked={agreed} className="mt-0.5 pointer-events-none" />
            By proceeding you agree you have read and accepted our{" "}
            <span className="font-semibold text-primary underline underline-offset-2">
              Terms and Conditions
            </span>
            .
          </div>
        )}

        <Button
          disabled={!canProceed}
          onClick={() => {
            if (!isLast) {
              setActiveIndex((i) => i + 1);
              return;
            }
            onContinue(drafts);
          }}
          className="h-13 w-full rounded-full text-[15px] font-bold"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
