/**
 * Geographic reference data for the Saudi Arabia map.
 *  - Region polygons: src/data/saudi-regions.json (OpenStreetMap, ODbL). Approximate display boundaries.
 *  - City coordinates below are approximate city-centre reference points, NOT locations of any organization.
 */

import type { CategoryId } from "./content";

export const REGION_NAMES = [
  "الرياض",
  "مكة المكرمة",
  "المدينة المنورة",
  "القصيم",
  "الشرقية",
  "عسير",
  "تبوك",
  "حائل",
  "الحدود الشمالية",
  "الجوف",
  "جازان",
  "نجران",
  "الباحة",
] as const;

export type RegionName = (typeof REGION_NAMES)[number];

export interface PriorityCity {
  id: string;
  name: string;
  region: RegionName;
  lat: number;
  lng: number;
}

/** Priority cities requested for the map. */
export const PRIORITY_CITIES: PriorityCity[] = [
  { id: "riyadh", name: "الرياض", region: "الرياض", lat: 24.7136, lng: 46.6753 },
  { id: "jeddah", name: "جدة", region: "مكة المكرمة", lat: 21.4858, lng: 39.1925 },
  { id: "makkah", name: "مكة المكرمة", region: "مكة المكرمة", lat: 21.3891, lng: 39.8579 },
  { id: "madinah", name: "المدينة المنورة", region: "المدينة المنورة", lat: 24.5247, lng: 39.5692 },
  { id: "dammam", name: "الدمام", region: "الشرقية", lat: 26.4207, lng: 50.0888 },
  { id: "khobar", name: "الخبر", region: "الشرقية", lat: 26.2172, lng: 50.1971 },
  { id: "alahsa", name: "الأحساء", region: "الشرقية", lat: 25.3648, lng: 49.5865 },
];

export const CATEGORY_FILTER_ORDER: CategoryId[] = [
  "clothing",
  "furniture",
  "appliances",
  "electronics",
  "food",
  "household",
];

/** Map centre over the Kingdom of Saudi Arabia. */
export const KSA_CENTER: [number, number] = [23.9, 45.1];
export const KSA_ZOOM = 5;
