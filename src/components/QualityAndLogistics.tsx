import {
  BUYER_TESTIMONIALS,
  UAE_DELIVERY_ADVANTAGES,
  UAE_TRADE_HUBS,
} from '../data/chiliVariants';

export function QualityAndLogistics() {
  return (
    <section
      id="quality"
      className="scroll-mt-20 py-16 lg:py-24 bg-[#141413] text-[#F5F5F2] tracking-[0.008em]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2B2B28]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E2B256] mb-2">
              UAE Maritime Corridor &amp; Quality Assurance
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
              Built for rapid Jebel Ali customs clearance and Gulf shelf stability.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#B8B8B0] max-w-md leading-relaxed">
            Whether supplying Dubai wholesale distributors, Abu Dhabi catering hubs, or JAFZA
            re-export plants, every shipment arrives pre-tested and humidity protected.
          </p>
        </div>

        {/* Asymmetric 12-column Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {UAE_DELIVERY_ADVANTAGES.map((pillar) => (
            <div
              key={pillar.index}
              className={`${pillar.span} bg-[#1C1C1A] border border-[#2D2D29] rounded-xl p-7 flex flex-col justify-between gap-6`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-xs font-mono text-[#A3A39C]">
                  <span>{pillar.index}</span>
                  <span className="text-[#E2B256]">{pillar.metric}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#C6C6BE] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* UAE & GCC Delivery Corridors */}
        <div className="pt-4">
          <p className="text-xs font-mono text-[#A3A39C] mb-5">
            Active UAE &amp; GCC Delivery Corridors
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-y border-[#2B2B28] py-7">
            {UAE_TRADE_HUBS.map((item) => (
              <div key={item.region} className="space-y-1.5">
                <h3 className="font-display text-lg font-semibold text-white">
                  {item.region}
                </h3>
                <p className="text-xs font-mono text-[#C6C6BE]">{item.ports}</p>
                <p className="text-xs text-[#E2B256]">{item.share}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Attributable UAE Importer Proof */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {BUYER_TESTIMONIALS.map((item) => (
            <figure
              key={item.name}
              className="bg-[#1C1C1A] border border-[#2D2D29] rounded-xl p-7 flex flex-col justify-between gap-6"
            >
              <blockquote className="text-sm sm:text-base text-[#E2E2DC] leading-relaxed">
                “{item.quote}”
              </blockquote>
              <figcaption className="pt-4 border-t border-[#2D2D29]">
                <div className="text-sm font-semibold text-white">{item.name}</div>
                <div className="text-xs text-[#A3A39C] mt-0.5">
                  {item.role} · {item.organization}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
