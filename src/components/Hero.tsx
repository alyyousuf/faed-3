import coverImg from "../assets/images/cover.webp";
import { SITE } from "../data/content";
import { PROJECT_TARGETS, BUDGET_META, YEAR_ONE_BUDGET } from "../data/stats";
import { AnimatedNumber, Icon, Reveal, Tag } from "./ui";

const totalBudget = YEAR_ONE_BUDGET.reduce((s, b) => s + b.value, 0);

export default function Hero() {
  const associations = PROJECT_TARGETS.find((t) => t.id === "target_associations_y1");
  const regions = PROJECT_TARGETS.find((t) => t.id === "target_regions");

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[#03261d] text-white"
    >
      {/* Background photograph (local asset) with brand gradient overlay */}
      <img
        src={coverImg}
        alt=""
        aria-hidden="true"
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60"
        style={{ objectPosition: "50% 55%" }}
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(270deg, rgba(3,38,29,.98) 0%, rgba(4,48,36,.92) 40%, rgba(5,60,45,.6) 72%, rgba(5,60,45,.35) 100%)",
        }}
      />
      <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[28rem] w-[28rem] rounded-full border border-[#D5A84F]/30" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-20 -left-16 -z-10 h-[18rem] w-[18rem] rounded-full border border-dashed border-[#95C11F]/30" aria-hidden="true" />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pb-28 lg:pt-28">
        <Reveal>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D5A84F]/50 bg-white/5 px-4 py-1.5 text-sm font-bold text-[#F3D58D] backdrop-blur">
            <Icon name="Award" size={16} />
            {SITE.statusBadge}
          </p>

          <h1 id="hero-title" className="text-5xl font-black leading-[1.2] sm:text-6xl lg:text-7xl">
            <span className="block bg-gradient-to-l from-[#F3D58D] to-[#D5A84F] bg-clip-text text-transparent">
              {SITE.nameAr}
            </span>
            <span className="mt-3 block text-2xl font-extrabold leading-snug text-white sm:text-3xl lg:text-4xl">
              {SITE.headline.replace(`${SITE.nameAr}.. `, "")}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-emerald-50/90 sm:text-xl">
            {SITE.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#map"
              className="group inline-flex items-center gap-2 rounded-full bg-[#D5A84F] px-6 py-3 text-base font-bold text-[#142C3E] shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#e2b866] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Icon name="Map" size={20} />
              استكشف الجهات على الخريطة
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-base font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              كيف يعمل فائض؟
              <Icon name="ArrowLeft" size={18} />
            </a>
          </div>

          <p className="mt-8 flex max-w-2xl items-start gap-3 rounded-2xl border border-white/15 bg-black/20 p-4 text-sm leading-relaxed text-emerald-50/95 backdrop-blur">
            <Icon name="ShieldCheck" size={20} className="mt-0.5 shrink-0 text-[#95C11F]" />
            <span>{SITE.scopeNote}</span>
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div className="rounded-[2rem] border border-white/15 bg-white/[0.07] p-5 shadow-2xl shadow-black/30 backdrop-blur-md sm:p-7">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-black text-white">فائض في أرقام</h2>
              <span className="text-xs font-semibold text-emerald-100/80">أهداف وتقديرات، لا إنجازات</span>
            </div>

            <ul className="space-y-3">
              <li className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#D5A84F]/20 text-[#F3D58D]">
                  <Icon name="Building2" size={24} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-3xl font-black text-white">
                    <AnimatedNumber value={associations?.value ?? 0} />
                  </div>
                  <div className="text-sm font-semibold text-emerald-50/90">{associations?.name}</div>
                </div>
                <Tag tone="target">مستهدف</Tag>
              </li>
              <li className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#D5A84F]/20 text-[#F3D58D]">
                  <Icon name="MapPin" size={24} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-3xl font-black text-white">
                    <AnimatedNumber value={regions?.value ?? 0} />
                  </div>
                  <div className="text-sm font-semibold text-emerald-50/90">{regions?.unit} · التغطية المستهدفة</div>
                </div>
                <Tag tone="target">مستهدف</Tag>
              </li>
              <li className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#D5A84F]/20 text-[#F3D58D]">
                  <Icon name="Landmark" size={24} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-3xl font-black text-white">
                    <AnimatedNumber value={totalBudget} />
                    <span className="mr-1 text-base font-bold text-emerald-50/90">ريال</span>
                  </div>
                  <div className="text-sm font-semibold text-emerald-50/90">{BUDGET_META.name}</div>
                </div>
                <Tag tone="estimate">تقدير</Tag>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>

      <a
        href="#problem"
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 items-center gap-1 text-xs font-semibold text-emerald-100/80 transition hover:text-white md:inline-flex"
        aria-label="التمرير إلى قسم المشكلة"
      >
        <Icon name="ChevronDown" size={18} className="animate-bounce" />
      </a>
    </section>
  );
}
