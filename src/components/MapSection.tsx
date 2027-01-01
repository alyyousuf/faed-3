import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, GeoJSON, Marker, Popup, useMap } from "react-leaflet";
import L, { type LatLngBoundsExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Feature, FeatureCollection } from "geojson";
import regionsJson from "../data/saudi-regions.json";
import { CATEGORIES, CATEGORIES_SECTION, type CategoryId } from "../data/content";
import { ENTITIES_STATUS, LICENSED_ENTITIES, type LicensedEntity } from "../data/entities";
import { KSA_CENTER, KSA_ZOOM, PRIORITY_CITIES, REGION_NAMES, type RegionName } from "../data/geo";
import { Icon, SectionHeader, Tag, prefersReducedMotion } from "./ui";
import { Reveal } from "./ui";

const regions = regionsJson as unknown as FeatureCollection;

type Focus =
  | { kind: "reset"; n: number }
  | { kind: "region"; n: number; bounds: LatLngBoundsExpression }
  | { kind: "city"; n: number; center: [number, number] };

const CATEGORY_COLOR: Record<CategoryId, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.color])
) as Record<CategoryId, string>;

const CATEGORY_LABEL: Record<CategoryId, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.label])
) as Record<CategoryId, string>;

/** Bounds of each region polygon, computed once. */
const REGION_BOUNDS: Record<string, LatLngBoundsExpression> = {};
for (const f of regions.features as Feature[]) {
  const name = f.properties?.name as string;
  const layer = L.geoJSON(f);
  REGION_BOUNDS[name] = layer.getBounds();
}

function MapController({ focus }: { focus: Focus }) {
  const map = useMap();
  useEffect(() => {
    const animate = !prefersReducedMotion();
    if (focus.kind === "region") {
      map.fitBounds(focus.bounds, { padding: [24, 24], maxZoom: 8, animate });
    } else if (focus.kind === "city") {
      map.flyTo(focus.center, 10, { duration: animate ? 1 : 0 });
    } else {
      map.setView(KSA_CENTER, KSA_ZOOM, { animate });
    }
  }, [focus, map]);
  return null;
}

function ZoomControls() {
  const map = useMap();
  useEffect(() => {
    const control = L.control.zoom({ position: "bottomleft", zoomInTitle: "تكبير", zoomOutTitle: "تصغير" });
    control.addTo(map);
    return () => {
      control.remove();
    };
  }, [map]);
  return null;
}

