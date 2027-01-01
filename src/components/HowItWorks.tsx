import { useState } from "react";
import { HOW, HOW_STEPS } from "../data/content";
import { Icon, Reveal, SectionHeader } from "./ui";

export default function HowItWorks() {
  const [index, setIndex] = useState(0);
  const step = HOW_STEPS[index];
  const isLast = index === HOW_STEPS.length - 1;

  return (
    <section id="how" aria-labelledby="how-title" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader id="how-title" kicker={HOW.kicker} title={HOW.title} intro={HOW.intro} />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          {/* Stepper */}
          <Reveal>
            <ol aria-label="مراحل استخدام فائض" className="relative space-y-3">
              {HOW_STEPS.map((s, i) => {
                const active = i === index;
                const done = i < index;
                return (
                  <li key={s.title}>
                    <button
                      type="button"
                      aria-pressed={active}
                      aria-current={active ? "step" : undefined}
                      onClick={() => setIndex(i)}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowDown" || e.key === "ArrowLeft") setIndex((v) => Math.min(v + 1, HOW_STEPS.length - 1));
                        if (e.key === "ArrowUp" || e.key === "ArrowRight") setIndex((v) => Math.max(v - 1, 0));
                      }}
                      className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-right transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                        active
                          ? "border-emerald-600 bg-emerald-50 shadow-md"
                          : "border-slate-200 bg-white hover:border-emerald-300 hover:bg-slate-50"
                      }`}
                    >
                      <span
                        className={`grid h-12 w-12 shrink-0 place-items-center rounded-full text-lg font-black transition ${
                          active
                            ? "bg-[#075E47] text-white"
                            : done
                              ? "bg-[#95C11F] text-[#142C3E]"
                              : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {done ? <Icon name="Check" size={22} /> : i + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-base font-black text-[#142C3E]">{s.title}</span>
                        <span className="mt-0.5 block text-sm leading-snug text-slate-600 line-clamp-2">{s.text}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </Reveal>

          {/* Panel */}
          <Reveal delay={120}>
            <div
              id="step-panel"
              aria-live="polite"
              className="flex h-full flex-col rounded-3xl bg-gradient-to-br from-[#142C3E] to-[#0d1f2d] p-6 text-white shadow-xl sm:p-8"
            >
              <div className="mb-6 flex items-center gap-4">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-[#D5A84F] text-[#142C3E] shadow-lg">
                  <Icon name={step.icon} size={30} />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#F3D58D]">المرحلة {index + 1} من {HOW_STEPS.length}</p>
                  <h3 className="text-2xl font-black">{step.title}</h3>
                </div>
              </div>

              <p className="text-lg leading-relaxed text-slate-100">{step.text}</p>

              <div className="mt-6">
                <p className="mb-3 text-sm font-bold text-[#95C11F]">تفاصيل المرحلة في الرحلة الكاملة</p>
                <ul className="space-y-2.5">
                  {step.sub.map((s) => (
                    <li key={s} className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold">
                      <Icon name="CheckCircle2" size={18} className="shrink-0 text-[#95C11F]" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-8">
                <button
                  type="button"
                  onClick={() => setIndex((v) => Math.max(0, v - 1))}
                  disabled={index === 0}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-bold transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Icon name="ArrowLeft" size={16} className="rotate-180" />
                  السابق
                </button>
                {isLast ? (
                  <a
                    href="#map"
                    className="inline-flex items-center gap-2 rounded-full bg-[#D5A84F] px-5 py-2.5 text-sm font-bold text-[#142C3E] transition hover:bg-[#e2b866]"
                  >
                    <Icon name="Map" size={16} />
                    ابحث عن الجهات على الخريطة
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIndex((v) => Math.min(HOW_STEPS.length - 1, v + 1))}
                    className="inline-flex items-center gap-2 rounded-full bg-[#D5A84F] px-5 py-2.5 text-sm font-bold text-[#142C3E] transition hover:bg-[#e2b866]"
                  >
                    التالي
                    <Icon name="ArrowLeft" size={16} />
                  </button>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        <p className="mt-10 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-base font-bold text-emerald-900">
          <Icon name="Hand" size={22} className="shrink-0 text-emerald-700" />
          {HOW.footer}
        </p>
      </div>
    </section>
  );
}
