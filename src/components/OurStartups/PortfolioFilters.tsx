'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { usePortfolioFilters } from '@/contexts/PortfolioFilterContext';
import { TRACKS } from '@/lib/track';
import { BUSINESS_MODELS, STARTUP_HIGHLIGHTS } from '@/data/portfolioHighlights';

/** Only offer business-model filters that at least one startup actually has. */
const AVAILABLE_MODELS = BUSINESS_MODELS.filter((model) =>
  Object.values(STARTUP_HIGHLIGHTS).some((h) => h.businessModel?.includes(model)),
);

type Sector = {
  id: number;
  name: string;
};

const HARDCODED_SECTORS: Sector[] = [
  { id: 1, name: 'AI' },
  { id: 2, name: 'D2C' },
  { id: 3, name: 'Agritech' },
  { id: 4, name: 'Quick Commerce/E Commerce' },
  { id: 5, name: 'Sports' },
  { id: 6, name: 'Mobility' },
];

type TrackTab = {
  id: string;
  name: string;
  value: string | null;
  slug: string | null;
};

const TRACK_TABS: TrackTab[] = [
  { id: 'all', name: 'All', value: null, slug: null },
  ...TRACKS.map((t) => ({
    id: t.slug,
    name: t.shortLabel,
    value: t.apiValue,
    slug: t.slug,
  })),
];

type PortfolioFiltersProps = {
  /** Route the track tabs and the clear-filters button navigate to. */
  basePath?: string;
  /** Show the B2B / B2C / B2B2C chips (only the portfolio grid applies them). */
  showBusinessModelFilter?: boolean;
};

/**
 * Search + track tabs (+ optional business-model chips), shown right above the
 * startup grid.
 */
export const PortfolioFilters = ({
  basePath = '/portfolio',
  showBusinessModelFilter = false,
}: PortfolioFiltersProps) => {
  const {
    searchTerm,
    setSearchTerm,
    selectedSectors,
    toggleSector,
    selectedTracks,
    selectedModels,
    toggleModel,
    clearFilters,
  } = usePortfolioFilters();
  const router = useRouter();

  const activeTabId =
    selectedTracks.length === 0
      ? 'all'
      : (TRACK_TABS.find((t) => t.value === selectedTracks[0])?.id ?? 'all');

  const handleTabClick = (tab: TrackTab) => {
    router.push(tab.slug ? `${basePath}?track=${tab.slug}` : basePath, {
      scroll: false,
    });
  };

  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!searchTerm) {
      setShowSuggestions(false);
    }
  }, [searchTerm]);

  const filteredSectors = useMemo(() => {
    if (!searchTerm.trim()) return HARDCODED_SECTORS;
    const searchLower = searchTerm.toLowerCase();
    return HARDCODED_SECTORS.filter((sector) =>
      sector.name.toLowerCase().includes(searchLower),
    );
  }, [searchTerm]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSectorSelect = (sectorName: string) => {
    toggleSector(sectorName);
    setSearchTerm('');
    setShowSuggestions(false);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setShowSuggestions(value.length > 0);
  };

  const hasActiveFilters =
    Boolean(searchTerm) ||
    selectedSectors.length > 0 ||
    selectedTracks.length > 0 ||
    selectedModels.length > 0;

  return (
    <div className="w-full">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1" ref={searchRef}>
          <div className="relative flex h-12 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 backdrop-blur-md transition-colors focus-within:border-white/25 focus-within:bg-white/[0.05]">
            <Search className="h-4 w-4 shrink-0 text-white/40" />
            <input
              value={searchTerm}
              onChange={(event) => handleSearchChange(event.target.value)}
              onFocus={() => setShowSuggestions(searchTerm.length > 0)}
              placeholder="Search startups, founders, sectors…"
              aria-label="Search startups"
              className="flex-1 bg-transparent text-sm sm:text-[15px] text-white placeholder:text-white/35 focus:outline-none"
            />
            {hasActiveFilters && (
              <button
                onClick={() => {
                  clearFilters();
                  router.push(basePath, { scroll: false });
                }}
                className="flex items-center gap-1 rounded-md px-2 py-1 text-xs text-white/55 transition hover:bg-white/10 hover:text-white"
                aria-label="Clear filters"
              >
                <X className="h-3.5 w-3.5" />
                Clear
              </button>
            )}
          </div>

          {showSuggestions && filteredSectors.length > 0 && (
            <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-xl border border-white/10 bg-msl-card/95 text-left shadow-[0_25px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl">
              <p className="px-4 pt-3 pb-1 font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
                Filter by sector
              </p>
              <div className="max-h-64 overflow-y-auto p-1.5">
                {filteredSectors.map((sector) => (
                  <button
                    key={sector.id}
                    onClick={() => handleSectorSelect(sector.name)}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-white/75 transition hover:bg-white/[0.06] hover:text-white"
                  >
                    {sector.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative flex h-12 items-center overflow-x-auto rounded-xl border border-white/10 bg-black/30 p-1 shadow-[inset_0_2px_6px_rgba(0,0,0,0.6),0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md scrollbar-hide">
          {TRACK_TABS.map((tab) => {
            const isSelected = activeTabId === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab)}
                aria-pressed={isSelected}
                className="relative h-full shrink-0 cursor-pointer whitespace-nowrap px-4 text-[13px] sm:text-sm"
              >
                {isSelected && (
                  <motion.span
                    layoutId="track-tab-bg"
                    // Raised 3D pill: lit from the top, with an inner
                    // highlight, a darker bottom edge and a green glow under it.
                    className="absolute inset-0 rounded-lg"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.10) 55%, rgba(255,255,255,0.05) 100%)',
                      boxShadow:
                        'inset 0 1px 0 rgba(255,255,255,0.35), inset 0 -2px 0 rgba(0,0,0,0.35), 0 1px 0 rgba(255,255,255,0.06), 0 8px 22px rgba(39,97,74,0.55), 0 2px 6px rgba(0,0,0,0.5)',
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span
                  className={`relative z-10 font-medium transition-colors ${
                    isSelected ? 'text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.5)]' : 'text-white/55 hover:text-white'
                  }`}
                >
                  {tab.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {showBusinessModelFilter && AVAILABLE_MODELS.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-left">
          <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
            Model
          </span>
          {AVAILABLE_MODELS.map((model) => {
            const active = selectedModels.includes(model);
            return (
              <button
                key={model}
                onClick={() => toggleModel(model)}
                aria-pressed={active}
                className={`rounded-lg border px-3 py-1 text-xs font-medium transition ${
                  active
                    ? 'border-white bg-white text-[#060a0a]'
                    : 'border-white/10 bg-white/[0.03] text-white/60 hover:border-white/25 hover:text-white'
                }`}
              >
                {model}
              </button>
            );
          })}
        </div>
      )}

      {selectedSectors.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-left">
          {selectedSectors.map((sector) => (
            <button
              key={sector}
              onClick={() => toggleSector(sector)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs text-white/80 transition hover:bg-white/10"
              aria-label={`Remove ${sector} filter`}
            >
              {sector}
              <X className="h-3 w-3 text-white/50" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
