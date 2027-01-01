import { useState } from "react";
import { SOLUTION } from "../data/content";
import { Icon, Reveal, SectionHeader } from "./ui";

export default function Solution() {
  const [selected, setSelected] = useState<string>("faed");
  const current = SOLUTION.flow.find((f) => f.key === selected) ?? SOLUTION.flow[1];

  return (
    <section id="solution" aria-labelledby="solution-title" className="scroll-mt-20 bg-[#F4F8F5] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader id="solution-title" kicker={SOLUTION.kicker} title={SOLUTION.title} intro={SOLUTION.intro} />

        {/* Capabilities */}
        <Reveal>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SOLUTION.capabilities.map((c, i) => (
              <li
                key={c.title}
                className="group relative overflow-hidden rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="absolute inset-x-0 top-0 h-1 origin-right scale-x-50 bg-gradient-to-l from-[#D5A84F] to-[#95C11F] transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Icon name={c.icon} size={22} />
                </span>
                <p className="text-xs font-bold text-slate-400">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-base font-black leading-snug text-[#142C3E]">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Interactive infographic */}
        <Reveal>
          <div className="mt-12 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xl font-black text-[#142C3E]">كيف تربط فائض الأطراف؟</h3>
              <p className="text-sm font-semibold text-slate-500">اختر أي مرحلة لعرض دورها</p>
            </div>

            <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-2">
              {SOLUTION.flow.map((node, idx) => {
                const isFaed = node.key === "faed";
                const isActive = selected === node.key;
                return (
                  <div key={node.key} className="contents">
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelected(node.key)}
                      className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 p-5 text-center transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                        isActive
                          ? isFaed
                            ? "border-[#D5A84F] bg-gradient-to-b from-[#075E47] to-[#064c3a] text-white shadow-xl"
                            : "border-emerald-600 bg-emerald-50 text-[#142C3E] shadow-md"
                          : "border-slate-200 bg-white text-[#142C3E] hover:-translate-y-0.5 hover:border-emerald-300"
                      }`}
                    >
                      <span
                        className={`grid h-14 w-14 place-items-center rounded-full ${
                          isActive && isFaed ? "bg-[#D5A84F] text-[#142C3E]" : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        <Icon name={node.icon} size={26} />
                      </span>
                      <span className="text-lg font-black">{node.title}</span>
                      <span className={`text-sm font-semibold ${isActive && isFaed ? "text-emerald-50" : "text-slate-600"}`}>{node.subtitle}</span>
                    </button>
                    {idx < SOLUTION.flow.length - 1 && (
                      <div className="flex items-center justify-center text-[#D5A84F]" aria-hidden="true">
                        <Icon name="ArrowLeft" size={28} className="rotate-0 md:rotate-0" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div
              key={current.key}
              aria-live="polite"
              className="mt-6 flex items-start gap-3 rounded-2xl border border-[#D5A84F]/40 bg-[#FFF9EC] p-4 text-sm font-semibold leading-relaxed text-[#5b4310] animate-[fadeIn_.35s_ease]"
            >
              <Icon name="Info" size={20} className="mt-0.5 shrink-0 text-[#8A6516]" />
              <p>
                <span className="font-black">{current.title}: </span>
                {current.detail}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Does / does not */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-3xl bg-gradient-to-br from-[#075E47] to-[#064c3a] p-6 text-white shadow-lg sm:p-8">
              <h3 className="mb-5 flex items-center gap-3 text-xl font-black">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#95C11F] text-[#142C3E]">
                  <Icon name="Check" size={22} />
                </span>
                ما تقوم به فائض
              </h3>
              <ul className="space-y-2.5">
                {SOLUTION.does.map((d) => (
                  <li key={d} className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-base font-bold">
                    <Icon name="CheckCircle2" size={20} className="shrink-0 text-[#95C11F]" />
                    {d}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={120}>
            <article className="h-full rounded-3xl border-2 border-dashed border-slate-300 bg-white p-6 sm:p-8">
              <h3 className="mb-5 flex items-center gap-3 text-xl font-black text-[#142C3E]">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-rose-100 text-rose-700">
                  <Icon name="X" size={22} />
                </span>
                ما لا تقوم به فائض
              </h3>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {SOLUTION.doesNot.map((d) => (
                  <li key={d.text} className="flex items-center gap-3 rounded-xl bg-slate-50 px-3.5 py-3 text-sm font-bold text-slate-700">
                    <Icon name={d.icon} size={18} className="shrink-0 text-slate-500" />
                    {d.text}
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-xl bg-[#FFF6DF] p-4 text-sm font-bold text-[#6E4F0E] ring-1 ring-[#D5A84F]/40">
                {SOLUTION.doesNotNote}
              </p>
            </article>
          </Reveal>
        </div>

        {/* Alternatives */}
        <Reveal>
          <div className="mt-12 rounded-3xl bg-white p-6 ring-1 ring-slate-200 sm:p-8">
            <h3 className="mb-5 text-xl font-black text-[#142C3E]">فائض بين القنوات القائمة</h3>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SOLUTION.alternatives.map((a) => (
                <li key={a.title} className="rounded-2xl border border-slate-200 p-4">
                  <span className="mb-3 grid h-10 w-10 place-items-center rounded-lg bg-slate-100 text-slate-600">
                    <Icon name={a.icon} size={20} />
                  </span>
                  <p className="text-sm font-black text-[#142C3E]">{a.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{a.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm font-semibold leading-relaxed text-slate-600">{SOLUTION.alternativesNote}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
