/**
 * The new-year sale. While it runs, the home hero, quote page and pricing page
 * advertise it, and new quote requests are drafted with the discount already on
 * (you can still change it per quote in the admin). After `endsOn` it all switches
 * off by itself — pages refresh hourly, so no redeploy is needed.
 *
 * To change the end date or the percentage, edit these values.
 */
export const SALE = {
  name: "New-year sale",
  percent: 50,
  /** Last day of the sale, inclusive, in South African time (YYYY-MM-DD). */
  endsOn: "2027-01-31",
} as const;

const endsAt = Date.parse(`${SALE.endsOn}T23:59:59.999+02:00`);

export function saleIsOn(now: number = Date.now()): boolean {
  return now <= endsAt;
}

/** "31 January" */
export const SALE_ENDS = new Intl.DateTimeFormat("en-ZA", {
  day: "numeric",
  month: "long",
  timeZone: "Africa/Johannesburg",
}).format(endsAt);

/** "31 January 2027" — for terms and small print. */
export const SALE_ENDS_LONG = new Intl.DateTimeFormat("en-ZA", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Africa/Johannesburg",
}).format(endsAt);

/** The discount a new quote starts with: the sale's while it runs, otherwise none. */
export function saleQuoteDiscount(now: number = Date.now()): { discountPercent?: number; discountLabel?: string } {
  return saleIsOn(now) ? { discountPercent: SALE.percent, discountLabel: SALE.name } : {};
}
