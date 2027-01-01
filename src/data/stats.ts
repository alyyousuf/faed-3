/**
 * Statistical data for the FAED website.
 * Every indicator carries: name, value, unit, reference year, source, scope and status.
 * Rules applied:
 *  - Never combine unrelated indicators in one chart.
 *  - Never present cumulative figures as annual figures.
 *  - Never convert national waste quantities into donation estimates.
 */

export type IndicatorStatus = "verified" | "target" | "estimate";

export interface Indicator {
  id: string;
  name: string;
  value: number;
  /** Optional suffix shown after the number, e.g. "%" */
  suffix?: string;
  decimals?: number;
  unit: string;
  year: string;
  source: string;
  scope: string;
  status: IndicatorStatus;
}

const GASTAT_WASTE = "الهيئة العامة للإحصاء (GASTAT)، Waste Accounts 2024";
const FAED_PRESENTATION = "العرض التقديمي لمشروع فائض (مستهدف تخطيطي)";

export const NATIONAL_WASTE: Indicator[] = [
  {
    id: "waste_total_2024",
    name: "إجمالي المخلفات المسجّلة",
    value: 135.1,
    decimals: 1,
    unit: "مليون طن",
    year: "2024",
    source: GASTAT_WASTE,
    scope:
      "كل المخلفات المسجّلة للأنشطة الاقتصادية وللأسر داخل المملكة. هذا المؤشر وطني عام ولا يمثّل المواد المتاحة للتبرع.",
    status: "verified",
  },
  {
    id: "waste_total_2023",
    name: "إجمالي المخلفات المسجّلة",
    value: 111.4,
    decimals: 1,
    unit: "مليون طن",
    year: "2023",
    source: GASTAT_WASTE,
    scope: "نفس تعريف المؤشر لعام 2023، لأغراض المقارنة السنوية فقط.",
    status: "verified",
  },
  {
    id: "reuse_recycle_share_2024",
    name: "نسبة إعادة الاستخدام والتدوير من إجمالي المخلفات",
    value: 25.0,
    decimals: 1,
    suffix: "%",
    unit: "نسبة مئوية",
    year: "2024",
    source: GASTAT_WASTE,
    scope:
      "نسبة المخلفات التي أُعيد استخدامها أو تدويرها من إجمالي المخلفات المسجّلة. كمية هذا المؤشر 33.9 مليون طن لعام 2024.",
    status: "verified",
  },
];

/** Planning targets from the source presentation: they are NOT achievements. */
export const PROJECT_TARGETS: Indicator[] = [
  {
    id: "target_associations_y1",
    name: "عدد الجمعيات المستهدف إدراجها في السنة الأولى",
    value: 2000,
    unit: "جمعية",
    year: "السنة الأولى (مستهدف)",
    source: FAED_PRESENTATION,
    scope: "هدف تخطيطي للإدراج بعد التحقق من الترخيص، وليس عددًا فعليًا من الجمعيات المدرجة.",
    status: "target",
  },
  {
    id: "target_regions",
    name: "المناطق الإدارية المستهدفة بالتغطية",
    value: 13,
    unit: "منطقة إدارية",
    year: "السنة الأولى (مستهدف)",
    source: FAED_PRESENTATION,
    scope: "عدد المناطق الإدارية في المملكة التي تشملها التغطية المستهدفة.",
    status: "target",
  },
  {
    id: "target_license_check",
    name: "هدف التحقق من التراخيص",
    value: 100,
    suffix: "%",
    unit: "من الجهات المدرجة",
    year: "السنة الأولى (مستهدف)",
    source: FAED_PRESENTATION,
    scope: "هدف لنسبة الجهات التي يتم التحقق من ترخيصها قبل ظهورها في الدليل.",
    status: "target",
  },
  {
    id: "target_requests_monthly",
    name: "طلبات الاستلام المستهدفة شهريًا",
    value: 200,
    unit: "طلب شهريًا",
    year: "السنة الأولى (مستهدف)",
    source: FAED_PRESENTATION,
    scope: "مستهدف تخطيطي لحجم الطلبات، ولا يساوي حجم التبرعات المؤكدة ولا يُعد إنجازًا.",
    status: "target",
  },
];

export interface BudgetLine {
  id: string;
  label: string;
  value: number;
  color: string;
  note: string;
}

/** First-year funding allocation (planning estimate, SAR). */
export const YEAR_ONE_BUDGET: BudgetLine[] = [
  { id: "tech", label: "تطوير التقنية", value: 155000, color: "#075E47", note: "بناء المنصة والدليل الرقمي" },
  { id: "ops", label: "التشغيل والصيانة", value: 90000, color: "#142C3E", note: "تشغيل المنصة وصيانتها" },
  { id: "mkt", label: "التسويق والتوعية", value: 500000, color: "#D5A84F", note: "حملة التعريف بالقنوات المرخصة" },
];

export const BUDGET_META = {
  name: "التمويل المطلوب للسنة الأولى",
  unit: "ريال سعودي",
  year: "السنة الأولى",
  status: "estimate" as IndicatorStatus,
  source: FAED_PRESENTATION,
  scope:
    "تقدير تخطيطي لتكاليف التأسيس والتشغيل والتوعية. ليس إيرادًا ولا تمويلًا معتمدًا، ولم يُعتمد بعد.",
};

/** Three-year planning estimate (SAR). Years are shown separately, not as annual actuals. */
export const THREE_YEAR_PLAN = [
  { year: "السنة الأولى", value: 745000 },
  { year: "السنة الثانية", value: 105000 },
  { year: "السنة الثالثة", value: 120000 },
];
