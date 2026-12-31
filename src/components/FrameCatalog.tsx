"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  frames,
  frameBrands,
  bridgeFitFor,
  type Frame,
  type Material,
  type FrameShape,
  type FaceFit,
  type FrameType,
  type BridgeFit,
} from "@/data/optometry";
import FrameModel from "@/components/scenes/FrameModel";
import Photo from "@/components/Photo";

const typeLabels: Record<FrameType, string> = { optical: "Eyeglasses", sun: "Sunglasses" };
const shapeLabels: Record<FrameShape, string> = {
  round: "Round",
  square: "Square",
  rectangle: "Rectangle",
  aviator: "Aviator",
  "cat-eye": "Cat-eye",
  oval: "Oval",
};
const materialLabels: Record<Material, string> = {
  acetate: "Acetate",
  titanium: "Titanium",
  "stainless-steel": "Steel",
  mixed: "Mixed",
};
const bridgeLabels: Record<BridgeFit, string> = {
  narrow: "Narrow, up to 17 mm",
  standard: "Standard, 18 to 20",
  wide: "Wide, 21 and up",
};
const faceFitLabels: Record<FaceFit, string> = {
  small: "Small",
  medium: "Medium",
  large: "Large",
  "extra-large": "XL",
};

type FilterKey = "type" | "shape" | "material" | "bridge" | "faceFit";
type Filters = Record<FilterKey, string>;

const filterGroups: { key: FilterKey; label: string; options: Record<string, string>; value: (f: Frame) => string }[] = [
  { key: "type", label: "Type", options: typeLabels, value: (f) => f.type },
  { key: "shape", label: "Shape", options: shapeLabels, value: (f) => f.shape },
  { key: "material", label: "Material", options: materialLabels, value: (f) => f.material },
  { key: "bridge", label: "Bridge", options: bridgeLabels, value: (f) => bridgeFitFor(f.bridgeWidth) },
  { key: "faceFit", label: "Face size", options: faceFitLabels, value: (f) => f.faceFit },
];

const sortOptions = {
  featured: "Featured",
  "price-asc": "Price, low to high",
  "price-desc": "Price, high to low",
  name: "Name",
} as const;
type SortKey = keyof typeof sortOptions;

const EMPTY_FILTERS: Filters = { type: "all", shape: "all", material: "all", bridge: "all", faceFit: "all" };
const PAGE_SIZE = 8;

/** Compares a frame with the three numbers printed inside the visitor's own glasses. */
function compare(frame: Frame, own: { eye: string; bridge: string }) {
  const eye = Number(own.eye);
  const bridge = Number(own.bridge);
  if (!(eye >= 38 && eye <= 64) || !(bridge >= 12 && bridge <= 26)) return null;
  const width = frame.eyeSize * 2 + frame.bridgeWidth - (eye * 2 + bridge);
  const gap = frame.bridgeWidth - bridge;
  const across =
    Math.abs(width) <= 2 ? "About the same width as yours." : `${Math.abs(width)} mm ${width > 0 ? "wider" : "narrower"} than yours.`;
  const nose =
    Math.abs(gap) <= 1
      ? "It should sit on your nose the same way."
      : gap > 0
        ? `The bridge is ${gap} mm wider, so it may sit lower on your nose.`
        : `The bridge is ${-gap} mm narrower, so it may sit higher on your nose.`;
  return `${across} ${nose}`;
}

function SizeModal({ frame, onClose }: { frame: Frame; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [turn, setTurn] = useState(-32);
  const [own, setOwn] = useState({ eye: "", bridge: "" });
  const verdict = compare(frame, own);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
      aria-labelledby="size-title"
      className="m-auto w-full max-w-xl max-h-[94dvh] overflow-y-auto bg-cv-surface text-cv-ink p-0 backdrop:bg-cv-ink/70"
    >
      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h3 id="size-title" className="font-display text-2xl font-light">
              {frame.name} by {frame.brand}
            </h3>
            <p className="text-base text-cv-ink-muted">{frame.color}, ${frame.price}</p>
          </div>
          <button type="button" onClick={() => ref.current?.close()} className="cursor-pointer min-h-11 px-3 -mr-3 text-base underline underline-offset-4">
            Close
          </button>
        </div>
        <FrameModel frame={frame} turn={turn} />
        <label className="mt-4 flex items-center gap-4 text-base">
          Turn
          <input type="range" min={-85} max={85} value={turn} onChange={(e) => setTurn(Number(e.target.value))} className="flex-1 h-11 accent-cv-teal cursor-pointer" />
        </label>
        <p className="text-base text-cv-ink-muted">
          Drawn from its real sizes: <span className="font-mono text-cv-ink">{frame.dimensions}</span>. That is {frame.eyeSize} mm
          lenses, a {frame.bridgeWidth} mm bridge and {frame.templeLength} mm arms.
        </p>

        <fieldset className="mt-6 pt-5 border-t border-cv-border">
          <legend className="sr-only">Compare with your glasses</legend>
          <p className="text-base font-semibold">Will it fit like your glasses?</p>
          <p className="text-base text-cv-ink-muted">Look inside the arm of your pair for two numbers, such as 50 and 20.</p>
          <div className="mt-3 flex flex-wrap gap-4">
            <label className="text-base">
              Lens width
              <input inputMode="numeric" maxLength={2} value={own.eye} onChange={(e) => setOwn((o) => ({ ...o, eye: e.target.value }))} className="mt-1 block w-28 h-12 border border-cv-ink-muted px-3 font-mono" />
            </label>
            <label className="text-base">
              Bridge
              <input inputMode="numeric" maxLength={2} value={own.bridge} onChange={(e) => setOwn((o) => ({ ...o, bridge: e.target.value }))} className="mt-1 block w-28 h-12 border border-cv-ink-muted px-3 font-mono" />
            </label>
          </div>
          <p role="status" className="mt-3 text-base min-h-6">{verdict}</p>
        </fieldset>
        <Link href="/#book" onClick={() => ref.current?.close()} className="cv-btn mt-5">
          Book an exam and try it on
        </Link>
      </div>
    </dialog>
  );
}

