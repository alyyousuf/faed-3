import { STATUS } from "../data/content";
import { Icon, Reveal, SectionHeader, Tag, type TagTone } from "./ui";

const TONE_TAG: Record<string, { tone: TagTone; icon: string }> = {
  done: { tone: "done", icon: "CheckCircle2" },
  pending: { tone: "pending", icon: "CircleAlert" },
  planned: { tone: "planned", icon: "Clock" },
  estimate: { tone: "estimate", icon: "Scale" },
};

export default function Status() {
  return (
    <section id="status" aria-labelledby="status-title" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader id="status-title" kicker={STATUS.kicker} title={STATUS.title} intro={STATUS.intro} />

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <article className="flex h-full flex-col rounded-3xl bg-gradient-to-b from-[#075E47] to-[#064c3a] p-6 text-white shadow-lg sm:p-8">
              <p className="text-sm font-bold text-[#F3D58D]">{STATUS.phase.label}</p>
              <h3 className="mt-2 text-3xl font-black">{STATUS.phase.value}</h3>
              <p className="mt-3 text-sm leading-relaxed text-emerald-50/90">{STATUS.phase.text}</p>

              <div className="mt-8">
                <h4 className="mb-3 text-sm font-black text-[#F3D58D]">الخطوات التالية</h4>
                <ol className="space-y-3">
                  {STATUS.nextSteps.map((s, i) => (
                    <li key={s} className="flex items-start gap-3 rounded-xl bg-white/10 p-3.5 text-sm font-bold leading-relaxed">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#D5A84F] text-xs font-black text-[#142C3E]">{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex h-full flex-col gap-6">
              <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
                <h3 className="mb-4 text-lg font-black text-[#142C3E]">مسارات المشروع وحالتها</h3>
                <ul className="divide-y divide-slate-200">
                  {STATUS.tracks.map((t) => {
                    const tag = TONE_TAG[t.tone];
                    return (
                      <li key={t.title} className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                        <div className="min-w-0">
                          <p className="text-sm font-black leading-snug text-[#142C3E]">{t.title}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{t.note}</p>
                        </div>
                        <Tag tone={tag.tone} icon={tag.icon}>{t.state}</Tag>
                      </li>
                    );
                  })}
                </ul>
              </article>

              <article className="rounded-3xl border border-slate-200 bg-[#F8FAF8] p-6 sm:p-8">
                <h3 className="mb-4 text-lg font-black text-[#142C3E]">الحوكمة والشراكات</h3>
                <dl className="grid gap-3 sm:grid-cols-2">
                  {STATUS.governance.map((g) => (
                    <div key={g.role} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                      <dt className="text-xs font-bold text-slate-500">{g.role}</dt>
                      <dd className="mt-1 text-sm font-black leading-snug text-[#142C3E]">{g.value}</dd>
                      <dd className="mt-2">
                        <Tag tone={g.state.includes("لم ") ? "pending" : "planned"} icon="Info">{g.state}</Tag>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-600">
                  <Icon name="ShieldCheck" size={16} className="mt-0.5 shrink-0 text-emerald-700" />
                  لا يُقدَّم المركز الوطني لتنمية القطاع غير الربحي بوصفه شريكًا مؤكدًا حتى الآن، والتنسيق الرسمي يتطلب موافقة.
                </p>
              </article>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
