import { ArrowRight } from 'lucide-react';
import {
  ChiliVariant,
  PACKAGING_OPTIONS,
} from '../data/chiliVariants';

interface SpecMatrixAndPackagingProps {
  variants: ChiliVariant[];
  selectedVariantIds: string[];
  onInspectVariant: (variant: ChiliVariant) => void;
  onSelectPackagingForQuote: (packagingId: string) => void;
}

export function SpecMatrixAndPackaging({
  variants,
  selectedVariantIds,
  onInspectVariant,
  onSelectPackagingForQuote,
}: SpecMatrixAndPackagingProps) {
  return (
    <section
      id="specifications"
      className="scroll-mt-20 py-16 lg:py-24 bg-[#F3F3F0] border-b border-[#E5E5E2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Part 1: Side-by-Side Specification Matrix */}
        <div>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#9F1D1D] mb-2">
              Technical Comparison
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] [text-wrap:balance]">
              Laboratory grades and indicative FOB benchmarks.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#52524E] leading-relaxed">
              Every lot is verified by ASTA color spectroscopy and HPLC capsaicin testing
              prior to container stuffing for Dubai and Abu Dhabi discharge.
            </p>
          </div>

          <div className="mt-8 bg-white border border-[#E5E5E2] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="border-b border-[#E5E5E2] bg-[#FAFAFA] text-xs font-semibold text-[#5C5C57]">
                    <th className="py-3.5 px-5">Variant Grade</th>
                    <th className="py-3.5 px-4">Origin</th>
                    <th className="py-3.5 px-4">Color (ASTA)</th>
                    <th className="py-3.5 px-4">Heat (SHU)</th>
                    <th className="py-3.5 px-4">Max Moisture</th>
                    <th className="py-3.5 px-4">FOB Range (USD/kg)</th>
                    <th className="py-3.5 px-5 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECECE8] text-sm">
                  {variants.map((item) => {
                    const isQueued = selectedVariantIds.includes(item.id);
                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-[#FAFAFA] transition-colors duration-100"
                      >
                        <td className="py-4 px-5">
                          <div className="font-semibold text-[#141413]">{item.name}</div>
                          <div className="text-xs text-[#6E6E68] font-mono">
                            HS {item.hsCode}
                            {isQueued ? ' · Queued in quote' : ''}
                          </div>
                        </td>
                        <td className="py-4 px-4 text-[#4A4A46]">{item.origin}</td>
                        <td className="py-4 px-4 font-mono text-xs sm:text-sm font-medium text-[#141413] tabular-nums">
                          {item.astaRange}
                        </td>
                        <td className="py-4 px-4 font-mono text-xs sm:text-sm text-[#141413] tabular-nums">
                          {item.shuRange}
                        </td>
                        <td className="py-4 px-4 font-mono text-xs sm:text-sm text-[#4A4A46] tabular-nums">
                          {item.moistureMaxPct.toFixed(1)}%
                        </td>
                        <td className="py-4 px-4 font-mono text-xs sm:text-sm font-medium text-[#141413] tabular-nums">
                          ${item.fobUsdPerKgMin.toFixed(2)} – ${item.fobUsdPerKgMax.toFixed(2)}
                        </td>
                        <td className="py-4 px-5 text-right">
                          <button
                            type="button"
                            onClick={() => onInspectVariant(item)}
                            className="text-xs sm:text-sm font-semibold text-[#9F1D1D] hover:text-[#7F1515] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                          >
                            View COA
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Part 2: UAE Export Packaging & Bilingual Labeling Formats (Replaces Calculator) */}
        <div id="packaging" className="scroll-mt-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#9F1D1D] mb-2">
                UAE Packaging &amp; Private Label
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">
                Moisture-locked bulk bags and Arabic–English retail cartons.
              </h3>
            </div>
            <p className="text-sm text-[#52524E] max-w-md leading-relaxed">
              Engineered for Gulf port humidity and UAE retail compliance. Choose a format to
              attach it directly to your export quote inquiry.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PACKAGING_OPTIONS.map((pkg, idx) => (
              <div
                key={pkg.id}
                className="bg-white border border-[#E5E5E2] rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <p className="font-mono text-xs text-[#6E6E68]">
                    0{idx + 1}. · {pkg.unitWeightKg} kg unit
                  </p>
                  <h4 className="mt-2 font-display text-lg font-semibold text-[#141413] leading-snug">
                    {pkg.label}
                  </h4>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#52524E] leading-relaxed">
                    {pkg.material}
                  </p>
                  <p className="mt-3 pt-3 border-t border-[#ECECE8] text-xs font-medium text-[#141413] leading-snug">
                    {pkg.uaeUseCase}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackagingForQuote(pkg.id)}
                  className="inline-flex items-center justify-between gap-2 w-full px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#141413] bg-[#F5F5F2] hover:bg-[#9F1D1D] hover:text-white rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Request This Format</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
