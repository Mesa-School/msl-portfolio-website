'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import { useSearchParams } from 'next/navigation';

import { trackBySlug } from '@/lib/track';
import type { BusinessModel } from '@/data/portfolioHighlights';

type PortfolioFilterContextType = {
  selectedSectors: string[];
  selectedTracks: string[];
  selectedModels: BusinessModel[];
  searchTerm: string;
  toggleModel: (model: BusinessModel) => void;
  setSelectedSectors: (sectors: string[]) => void;
  setSearchTerm: (term: string) => void;
  toggleSector: (sectorName: string) => void;
  clearFilters: () => void;
};

const PortfolioFilterContext = createContext<
  PortfolioFilterContextType | undefined
>(undefined);

export const PortfolioFilterProvider = ({
  children,
  initialTracks = [],
}: {
  children: ReactNode;
  initialTracks?: string[];
}) => {
  const searchParams = useSearchParams();
  const [selectedSectors, setSelectedSectors] = useState<string[]>([]);
  const [selectedTracks, setSelectedTracks] =
    useState<string[]>(initialTracks);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModels, setSelectedModels] = useState<BusinessModel[]>([]);

  const toggleModel = (model: BusinessModel) => {
    setSelectedModels((prev) =>
      prev.includes(model) ? prev.filter((m) => m !== model) : [...prev, model],
    );
  };

  // URL is the single source of truth for the track filter.
  useEffect(() => {
    const entry = trackBySlug(searchParams.get('track'));
    const next = entry ? [entry.apiValue] : [];
    setSelectedTracks((prev) =>
      prev.length === next.length && prev.every((v, i) => v === next[i])
        ? prev
        : next,
    );
  }, [searchParams]);

  const toggleSector = (sectorName: string) => {
    setSelectedSectors((prev) =>
      prev.includes(sectorName)
        ? prev.filter((s) => s !== sectorName)
        : [...prev, sectorName],
    );
  };

  const clearFilters = () => {
    setSelectedSectors([]);
    setSelectedTracks([]);
    setSelectedModels([]);
    setSearchTerm('');
  };

  return (
    <PortfolioFilterContext.Provider
      value={{
        selectedSectors,
        selectedTracks,
        selectedModels,
        searchTerm,
        toggleModel,
        setSelectedSectors,
        setSearchTerm,
        toggleSector,
        clearFilters,
      }}
    >
      {children}
    </PortfolioFilterContext.Provider>
  );
};

export const usePortfolioFilters = () => {
  const context = useContext(PortfolioFilterContext);
  if (context === undefined) {
    throw new Error(
      'usePortfolioFilters must be used within a PortfolioFilterProvider',
    );
  }
  return context;
};
