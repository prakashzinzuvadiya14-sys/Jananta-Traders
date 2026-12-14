import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Trash2 } from 'lucide-react';
import {
  ChiliVariant,
  Incoterm,
  PACKAGING_OPTIONS,
} from '../data/chiliVariants';
import {
  createInquiryReference,
  InquiryFormInput,
  SubmittedInquiry,
  validateInquiryForm,
} from '../utils/exportCalculator';

interface ExportQuoteSectionProps {
  variants: ChiliVariant[];
  selectedVariantIds: string[];
  onToggleVariant: (id: string) => void;
  packagingPrefill: {
    version: number;
    packagingId?: string;
  };
  submittedInquiries: SubmittedInquiry[];
  onInquirySubmitted: (inquiry: SubmittedInquiry) => void;
  onClearInquiries: () => void;
}

const INITIAL_FORM_STATE: Omit<InquiryFormInput, 'selectedVariantIds'> = {
  fullName: '',
  companyName: '',
  email: '',
  destination: 'Jebel Ali Port, Dubai, UAE',
  inquiryType: 'bulk-export',
  packagingId: PACKAGING_OPTIONS[0].id,
  volumeKg: '14000',
  incoterm: 'CIF',
  bilingualArabicLabel: true,
  notes: '',
};

export function ExportQuoteSection({
  variants,
  selectedVariantIds,
  onToggleVariant,
  packagingPrefill,
  submittedInquiries,
  onInquirySubmitted,
  onClearInquiries,
}: ExportQuoteSectionProps) {
  const [formState, setFormState] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormInput, string>>>({});
  const [lastSubmitted, setLastSubmitted] = useState<SubmittedInquiry | null>(null);

  useEffect(() => {
    if (packagingPrefill.version === 0 || !packagingPrefill.packagingId) return;
    setFormState((prev) => ({
      ...prev,
      packagingId: packagingPrefill.packagingId!,
      inquiryType:
        packagingPrefill.packagingId === 'private-label'
          ? 'private-label'
          : 'bulk-export',
    }));
    setLastSubmitted(null);
  }, [packagingPrefill]);

  const updateField = <K extends keyof typeof formState>(
    key: K,
    value: (typeof formState)[K]
  ) => {
    setFormState((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const payload: InquiryFormInput = {
      ...formState,
      selectedVariantIds,
    };

    const validation = validateInquiryForm(payload);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const submitted: SubmittedInquiry = {
      ...payload,
      referenceId: createInquiryReference(submittedInquiries.length),
      submittedAt: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };

    setErrors({});
    setLastSubmitted(submitted);
    onInquirySubmitted(submitted);
  };

  const handleStartNew = () => {
    setLastSubmitted(null);
    setFormState(INITIAL_FORM_STATE);
    setErrors({});
  };

  const getVariantName = (id: string) =>
    variants.find((v) => v.id === id)?.name ?? id;

  const getPackagingLabel = (id: string) =>
    PACKAGING_OPTIONS.find((p) => p.id === id)?.label ?? id;

  return (
    <section id="quote" className="scroll-mt-20 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left UAE Trade Desk Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#9F1D1D] mb-2">
                UAE &amp; GCC Export Desk
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] [text-wrap:balance]">
                Request CIF Jebel Ali pricing or 500g lab samples.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#52524E] leading-relaxed">
                Our dedicated UAE trade desk quotes same-day CIF Jebel Ali, Khalifa Port, and
                Port Khalid rates in USD or AED, accompanied by SGS COA and Halal certificates.
              </p>
            </div>

            <dl className="divide-y divide-[#E5E5E2] border-y border-[#E5E5E2] text-sm">
              <div className="py-4">
                <dt className="text-xs text-[#6E6E68]">Export Processing &amp; Pan-India Sourcing</dt>
                <dd className="mt-1 font-medium text-[#141413]">
                  Jananta Traders · GIDC Spice Zone, Unjha, Gujarat 384170, India
                </dd>
                <dd className="text-xs text-[#5C5C57] mt-0.5">
                  Procurement Desks: Guntur (AP) · Byadgi (KA) · Khammam (TS)
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs text-[#6E6E68]">Dedicated UAE Buyer Desk</dt>
                <dd className="mt-1 font-mono text-sm text-[#141413]">
                  uae.exports@janantatraders.com
                </dd>
                <dd className="mt-0.5 font-mono text-xs text-[#5C5C57] tabular-nums">
                  +91 2767 254 810 · Sun–Fri, 08:30–18:30 GST (Dubai Time)
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs text-[#6E6E68]">UAE Payment &amp; Banking Terms</dt>
                <dd className="mt-1 text-[#141413]">
                  Irrevocable L/C at Sight (UAE Banks) · 30% T/T Advance / 70% against B/L copy · USD or AED invoicing
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs text-[#6E6E68]">48-Hour Dubai &amp; Abu Dhabi Sample Air-Courier</dt>
                <dd className="mt-1 text-[#141413]">
                  500g lab-tested pouches with NABL report ship via Aramex / DHL Express directly to your UAE office or warehouse.
                </dd>
              </div>
            </dl>

            {/* Persisted Recent Inquiries List */}
            {submittedInquiries.length > 0 && (
              <div
                data-testid="recent-inquiries"
                className="bg-[#F3F3F0] border border-[#E5E5E2] rounded-xl p-5"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="font-display text-base font-semibold text-[#141413]">
                    Your Recent UAE Inquiries ({submittedInquiries.length})
                  </h3>
                  <button
                    type="button"
                    onClick={onClearInquiries}
                    aria-label="Clear saved trade inquiries"
                    className="inline-flex items-center gap-1 text-xs text-[#5C5C57] hover:text-[#9F1D1D] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                </div>
                <ul className="space-y-3">
                  {submittedInquiries.slice(0, 3).map((item) => (
                    <li
                      key={item.referenceId}
                      className="bg-white border border-[#E5E5E2] rounded-lg p-3.5 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-semibold text-[#9F1D1D]">
                          {item.referenceId}
                        </span>
                        <span className="text-[#6E6E68]">{item.submittedAt}</span>
                      </div>
                      <div className="font-medium text-[#141413]">
                        {item.companyName} · {item.destination}
                      </div>
                      <div className="text-[#52524E]">
                        {item.selectedVariantIds.map(getVariantName).join(', ')}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right UAE Inquiry Form / Confirmation */}
          <div className="lg:col-span-7 bg-white border border-[#E5E5E2] rounded-xl p-6 sm:p-8 lg:p-10">
            {lastSubmitted ? (
              <div data-testid="inquiry-confirmation" className="space-y-6 py-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#1E6B3A] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-mono font-medium text-[#1E6B3A]">
                      UAE Export Inquiry Logged · Ref {lastSubmitted.referenceId}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-[#141413]">
                      Quote request received by Jananta Traders.
                    </h3>
                    <p className="mt-2 text-sm text-[#52524E] leading-relaxed">
                      We have logged your specifications for {lastSubmitted.companyName}. Our
                      UAE trade desk will send CIF pricing, Halal &amp; SGS COA sheets to{' '}
                      <span className="font-medium text-[#141413]">{lastSubmitted.email}</span>.
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-[#ECECE8] border-y border-[#ECECE8] text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#5C5C57]">Reference Number</dt>
                    <dd className="font-mono font-semibold text-[#141413]">
                      {lastSubmitted.referenceId}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#5C5C57]">Selected Variants</dt>
                    <dd className="text-right font-medium text-[#141413]">
                      {lastSubmitted.selectedVariantIds.map(getVariantName).join(', ')}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#5C5C57]">UAE Destination</dt>
                    <dd className="font-medium text-[#141413]">{lastSubmitted.destination}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#5C5C57]">Order Format</dt>
                    <dd className="text-right text-[#141413]">
                      {lastSubmitted.inquiryType === 'lab-sample'
                        ? '500g Lab Evaluation Samples (Air Courier)'
                        : `${Number(lastSubmitted.volumeKg).toLocaleString('en-US')} kg · ${getPackagingLabel(lastSubmitted.packagingId)} (${lastSubmitted.incoterm})`}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#5C5C57]">Labeling</dt>
                    <dd className="font-medium text-[#141413]">
                      {lastSubmitted.bilingualArabicLabel
                        ? 'English & Arabic (ESMA Compliant)'
                        : 'English Standard Export Stencil'}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleStartNew}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#141413] hover:bg-[#2B2B28] rounded-md transition-colors cursor-pointer"
                >
                  Submit Another UAE Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <span className="block text-sm font-medium text-[#141413] mb-2">
                    Inquiry Purpose
                  </span>
                  <div
                    className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1 bg-[#F0F0EC] rounded-lg"
                    role="group"
                    aria-label="Select inquiry purpose"
                  >
                    {[
                      { id: 'bulk-export', label: 'UAE Container / LCL' },
                      { id: 'lab-sample', label: '500g Dubai Sample' },
                      { id: 'private-label', label: 'EN/AR Private Label' },
                    ].map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        aria-pressed={formState.inquiryType === mode.id}
                        onClick={() =>
                          updateField(
                            'inquiryType',
                            mode.id as InquiryFormInput['inquiryType']
                          )
                        }
                        className={`py-2 px-3 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          formState.inquiryType === mode.id
                            ? 'bg-white text-[#141413] shadow-xs'
                            : 'text-[#52524E] hover:text-[#141413]'
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Variant Multi-Selector */}
                <div>
                  <span className="block text-sm font-medium text-[#141413] mb-2">
                    Chili Powder Variants ({selectedVariantIds.length} selected)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {variants.map((variant) => {
                      const active = selectedVariantIds.includes(variant.id);
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            onToggleVariant(variant.id);
                            if (errors.selectedVariantIds) {
                              setErrors((prev) => {
                                const next = { ...prev };
                                delete next.selectedVariantIds;
                                return next;
                              });
                            }
                          }}
                          className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#9F1D1D] text-white border-[#9F1D1D]'
                              : 'bg-[#FAFAFA] text-[#141413] border-[#DCDCD7] hover:border-[#9A9A94]'
                          }`}
                        >
                          {variant.name}
                        </button>
                      );
                    })}
                  </div>
                  {errors.selectedVariantIds && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs text-[#9F1D1D] flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.selectedVariantIds}</span>
                    </p>
                  )}
                </div>

                {/* Buyer Contact Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-sm font-medium text-[#141413] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={formState.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="e.g. Tariq Al-Mansoor"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border rounded-md text-[#141413] focus-visible:outline-2 focus-visible:outline-[#9F1D1D] ${
                        errors.fullName ? 'border-[#9F1D1D]' : 'border-[#DCDCD7]'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs text-[#9F1D1D] flex items-center gap-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-company"
                      className="block text-sm font-medium text-[#141413] mb-1.5"
                    >
                      UAE Company / Trading LLC
                    </label>
                    <input
                      id="quote-company"
                      type="text"
                      value={formState.companyName}
                      onChange={(e) => updateField('companyName', e.target.value)}
                      placeholder="e.g. Al-Bahr Foodstuff Trading LLC"
                      aria-invalid={Boolean(errors.companyName)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border rounded-md text-[#141413] focus-visible:outline-2 focus-visible:outline-[#9F1D1D] ${
                        errors.companyName ? 'border-[#9F1D1D]' : 'border-[#DCDCD7]'
                      }`}
                    />
                    {errors.companyName && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs text-[#9F1D1D] flex items-center gap-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.companyName}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-sm font-medium text-[#141413] mb-1.5"
                    >
                      Business Email
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      value={formState.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="procurement@company.ae"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border rounded-md text-[#141413] focus-visible:outline-2 focus-visible:outline-[#9F1D1D] ${
                        errors.email ? 'border-[#9F1D1D]' : 'border-[#DCDCD7]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs text-[#9F1D1D] flex items-center gap-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-destination"
                      className="block text-sm font-medium text-[#141413] mb-1.5"
                    >
                      UAE Port / Emirate Delivery
                    </label>
                    <input
                      id="quote-destination"
                      type="text"
                      value={formState.destination}
                      onChange={(e) => updateField('destination', e.target.value)}
                      placeholder="e.g. Jebel Ali Port, Dubai, UAE"
                      aria-invalid={Boolean(errors.destination)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border rounded-md text-[#141413] focus-visible:outline-2 focus-visible:outline-[#9F1D1D] ${
                        errors.destination ? 'border-[#9F1D1D]' : 'border-[#DCDCD7]'
                      }`}
                    />
                    {errors.destination && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs text-[#9F1D1D] flex items-center gap-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.destination}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Logistics & Volume */}
                {formState.inquiryType !== 'lab-sample' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label
                        htmlFor="quote-volume"
                        className="block text-sm font-medium text-[#141413] mb-1.5"
                      >
                        Order Volume (kg)
                      </label>
                      <input
                        id="quote-volume"
                        type="number"
                        min={500}
                        step={500}
                        value={formState.volumeKg}
                        onChange={(e) => updateField('volumeKg', e.target.value)}
                        aria-invalid={Boolean(errors.volumeKg)}
                        className={`w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#FAFAFA] border rounded-md text-[#141413] focus-visible:outline-2 focus-visible:outline-[#9F1D1D] ${
                          errors.volumeKg ? 'border-[#9F1D1D]' : 'border-[#DCDCD7]'
                        }`}
                      />
                      {errors.volumeKg && (
                        <p
                          role="alert"
                          className="mt-1.5 text-xs text-[#9F1D1D] flex items-center gap-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.volumeKg}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-packaging"
                        className="block text-sm font-medium text-[#141413] mb-1.5"
                      >
                        Packaging Format
                      </label>
                      <select
                        id="quote-packaging"
                        value={formState.packagingId}
                        onChange={(e) => updateField('packagingId', e.target.value)}
                        className="w-full px-3 py-2.5 text-sm bg-[#FAFAFA] border border-[#DCDCD7] rounded-md text-[#141413] focus-visible:outline-2 focus-visible:outline-[#9F1D1D]"
                      >
                        {PACKAGING_OPTIONS.map((pkg) => (
                          <option key={pkg.id} value={pkg.id}>
                            {pkg.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-incoterm"
                        className="block text-sm font-medium text-[#141413] mb-1.5"
                      >
                        Incoterm
                      </label>
                      <select
                        id="quote-incoterm"
                        value={formState.incoterm}
                        onChange={(e) =>
                          updateField('incoterm', e.target.value as Incoterm)
                        }
                        className="w-full px-3 py-2.5 text-sm font-mono bg-[#FAFAFA] border border-[#DCDCD7] rounded-md text-[#141413] focus-visible:outline-2 focus-visible:outline-[#9F1D1D]"
                      >
                        <option value="CIF">CIF (Jebel Ali / Khalifa Port)</option>
                        <option value="CNF">CNF (Dubai / Sharjah Port)</option>
                        <option value="FOB">FOB (Mundra / Nhava Sheva)</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Bilingual Arabic/English Labeling Option */}
                <label className="flex items-start gap-3 p-3.5 bg-[#F7F7F5] border border-[#E5E5E2] rounded-md cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formState.bilingualArabicLabel}
                    onChange={(e) =>
                      updateField('bilingualArabicLabel', e.target.checked)
                    }
                    className="mt-0.5 w-4 h-4 accent-[#9F1D1D] rounded cursor-pointer"
                  />
                  <span className="text-xs sm:text-sm text-[#2D2D2A] leading-snug">
                    Include English &amp; Arabic bilingual bag/carton labeling compliant with UAE ESMA &amp; Dubai Municipality (FIRS) standards
                  </span>
                </label>

                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block text-sm font-medium text-[#141413] mb-1.5"
                  >
                    Mesh Size, Sterilization &amp; Target Spec Notes (Optional)
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={3}
                    value={formState.notes}
                    onChange={(e) => updateField('notes', e.target.value)}
                    placeholder="Specify target ASTA/SHU, steam sterilization, custom 40/60/80 mesh, AED/USD preference, or private-label artwork needs."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#DCDCD7] rounded-md text-[#141413] focus-visible:outline-2 focus-visible:outline-[#9F1D1D]"
                  />
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#6E6E68]">
                    Direct Indian manufacturer desk · CEPA tariff support.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#9F1D1D] hover:bg-[#7F1515] rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9F1D1D]"
                  >
                    Submit UAE Export Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
