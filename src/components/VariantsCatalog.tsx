import { useState } from 'react';
import { Check, Plus, SlidersHorizontal } from 'lucide-react';
import { ChiliVariant } from '../data/chiliVariants';
import {
  filterAndSortVariants,
  VariantFilter,
  VariantSort,
} from '../utils/exportCalculator';

interface VariantsCatalogProps {
  variants: ChiliVariant[];
  selectedVariantIds: string[];
  onToggleVariant: (id: string) => void;
  onInspectVariant: (variant: ChiliVariant) => void;
}

const FILTER_TABS: { id: VariantFilter; label: string }[] = [
  { id: 'all', label: 'All Variants' },
  { id: 'high-color', label: 'High Color' },
  { id: 'high-heat', label: 'High Heat' },
  { id: 'balanced', label: 'Balanced Blend' },
  { id: 'specialty', label: 'Specialty Mesh' },
];

const MESH_PRESETS = [
  { label: '8–12 Mesh', desc: 'Crushed flakes with calibrated seed ratio', spacing: 26, dotSize: 5.5 },
  { label: '20 Mesh', desc: 'Coarse granulated grind for rubs & oils', spacing: 18, dotSize: 3.6 },
  { label: '40 Mesh', desc: 'Standard industrial seasoning powder', spacing: 13, dotSize: 2.2 },
  { label: '80 Mesh', desc: 'Ultra-fine soluble dispersion powder', spacing: 9, dotSize: 1.3 },
];

