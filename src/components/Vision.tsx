import { SITE, VISION } from "../data/content";
import { Icon, Reveal, SectionHeader } from "./ui";

export default function Vision() {
  return (
    <section id="vision" aria-labelledby="vision-title" className="scroll-mt-20 bg-[#F4F8F5] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader id="vision-title" kicker={VISION.kicker} title={VISION.title} intro={VISION.intro} />

        <Reveal>
          <blockquote className="relative mb-12 overflow-hidden rounded-3xl bg-gradient-to-l from-[#075E47] to-[#064c3a] p-8 text-white shadow-lg sm:p-10">
            <Icon name="Leaf" size={120} className="absolute -left-6 -bottom-8 text-white/10" />
            <p className="relative text-2xl font-black leading-relaxed sm:text-3xl">
              <span className="text-[#F3D58D]">«</span>
              {SITE.vision}
              <span className="text-[#F3D58D]">»</span>
            </p>
          </blockquote>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <article className="h-full rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
              <h3 className="mb-5 text-xl font-black text-[#142C3E]">أهداف المشروع</h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {VISION.objectives.map((o, i) => (
                  <li key={o.title} className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4 transition hover:border-emerald-300 hover:bg-emerald-50/40">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                      <Icon name={o.icon} size={20} />
                    </span>
                    <div>
                      <span className="text-[11px] font-bold text-slate-400">{String(i + 1).padStart(2, "0")}</span>
                      <p className="text-sm font-bold leading-snug text-[#142C3E]">{o.title}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={120}>
            <article className="h-full rounded-3xl bg-[#142C3E] p-6 text-white shadow-lg sm:p-8">
              <h3 className="text-xl font-black text-[#F3D58D]">{VISION.awareness.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">{VISION.awareness.intro}</p>
              <ul className="mt-5 space-y-2.5">
                {VISION.awareness.goals.map((g) => (
                  <li key={g.text} className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-bold">
                    <Icon name={g.icon} size={18} className="shrink-0 text-[#95C11F]" />
                    {g.text}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-8 rounded-3xl border border-amber-300/60 bg-[#FFF9EC] p-6 sm:p-8">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-black text-[#6E4F0E]">
              <Icon name="Target" size={20} />
              مبادئ القياس والتفسير
            </h3>
            <ul className="grid gap-3 md:grid-cols-3">
              {VISION.principles.map((p) => (
                <li key={p} className="rounded-2xl bg-white p-4 text-sm font-bold leading-relaxed text-[#6E4F0E] ring-1 ring-amber-200">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
