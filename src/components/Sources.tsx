import { SOURCES } from "../data/content";
import { Icon, Reveal, SectionHeader, Tag } from "./ui";

export default function Sources() {
  return (
    <section id="sources" aria-labelledby="sources-title" className="scroll-mt-20 bg-[#F4F8F5] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader id="sources-title" kicker={SOURCES.kicker} title={SOURCES.title} intro={SOURCES.intro} />

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
              <div className="mb-5 flex items-center justify-between gap-3">
                <h3 className="text-lg font-black text-[#142C3E]">مصادر موثّقة</h3>
                <Tag tone="verified" icon="ShieldCheck">مراجع رسمية</Tag>
              </div>
              <ol className="space-y-4">
                {SOURCES.verified.map((s, i) => (
                  <li key={s.url} className="rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-start gap-3">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-emerald-50 text-xs font-black text-emerald-800">{i + 1}</span>
                      <div className="min-w-0">
                        <p className="text-sm font-black leading-snug text-[#142C3E]">{s.title}</p>
                        <p className="mt-1 text-xs font-semibold text-slate-500">{s.publisher}</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.detail}</p>
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex max-w-full items-center gap-1.5 break-all text-xs font-bold text-emerald-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                        >
                          <Icon name="ExternalLink" size={14} className="shrink-0" />
                          <span dir="ltr" className="text-start">{s.url}</span>
                        </a>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex h-full flex-col gap-6">
              <article className="rounded-3xl border border-amber-300 bg-[#FFF9EC] p-6 sm:p-8">
                <div className="mb-3 flex flex-wrap items-center gap-3">
                  <h3 className="text-lg font-black text-[#6E4F0E]">أرقام تتطلب التحقق</h3>
                  <Tag tone="estimate" icon="CircleAlert">غير معروضة كمؤشرات</Tag>
                </div>
                <p className="mb-4 text-sm leading-relaxed text-[#6E4F0E]">{SOURCES.pendingNote}</p>
                <ul className="space-y-3">
                  {SOURCES.pending.map((p) => (
                    <li key={p.claim} className="rounded-2xl bg-white p-4 ring-1 ring-amber-200">
                      <p className="text-sm font-black leading-snug text-[#142C3E]">{p.claim}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{p.reason}</p>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
                <h3 className="mb-3 text-lg font-black text-[#142C3E]">مكوّنات تقنية ومفتوحة المصدر</h3>
                <ul className="list-disc space-y-2 pr-5 text-sm leading-relaxed text-slate-600 marker:text-emerald-600">
                  {SOURCES.thirdParty.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
