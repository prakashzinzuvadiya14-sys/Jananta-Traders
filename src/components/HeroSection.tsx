import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, HERO_TRADE_METRICS } from '../data/chiliVariants';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-[#E5E5E2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Proposition Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#5C5C57] tracking-normal mb-5 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="whitespace-nowrap">India to Jebel Ali &amp; Abu Dhabi</span>
                <span className="text-[#B8B8B2]" aria-hidden="true">·</span>
                <span className="font-mono text-[#141413] whitespace-nowrap">HS 0904.22</span>
                <span className="text-[#B8B8B2]" aria-hidden="true">·</span>
                <span className="whitespace-nowrap">Halal &amp; Dubai Municipality Ready</span>
              </p>

              <h1
                className="font-display font-semibold tracking-tight text-[#141413] leading-[1.08] [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
              >
                Export-grade Indian chili powder, shipped direct to UAE ports.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#4A4A46] leading-relaxed max-w-xl">
                Jananta Traders procures across nine Indian chili-growing states and cold-mills
                Kashmiri, Guntur S4, Teja S17, Byadgi, and Reshampatti powders for Dubai, Abu Dhabi,
                and Sharjah foodstuff importers, HORECA groups, and private-label spice brands.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#9F1D1D] hover:bg-[#7F1515] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9F1D1D]"
              >
                <span>Request UAE Export Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#sourcing-map"
                className="text-sm sm:text-base font-semibold text-[#141413] hover:text-[#9F1D1D] underline underline-offset-4 decoration-[#C8C8C2] hover:decoration-[#9F1D1D] transition-colors whitespace-nowrap shrink-0"
              >
                Explore pan-India sourcing map
              </a>
            </div>
          </div>

          {/* Right Editorial Photography Column */}
          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 lg:h-full lg:min-h-[430px] rounded-xl overflow-hidden bg-[#1D1C1A] border border-[#E5E5E2]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE.path}
                  alt={HERO_IMAGE.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#2B1616] via-[#1C1917] to-[#141413] text-[#F5F5F2]">
                  <span className="font-display text-2xl font-semibold">Jananta Traders</span>
                  <span className="mt-2 text-sm text-[#D6D3CE]">
                    Direct Indian Red Chili Powder Supply to Dubai &amp; Abu Dhabi
                  </span>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-5 pt-12 pb-5">
                <p className="text-xs font-mono text-white/85 tracking-wide">
                  2026 Indian Crop · Halal Certified &amp; SGS Batch Tested
                </p>
                <p className="mt-1 text-sm text-white font-medium">
                  4–6 day sailing to Jebel Ali · English &amp; Arabic packaging · Zero Sudan dyes
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column UAE Trade Strip */}
        <dl className="mt-12 lg:mt-16 pt-8 border-t border-[#E5E5E2] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_TRADE_METRICS.map((metric) => (
            <div key={metric.value} className="flex flex-col">
              <dt className="order-2 mt-1.5 text-xs sm:text-sm text-[#5C5C57] leading-snug">
                {metric.label}
              </dt>
              <dd className="order-1 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413] tabular-nums">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