function MeshSpecimenCardMedia() {
  const [meshIdx, setMeshIdx] = useState(0);
  const active = MESH_PRESETS[meshIdx];

  return (
    <div className="aspect-[4/3] w-full bg-[#1C1B19] text-[#F5F5F2] p-5 flex flex-col justify-between relative overflow-hidden">
      <div className="flex items-center justify-between gap-2 z-10">
        <span className="font-mono text-xs text-[#D4D4CE]">Sieve Aperture Spec</span>
        <span className="font-mono text-xs text-white font-medium tabular-nums">
          {active.label}
        </span>
      </div>

      {/* Custom SVG Sieve Mesh Grid + Particle Density */}
      <div className="my-2 flex-1 flex items-center justify-center">
        <svg
          viewBox="0 0 240 110"
          className="w-full h-full max-h-[115px]"
          role="img"
          aria-label={`Illustration of ${active.label} chili particle grind profile`}
        >
          <defs>
            <pattern
              id={`mesh-grid-${meshIdx}`}
              width={active.spacing}
              height={active.spacing}
              patternUnits="userSpaceOnUse"
            >
              <path
                d={`M ${active.spacing} 0 L 0 0 0 ${active.spacing}`}
                fill="none"
                stroke="#3A3834"
                strokeWidth="0.9"
              />
              <circle
                cx={active.spacing * 0.52}
                cy={active.spacing * 0.48}
                r={active.dotSize}
                fill="#B8291E"
                opacity="0.92"
              />
              {meshIdx === 0 && (
                <circle
                  cx={active.spacing * 0.28}
                  cy={active.spacing * 0.72}
                  r="1.9"
                  fill="#E4B96E"
                  opacity="0.85"
                />
              )}
            </pattern>
          </defs>
          <rect
            x="4"
            y="4"
            width="232"
            height="102"
            rx="6"
            fill={`url(#mesh-grid-${meshIdx})`}
            stroke="#44423D"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="z-10">
        <p className="text-xs text-[#D4D4CE] mb-2.5 truncate">{active.desc}</p>
        <div
          className="grid grid-cols-4 gap-1 bg-[#292825] p-1 rounded-md"
          role="group"
          aria-label="Preview custom mesh grades"
        >
          {MESH_PRESETS.map((preset, idx) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setMeshIdx(idx)}
              className={`py-1.5 px-1 text-[11px] font-mono rounded transition-colors cursor-pointer whitespace-nowrap truncate ${
                idx === meshIdx
                  ? 'bg-[#9F1D1D] text-white font-medium'
                  : 'text-[#C6C6C0] hover:text-white'
              }`}
            >
              {preset.label.replace(' Mesh', 'M')}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function VariantCardImage({ variant }: { variant: ChiliVariant }) {
  const [failed, setFailed] = useState(false);

  if (!variant.imagePath) {
    return <MeshSpecimenCardMedia />;
  }

  return (
    <div className="aspect-[4/3] w-full bg-[#EFEFED] overflow-hidden relative">
      {!failed ? (
        <img
          src={variant.imagePath}
          alt={variant.imageAlt || variant.name}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white"
          style={{
            background: `linear-gradient(135deg, ${variant.colorHex} 0%, #261414 100%)`,
          }}
        >
          <span className="font-display text-xl font-semibold">{variant.name}</span>
          <span className="mt-1 font-mono text-xs opacity-85">{variant.astaRange}</span>
        </div>
      )}
    </div>
  );
}

export function VariantsCatalog({
  variants,
  selectedVariantIds,
  onToggleVariant,
  onInspectVariant,
}: VariantsCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<VariantFilter>('all');
  const [sortBy, setSortBy] = useState<VariantSort>('featured');

  const visibleVariants = filterAndSortVariants(variants, activeFilter, sortBy);

  return (
    <section id="variants" className="scroll-mt-20 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5E5E2]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#9F1D1D] mb-2">
              Export Product Portfolio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] [text-wrap:balance]">
              Six single-origin chili grades calibrated for global food production.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#52524E] max-w-md leading-relaxed">
            Filter by color or pungency profile, inspect batch COA specifications, and queue
            variants directly into your export quote inquiry.
          </p>
        </div>

        {/* Interactive Filter & Sort Controls */}
        <div className="mt-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F0F0EC] rounded-lg w-fit"
            role="group"
            aria-label="Filter chili variants by profile"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#9F1D1D] ${
                    isActive
                      ? 'bg-white text-[#141413] shadow-xs'
                      : 'text-[#52524E] hover:text-[#141413]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <SlidersHorizontal className="w-4 h-4 text-[#5C5C57]" aria-hidden="true" />
            <label htmlFor="variant-sort" className="text-sm text-[#5C5C57] whitespace-nowrap">
              Sort by
            </label>
            <select
              id="variant-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as VariantSort)}
              className="px-3 py-2 text-sm font-medium text-[#141413] bg-white border border-[#DCDCD7] rounded-md focus-visible:outline-2 focus-visible:outline-[#9F1D1D] cursor-pointer"
            >
              <option value="featured">Export Standard Order</option>
              <option value="asta-desc">Highest Color (ASTA)</option>
              <option value="shu-desc">Highest Heat (SHU)</option>
              <option value="shu-asc">Mildest Heat First</option>
            </select>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div
          data-testid="variants-grid"
          className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {visibleVariants.map((variant) => {
            const isQueued = selectedVariantIds.includes(variant.id);
            return (
              <article
                key={variant.id}
                className="group bg-white border border-[#E5E5E2] rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-[#C8C8C0]"
              >
                <div>
                  <VariantCardImage variant={variant} />

                  <div className="p-6">
                    {/* Clean Unboxed Metadata */}
                    <p className="text-xs text-[#5C5C57] flex items-center flex-wrap gap-x-1.5 gap-y-0.5">
                      <span className="font-medium text-[#9F1D1D]">{variant.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{variant.origin}</span>
                    </p>

                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#141413]">
                      {variant.name}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#52524E] leading-relaxed">
                      {variant.summary}
                    </p>

                    {/* Structured Tabular Spec Readout */}
                    <dl className="mt-5 pt-4 border-t border-[#ECECE8] grid grid-cols-2 gap-y-3 gap-x-4 text-xs">
                      <div>
                        <dt className="text-[#6E6E68]">Color Value</dt>
                        <dd className="mt-0.5 font-mono font-medium text-[#141413] tabular-nums">
                          {variant.astaRange}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#6E6E68]">Heat Index</dt>
                        <dd className="mt-0.5 font-mono font-medium text-[#141413] tabular-nums">
                          {variant.shuRange}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#6E6E68]">Moisture Max</dt>
                        <dd className="mt-0.5 font-mono font-medium text-[#141413] tabular-nums">
                          {variant.moistureMaxPct.toFixed(1)}%
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#6E6E68]">Indicative FOB</dt>
                        <dd className="mt-0.5 font-mono font-medium text-[#141413] tabular-nums">
                          ${variant.fobUsdPerKgMin.toFixed(2)}–${variant.fobUsdPerKgMax.toFixed(2)}/kg
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-1 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onInspectVariant(variant)}
                    className="flex-1 py-2.5 px-3 text-sm font-medium text-[#141413] bg-[#F5F5F2] hover:bg-[#EAEAE5] rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9F1D1D]"
                  >
                    Inspect Specs
                  </button>
                  <button
                    type="button"
                    aria-pressed={isQueued}
                    onClick={() => onToggleVariant(variant.id)}
                    className={`flex-1 py-2.5 px-3 text-sm font-semibold rounded-md transition-colors duration-150 inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9F1D1D] ${
                      isQueued
                        ? 'bg-[#141413] text-white hover:bg-[#2B2B28]'
                        : 'bg-[#9F1D1D] text-white hover:bg-[#7F1515]'
                    }`}
                  >
                    {isQueued ? (
                      <>
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>In Quote</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Add to Quote</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
