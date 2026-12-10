"use client";

import { useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { WWC2027_STADIUMS } from "@/lib/wwc2027/data";
import {
  BRAZIL_HOST_PIN_COORDS,
  BRAZIL_MAP_VIEWBOX,
  BRAZIL_STATE_PATHS,
} from "@/lib/wwc2027/brazilMapPaths";
import {
  getBrazilRegionLabel,
  getLocalizedStadiumCopy,
  getWwcInteractiveCopy,
} from "@/lib/wwc2027/interactiveI18n";

const PIN_LABEL_LAYOUT: Record<
  string,
  { dx: number; dy: number; anchor: "start" | "end" | "middle" }
> = {
  "arena-castelao-fortaleza": { dx: 0, dy: -13, anchor: "middle" },
  "arena-de-pernambuco-recife": { dx: -11, dy: -11, anchor: "end" },
  "arena-fonte-nova-salvador": { dx: 11, dy: 4, anchor: "start" },
  "mane-garrincha-brasilia": { dx: -12, dy: -4, anchor: "end" },
  "mineirao-belo-horizonte": { dx: 11, dy: -6, anchor: "start" },
  "maracana-rio-de-janeiro": { dx: 12, dy: 6, anchor: "start" },
  "arena-itaquera-sao-paulo": { dx: -12, dy: 12, anchor: "end" },
  "beira-rio-porto-alegre": { dx: 12, dy: 4, anchor: "start" },
};

const HOST_STATE_UFS = new Set(["CE", "PE", "BA", "DF", "MG", "RJ", "SP", "RS"]);

export function WwcBrazilMap() {
  const { lang, locale } = useLang();
  const ui = getWwcInteractiveCopy(lang);
  const [selectedSlug, setSelectedSlug] = useState<string>("maracana-rio-de-janeiro");

  const maxCap = Math.max(...WWC2027_STADIUMS.map((s) => s.capacity));
  const activeStadium =
    WWC2027_STADIUMS.find((s) => s.slug === selectedSlug) ?? WWC2027_STADIUMS[0];
  const activeCopy = getLocalizedStadiumCopy(activeStadium.slug, lang, {
    keyMatches: activeStadium.keyMatches,
    description: activeStadium.description,
    womensFootballNote: activeStadium.womensFootballNote,
    climateNote: activeStadium.climateNote,
  });
  const activeRegionLabel = getBrazilRegionLabel(activeStadium.regionId, lang);
  const capPct = Math.round((activeStadium.capacity / maxCap) * 100);

  return (
    <section
      aria-label={ui.mapTitle}
      className="mt-7 overflow-hidden rounded-lg border border-lineStrong bg-surface"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surfaceRaised px-5 py-3">
        <p className="font-heading text-xs font-extrabold uppercase tracking-[0.16em] text-ink">
          {ui.mapTitle}
        </p>
        <p className="text-xs text-faint">{ui.mapSubtitle}</p>
      </div>

      <div className="grid gap-0 lg:grid-cols-12">
        {/* Left: Authentic 27-State IBGE Cartographic SVG Map */}
        <div className="flex flex-col justify-between border-b border-line bg-surfaceRaised/40 p-4 lg:col-span-6 lg:border-b-0 lg:border-e">
          <div className="flex items-center justify-center">
            <svg
              viewBox={BRAZIL_MAP_VIEWBOX}
              role="img"
              aria-label={ui.mapTitle}
              className="h-auto w-full max-w-[390px]"
            >
              {/* All 27 official Brazilian states */}
              {BRAZIL_STATE_PATHS.map((st) => {
                const isNorth = st.region === "north";
                const isHostState = HOST_STATE_UFS.has(st.uf);
                const isSelectedState =
                  st.uf === activeStadium.state ||
                  (activeStadium.state === "DF" && st.uf === "GO");
                const fill = isSelectedState
                  ? "rgb(var(--color-accent) / 0.28)"
                  : isHostState
                    ? "rgb(var(--color-wwc-emerald) / 0.28)"
                    : isNorth
                      ? "rgb(var(--color-surface-subtle) / 0.42)"
                      : "rgb(var(--color-wwc-emerald) / 0.11)";
                const stroke = isSelectedState
                  ? "rgb(var(--color-accent) / 0.9)"
                  : isNorth
                    ? "rgb(var(--color-line) / 0.5)"
                    : "rgb(var(--color-line-strong) / 0.85)";
                return (
                  <path
                    key={st.uf}
                    d={st.d}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isSelectedState ? 1.5 : 0.8}
                    strokeLinejoin="round"
                  />
                );
              })}

              {/* Dashed flight corridor from Maracanã (Rio) to selected venue */}
              {activeStadium.slug !== "maracana-rio-de-janeiro" &&
              BRAZIL_HOST_PIN_COORDS[activeStadium.slug] ? (
                <line
                  x1={BRAZIL_HOST_PIN_COORDS["maracana-rio-de-janeiro"].x}
                  y1={BRAZIL_HOST_PIN_COORDS["maracana-rio-de-janeiro"].y}
                  x2={BRAZIL_HOST_PIN_COORDS[activeStadium.slug].x}
                  y2={BRAZIL_HOST_PIN_COORDS[activeStadium.slug].y}
                  stroke="rgb(var(--color-accent) / 0.65)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  className="pointer-events-none"
                />
              ) : null}

              {/* Interactive Host City Pins at exact GPS projection */}
              {WWC2027_STADIUMS.map((st) => {
                const pt = BRAZIL_HOST_PIN_COORDS[st.slug];
                if (!pt) return null;
                const isSelected = st.slug === activeStadium.slug;
                const layout = PIN_LABEL_LAYOUT[st.slug] ?? { dx: 10, dy: 4, anchor: "start" };
                const shortCity =
                  st.slug === "maracana-rio-de-janeiro"
                    ? "Rio"
                    : st.slug === "mineirao-belo-horizonte"
                      ? "Belo Horizonte"
                      : st.city;

                return (
                  <g
                    key={st.slug}
                    role="button"
                    tabIndex={0}
                    data-testid={`brazil-pin-${st.slug}`}
                    aria-label={`${st.city} (${st.state}) — ${st.name}`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedSlug(st.slug)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedSlug(st.slug);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    {/* Generous accessible hit target covering pin + label gap */}
                    <circle cx={pt.x} cy={pt.y} r={18} fill="transparent" />
                    {isSelected ? (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={12}
                        fill="rgb(var(--color-accent) / 0.22)"
                        stroke="rgb(var(--color-accent))"
                        strokeWidth="1.5"
                      />
                    ) : null}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 6 : 4.8}
                      fill={
                        isSelected
                          ? "rgb(var(--color-accent))"
                          : "rgb(var(--color-wwc-emerald))"
                      }
                      stroke="rgb(var(--color-canvas))"
                      strokeWidth="1.8"
                    />
                    <text
                      x={pt.x + layout.dx}
                      y={pt.y + layout.dy}
                      lang="pt-BR"
                      textAnchor={layout.anchor}
                      fill={isSelected ? "rgb(var(--color-ink))" : "rgb(var(--color-muted))"}
                      fontSize={isSelected ? "11.5" : "10"}
                      fontWeight={isSelected ? "800" : "700"}
                      className="select-none font-heading uppercase tracking-wide"
                    >
                      {shortCity}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Cartographic Legend: explicitly clarifies 4 host regions vs North (0) */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-t border-line pt-2.5 text-[11px] text-faint">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-2.5 w-2.5 rounded-sm border border-lineStrong"
                style={{ backgroundColor: "rgb(var(--color-wwc-emerald) / 0.35)" }}
                aria-hidden="true"
              />
              {ui.mapLegendHostRegion}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-2.5 w-2.5 rounded-sm border border-line"
                style={{ backgroundColor: "rgb(var(--color-surface-subtle) / 0.5)" }}
                aria-hidden="true"
              />
              {ui.mapLegendNorthZero}
            </span>
          </div>
        </div>

        {/* Right: Selected Stadium Photo + Facts + Quick City Selector */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            {/* Primary above-the-fold stadium photo (fetchPriority="high", no lazy) */}
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-line bg-surfaceRaised">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeStadium.image}
                alt={`${activeStadium.name}, ${activeStadium.city}`}
                width={800}
                height={450}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-2 end-2 rounded bg-canvas/85 px-2 py-0.5 text-[10px] font-medium text-muted backdrop-blur-sm">
                {ui.mapPhotoCredit} {activeStadium.imageCredit} ({activeStadium.imageLicense})
              </span>
            </div>

            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="wwc-emerald-text font-heading text-[11px] font-extrabold uppercase tracking-[0.16em]">
                    <span lang="pt-BR">{activeStadium.city}</span>, {activeStadium.state} · {activeRegionLabel}
                  </p>
                  <h2
                    data-testid="brazil-map-selected-stadium"
                    className="mt-1 font-heading text-2xl font-black uppercase leading-tight text-ink"
                  >
                    {activeStadium.name}
                  </h2>
                </div>
                <div className="shrink-0 text-end">
                  <p className="font-heading text-xl font-black leading-none text-ink tabular-nums">
                    {activeStadium.capacity.toLocaleString(locale)}
                  </p>
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-faint">
                    {ui.mapCapacityLabel}
                  </p>
                </div>
              </div>

              <div className="mt-3 h-1.5 overflow-hidden rounded-sm bg-surfaceSubtle" aria-hidden="true">
                <div className="wwc-progress-fill h-full" style={{ width: `${capPct}%` }} />
              </div>

              <dl className="mt-4 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
                <div className="rounded-md border border-line bg-surfaceRaised px-3 py-2">
                  <dt className="font-heading text-[10px] font-bold uppercase tracking-wider text-faint">
                    {ui.mapRoleLabel}
                  </dt>
                  <dd className="mt-0.5 font-semibold text-accentText">{activeCopy.keyMatches}</dd>
                </div>
                <div className="rounded-md border border-line bg-surfaceRaised px-3 py-2">
                  <dt className="font-heading text-[10px] font-bold uppercase tracking-wider text-faint">
                    {ui.mapClimateLabel}
                  </dt>
                  <dd className="mt-0.5 font-semibold text-ink">{activeCopy.climateNote}</dd>
                </div>
              </dl>

              <p className="mt-3.5 text-sm leading-[1.6] text-muted">{activeCopy.description}</p>
            </div>
          </div>

          {/* 8-City Quick Tabs */}
          <div className="border-t border-line bg-surfaceRaised/40 px-5 py-3.5">
            <p className="mb-2 font-heading text-[10px] font-bold uppercase tracking-wider text-faint">
              {ui.mapAllCitiesLabel}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {WWC2027_STADIUMS.map((st) => {
                const active = st.slug === activeStadium.slug;
                return (
                  <button
                    key={st.slug}
                    type="button"
                    onClick={() => setSelectedSlug(st.slug)}
                    className={`rounded border px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-wide transition ${
                      active
                        ? "border-accent bg-accent text-onAccent"
                        : "border-line bg-surface text-muted hover:border-lineStrong hover:text-ink"
                    }`}
                  >
                    <span lang="pt-BR">{st.city}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
