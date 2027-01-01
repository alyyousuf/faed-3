import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PROBLEM } from "../data/content";
import { NATIONAL_WASTE } from "../data/stats";
import { AnimatedNumber, Icon, Reveal, SectionHeader, Tag } from "./ui";

const total2024 = NATIONAL_WASTE.find((i) => i.id === "waste_total_2024")!;
const total2023 = NATIONAL_WASTE.find((i) => i.id === "waste_total_2023")!;
const share2024 = NATIONAL_WASTE.find((i) => i.id === "reuse_recycle_share_2024")!;

const chartData = [
  { year: "2023", value: total2023.value },
  { year: "2024", value: total2024.value },
];

export default function Problem() {
  return (
    <section id="problem" aria-labelledby="problem-title" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader id="problem-title" kicker={PROBLEM.kicker} title={PROBLEM.title} intro={PROBLEM.intro} />

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          {/* National context: verified official statistics only */}
          <Reveal>
            <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-gradient-to-b from-[#F4F8F5] to-white p-6 sm:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-black text-[#142C3E]">السياق الوطني للمخلفات</h3>
                <Tag tone="verified" icon="ShieldCheck">موثّق · GASTAT</Tag>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                  <div className="text-4xl font-black text-[#075E47]">
                    <AnimatedNumber value={total2024.value} decimals={1} />
                    <span className="mr-2 text-base font-bold text-slate-600">{total2024.unit}</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-700">{total2024.name} · {total2024.year}</p>
                </div>
                <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                  <div className="text-4xl font-black text-[#075E47]">
                    <AnimatedNumber value={share2024.value} decimals={1} suffix="%" />
                  </div>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-700">{share2024.name} · {share2024.year}</p>
                </div>
              </div>

              <div className="mt-6" dir="ltr" role="img" aria-label="رسم بياني: إجمالي المخلفات المسجّلة 111.4 مليون طن عام 2023 و135.1 مليون طن عام 2024">
                <ResponsiveContainer width="100%" height={190}>
                  <BarChart data={chartData} margin={{ top: 22, right: 12, left: 4, bottom: 0 }}>
                    <XAxis dataKey="year" tickLine={false} axisLine={false} tick={{ fill: "#334155", fontSize: 13, fontWeight: 700 }} />
                    <YAxis hide domain={[0, 160]} />
                    <Tooltip
                      cursor={{ fill: "rgba(7,94,71,.06)" }}
                      formatter={(v) => [`${Number(v).toFixed(1)} مليون طن`, "إجمالي المخلفات المسجّلة"]}
                      contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", direction: "rtl", fontFamily: "Cairo" }}
                    />
                    <Bar dataKey="value" radius={[10, 10, 0, 0]} maxBarSize={90} isAnimationActive>
                      <Cell fill="#95C11F" />
                      <Cell fill="#075E47" />
                      <LabelList dataKey="value" position="top" formatter={(v) => Number(v).toFixed(1)} style={{ fill: "#142C3E", fontWeight: 800, fontSize: 14 }} />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <p className="mt-4 rounded-xl bg-[#FFF6DF] p-4 text-sm font-semibold leading-relaxed text-[#6E4F0E] ring-1 ring-[#D5A84F]/40">
                <Icon name="Info" size={16} className="ml-1 inline align-[-2px]" />
                {PROBLEM.nationalNote}
              </p>

              <p className="mt-auto pt-4 text-xs leading-relaxed text-slate-500">
                المصدر: الهيئة العامة للإحصاء، إحصاءات المخلفات 2024 (Waste Accounts 2024). المؤشرات تُعرض كما نشرتها الهيئة، بدون تحويلها إلى تقديرات لحجم التبرعات.
              </p>
            </article>
          </Reveal>

          {/* Root causes and consequences */}
          <Reveal delay={120}>
            <div className="flex h-full flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <div>
                <h3 className="mb-4 text-xl font-black text-[#142C3E]">لماذا تضيع فرص الاستلام؟</h3>
                <ol className="grid gap-3 sm:grid-cols-2">
                  {PROBLEM.causes.map((c, i) => (
                    <li key={c.title} className="group flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 transition hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-white hover:shadow-md">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-700 group-hover:text-white">
                        <Icon name={c.icon} size={20} />
                      </span>
                      <div>
                        <span className="text-xs font-bold text-slate-400">{String(i + 1).padStart(2, "0")}</span>
                        <p className="text-sm font-bold leading-snug text-[#142C3E]">{c.title}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h4 className="mb-3 text-base font-extrabold text-[#142C3E]">النتائج المحتملة</h4>
                <ul className="space-y-2">
                  {PROBLEM.consequences.map((c) => (
                    <li key={c} className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                      <Icon name="CircleAlert" size={18} className="shrink-0 text-rose-600" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto rounded-2xl bg-[#142C3E] p-5 text-white">
                <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[#F3D58D]">
                  <Icon name="Database" size={18} />
                  {PROBLEM.dataGap.title}
                </div>
                <p className="text-sm leading-relaxed text-slate-200">{PROBLEM.dataGap.text}</p>
                <details className="group mt-3">
                  <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-bold text-[#D5A84F] hover:text-[#F3D58D]">
                    <Icon name="ChevronDown" size={16} className="transition group-open:rotate-180" />
                    التحديات التي تُعيق القياس ({PROBLEM.dataGap.issues.length})
                  </summary>
                  <ul className="mt-3 list-disc space-y-1.5 pr-5 text-sm text-slate-200 marker:text-[#D5A84F]">
                    {PROBLEM.dataGap.issues.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </details>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Trust risks */}
        <Reveal>
          <div className="mt-6 rounded-3xl border border-slate-200 bg-[#F8FAF8] p-6 sm:p-8">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <h3 className="text-xl font-black text-[#142C3E]">ثقة الأطراف: مخاطر تستوجب قناة مرخّصة</h3>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROBLEM.trustRisks.map((r) => (
                <li key={r.title} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-rose-50 text-rose-700">
                    <Icon name={r.icon} size={22} />
                  </span>
                  <span className="text-sm font-bold leading-snug text-[#142C3E]">{r.title}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm font-semibold leading-relaxed text-slate-600">{PROBLEM.trustNote}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
