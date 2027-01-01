import { useEffect, useState } from "react";
import { NAV_ITEMS, SITE, type SectionId } from "../data/content";
import { Icon } from "./ui";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<SectionId | "">("");

  // Shadow on scroll + scroll-spy for the active link.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const probe = window.innerHeight * 0.35;
      let current: SectionId | "" = "";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= probe) current = item.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled ? "border-slate-200 bg-white/95 shadow-sm backdrop-blur" : "border-transparent bg-white/80 backdrop-blur"
      }`}
    >
      <nav aria-label="التنقل الرئيسي" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5" aria-label="فائض - العودة إلى الأعلى">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#075E47] to-[#0b7a5c] text-lg font-black text-[#D5A84F] shadow-sm">
            ف
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-lg font-black text-[#075E47]">{SITE.nameAr}</span>
            <span className="mt-0.5 text-[11px] font-semibold text-slate-500">منصة وطنية مقترحة</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 xl:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.id);
                }}
                aria-current={active === item.id ? "true" : undefined}
                className={`rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                  active === item.id ? "bg-emerald-50 text-emerald-800" : "text-slate-700"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#map"
            onClick={(e) => {
              e.preventDefault();
              go("map");
            }}
            className="hidden rounded-full bg-[#075E47] px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-[#064c3a] sm:inline-flex"
          >
            الجهات على الخريطة
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-[#142C3E] transition hover:bg-slate-50 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "X" : "Menu"} size={20} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-slate-200 bg-white transition-[max-height] duration-300 xl:hidden ${
          open ? "max-h-[80vh] overflow-y-auto" : "max-h-0"
        }`}
      >
        <ul className="grid grid-cols-2 gap-1 p-3 sm:grid-cols-3">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.id);
                }}
                className="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-semibold text-slate-800 hover:bg-emerald-50"
              >
                {item.label}
                <Icon name="ArrowLeft" size={16} className="text-emerald-700" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
