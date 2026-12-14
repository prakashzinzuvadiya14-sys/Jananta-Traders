import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface HeaderProps {
  selectedCount: number;
  onRequestQuote: () => void;
}

const NAV_LINKS = [
  { href: '#variants', id: 'variants', label: 'Variants' },
  { href: '#sourcing-map', id: 'sourcing-map', label: 'India Network' },
  { href: '#certifications', id: 'certifications', label: 'Certifications' },
  { href: '#specifications', id: 'specifications', label: 'Specifications' },
  { href: '#quote', id: 'quote', label: 'UAE Desk' },
];

export function Header({ selectedCount, onRequestQuote }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('variants');

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);
      setIsScrolled(scrollTop > 20);

      // Update active section cleanly based on scroll position
      let current = 'variants';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = link.id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCtaClick = () => {
    setMobileOpen(false);
    onRequestQuote();
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#FAFAFA]/95 backdrop-blur-md shadow-[0_1px_0_rgba(20,20,19,0.08)]'
          : 'bg-[#FAFAFA]/90 backdrop-blur-sm border-b border-[#E5E5E2]'
      }`}
    >
      {/* Fine signature India-crimson to UAE-gold top hairline */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#7F1515] via-[#C28B2E] to-[#9F1D1D]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Custom Emblem + Single-Line Brand Wordmark */}
        <a
          href="#top"
          className="group inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9F1D1D]"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#141413] border border-[#2D2D29] group-hover:border-[#C28B2E] transition-colors shrink-0">
            <svg viewBox="0 0 32 32" className="w-6 h-6" aria-hidden="true">
              <circle
                cx="16"
                cy="16"
                r="11"
                fill="none"
                stroke="#C28B2E"
                strokeWidth="1"
                strokeOpacity="0.65"
              />
              <path
                d="M20.5 9.2C19.2 11.4 18.2 14.2 15.5 17.6C13.2 20.5 10.6 22 9 23C12.2 23.6 16.8 22 19.8 18.5C22.4 15.4 22.4 11.7 20.5 9.2Z"
                fill="#D63224"
              />
              <path
                d="M20.5 9.2C21.5 8 22.8 7.6 23.8 8"
                fill="none"
                stroke="#E2B256"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-[#141413]">
            Jananta Traders
          </span>
        </a>

        {/* Zone 2: Creative Single-Line Navigation with Active Crimson Underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#52524E]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9F1D1D] ${
                  isActive
                    ? 'text-[#141413] font-semibold'
                    : 'hover:text-[#141413]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#9F1D1D] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#141413] hover:bg-[#9F1D1D] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9F1D1D]"
          >
            <span>
              {selectedCount > 0
                ? `UAE Quote (${selectedCount})`
                : 'Get UAE Quote'}
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#E2B256]" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#DCDCD7] text-[#141413] hover:bg-[#F3F3F0] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Live Reading Progress Hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          className="h-full bg-[#9F1D1D] origin-left transition-transform duration-100"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#E5E5E2] bg-[#FAFAFA] px-4 py-4 flex flex-col gap-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-2 text-base font-medium text-[#141413] hover:text-[#9F1D1D] rounded-md hover:bg-[#F3F3F0] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handleCtaClick}
            className="mt-2 w-full py-3 px-4 text-sm font-semibold text-white bg-[#9F1D1D] hover:bg-[#7F1515] rounded-md transition-colors cursor-pointer"
          >
            {selectedCount > 0
              ? `Request UAE Export Quote (${selectedCount})`
              : 'Request UAE Export Quote'}
          </button>
        </nav>
      )}
    </header>
  );
}
