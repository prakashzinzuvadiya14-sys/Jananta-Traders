import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  INDIA_SOURCING_STATES,
  IndiaSourcingState,
} from '../data/chiliVariants';
import { getSourcingStateById } from '../utils/exportCalculator';

interface IndiaSourcingMapProps {
  onRequestQuote: () => void;
}

// Clean, geographically recognizable cartographic silhouette of India (viewBox 0 0 460 540)
const INDIA_MAINLAND_PATH =
  'M162 44 L182 38 L206 54 L216 74 L208 92 L224 108 L216 126 L232 146 L256 164 L286 176 L316 184 L334 176 L354 174 L374 162 L396 166 L418 158 L428 176 L412 198 L406 226 L392 246 L380 236 L372 254 L362 242 L352 218 L342 224 L336 248 L322 262 L308 282 L292 308 L272 328 L256 356 L246 392 L232 426 L220 464 L204 498 L192 508 L182 492 L172 458 L160 424 L148 386 L138 346 L132 310 L114 298 L94 294 L82 276 L94 260 L86 244 L106 236 L108 214 L124 188 L142 162 L152 132 L144 104 L152 72 Z';

export function IndiaSourcingMap({ onRequestQuote }: IndiaSourcingMapProps) {
  const [activeStateId, setActiveStateId] = useState<string>(
    INDIA_SOURCING_STATES[0].id
  );

  const activeState: IndiaSourcingState = getSourcingStateById(
    INDIA_SOURCING_STATES,
    activeStateId
  );

  return (
    <section
      id="sourcing-map"
      className="scroll-mt-20 py-16 lg:py-24 bg-[#141413] text-[#F5F5F2] tracking-[0.008em]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2B2B28]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E2B256] mb-2">
              Pan-India Procurement Network
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
              We work across India’s premier chili belts, shipping direct to the UAE.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#B8B8B0] max-w-md leading-relaxed">
            Every blinking hub marks an active Jananta Traders sourcing, cold-milling, or
            port dispatch state. Select any state to inspect crop origins and UAE transit times.
          </p>
        </div>

        {/* Interactive Map + Selected State Panel */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Custom Blinking All-India SVG Map */}
          <div className="lg:col-span-7 bg-[#1A1A18] border border-[#2D2D29] rounded-xl p-5 sm:p-7 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#A3A39C]">
              <span>Active Pan-India Operations (9 States)</span>
              <span className="text-[#E2B256]">Arabian Sea Direct Lane → UAE</span>
            </div>

            <div className="relative my-4 flex items-center justify-center">
              <svg
                viewBox="0 0 460 540"
                className="w-full max-w-[520px] h-auto select-none"
                role="img"
                aria-label="Interactive map of India highlighting 9 active chili sourcing states with blinking markers connected to UAE ports"
              >
                <defs>
                  <radialGradient id="indiaGlow" cx="45%" cy="55%" r="55%">
                    <stop offset="0%" stopColor="#9F1D1D" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#1A1A18" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Subtle Cartographic Latitude / Longitude Grid */}
                <g stroke="#262623" strokeWidth="0.75">
                  <line x1="20" y1="120" x2="440" y2="120" />
                  <line x1="20" y1="220" x2="440" y2="220" />
                  <line x1="20" y1="320" x2="440" y2="320" />
                  <line x1="20" y1="420" x2="440" y2="420" />
                  <line x1="120" y1="30" x2="120" y2="510" />
                  <line x1="220" y1="30" x2="220" y2="510" />
                  <line x1="320" y1="30" x2="320" y2="510" />
                </g>

                {/* Ambient Warmth behind India */}
                <circle cx="215" cy="295" r="210" fill="url(#indiaGlow)" />

                {/* Maritime Corridor to UAE (Arabian Sea Route) */}
                <g>
                  <path
                    d="M116 274 Q 68 258, 30 232"
                    fill="none"
                    stroke="#E2B256"
                    strokeWidth="1.6"
                    className="trade-arc-flow"
                  />
                  <path
                    d="M158 332 Q 86 306, 30 232"
                    fill="none"
                    stroke="#C28B2E"
                    strokeWidth="1.2"
                    strokeOpacity="0.7"
                    className="trade-arc-flow"
                  />
                  <circle cx="28" cy="230" r="5" fill="#E2B256" />
                  <circle
                    cx="28"
                    cy="230"
                    r="9"
                    fill="none"
                    stroke="#E2B256"
                    strokeWidth="1.2"
                    className="state-blink-ring"
                  />
                  <text
                    x="14"
                    y="206"
                    fill="#E2B256"
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    UAE
                  </text>
                  <text
                    x="14"
                    y="218"
                    fill="#B8B8B0"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    Jebel Ali
                  </text>
                </g>

                {/* India Silhouette */}
                <path
                  d={INDIA_MAINLAND_PATH}
                  fill="#232220"
                  stroke="#4B4943"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />

                {/* Internal Sourcing Feeder Lines to Gujarat / Maharashtra Export Ports */}
                <g stroke="#9F1D1D" strokeWidth="1" strokeOpacity="0.45" strokeDasharray="3 4">
                  <line x1="170" y1="88" x2="116" y2="274" />
                  <line x1="142" y1="212" x2="116" y2="274" />
                  <line x1="196" y1="266" x2="116" y2="274" />
                  <line x1="242" y1="382" x2="158" y2="332" />
                  <line x1="222" y1="342" x2="158" y2="332" />
                  <line x1="168" y1="406" x2="158" y2="332" />
                  <line x1="204" y1="472" x2="158" y2="332" />
                </g>

                {/* Blinking State Markers across All-India Sourcing Hubs */}
                {INDIA_SOURCING_STATES.map((state) => {
                  const isSelected = state.id === activeState.id;
                  const labelX =
                    state.id === 'gujarat' || state.id === 'rajasthan'
                      ? state.mapX - 8
                      : state.mapX + 12;
                  const textAnchor =
                    state.id === 'gujarat' || state.id === 'rajasthan'
                      ? 'end'
                      : 'start';

                  return (
                    <g
                      key={state.id}
                      data-testid={`map-state-${state.id}`}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${state.stateName} (${state.hubCity})`}
                      aria-pressed={isSelected}
                      onClick={() => setActiveStateId(state.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveStateId(state.id);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      {/* Expanding Blink Ring */}
                      <circle
                        cx={state.mapX}
                        cy={state.mapY}
                        r={isSelected ? 12 : 9}
                        fill="none"
                        stroke={isSelected ? '#E2B256' : '#E0483A'}
                        strokeWidth={isSelected ? 2 : 1.5}
                        className="state-blink-ring"
                        style={{ animationDelay: `${state.blinkDelaySec}s` }}
                      />

                      {/* Secondary Subtle Halo */}
                      <circle
                        cx={state.mapX}
                        cy={state.mapY}
                        r={isSelected ? 8.5 : 6.5}
                        fill={isSelected ? '#E2B256' : '#D63224'}
                        fillOpacity="0.28"
                      />

                      {/* Core Blinking Node */}
                      <circle
                        cx={state.mapX}
                        cy={state.mapY}
                        r={isSelected ? 5.2 : 4}
                        fill={isSelected ? '#F5D07E' : '#F25749'}
                        stroke="#141413"
                        strokeWidth="1.2"
                        className="state-core-blink"
                        style={{ animationDelay: `${state.blinkDelaySec}s` }}
                      />

                      {/* Clean State Name Label */}
                      <text
                        x={labelX}
                        y={state.mapY + 4}
                        textAnchor={textAnchor}
                        fill={isSelected ? '#FFFFFF' : '#D4D4CC'}
                        fontSize={isSelected ? '11.5' : '10'}
                        fontWeight={isSelected ? '700' : '500'}
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {state.stateName}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="pt-3 border-t border-[#2B2B28] flex flex-wrap items-center justify-between gap-2 text-xs text-[#A3A39C]">
              <span>Direct mandi procurement · Zero middleman dilution</span>
              <span className="font-mono text-[#D4D4CC]">Mundra &amp; JNPT → Jebel Ali (4–6 Days)</span>
            </div>
          </div>

          {/* Right: Active State Details + Quick State Switcher */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {/* Active State Dossier */}
            <div
              data-testid="active-state-panel"
              className="bg-[#1C1C1A] border border-[#2D2D29] rounded-xl p-6 sm:p-7 space-y-5 flex-1"
            >
              <div>
                <p className="text-xs font-mono text-[#E2B256]">
                  {activeState.role} · Active Sourcing State
                </p>
                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-white">
                  {activeState.stateName}
                </h3>
                <p className="mt-0.5 text-sm text-[#C6C6BE]">{activeState.hubCity}</p>
              </div>

              <p className="text-sm text-[#D4D4CC] leading-relaxed">
                {activeState.summary}
              </p>

              <dl className="divide-y divide-[#2B2B28] border-y border-[#2B2B28] text-sm">
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#9A9A92]">Chili Grades Sourced</dt>
                  <dd className="font-medium text-white sm:text-right">
                    {activeState.gradesSourced.join(' · ')}
                  </dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#9A9A92]">Peak Harvest Window</dt>
                  <dd className="font-mono text-xs sm:text-sm text-[#E2E2DC] sm:text-right">
                    {activeState.harvestSeason}
                  </dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#9A9A92]">Export Gateway</dt>
                  <dd className="font-mono text-xs sm:text-sm text-[#E2E2DC] sm:text-right">
                    {activeState.nearestPort}
                  </dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#9A9A92]">Transit to UAE</dt>
                  <dd className="font-mono text-xs sm:text-sm font-medium text-[#E2B256] sm:text-right">
                    {activeState.transitToUae}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={onRequestQuote}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#9F1D1D] hover:bg-[#B82525] rounded-md transition-colors cursor-pointer"
              >
                <span>Source from {activeState.stateName} for UAE</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Pan-India State Directory Buttons */}
            <div className="bg-[#1C1C1A] border border-[#2D2D29] rounded-xl p-5">
              <p className="text-xs font-mono text-[#A3A39C] mb-3">
                Select State Hub Across India
              </p>
              <div
                className="grid grid-cols-2 sm:grid-cols-3 gap-2"
                role="group"
                aria-label="Select Indian sourcing state"
              >
                {INDIA_SOURCING_STATES.map((state) => {
                  const active = state.id === activeState.id;
                  return (
                    <button
                      key={state.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveStateId(state.id)}
                      className={`px-3 py-2 text-xs font-medium rounded-md border text-left transition-colors cursor-pointer truncate ${
                        active
                          ? 'bg-[#9F1D1D] text-white border-[#9F1D1D]'
                          : 'bg-[#141413] text-[#D4D4CC] border-[#2D2D29] hover:border-[#6E6E66] hover:text-white'
                      }`}
                    >
                      {state.stateName}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
