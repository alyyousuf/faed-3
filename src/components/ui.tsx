import { useEffect, useRef, useState, type ReactNode } from "react";
import { getIcon } from "./icons";

/** Returns true when the user prefers reduced motion. */
export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Tracks whether an element has entered the viewport (fires once). */
export function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/** Fade/slide-in wrapper for a block. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.12);
  return (
    <div
      ref={ref}
      className={`reveal ${inView ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** Animated counter that counts up once it becomes visible. */
export function AnimatedNumber({
  value,
  decimals = 0,
  suffix = "",
  duration = 1400,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.5);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(value * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  const text = display.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return (
    <span ref={ref} dir="ltr" className="tabular-nums">
      {text}
      {suffix}
    </span>
  );
}

export function SectionHeader({
  id,
  kicker,
  title,
  intro,
  align = "start",
}: {
  id?: string;
  kicker: string;
  title: string;
  intro?: string;
  align?: "start" | "center";
}) {
  return (
    <header className={`mb-10 max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 inline-flex items-center gap-2 text-sm font-bold text-emerald-700">
        <span className="h-px w-8 bg-amber-500" aria-hidden="true" />
        {kicker}
      </p>
      <h2 id={id} className="text-3xl font-black leading-tight text-[#142C3E] sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{intro}</p>}
    </header>
  );
}

export type TagTone = "verified" | "target" | "estimate" | "pending" | "planned" | "done" | "info";

const TAG_STYLES: Record<TagTone, string> = {
  verified: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  target: "bg-sky-50 text-sky-800 ring-sky-200",
  estimate: "bg-amber-50 text-amber-900 ring-amber-300",
  pending: "bg-rose-50 text-rose-800 ring-rose-200",
  planned: "bg-slate-100 text-slate-700 ring-slate-300",
  done: "bg-emerald-100 text-emerald-900 ring-emerald-300",
  info: "bg-slate-100 text-slate-700 ring-slate-300",
};

export function Tag({ tone, children, icon }: { tone: TagTone; children: ReactNode; icon?: string }) {
  const Icon = icon ? getIcon(icon) : null;
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${TAG_STYLES[tone]}`}>
      {Icon && <Icon size={14} aria-hidden="true" />}
      {children}
    </span>
  );
}

export function Icon({ name, size = 22, className = "" }: { name: string; size?: number; className?: string }) {
  const Cmp = getIcon(name);
  return <Cmp size={size} className={className} aria-hidden="true" strokeWidth={2} />;
}