function FrameCard({ frame, onTryOn }: { frame: Frame; onTryOn: () => void }) {
  return (
    <li className="bg-cv-surface group relative flex flex-col">
      <div className="relative aspect-4/3 overflow-hidden bg-cv-bg">
        <Photo
          src={frame.image}
          widths={[480, 800]}
          aspect={[4, 3]}
          alt={`${frame.brand} ${frame.name} ${shapeLabels[frame.shape].toLowerCase()} ${frame.type === "sun" ? "sunglasses" : "eyeglasses"} in ${frame.color}`}
          sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {frame.type === "sun" && (
          <span className="absolute top-2 left-2 bg-cv-surface/95 text-cv-ink text-sm px-2 py-1">
            Sun
          </span>
        )}
        {!frame.inStock && (
          <span className="absolute top-2 right-2 bg-cv-ink/85 text-white text-sm px-2 py-1">
            Sold out
          </span>
        )}
      </div>

      <div className="p-3.5 sm:p-5 flex flex-col flex-1">
        <p className="text-sm text-cv-teal font-medium mb-1 truncate">{frame.brand}</p>
        <div className="flex items-center gap-1.5 mb-1">
          <h3 className="text-sm sm:text-base font-semibold text-cv-ink leading-tight">{frame.name}</h3>
          <span
            className="inline-block w-2.5 h-2.5 rounded-full shrink-0 border border-black/15"
            style={{ backgroundColor: frame.colorHex }}
            aria-hidden="true"
          />
        </div>
        <p className="text-sm text-cv-ink-muted leading-snug mb-2">{frame.color}</p>

        <div className="flex items-center gap-1.5 flex-wrap mb-3 text-sm text-cv-ink-muted">
          <span className="font-mono bg-cv-bg px-1.5 py-0.5 text-cv-ink" title="Eye size ▢ bridge, then arm length (mm)">
            {frame.dimensions}
          </span>
          <span className="whitespace-nowrap">
            {shapeLabels[frame.shape]}, {materialLabels[frame.material]}
          </span>
        </div>

        <div className="mt-auto pt-3 border-t border-cv-border">
          <div className="flex items-center justify-between mb-3">
            <span className="text-base font-bold text-cv-ink">${frame.price}</span>
            {frame.inStock ? (
              <span className="flex items-center gap-1.5 text-sm text-emerald-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" aria-hidden="true" />
                In stock
              </span>
            ) : (
              <span className="text-sm text-cv-ink-muted">Back soon</span>
            )}
          </div>
          {frame.inStock ? (
            <button
              type="button"
              onClick={onTryOn}
              className="cursor-pointer w-full min-h-11 text-base text-cv-teal border border-cv-teal hover:bg-cv-teal hover:text-white"
              aria-label={`See size in 3D: ${frame.name} by ${frame.brand}`}
            >
              See size in 3D
            </button>
          ) : (
            <a
              href={`mailto:hello@clearvision.example?subject=${encodeURIComponent(`Restock: ${frame.brand} ${frame.name} (${frame.color})`)}`}
              className="flex items-center justify-center w-full min-h-11 text-sm text-cv-ink-muted border border-cv-border hover:border-cv-ink hover:text-cv-ink transition-colors"
              aria-label={`Email us when ${frame.brand} ${frame.name} is back in stock`}
            >
              Email me when it&apos;s back
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

export default function FrameCatalog() {
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [sort, setSort] = useState<SortKey>("featured");
  const [tryOnFrame, setTryOnFrame] = useState<Frame | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const closeTryOn = useCallback(() => setTryOnFrame(null), []);

  const filtered = useMemo(() => {
    const list = frames.filter((f) =>
      filterGroups.every((g) => filters[g.key] === "all" || g.value(f) === filters[g.key])
    );
    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sort === "name") return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [filters, sort]);

  // Only show options that exist in the catalog, with live result counts.
  const groupOptions = useMemo(
    () =>
      filterGroups.map((g) => ({
        ...g,
        entries: Object.entries(g.options)
          .map(([value, label]) => ({
            value,
            label,
            count: frames.filter(
              (f) =>
                g.value(f) === value &&
                filterGroups.every((o) => o.key === g.key || filters[o.key] === "all" || o.value(f) === filters[o.key])
            ).length,
          }))
          .filter((e) => frames.some((f) => g.value(f) === e.value)),
      })),
    [filters]
  );

  const activeFilters = filterGroups.filter((g) => filters[g.key] !== "all");

  function clearFilters() {
    setFilters(EMPTY_FILTERS);
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <>
      <section id="frames" className="py-16 lg:py-24 bg-cv-bg" aria-labelledby="frames-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-8 max-w-2xl" id="brands">
            <h2 id="frames-heading" className="font-display text-4xl lg:text-5xl font-light tracking-tight text-cv-ink">
              {frames.length} frames to try on
            </h2>
            <p className="text-base text-cv-ink-muted mt-4 leading-relaxed">
              From {frameBrands.length} makers, starting at ${Math.min(...frames.map((f) => f.price))}. Open any pair to turn it
              around and compare its size with the glasses you wear now.
            </p>
          </div>

          <div className="mb-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3" role="group" aria-label="Filter and sort frames">
            {groupOptions.map((g) => (
              <label key={g.key} className="text-sm text-cv-ink-muted">
                {g.label}
                <select
                  value={filters[g.key]}
                  onChange={(e) => {
                    const value = e.target.value;
                    setFilters((f) => ({ ...f, [g.key]: value }));
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="cursor-pointer mt-1 block w-full h-12 border border-cv-ink-muted bg-cv-surface px-2 text-base text-cv-ink"
                >
                  <option value="all">Any</option>
                  {g.entries.map((e) => (
                    <option key={e.value} value={e.value} disabled={e.count === 0}>
                      {e.label} ({e.count})
                    </option>
                  ))}
                </select>
              </label>
            ))}
            <label className="text-sm text-cv-ink-muted">
              Sort by
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="cursor-pointer mt-1 block w-full h-12 border border-cv-ink-muted bg-cv-surface px-2 text-base text-cv-ink"
              >
                {Object.entries(sortOptions).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="mb-4 flex min-h-11 items-center gap-5 text-base">
            <p aria-live="polite">{filtered.length === 1 ? "1 frame" : `${filtered.length} frames`}</p>
            {activeFilters.length > 0 && (
              <button type="button" onClick={clearFilters} className="cursor-pointer min-h-11 text-cv-teal underline underline-offset-4">
                Clear filters
              </button>
            )}
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20 border border-cv-border bg-cv-surface">
              <p className="text-cv-ink-muted text-sm mb-4">No frames match this combination.</p>
              <button
                type="button"
                onClick={clearFilters}
                className="cursor-pointer text-sm text-cv-teal border border-cv-teal px-6 h-11 hover:bg-cv-teal hover:text-white transition-colors"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-cv-border border border-cv-border">
                {filtered.slice(0, visibleCount).map((frame) => (
                  <FrameCard key={frame.id} frame={frame} onTryOn={() => setTryOnFrame(frame)} />
                ))}
              </ul>

              {filtered.length > PAGE_SIZE && (
                <div className="flex flex-col items-center gap-3 mt-10">
                  <p className="font-mono text-sm text-cv-ink-muted">
                    Showing {Math.min(visibleCount, filtered.length)} of {filtered.length}
                  </p>
                  <div className="flex gap-3">
                    {visibleCount < filtered.length && (
                      <button
                        type="button"
                        onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                        className="cursor-pointer text-sm px-8 h-12 border border-cv-teal text-cv-teal hover:bg-cv-teal hover:text-white transition-colors "
                      >
                        Show more
                      </button>
                    )}
                    {visibleCount > PAGE_SIZE && (
                      <button
                        type="button"
                        onClick={() => {
                          setVisibleCount(PAGE_SIZE);
                          document.getElementById("frames")?.scrollIntoView();
                        }}
                        className="cursor-pointer text-sm px-8 h-12 border border-cv-border text-cv-ink-muted hover:border-cv-ink hover:text-cv-ink transition-colors "
                      >
                        Show fewer
                      </button>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {tryOnFrame && <SizeModal frame={tryOnFrame} onClose={closeTryOn} />}
    </>
  );
}
