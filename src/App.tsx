import { useCallback, useState } from "react";
import type { CategoryId } from "./data/content";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Solution from "./components/Solution";
import HowItWorks from "./components/HowItWorks";
import Categories from "./components/Categories";
import MapSection from "./components/MapSection";
import Stats from "./components/Stats";
import Value from "./components/Value";
import Vision from "./components/Vision";
import Status from "./components/Status";
import Sources from "./components/Sources";
import Footer from "./components/Footer";

export default function App() {
  // Shared category filter: set from the Categories section, consumed by the map.
  const [category, setCategory] = useState<CategoryId | "all">("all");

  const showCategoryOnMap = useCallback((id: CategoryId) => {
    setCategory(id);
    document.getElementById("map")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <div dir="rtl" lang="ar" className="min-h-screen overflow-x-hidden bg-white font-[Cairo] text-slate-800 antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-emerald-800 focus:shadow-lg"
      >
        تخطي إلى المحتوى
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <Categories onShowOnMap={showCategoryOnMap} />
        <MapSection category={category} onCategoryChange={setCategory} />
        <Stats />
        <Value />
        <Vision />
        <Status />
        <Sources />
      </main>
      <Footer />
    </div>
  );
}
