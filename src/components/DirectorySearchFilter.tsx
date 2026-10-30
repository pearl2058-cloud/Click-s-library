import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  Grid, 
  List, 
  X, 
  ArrowUpDown,
  Search,
  Coins
} from 'lucide-react';
import { CITIES, CATEGORIES } from '../data/mockData';

interface DirectorySearchFilterProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (c: string) => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  selectedBudget?: string;
  setSelectedBudget?: (b: string) => void;
  onlyVerified: boolean;
  setOnlyVerified: (v: boolean) => void;
  onlyOpenNow: boolean;
  setOnlyOpenNow: (o: boolean) => void;
  sortBy: string;
  setSortBy: (s: string) => void;
  viewMode: 'grid' | 'list';
  setViewMode: (v: 'grid' | 'list') => void;
  totalResults: number;
  onResetFilters: () => void;
}

export const DirectorySearchFilter: React.FC<DirectorySearchFilterProps> = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedCity,
  setSelectedCity,
  selectedBudget = 'all',
  setSelectedBudget,
  onlyVerified,
  setOnlyVerified,
  onlyOpenNow,
  setOnlyOpenNow,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  totalResults,
  onResetFilters,
}) => {
  const hasActiveFilters = 
    searchQuery.trim() !== '' || 
    selectedCategory !== 'all' || 
    selectedCity !== 'All Cities' || 
    (selectedBudget && selectedBudget !== 'all') ||
    onlyVerified || 
    onlyOpenNow;

  return (
    <div className="bg-slate-900/75 backdrop-blur-2xl rounded-3xl border border-slate-700/80 p-4 sm:p-5 shadow-xl space-y-4 text-white">
      {/* Top row: search bar inside filter + results count + view toggle */}
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3">
        <div className="flex items-center gap-3">
          <h3 className="font-extrabold text-lg text-white font-['Outfit'] flex items-center gap-2">
            <span>Verified Results</span>
            <span className="text-xs bg-brand-orange/15 text-brand-orange px-2.5 py-0.5 rounded-full font-bold border border-brand-orange/30">
              {totalResults} {totalResults === 1 ? 'place' : 'places'}
            </span>
          </h3>
          {hasActiveFilters && (
            <button
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-orange hover:text-brand-orange-light cursor-pointer transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset All</span>
            </button>
          )}
        </div>

        {/* Search input in filter bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Quick search by institution, location, or specialty..."
            className="w-full pl-9 pr-8 py-2 text-sm rounded-xl border border-slate-700/80 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal/30 focus:outline-hidden bg-slate-950/70 text-white placeholder:text-slate-500 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          <div className="flex items-center bg-slate-950/80 p-1 rounded-xl border border-slate-700/80">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'grid' 
                  ? 'bg-slate-800 text-brand-orange shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'list' 
                  ? 'bg-slate-800 text-brand-orange shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Filter controls row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          {/* City select */}
          <div className="flex items-center gap-1 bg-slate-950/70 px-3 py-1.5 rounded-xl border border-slate-700/80">
            <span className="text-slate-400 font-medium">City:</span>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="bg-transparent font-semibold text-white focus:outline-hidden cursor-pointer"
            >
              {CITIES.map((c) => (
                <option key={c} value={c} className="bg-slate-900 text-white">
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Category select */}
          <div className="flex items-center gap-1 bg-slate-950/70 px-3 py-1.5 rounded-xl border border-slate-700/80">
            <span className="text-slate-400 font-medium">Category:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent font-semibold text-white focus:outline-hidden cursor-pointer"
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id} className="bg-slate-900 text-white">
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Budget in NPR filter */}
          {setSelectedBudget && (
            <div className="flex items-center gap-1 bg-slate-950/70 px-3 py-1.5 rounded-xl border border-slate-700/80">
              <Coins className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-slate-400 font-medium">NPR (रू):</span>
              <select
                value={selectedBudget}
                onChange={(e) => setSelectedBudget(e.target.value)}
                className="bg-transparent font-semibold text-white focus:outline-hidden cursor-pointer"
              >
                <option value="all" className="bg-slate-900 text-white">All NPR Tiers</option>
                <option value="रू" className="bg-slate-900 text-white">रू (Budget under रू 1,000)</option>
                <option value="रूरू" className="bg-slate-900 text-white">रूरू (Moderate रू 1,000 - 5,000)</option>
                <option value="रूरूरू" className="bg-slate-900 text-white">रूरूरू (Premium रू 5,000 - 15,000)</option>
                <option value="रूरूरूरू" className="bg-slate-900 text-white">रूरूरूरू (Luxury रू 15,000+)</option>
              </select>
            </div>
          )}

          {/* Toggle: Verified Only */}
          <button
            onClick={() => setOnlyVerified(!onlyVerified)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold transition-colors cursor-pointer border ${
              onlyVerified
                ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60 shadow-sm'
                : 'bg-slate-950/60 text-slate-400 border-slate-700/70 hover:bg-slate-850 hover:text-slate-200'
            }`}
          >
            <CheckCircle2 className={`w-3.5 h-3.5 ${onlyVerified ? 'text-emerald-400' : 'text-slate-500'}`} />
            <span>Verified Only</span>
          </button>

          {/* Toggle: Open Now (Real-time NPT) */}
          <button
            onClick={() => setOnlyOpenNow(!onlyOpenNow)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold transition-colors cursor-pointer border ${
              onlyOpenNow
                ? 'bg-brand-teal/20 text-brand-teal-light border-brand-teal/60 shadow-sm'
                : 'bg-slate-950/60 text-slate-400 border-slate-700/70 hover:bg-slate-850 hover:text-slate-200'
            }`}
          >
            <Clock className={`w-3.5 h-3.5 ${onlyOpenNow ? 'text-brand-teal-light' : 'text-slate-500'}`} />
            <span>Open Now (NPT)</span>
          </button>
        </div>

        {/* Sort dropdown */}
        <div className="flex items-center gap-2 bg-slate-950/70 px-3 py-1.5 rounded-xl border border-slate-700/80">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-400 font-medium">Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-transparent font-semibold text-white focus:outline-hidden cursor-pointer"
          >
            <option value="featured" className="bg-slate-900 text-white">Featured & Recommended</option>
            <option value="clicks" className="bg-slate-900 text-white">🔥 Most Clicks & Views</option>
            <option value="inquiries" className="bg-slate-900 text-white">💬 Most Inquiries</option>
            <option value="rating" className="bg-slate-900 text-white">Highest Rated (⭐ 5.0)</option>
            <option value="reviews" className="bg-slate-900 text-white">Most Reviewed</option>
            <option value="name" className="bg-slate-900 text-white">Alphabetical (A - Z)</option>
          </select>
        </div>
      </div>
    </div>
  );
};
