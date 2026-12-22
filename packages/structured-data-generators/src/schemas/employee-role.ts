import type { NodeRefSchema } from "./node-ref.js";
import type { AnyOrganizationSchema } from "./structured-data-schema.js";

const employeeRoleType = "EmployeeRole" as const;

/**
 * A schema.org [`EmployeeRole`](https://schema.org/EmployeeRole), as built by
 * {@link createEmployeeRoleSchema}.
 */
export interface EmployeeRoleSchema {
  "@type": typeof employeeRoleType;
  /** The role's node identifier, such as `"https://example.com/#role-example-corp"`. */
  "@id"?: string;
  /** The job title in this role, such as `"Software Engineer"`. */
  roleName?: string;
  /** When the role started, as an ISO 8601 date such as `"2024-03"`. */
  startDate?: string;
  /** When the role ended, as an ISO 8601 date. Leave it out for a current role. */
  endDate?: string;
  /** The employer. */
  worksFor?: AnyOrganizationSchema | NodeRefSchema;
}

/**
 * Builds a schema.org [`EmployeeRole`](https://schema.org/EmployeeRole), a dated role that wraps
 * the employer so a person's work history carries start and end dates.
 *
 * @remarks
 * Omit `endDate` for a current role.
 *
 * Put the role in a person's `worksFor`; the role's own `worksFor` holds the organization. This is
 * schema.org's [`Role`](https://schema.org/Role) pattern, where a role repeats the property it
 * qualifies.
 *
 * @example
 * ```ts
 * const role = createEmployeeRoleSchema({
 *   roleName: "Software Engineer",
 *   startDate: "2024-03",
 *   worksFor: createOrganizationSchema({ name: "Example Corp" }),
 * });
 * ```
 *
 * @see {@link createOrganizationSchema} for the employer
 *
 * @category Person
 */
export const createEmployeeRoleSchema = (
  options: Omit<EmployeeRoleSchema, "@type">,
): EmployeeRoleSchema => ({ "@type": employeeRoleType, ...options });
