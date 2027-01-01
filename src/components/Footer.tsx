import type { MouseEvent } from "react";
import { FOOTER, NAV_ITEMS, SITE } from "../data/content";
import { Icon } from "./ui";

export default function Footer() {
  const go = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="bg-[#03261d] text-emerald-50/85">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#D5A84F] text-xl font-black text-[#142C3E]">ف</span>
            <div>
              <p className="text-xl font-black text-white">
                {SITE.nameAr} <span className="text-sm font-semibold text-emerald-100/70">· {SITE.nameEn}</span>
              </p>
              <p className="text-sm font-bold text-[#F3D58D]">{SITE.headline.replace(`${SITE.nameAr}.. `, "")}</p>
            </div>
          </div>
          <p className="max-w-md text-sm leading-relaxed">{FOOTER.description}</p>
          <p className="mt-4 flex max-w-md items-start gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs leading-relaxed">
            <Icon name="ShieldCheck" size={16} className="mt-0.5 shrink-0 text-[#95C11F]" />
            {FOOTER.scope}
          </p>
        </div>

        <nav aria-label="روابط الموقع">
          <h2 className="mb-4 text-sm font-black text-white">روابط الموقع</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={go(item.id)} className="transition hover:text-[#F3D58D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-sm font-black text-white">المصدر والتحديث</h2>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a
                href={SITE.presentationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-[#F3D58D]"
              >
                <Icon name="ExternalLink" size={14} />
                {FOOTER.presentation}
              </a>
            </li>
            <li>
              <a href="#sources" onClick={go("sources")} className="inline-flex items-center gap-2 transition hover:text-[#F3D58D]">
                <Icon name="FileText" size={14} />
                المصادر والتحقق
              </a>
            </li>
            <li>
              <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="inline-flex items-center gap-2 transition hover:text-[#F3D58D]">
                <Icon name="ArrowLeft" size={14} className="rotate-90" />
                العودة إلى الأعلى
              </a>
            </li>
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-emerald-100/60">
            {FOOTER.copyright} {new Date().getFullYear()}. فائض ليس جهة مرخصة لجمع التبرعات، ولا يتولى جمع المواد أو نقلها أو تخزينها.
          </p>
        </div>
      </div>
    </footer>
  );
}
