import {
  HeartPulseIcon,
  DramaIcon,
  CalendarCheckIcon,
  UmbrellaIcon,
  BellIcon,
  MessageCircleIcon,
  EyeIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  AccessibilityIcon,
  type LucideIcon,
} from "lucide-react";

export type Addon = {
  id: string;
  label: string;
  description: string;
  price: number;
  perPassenger?: boolean;
  icon: LucideIcon;
};

export const ADDONS: Addon[] = [
  {
    id: "medical-cancellation-refund",
    label: "Medical Cancellation Refund",
    description:
      "Full airfare + tax refund if illness, hospitalization or death occurs before departure.",
    price: 5_450,
    icon: HeartPulseIcon,
  },
  {
    id: "vip-lounge",
    label: "VIP Lounge — Lagos & Abuja",
    description:
      "Lounge access before your flight with complimentary refreshments and premium amenities.",
    price: 35_000,
    icon: DramaIcon,
  },
  {
    id: "flexible-travel-dates",
    label: "Flexible Travel Dates",
    description: "One free date change with no airline penalty (up to 48 hrs before departure).",
    price: 40_000,
    icon: CalendarCheckIcon,
  },
  {
    id: "travel-insurance",
    label: "Travel Insurance (0–69 yrs)",
    description: "30-day cover for baggage, lost passport and medical expenses up to €30,000.",
    price: 25_000,
    icon: UmbrellaIcon,
  },
  {
    id: "call-reminder",
    label: "Call Reminder",
    description: "Get a call reminder for your flight and any schedule changes.",
    price: 2_500,
    perPassenger: true,
    icon: BellIcon,
  },
  {
    id: "sms-reminder",
    label: "SMS Reminder",
    description: "SMS reminders for your flight schedule and any changes.",
    price: 2_000,
    perPassenger: true,
    icon: BellIcon,
  },
  {
    id: "whatsapp-ticket-details",
    label: "Ticket details via WhatsApp",
    description: "Receive your ticket details on WhatsApp.",
    price: 3_000,
    perPassenger: true,
    icon: MessageCircleIcon,
  },
  {
    id: "wakanow-protocol-service",
    label: "Wakanow Protocol Service",
    description: "Stress-free departure & arrival assistance at Lagos, Abuja, Kano, Enugu & PH.",
    price: 25_000,
    icon: EyeIcon,
  },
  {
    id: "kalabash-platinum-travel-card",
    label: "Kalabash Platinum Travel Card",
    description: "USD Platinum card for global payments & cashback (delivery included).",
    price: 4_500,
    perPassenger: true,
    icon: CreditCardIcon,
  },
  {
    id: "airline-liquidation-protection",
    label: "Airline Liquidation Protection",
    description: "Full refund if the airline is liquidated before departure.",
    price: 3_750,
    icon: ShieldCheckIcon,
  },
  {
    id: "wheelchair-assistance",
    label: "Wheelchair Assistance",
    description: "We process your wheelchair assistance request with the airline.",
    price: 10_500,
    icon: AccessibilityIcon,
  },
];
