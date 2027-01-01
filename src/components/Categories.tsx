import { useState } from "react";
import { CATEGORIES, CATEGORIES_SECTION, type CategoryId, type CategoryInfo } from "../data/content";
import { LICENSED_ENTITIES } from "../data/entities";
import textiles from "../assets/images/textiles.webp";
import furniture from "../assets/images/furniture.webp";
import appliances from "../assets/images/appliances.webp";
import electronics from "../assets/images/electronics.webp";
import food from "../assets/images/food.webp";
import paper from "../assets/images/paper.webp";
import { Icon, Reveal, SectionHeader } from "./ui";

const IMAGES: Record<string, string> = { textiles, furniture, appliances, electronics, food, paper };

interface Props {
  onShowOnMap: (id: CategoryId) => void;
}

export default function Categories({ onShowOnMap }: Props) {
  const [openId, setOpenId] = useState<CategoryId | null>(null);

  return (
    <section id="categories" aria-labelledby="categories-title" className="scroll-mt-20 bg-[#F4F8F5] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader id="categories-title" kicker={CATEGORIES_SECTION.kicker} title={CATEGORIES_SECTION.title} />

        <Reveal>
          <p className="-mt-4 mb-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-emerald-200 bg-white p-4 text-sm font-semibold leading-relaxed text-emerald-900">
            <Icon name="Scale" size={20} className="mt-0.5 shrink-0 text-emerald-700" />
            {CATEGORIES_SECTION.rule}
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.id} delay={i * 70} className="h-full">
              <CategoryCard
                category={c}
                expanded={openId === c.id}
                onToggle={() => setOpenId((v) => (v === c.id ? null : c.id))}
                onShowOnMap={() => onShowOnMap(c.id)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryCard({
  category,
  expanded,
  onToggle,
  onShowOnMap,
}: {
  category: CategoryInfo;
  expanded: boolean;
  onToggle: () => void;
  onShowOnMap: () => void;
}) {
  const verifiedCount = LICENSED_ENTITIES.filter((e) => e.categories.includes(category.id)).length;
  const panelId = `cat-panel-${category.id}`;
  const img = category.image ? IMAGES[category.image] : undefined;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
        {img ? (
          <img
            src={img}
            alt=""
            loading="lazy"
            decoding="async"
            width={1200}
            height={750}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full w-full place-items-center" style={{ background: category.color }} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" aria-hidden="true" />
        <span
          className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-xl bg-white/95 shadow-md"
          style={{ color: category.color }}
        >
          <Icon name={category.icon} size={22} />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-black leading-snug text-[#142C3E]">{category.label}</h3>
        <p className="mt-1 text-xs font-bold text-slate-500">
          الجهات الموثّقة لهذه الفئة: <span dir="ltr" className="font-black text-[#142C3E]">{verifiedCount}</span>
        </p>

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          aria-controls={panelId}
          className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5 text-sm font-bold text-[#142C3E] transition hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
        >
          {expanded ? "إخفاء التفاصيل" : "عرض التفاصيل"}
          <Icon name="ChevronDown" size={18} className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
        </button>

        <div
          id={panelId}
          hidden={!expanded}
          className="mt-3 space-y-3 rounded-xl border border-slate-200 p-4 text-sm leading-relaxed text-slate-700"
        >
          <p>{category.description}</p>
          <button
            type="button"
            onClick={onShowOnMap}
            className="inline-flex items-center gap-2 text-sm font-black text-emerald-800 underline-offset-4 transition hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            <Icon name="Map" size={16} />
            {CATEGORIES_SECTION.cta}
          </button>
        </div>
      </div>
    </article>
  );
}
