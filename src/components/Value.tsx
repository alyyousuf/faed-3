import communityImg from "../assets/images/community.webp";
import { VALUE } from "../data/content";
import { Icon, Reveal, SectionHeader } from "./ui";

export default function Value() {
  return (
    <section id="value" aria-labelledby="value-title" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader id="value-title" kicker={VALUE.kicker} title={VALUE.title} intro={VALUE.intro} />

        {/* Beneficiaries */}
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {VALUE.beneficiaries.map((b, i) => (
            <Reveal key={b.title} delay={i * 60} className="h-full">
              <li className="h-full rounded-2xl border border-slate-200 bg-[#F8FAF8] p-5 transition hover:-translate-y-1 hover:border-emerald-300 hover:bg-white hover:shadow-md">
                <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#075E47] to-[#0b7a5c] text-[#F3D58D] shadow-sm">
                  <Icon name={b.icon} size={22} />
                </span>
                <h3 className="text-base font-black text-[#142C3E]">{b.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{b.text}</p>
              </li>
            </Reveal>
          ))}
        </ul>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Lightweight model */}
          <Reveal>
            <article className="relative h-full overflow-hidden rounded-3xl bg-[#142C3E] p-6 text-white sm:p-8">
              <img
                src={communityImg}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#142C3E]/40 to-[#142C3E]" aria-hidden="true" />
              <div className="relative">
                <h3 className="mb-5 text-xl font-black text-[#F3D58D]">{VALUE.lightModel.title}</h3>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {VALUE.lightModel.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm font-bold backdrop-blur">
                      <Icon name="CheckCircle2" size={18} className="shrink-0 text-[#95C11F]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 flex items-start gap-2 rounded-xl border border-[#D5A84F]/40 bg-[#D5A84F]/15 p-4 text-sm font-bold leading-relaxed text-[#F3D58D]">
                  <Icon name="CircleAlert" size={18} className="mt-0.5 shrink-0" />
                  {VALUE.lightModel.caveat}
                </p>
              </div>
            </article>
          </Reveal>

          {/* What the model does not assume */}
          <Reveal delay={120}>
            <article className="h-full rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <h3 className="mb-5 text-xl font-black text-[#142C3E]">{VALUE.notAssumed.title}</h3>
              <ul className="space-y-2.5">
                {VALUE.notAssumed.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-sm font-bold text-slate-700">
                    <Icon name="X" size={18} className="shrink-0 text-rose-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl bg-emerald-50 p-5 text-sm leading-relaxed text-emerald-900">
                <p className="flex items-start gap-2 font-semibold">
                  <Icon name="Leaf" size={18} className="mt-0.5 shrink-0 text-emerald-700" />
                  {VALUE.measurementNote}
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
