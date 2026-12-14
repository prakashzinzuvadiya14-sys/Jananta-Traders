import { CERTIFICATIONS } from '../data/chiliVariants';

const DUBAI_PORT_DOSSIER = [
  'Commercial Invoice & Packing List (USD / AED)',
  'Certificate of Origin (India–UAE CEPA Eligible)',
  'Halal Certificate (GSO 2055-1 / ESMA Aligned)',
  'Spices Board Health & Phytosanitary Certificate',
  'SGS / NABL Aflatoxin (<10 ppb) & Sudan-Free COA',
  'Fumigation & Non-GMO Declaration',
];

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="scroll-mt-20 py-16 lg:py-24 bg-[#FAFAFA] border-b border-[#E5E5E2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5E5E2]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#9F1D1D] mb-2">
              Export Credentials &amp; UAE Compliance
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] [text-wrap:balance]">
              Certified for smooth Dubai Municipality and UAE port clearance.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#52524E] max-w-md leading-relaxed">
            Every chili powder consignment leaves India backed by accredited food-safety
            certifications, Halal compliance, and third-party lab certificates of analysis.
          </p>
        </div>

        {/* 6 Certification Cards Grid */}
        <div
          data-testid="certifications-grid"
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="bg-white border border-[#E5E5E2] rounded-xl p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#141413] text-[#E2B256] flex items-center justify-center font-mono text-xs font-semibold tracking-wider shrink-0 border border-[#2D2D29]">
                    {cert.monogram}
                  </div>
                  <p className="font-mono text-[11px] text-[#6E6E68] text-right leading-snug">
                    {cert.code}
                  </p>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-[#141413]">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#9F1D1D]">
                  {cert.authority}
                </p>

                <p className="mt-3 text-sm text-[#52524E] leading-relaxed">
                  {cert.scope}
                </p>
              </div>

              <div className="pt-4 border-t border-[#ECECE8]">
                <p className="text-xs text-[#6E6E68]">UAE Import Impact</p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#141413] leading-snug">
                  {cert.uaeRelevance}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Included Pre-Shipment UAE Customs Document Set */}
        <div className="mt-10 bg-[#F3F3F0] border border-[#E5E5E2] rounded-xl p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-md">
              <p className="font-mono text-xs text-[#9F1D1D] font-medium">
                Jebel Ali &amp; Khalifa Port Dossier
              </p>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold text-[#141413]">
                Included with every container shipment
              </h3>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-[#2D2D2A] flex-1">
              {DUBAI_PORT_DOSSIER.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5">
                  <span
                    className="font-mono text-xs text-[#9F1D1D] font-semibold mt-0.5"
                    aria-hidden="true"
                  >
                    +
                  </span>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
