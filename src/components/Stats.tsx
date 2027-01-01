import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, LabelList } from "recharts";
import { LICENSED_ENTITIES } from "../data/entities";
import { BUDGET_META, PROJECT_TARGETS, THREE_YEAR_PLAN, YEAR_ONE_BUDGET, type Indicator } from "../data/stats";
import { AnimatedNumber, Icon, Reveal, SectionHeader, Tag, type TagTone } from "./ui";

const STATUS_TAG: Record<Indicator["status"], { tone: TagTone; label: string }> = {
  verified: { tone: "verified", label: "موثّق" },
  target: { tone: "target", label: "مستهدف" },
  estimate: { tone: "estimate", label: "تقدير تخطيطي" },
};

const fmt = (n: number) => n.toLocaleString("en-US");
const yearOneTotal = YEAR_ONE_BUDGET.reduce((s, b) => s + b.value, 0);
const threeYearTotal = THREE_YEAR_PLAN.reduce((s, b) => s + b.value, 0);

const targetIcons: Record<string, string> = {
  target_associations_y1: "Building2",
  target_regions: "MapPin",
  target_license_check: "ShieldCheck",
  target_requests_monthly: "CalendarDays",
};

export default function Stats() {
  return (
    <section id="stats" aria-labelledby="stats-title" className="scroll-mt-20 bg-[#0d2c22] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="[&_h2]:text-white [&_p]:text-emerald-50/80 [&_.kicker]:text-[#F3D58D]">
          <SectionHeader
            id="stats-title"
            kicker="الأرقام في سياقها"
            title="مؤشرات موثّقة ومستهدفات وتقديرات، مصنّفة بوضوح"
            intro="لا نخلط بين الإحصاءات الرسمية والأهداف التخطيطية. كل بطاقة توضح المؤشر والقيمة والوحدة وسنة المرجع والمصدر ونطاقه."
          />
        </div>

        {/* Legend */}
        <Reveal>
          <div className="mb-8 flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="text-emerald-50/80">دلالات الحالة:</span>
            <Tag tone="verified">موثّق · مصدر رسمي</Tag>
            <Tag tone="target">مستهدف · ليس إنجازًا</Tag>
            <Tag tone="estimate">تقدير تخطيطي · غير معتمد</Tag>
          </div>
        </Reveal>

        {/* Target indicator cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {PROJECT_TARGETS.map((ind, i) => (
            <Reveal key={ind.id} delay={i * 80} className="h-full">
              <IndicatorCard indicator={ind} icon={targetIcons[ind.id]} />
            </Reveal>
          ))}
          <Reveal delay={320} className="h-full">
            <IndicatorCard
              indicator={{
                id: "licensed_entities_published",
                name: "الجهات المرخّصة الموثّقة المنشورة على المنصة",
                value: LICENSED_ENTITIES.length,
                unit: "جهة",
                year: "الحالي",
                source: "سجل الجهات في ملف البيانات الداخلي للموقع",
                scope: "عدد الجهات التي اكتمل التحقق من ترخيصها وأُدرجت فعلًا. لا تُحسب الجهات غير الموثّقة.",
                status: "verified",
              }}
              icon="ShieldCheck"
            />
          </Reveal>
        </div>

        {/* Budget visualisations */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-3xl border border-white/10 bg-white/[0.05] p-6 sm:p-8">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-black">توزيع تمويل السنة الأولى</h3>
                <Tag tone="estimate">تقدير تخطيطي</Tag>
              </div>
              <p className="mb-5 text-sm leading-relaxed text-emerald-50/80">
                يوضح كيف يُقسَّم التمويل المطلوب للسنة الأولى بين التقنية والتشغيل والتوعية. هذه مخصصات مقترحة لا مصروفات فعلية.
              </p>

              <div className="grid items-center gap-6 sm:grid-cols-[200px_1fr]">
                <div dir="ltr" className="relative h-[200px] w-full" role="img" aria-label="رسم دائري لتوزيع تمويل السنة الأولى: التقنية 155,000 ريال، التشغيل 90,000 ريال، التوعية 500,000 ريال">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={YEAR_ONE_BUDGET}
                        dataKey="value"
                        nameKey="label"
                        innerRadius={62}
                        outerRadius={94}
                        paddingAngle={2}
                        stroke="none"
                        isAnimationActive
                      >
                        {YEAR_ONE_BUDGET.map((b) => (
                          <Cell key={b.id} fill={b.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(v) => [`${fmt(Number(v))} ريال`, ""]}
                        contentStyle={{ borderRadius: 12, direction: "rtl", fontFamily: "Cairo" }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
                    <div>
                      <div className="text-xs font-bold text-emerald-50/70">الإجمالي</div>
                      <div className="text-xl font-black tabular-nums">{fmt(yearOneTotal)}</div>
                      <div className="text-xs font-bold text-[#F3D58D]">ريال</div>
                    </div>
                  </div>
                </div>

                <ul className="space-y-3">
                  {YEAR_ONE_BUDGET.map((b) => (
                    <li key={b.id} className="rounded-2xl bg-white/[0.07] p-3.5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex items-center gap-2 text-sm font-bold">
                          <span className="h-3 w-3 rounded-full" style={{ background: b.color }} aria-hidden="true" />
                          {b.label}
                        </span>
                        <span className="text-sm font-black tabular-nums" dir="ltr">
                          {((b.value / yearOneTotal) * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="mt-1.5 text-xs text-emerald-50/80">
                        <span dir="ltr">{fmt(b.value)}</span> ريال · {b.note}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 flex items-start gap-2 rounded-xl bg-[#D5A84F]/15 p-3 text-xs leading-relaxed text-[#F3D58D]">
                <Icon name="CircleAlert" size={16} className="mt-0.5 shrink-0" />
                يشكل التسويق والتوعية 67.1% من تمويل السنة الأولى. الرقم تقديري، ولا يُعد تمويلًا معتمدًا أو إيرادًا.
              </p>
              <IndicatorMeta
                name={BUDGET_META.name}
                unit={BUDGET_META.unit}
                year={BUDGET_META.year}
                source={BUDGET_META.source}
                scope={BUDGET_META.scope}
              />
            </article>
          </Reveal>

          <Reveal delay={120}>
            <article className="h-full rounded-3xl border border-white/10 bg-white/[0.05] p-6 sm:p-8">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-black">الخطة المالية لثلاث سنوات</h3>
                <Tag tone="estimate">تقدير تخطيطي</Tag>
              </div>
              <p className="mb-5 text-sm leading-relaxed text-emerald-50/80">
                قيمة كل سنة معروضة بشكل منفصل. الإجمالي لثلاث سنوات تراكمي ويُعرض كرقم منفصل، وليس قيمة سنوية.
              </p>

              <div dir="ltr" className="h-[230px] w-full" role="img" aria-label="رسم أعمدة للتقدير المالي: السنة الأولى 745,000 ريال، السنة الثانية 105,000 ريال، السنة الثالثة 120,000 ريال">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={THREE_YEAR_PLAN} margin={{ top: 26, right: 8, left: 8, bottom: 4 }}>
                    <XAxis dataKey="year" tickLine={false} axisLine={{ stroke: "rgba(255,255,255,.25)" }} tick={{ fill: "#E7F5ED", fontSize: 13, fontWeight: 700 }} />
                    <YAxis hide domain={[0, 800000]} />
                    <Tooltip
                      cursor={{ fill: "rgba(255,255,255,.06)" }}
                      formatter={(v) => [`${fmt(Number(v))} ريال (تقدير)`, "التمويل التقديري"]}
                      contentStyle={{ borderRadius: 12, direction: "rtl", fontFamily: "Cairo" }}
                    />
                    <Bar dataKey="value" radius={[10, 10, 0, 0]} maxBarSize={80} isAnimationActive>
                      {THREE_YEAR_PLAN.map((_, i) => (
                        <Cell key={i} fill={["#D5A84F", "#95C11F", "#2D8FB5"][i]} />
                      ))}
                      <LabelList dataKey="value" position="top" formatter={(v) => fmt(Number(v))} style={{ fill: "#ffffff", fontWeight: 800, fontSize: 13 }} />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/[0.07] p-4">
                <span className="text-sm font-bold text-emerald-50/90">الإجمالي التقديري لثلاث سنوات (تراكمي)</span>
                <span className="text-2xl font-black tabular-nums text-[#F3D58D]">
                  <AnimatedNumber value={threeYearTotal} /> <span className="text-sm">ريال</span>
                </span>
              </div>
              <IndicatorMeta
                name="التمويل التقديري لثلاث سنوات"
                unit="ريال سعودي"
                year="السنوات 1–3 (تخطيطي)"
                source={BUDGET_META.source}
                scope="تقديرات تخطيطية للتشغيل والتطوير والتوعية. لا تُعد عوائد أو إيرادات، ولا يُستنتج منها أي عائد اجتماعي."
              />
            </article>
          </Reveal>
        </div>

        <Reveal>
          <p className="mt-8 rounded-2xl border border-white/10 bg-black/20 p-5 text-sm leading-relaxed text-emerald-50/85">
            <span className="font-black text-[#F3D58D]">مبدأ القياس: </span>
            القيمة الاجتماعية والاقتصادية تُقاس بعد التشغيل من نتائج موثقة فقط. حجم الطلبات لا يساوي حجم التبرعات المؤكدة، ولا تُعرض أي نسبة عائد اجتماعي إلا عند توافر بيانات موثوقة للطرفين.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function IndicatorCard({ indicator, icon }: { indicator: Indicator; icon?: string }) {
  const tag = STATUS_TAG[indicator.status];
  return (
    <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.06] p-5 transition hover:-translate-y-1 hover:bg-white/[0.1]">
      <div className="mb-4 flex items-start justify-between gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#D5A84F]/20 text-[#F3D58D]">
          <Icon name={icon ?? "Info"} size={22} />
        </span>
        <Tag tone={tag.tone}>{tag.label}</Tag>
      </div>
      <div className="text-4xl font-black tabular-nums">
        <AnimatedNumber value={indicator.value} decimals={indicator.decimals ?? 0} suffix={indicator.suffix} />
        {indicator.suffix !== "%" && <span className="mr-2 text-base font-bold text-emerald-50/80">{indicator.unit}</span>}
      </div>
      <h3 className="mt-2 text-sm font-extrabold leading-snug text-white">{indicator.name}</h3>
      <div className="mt-auto pt-4">
        <IndicatorMeta name={indicator.name} unit={indicator.unit} year={indicator.year} source={indicator.source} scope={indicator.scope} compact />
      </div>
    </article>
  );
}

function IndicatorMeta({
  name,
  unit,
  year,
  source,
  scope,
  compact = false,
}: {
  name: string;
  unit: string;
  year: string;
  source: string;
  scope: string;
  compact?: boolean;
}) {
  return (
    <dl className={`mt-4 space-y-1.5 border-t border-white/10 pt-3 text-emerald-50/80 ${compact ? "text-[11px]" : "text-xs"} leading-relaxed`}>
      <div className="flex gap-2"><dt className="shrink-0 font-bold text-[#F3D58D]">المؤشر:</dt><dd>{name}</dd></div>
      <div className="flex gap-2"><dt className="shrink-0 font-bold text-[#F3D58D]">الوحدة:</dt><dd>{unit}</dd></div>
      <div className="flex gap-2"><dt className="shrink-0 font-bold text-[#F3D58D]">السنة:</dt><dd>{year}</dd></div>
      <div className="flex gap-2"><dt className="shrink-0 font-bold text-[#F3D58D]">المصدر:</dt><dd>{source}</dd></div>
      <div className="flex gap-2"><dt className="shrink-0 font-bold text-[#F3D58D]">النطاق:</dt><dd>{scope}</dd></div>
    </dl>
  );
}
