"use client";

import { createContext, useContext } from "react";

export const CardContainerContext = createContext<HTMLDivElement | null>(null);

/** The phone-card DOM node that bottom sheets should portal into, so they stay confined to the app frame instead of the full browser window. */
export function useCardContainer(): HTMLDivElement | null {
  return useContext(CardContainerContext);
}
