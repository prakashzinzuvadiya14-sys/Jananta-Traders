import { useEffect } from 'react';
import { Check, Plus, X } from 'lucide-react';
import { ChiliVariant } from '../data/chiliVariants';

interface VariantSpecModalProps {
  variant: ChiliVariant | null;
  isQueued: boolean;
  onClose: () => void;
  onToggleVariant: (id: string) => void;
}

export function VariantSpecModal({
  variant,
  isQueued,
  onClose,
  onToggleVariant,
}: VariantSpecModalProps) {
  useEffect(() => {
    if (!variant) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [variant, onClose]);

  if (!variant) return null;

  const specRows = [
    { label: 'HS Tariff Code', value: variant.hsCode },
    { label: 'Origin Region', value: variant.origin },
    { label: 'ASTA Color Value', value: variant.astaRange },
    { label: 'Pungency (Scoville)', value: variant.shuRange },
    { label: 'Moisture Content (Max)', value: `${variant.moistureMaxPct.toFixed(1)}% by weight` },
    { label: 'Total Ash (Max)', value: `${variant.totalAshMaxPct.toFixed(1)}%` },
    { label: 'Acid Insoluble Ash (Max)', value: `${variant.acidInsolubleAshMaxPct.toFixed(1)}%` },
    { label: 'Aflatoxin Compliance', value: variant.aflatoxinMaxPpb },
    { label: 'Sudan I–IV Dyes', value: 'Absent (Zero Tolerance)' },
    { label: 'Available Mesh Profiles', value: variant.meshOptions.join(' · ') },
    { label: 'Shelf Life', value: `${variant.shelfLifeMonths} months (cool, dry storage)` },
    {
      label: 'Indicative FOB Price',
      value: `$${variant.fobUsdPerKgMin.toFixed(2)} – $${variant.fobUsdPerKgMax.toFixed(2)} / kg`,
    },
  ];

  const handleToggleAndClose = () => {
    onToggleVariant(variant.id);
    if (!isQueued) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="spec-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[88vh] flex flex-col overflow-hidden bg-white rounded-xl border border-[#E5E5E2] shadow-2xl"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E5E5E2] flex items-start justify-between gap-4 bg-white shrink-0">
          <div>
            <p className="text-xs text-[#9F1D1D] font-medium">
              {variant.categoryLabel} · {variant.botanicalGrade}
            </p>
            <h3
              id="spec-modal-title"
              className="mt-1 font-display text-2xl font-semibold text-[#141413]"
            >
              {variant.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specifications modal"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#52524E] hover:text-[#141413] hover:bg-[#F3F3F0] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1">
          <p className="text-sm sm:text-base text-[#4A4A46] leading-relaxed">
            {variant.summary}
          </p>

          <div>
            <h4 className="text-sm font-semibold text-[#141413] mb-3">
              Laboratory &amp; Export Certificate of Analysis Parameters
            </h4>
            <dl className="divide-y divide-[#ECECE8] border-y border-[#ECECE8] text-sm">
              {specRows.map((row) => (
                <div
                  key={row.label}
                  className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                >
                  <dt className="text-[#5C5C57]">{row.label}</dt>
                  <dd className="font-mono text-xs sm:text-sm font-medium text-[#141413] tabular-nums sm:text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#141413] mb-2.5">
              Primary Industrial Applications
            </h4>
            <ul className="space-y-1.5 text-sm text-[#4A4A46]">
              {variant.industrialApplications.map((app) => (
                <li key={app} className="flex items-start gap-2">
                  <span className="text-[#9F1D1D] font-bold" aria-hidden="true">
                    –
                  </span>
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-[#F7F7F5] border-t border-[#E5E5E2] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-[#5C5C57]">
            SGS / NABL lab report &amp; 500g buyer sample available prior to shipment.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-[#141413] bg-white border border-[#DCDCD7] hover:bg-[#F3F3F0] rounded-md transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleToggleAndClose}
              className={`px-5 py-2.5 text-sm font-semibold rounded-md transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                isQueued
                  ? 'bg-[#141413] text-white hover:bg-[#2B2B28]'
                  : 'bg-[#9F1D1D] text-white hover:bg-[#7F1515]'
              }`}
            >
              {isQueued ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Remove from Quote</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Add to Quote</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
