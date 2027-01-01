/**
 * Verified licensed entities (الجمعيات المرخصة).
 *
 * IMPORTANT: The source presentation does not publish any named, verified licensed association.
 * Therefore this list is intentionally EMPTY. The map shows city-level information and
 * honest empty states until entities are verified.
 *
 * To add a verified entity, copy the template below and fill ONLY information that has been
 * confirmed against an official record (license / official registry). Leave optional fields
 * out rather than guessing them. Omit lat/lng when the precise location is not verified:
 * the entity will then be listed at city level instead of being placed on the map.
 *
 * Template:
 * {
 *   id: "unique-id",
 *   name: "الاسم الرسمي للجهة كما في السجل",
 *   region: "الرياض",            // one of REGION_NAMES
 *   city: "الرياض",
 *   categories: ["clothing"],      // CategoryId values accepted by the entity
 *   lat: 24.7, lng: 46.7,          // optional; only when verified
 *   contact: { phone: "…", email: "…" },   // optional; only verified details
 *   website: "https://…",          // optional; official website
 *   license: { number: "…", issuer: "…", verifiedOn: "YYYY-MM-DD" },
 *   services: "وصف الخدمة كما ورد في الترخيص أو الموقع الرسمي",
 *   sourceUrl: "https://…",        // where the verification was done
 * }
 */

import type { CategoryId } from "./content";
import type { RegionName } from "./geo";

export interface LicensedEntity {
  id: string;
  name: string;
  region: RegionName;
  city: string;
  categories: CategoryId[];
  lat?: number;
  lng?: number;
  contact?: { phone?: string; email?: string };
  website?: string;
  license?: { number: string; issuer: string; verifiedOn: string };
  services?: string;
  sourceUrl?: string;
}

export const LICENSED_ENTITIES: LicensedEntity[] = [];

export const ENTITIES_STATUS = {
  verifiedCount: LICENSED_ENTITIES.length,
  note: "لم تُنشر بعد جهات مرخّصة موثّقة على المنصة. تُضاف الجهات هنا فقط بعد التحقق من ترخيصها ومصدر بياناتها الرسمي.",
};
