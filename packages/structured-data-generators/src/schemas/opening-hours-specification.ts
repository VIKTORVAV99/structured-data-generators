const openingHoursSpecificationType = "OpeningHoursSpecification" as const;

/**
 * A schema.org [`DayOfWeek`](https://schema.org/DayOfWeek) value, as the full URL that a `dayOfWeek`
 * field takes. `PublicHolidays` stands for any public holiday, and overrides the hours of the weekday
 * it falls on.
 */
export type DayOfWeek =
  `https://schema.org/${"Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday" | "PublicHolidays"}`;

/**
 * A schema.org [`OpeningHoursSpecification`](https://schema.org/OpeningHoursSpecification), as built
 * by {@link createOpeningHoursSpecificationSchema}.
 */
export interface OpeningHoursSpecificationSchema {
  "@type": typeof openingHoursSpecificationType;
  /** The specification's node identifier, such as `"https://example.com/#weekday-hours"`. */
  "@id"?: string;
  /**
   * The [day or days](https://schema.org/dayOfWeek) the hours are for, as the URL of a schema.org
   * [`DayOfWeek`](https://schema.org/DayOfWeek) member, such as `"https://schema.org/Monday"`, or an
   * array of them.
   */
  dayOfWeek?: DayOfWeek | DayOfWeek[];
  /**
   * When it [opens](https://schema.org/opens) on those days, as an ISO 8601 time such as `"08:00"`.
   * Without it, the place is closed on those days.
   */
  opens?: string;
  /**
   * When it [closes](https://schema.org/closes) on those days, as an ISO 8601 time such as `"18:00"`.
   * A time earlier than `opens` is on the next day.
   */
  closes?: string;
  /**
   * The date the hours [start to apply](https://schema.org/validFrom), as an ISO 8601 date or
   * date-time.
   */
  validFrom?: string;
  /**
   * The [last date](https://schema.org/validThrough) the hours apply, as an ISO 8601 date or
   * date-time.
   */
  validThrough?: string;
}

/**
 * Builds a schema.org [`OpeningHoursSpecification`](https://schema.org/OpeningHoursSpecification),
 * the hours a place is open on certain days or dates.
 *
 * Use one specification for each set of hours, such as one for weekdays and one for Saturdays, or two
 * for a day with a break in the middle.
 *
 * @remarks
 * For a day or a period when the place is closed, leave out both `opens` and `closes`. In schema.org,
 * a specification without `opens` means closed. Google's
 * [local business](https://developers.google.com/search/docs/appearance/structured-data/local-business)
 * docs ask for `"00:00"` in both instead.
 *
 * Hours past midnight need only one specification, for the day they start on. When `closes` is
 * earlier than `opens`, it is on the next day.
 *
 * @example
 * ```ts
 * const hours = [
 *   createOpeningHoursSpecificationSchema({
 *     dayOfWeek: ["https://schema.org/Thursday", "https://schema.org/Friday"],
 *     opens: "08:00",
 *     closes: "18:00",
 *   }),
 *   // Open until two o'clock on Sunday morning
 *   createOpeningHoursSpecificationSchema({
 *     dayOfWeek: "https://schema.org/Saturday",
 *     opens: "10:00",
 *     closes: "02:00",
 *   }),
 *   // Closed over Christmas
 *   createOpeningHoursSpecificationSchema({
 *     validFrom: "2026-12-24",
 *     validThrough: "2026-12-26",
 *   }),
 * ];
 * ```
 *
 * @category Organization
 */
export const createOpeningHoursSpecificationSchema = (
  options: Omit<OpeningHoursSpecificationSchema, "@type">,
): OpeningHoursSpecificationSchema => ({ "@type": openingHoursSpecificationType, ...options });
