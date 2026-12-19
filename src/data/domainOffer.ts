import { useEffect, useState } from "react";

/**
 * Domain offer: .tz registration at TSh 18,750, plus a free domain for one
 * year with any Web Hosting or Business Email package. Ends by itself after
 * 15 January 2027 (East Africa Time).
 *
 * The amount actually charged comes from MoBilling, not from this file.
 */
export const DOMAIN_OFFER_END = new Date("2027-01-15T23:59:59+03:00");
export const DOMAIN_OFFER_PRICE = "TSh 18,750";

/** Pricing categories whose packages include the free domain. */
export const FREE_DOMAIN_CATEGORIES = ["web", "email"];

export function isDomainOfferActive(now: Date = new Date()): boolean {
  return now <= DOMAIN_OFFER_END;
}

/**
 * False on the first render, so the static HTML never carries an offer that
 * may have expired since the build.
 */
export function useDomainOffer(): boolean {
  const [active, setActive] = useState(false);
  useEffect(() => setActive(isDomainOfferActive()), []);
  return active;
}

/** Offer price for the .tz second-levels; .tz and .com are not part of it. */
export function offerPrice(tld: string, price: string, active: boolean): string {
  return active && /^\.\w+\.tz$/.test(tld) ? DOMAIN_OFFER_PRICE : price;
}