function markerIcon(color: string) {
  return L.divIcon({
    className: "faed-marker-wrap",
    html: `<span class="faed-marker" style="background:${color}"></span>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
    popupAnchor: [0, -12],
  });
}

function cityIcon(active: boolean) {
  return L.divIcon({
    className: "faed-city-wrap",
    html: `<span class="faed-city ${active ? "is-active" : ""}"></span>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
}

export default function MapSection({
  category,
  onCategoryChange,
}: {
  category: CategoryId | "all";
  onCategoryChange: (c: CategoryId | "all") => void;
}) {
  const [region, setRegion] = useState<RegionName | "all">("all");
  const [cityId, setCityId] = useState<string>("all");
  const [focus, setFocus] = useState<Focus>({ kind: "reset", n: 0 });
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);

  const city = PRIORITY_CITIES.find((c) => c.id === cityId);

  const filtered = useMemo(
    () =>
      LICENSED_ENTITIES.filter(
        (e) =>
          (region === "all" || e.region === region) &&
          (!city || e.city === city.name) &&
          (category === "all" || e.categories.includes(category))
      ),
    [region, city, category]
  );

  const withCoords = filtered.filter((e) => typeof e.lat === "number" && typeof e.lng === "number");
  const cityLevel = filtered.filter((e) => !(typeof e.lat === "number" && typeof e.lng === "number"));
  const hasAnyFilter = region !== "all" || cityId !== "all" || category !== "all";

  const selectRegion = (r: RegionName | "all") => {
    setRegion(r);
    if (city && r !== "all" && city.region !== r) setCityId("all");
    setFocus(
      r === "all"
        ? { kind: "reset", n: Date.now() }
        : { kind: "region", n: Date.now(), bounds: REGION_BOUNDS[r] }
    );
  };

  const selectCity = (id: string) => {
    setCityId(id);
    const c = PRIORITY_CITIES.find((x) => x.id === id);
    if (!c) {
      setFocus({ kind: "reset", n: Date.now() });
      return;
    }
    setRegion(c.region);
    setFocus({ kind: "city", n: Date.now(), center: [c.lat, c.lng] });
  };

  const resetAll = () => {
    setRegion("all");
    setCityId("all");
    onCategoryChange("all");
    setSelectedEntityId(null);
    setFocus({ kind: "reset", n: Date.now() });
  };

  const regionStyle = (feature?: Feature) => {
    const name = feature?.properties?.name as string;
    const active = region === name;
    return {
      color: active ? "#B7841F" : "#075E47",
      weight: active ? 2.5 : 1.2,
      fillColor: active ? "#D5A84F" : "#95C11F",
      fillOpacity: active ? 0.38 : 0.1,
    };
  };

  const cityCount = (c: string) => LICENSED_ENTITIES.filter((e) => e.city === c).length;

  return (
    <section id="map" aria-labelledby="map-title" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          id="map-title"
          kicker="الخريطة التفاعلية"
          title="الجهات المرخّصة في مناطق المملكة"
          intro="استعرض المناطق الإدارية الـ13 ومدن الأولوية، وصفِّ الجهات حسب المنطقة والمدينة والفئة. تُعرض الجهات على الخريطة فقط بعد التحقق من ترخيصها ومواقعها الرسمية."
        />

        <div className="grid gap-6 lg:grid-cols-[22rem_1fr] xl:grid-cols-[24rem_1fr]">
          {/* Filter + detail panel */}
          <aside aria-label="فلاتر الخريطة" className="order-2 flex flex-col gap-5 lg:order-1">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-base font-black text-[#142C3E]">
                  <Icon name="Filter" size={18} className="text-emerald-700" />
                  تصفية النتائج
                </h3>
                <button
                  type="button"
                  onClick={resetAll}
                  disabled={!hasAnyFilter}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold text-emerald-800 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Icon name="RotateCcw" size={14} />
                  إعادة الضبط
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="filter-region" className="mb-1.5 block text-sm font-bold text-slate-700">المنطقة الإدارية</label>
                  <select
                    id="filter-region"
                    value={region}
                    onChange={(e) => selectRegion(e.target.value as RegionName | "all")}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 focus-visible:outline-2 focus-visible:outline-emerald-700"
                  >
                    <option value="all">كل المناطق ({REGION_NAMES.length})</option>
                    {REGION_NAMES.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-city" className="mb-1.5 block text-sm font-bold text-slate-700">مدينة الأولوية</label>
                  <select
                    id="filter-city"
                    value={cityId}
                    onChange={(e) => selectCity(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 focus-visible:outline-2 focus-visible:outline-emerald-700"
                  >
                    <option value="all">كل المدن</option>
                    {PRIORITY_CITIES.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <fieldset>
                  <legend className="mb-2 block text-sm font-bold text-slate-700">فئة الفائض</legend>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      aria-pressed={category === "all"}
                      onClick={() => onCategoryChange("all")}
                      className={`rounded-full px-3 py-1.5 text-xs font-bold ring-1 ring-inset transition ${
                        category === "all" ? "bg-[#142C3E] text-white ring-[#142C3E]" : "bg-white text-slate-700 ring-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      الكل
                    </button>
                    {CATEGORIES.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        aria-pressed={category === c.id}
                        onClick={() => onCategoryChange(c.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ring-1 ring-inset transition ${
                          category === c.id ? "text-white ring-transparent" : "bg-white text-slate-700 ring-slate-300 hover:bg-slate-50"
                        }`}
                        style={category === c.id ? { background: c.color } : undefined}
                      >
                        <span className="h-2 w-2 rounded-full" style={{ background: c.color }} aria-hidden="true" />
                        {c.short}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>
            </div>

            {/* Legend */}
            <div className="rounded-3xl border border-slate-200 bg-[#F8FAF8] p-5">
              <h3 className="mb-3 text-sm font-black text-[#142C3E]">دليل الخريطة</h3>
              <ul className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-700">
                <li className="flex items-center gap-2"><span className="faed-legend-dot bg-[#075E47]" aria-hidden="true" />جهة مرخّصة موثّقة</li>
                <li className="flex items-center gap-2"><span className="faed-legend-city" aria-hidden="true" />مدينة أولوية</li>
                <li className="col-span-2 flex items-center gap-2"><span className="inline-block h-3 w-5 rounded-sm bg-[#D5A84F]/60 ring-1 ring-[#D5A84F]" aria-hidden="true" />المنطقة المختارة</li>
              </ul>
              <p className="mt-4 text-xs font-bold text-slate-500">فئات الفائض</p>
              <ul className="mt-2 grid grid-cols-2 gap-1.5">
                {CATEGORIES.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => onCategoryChange(c.id)}
                      className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-start text-xs font-semibold text-slate-700 transition hover:bg-white"
                    >
                      <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: c.color }} aria-hidden="true" />
                      {c.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Context card: region or city */}
            <ContextCard
              region={region}
              city={city}
              cityCount={city ? cityCount(city.name) : 0}
              regionCount={region === "all" ? LICENSED_ENTITIES.length : LICENSED_ENTITIES.filter((e) => e.region === region).length}
              onClear={resetAll}
            />
          </aside>

          {/* Map + results */}
          <div className="order-1 flex min-w-0 flex-col gap-5 lg:order-2">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
                <MapContainer
                  center={KSA_CENTER}
                  zoom={KSA_ZOOM}
                  minZoom={4}
                  maxZoom={12}
                  scrollWheelZoom={false}
                  zoomControl={false}
                  className="faed-map h-[440px] w-full sm:h-[540px]"
                  aria-label="خريطة المملكة العربية السعودية"
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    subdomains="abc"
                    maxZoom={12}
                  />
                  <GeoJSON
                    key={`${region}`}
                    data={regions}
                    style={(f) => regionStyle(f)}
                    onEachFeature={(feature, layer) => {
                      const name = feature.properties?.name as string;
                      layer.bindTooltip(name, { sticky: true, direction: "center", className: "faed-tooltip" });
                      layer.on({
                        click: () => selectRegion(name as RegionName),
                        mouseover: () => (layer as L.Path).setStyle({ weight: 2.5 }),
                        mouseout: () => (layer as L.Path).setStyle({ weight: region === name ? 2.5 : 1.2 }),
                      });
                    }}
                  />
                  {PRIORITY_CITIES.map((c) => (
                    <Marker
                      key={c.id}
                      position={[c.lat, c.lng]}
                      icon={cityIcon(cityId === c.id)}
                      eventHandlers={{ click: () => selectCity(c.id) }}
                      alt={`مدينة ${c.name}`}
                      title={c.name}
                    >
                      <Popup>
                        <div dir="rtl" className="min-w-[160px] text-sm">
                          <p className="font-black text-[#142C3E]">{c.name}</p>
                          <p className="text-xs text-slate-600">منطقة {c.region} · مدينة أولوية</p>
                          <p className="mt-1 text-xs text-slate-600">الجهات الموثّقة: {cityCount(c.name)}</p>
                          <p className="mt-1 text-[11px] text-slate-500">الإحداثيات تقريبية لمركز المدينة.</p>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                  {withCoords.map((e) => (
                    <Marker
                      key={e.id}
                      position={[e.lat!, e.lng!]}
                      icon={markerIcon(CATEGORY_COLOR[e.categories[0]] ?? "#075E47")}
                      eventHandlers={{ click: () => setSelectedEntityId(e.id) }}
                    >
                      <Popup>
                        <EntityPopup entity={e} />
                      </Popup>
                    </Marker>
                  ))}
                  <MapController focus={focus} />
                  <ZoomControls />
                </MapContainer>

                <div className="pointer-events-none absolute right-3 top-3 z-[400] flex max-w-[calc(100%-1.5rem)] flex-wrap gap-2">
                  <span className="pointer-events-auto rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-slate-700 shadow ring-1 ring-slate-200">
                    نتائج: <span dir="ltr">{filtered.length}</span>
                  </span>
                  <span className="pointer-events-auto rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-slate-500 shadow ring-1 ring-slate-200">
                    اضغط المنطقة أو المدينة للتصفية
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Results */}
            <div aria-live="polite" className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              {ENTITIES_STATUS.verifiedCount === 0 ? (
                <EmptyState
                  title="لا توجد جهات مرخّصة موثّقة منشورة بعد"
                  text={ENTITIES_STATUS.note}
                  points={[
                    "لا تُعرض أي جهة بأسماء أو مواقع أو بيانات اتصال غير موثّقة.",
                    "عند التحقق من ترخيص جهة، تُضاف بياناتها الرسمية إلى ملف البيانات وتظهر هنا تلقائيًا.",
                    "المدن والمناطق أعلاه تعرض معلومات على مستوى المدينة أو المنطقة فقط.",
                  ]}
                />
              ) : filtered.length === 0 ? (
                <EmptyState
                  title="لا توجد جهات تطابق الفلاتر الحالية"
                  text="جرّب توسيع نطاق البحث بإزالة بعض الفلاتر."
                  action={{ label: "إعادة ضبط الفلاتر", onClick: resetAll }}
                />
              ) : (
                <div>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-black text-[#142C3E]">
                      الجهات المطابقة <span dir="ltr">({filtered.length})</span>
                    </h3>
                    <p className="text-xs font-semibold text-slate-500">
                      {withCoords.length} على الخريطة · {cityLevel.length} على مستوى المدينة
                    </p>
                  </div>
                  <ul className="grid gap-4 md:grid-cols-2">
                    {filtered.map((e) => (
                      <li key={e.id}>
                        <EntityCard
                          entity={e}
                          selected={selectedEntityId === e.id}
                          onSelect={() => setSelectedEntityId(e.id)}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-slate-500">
          خرائط الأساس: OpenStreetMap. حدود المناطق من بيانات OpenStreetMap (ODbL) وهي تقريبية لأغراض العرض، والإحداثيات الخاصة بالمدن تقريبية لمراكزها. {CATEGORIES_SECTION.rule}
        </p>
      </div>
    </section>
  );
}

function ContextCard({
  region,
  city,
  cityCount,
  regionCount,
  onClear,
}: {
  region: RegionName | "all";
  city?: { name: string; region: RegionName };
  cityCount: number;
  regionCount: number;
  onClear: () => void;
}) {
  if (region === "all" && !city) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 p-5 text-sm leading-relaxed text-slate-600">
        <p className="mb-1 font-black text-[#142C3E]">اختر منطقة أو مدينة</p>
        اضغط على منطقة في الخريطة أو اختر مدينة من القائمة لعرض معلوماتها وجهاتها المرخّصة المتاحة.
      </div>
    );
  }
  const title = city ? city.name : region;
  const sub = city ? `منطقة ${city.region} · مدينة أولوية` : "منطقة إدارية";
  return (
    <div className="rounded-3xl bg-gradient-to-br from-[#075E47] to-[#064c3a] p-5 text-white shadow-lg">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-[#F3D58D]">{sub}</p>
          <h3 className="text-xl font-black">{title}</h3>
        </div>
        <button
          type="button"
          onClick={onClear}
          aria-label="إلغاء التصفية الجغرافية"
          className="grid h-8 w-8 place-items-center rounded-full bg-white/15 transition hover:bg-white/25"
        >
          <Icon name="X" size={16} />
        </button>
      </div>
      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl bg-white/10 p-3">
          <dt className="text-emerald-50/80">الجهات الموثّقة</dt>
          <dd className="mt-1 text-2xl font-black" dir="ltr">{city ? cityCount : regionCount}</dd>
        </div>
        <div className="rounded-xl bg-white/10 p-3">
          <dt className="text-emerald-50/80">حالة التحقق</dt>
          <dd className="mt-1 text-sm font-bold">بانتظار التحقق</dd>
        </div>
      </dl>
      {city && (
        <p className="mt-3 text-xs leading-relaxed text-emerald-50/90">
          الموقع المعروض لمركز المدينة تقريبًا، وليس موقع أي جهة.
        </p>
      )}
    </div>
  );
}

function EmptyState({
  title,
  text,
  points,
  action,
}: {
  title: string;
  text: string;
  points?: string[];
  action?: { label: string; onClick: () => void };
}) {
  return (
    <div className="flex flex-col items-start gap-3 text-right">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-50 text-amber-700">
        <Icon name="Info" size={24} />
      </span>
      <h3 className="text-lg font-black text-[#142C3E]">{title}</h3>
      <p className="max-w-2xl text-sm leading-relaxed text-slate-600">{text}</p>
      {points && (
        <ul className="list-disc space-y-1.5 pr-5 text-sm text-slate-600 marker:text-emerald-600">
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="mt-1 inline-flex items-center gap-2 rounded-full bg-[#075E47] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#064c3a]"
        >
          <Icon name="RotateCcw" size={16} />
          {action.label}
        </button>
      )}
    </div>
  );
}

function EntityDetails({ entity }: { entity: LicensedEntity }) {
  return (
    <>
      <p className="text-xs font-bold text-slate-500">{entity.region} · {entity.city}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {entity.categories.map((c) => (
          <span key={c} className="rounded-full px-2 py-0.5 text-[11px] font-bold text-white" style={{ background: CATEGORY_COLOR[c] }}>
            {CATEGORY_LABEL[c]}
          </span>
        ))}
      </div>
      {entity.services && <p className="mt-2 text-sm leading-relaxed text-slate-700">{entity.services}</p>}
      {entity.license && (
        <p className="mt-2 text-xs text-slate-600">
          رقم الترخيص: <span dir="ltr">{entity.license.number}</span> · الجهة المصدرة: {entity.license.issuer} · تاريخ التحقق: <span dir="ltr">{entity.license.verifiedOn}</span>
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-3 text-sm font-bold">
        {entity.contact?.phone && (
          <a className="inline-flex items-center gap-1.5 text-emerald-800 hover:underline" href={`tel:${entity.contact.phone}`}>
            <Icon name="Phone" size={14} />
            <span dir="ltr">{entity.contact.phone}</span>
          </a>
        )}
        {entity.contact?.email && (
          <a className="inline-flex items-center gap-1.5 text-emerald-800 hover:underline" href={`mailto:${entity.contact.email}`}>
            <Icon name="Mail" size={14} />
            <span dir="ltr">{entity.contact.email}</span>
          </a>
        )}
        {entity.website && (
          <a className="inline-flex items-center gap-1.5 text-emerald-800 hover:underline" href={entity.website} target="_blank" rel="noopener noreferrer">
            <Icon name="ExternalLink" size={14} />
            الموقع الرسمي
          </a>
        )}
      </div>
    </>
  );
}

function EntityPopup({ entity }: { entity: LicensedEntity }) {
  return (
    <div dir="rtl" className="max-w-[240px] text-sm">
      <p className="font-black text-[#142C3E]">{entity.name}</p>
      <EntityDetails entity={entity} />
    </div>
  );
}

function EntityCard({
  entity,
  selected,
  onSelect,
}: {
  entity: LicensedEntity;
  selected: boolean;
  onSelect: () => void;
}) {
  const hasCoords = typeof entity.lat === "number" && typeof entity.lng === "number";
  return (
    <article
      onClick={onSelect}
      className={`h-full rounded-2xl border p-4 transition ${
        selected ? "border-emerald-600 bg-emerald-50/60 shadow-md" : "border-slate-200 bg-white hover:border-emerald-300 hover:shadow-sm"
      }`}
    >
      <div className="mb-2 flex items-start justify-between gap-3">
        <h4 className="text-base font-black leading-snug text-[#142C3E]">{entity.name}</h4>
        <Tag tone="verified" icon="ShieldCheck">موثّقة</Tag>
      </div>
      <EntityDetails entity={entity} />
      <p className="mt-3 text-[11px] font-bold text-slate-500">
        {hasCoords ? "موقع مُتحقَّق ومعروض على الخريطة" : "معروضة على مستوى المدينة (لم يُتحقق من الموقع الدقيق)"}
      </p>
    </article>
  );
}
