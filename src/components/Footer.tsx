export function Footer() {
  return (
    <footer className="border-t border-[#E5E5E2] bg-[#F3F3F0] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#E5E5E2]">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-semibold text-[#141413]"
            >
              Jananta Traders
            </a>
            <p className="mt-1 text-xs text-[#5C5C57]">
              Spices Board of India · Halal GSO 2055-1 · ISO 22000 · FSSAI · APEDA · IEC Registered Exporter to UAE &amp; GCC
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-sm text-[#52524E]"
          >
            <a href="#variants" className="hover:text-[#141413] transition-colors">
              Variants
            </a>
            <a href="#sourcing-map" className="hover:text-[#141413] transition-colors">
              India Network
            </a>
            <a href="#certifications" className="hover:text-[#141413] transition-colors">
              Certifications
            </a>
            <a href="#specifications" className="hover:text-[#141413] transition-colors">
              Specifications
            </a>
            <a href="#quote" className="hover:text-[#141413] transition-colors">
              UAE Desk
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#6E6E68]">
          <p>© {new Date().getFullYear()} Jananta Traders. All rights reserved.</p>
          <p>Pan-India Chili Sourcing · Direct Container Supply to Dubai, Abu Dhabi &amp; Sharjah</p>
        </div>
      </div>
    </footer>
  );
}
