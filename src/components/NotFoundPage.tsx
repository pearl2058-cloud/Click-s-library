import React, { useState } from 'react';
import { 
  Home, 
  Search, 
  ArrowLeft, 
  Building2, 
  Compass, 
  ShieldAlert, 
  Sparkles, 
  MapPin, 
  PhoneCall,
  CheckCircle2
} from 'lucide-react';

interface NotFoundPageProps {
  onNavigateHome: () => void;
  onSearch?: (query: string) => void;
  onSelectCategory?: (categoryId: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  onNavigateHome,
  onSearch,
  onSelectCategory,
}) => {
  const [searchInput, setSearchInput] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) {
      onNavigateHome();
      return;
    }
    if (onSearch) {
      onSearch(searchInput.trim());
    } else {
      onNavigateHome();
    }
  };

  const popularCategories = [
    { id: 'it-tech', name: 'IT & Software Studios', count: '140+ Listings' },
    { id: 'healthcare', name: 'Hospitals & Medical Hubs', count: '90+ Facilities' },
    { id: 'hospitality', name: 'Hotels, Stays & Resorts', count: '210+ Properties' },
    { id: 'restaurants', name: 'Cafes & Dining', count: '320+ Spots' },
    { id: 'education', name: 'Universities & Colleges', count: '75+ Campuses' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#1D3557]/90 to-slate-950 text-white flex flex-col justify-between relative overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Ambient background glows with ClickDigitals brand orange and teal */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-orange/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-teal/20 rounded-full blur-3xl pointer-events-none" />

      {/* Top Simple Brand Bar */}
      <header className="px-6 py-5 border-b border-white/10 backdrop-blur-md relative z-10 flex items-center justify-between max-w-7xl mx-auto w-full">
        <div 
          onClick={onNavigateHome}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-2xl bg-white p-1 flex items-center justify-center shadow-md shadow-brand-orange/20 border border-slate-700/60 group-hover:scale-105 transition-transform">
            <img 
              src="/assets/aistudio/image_384131dd.png" 
              alt="ClickDigitals Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight text-white font-['Outfit'] block">
              Clicks<span className="text-brand-orange">Library</span>
            </span>
            <span className="text-[10px] text-brand-teal-light font-medium tracking-wider block">
              Nepal's Smart Business Directory
            </span>
          </div>
        </div>

        <button
          onClick={onNavigateHome}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all border border-white/15 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Directory</span>
        </button>
      </header>

      {/* Main 404 Hero Container */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 relative z-10 text-center flex-1 flex flex-col items-center justify-center space-y-8">
        {/* Neon 404 Typography */}
        <div className="relative">
          <div className="text-8xl sm:text-9xl md:text-[13rem] font-black tracking-tighter font-['Outfit'] bg-gradient-to-r from-brand-orange via-white to-brand-teal bg-clip-text text-transparent select-none drop-shadow-2xl leading-none">
            404
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-orange/20 border border-brand-orange/40 text-brand-orange text-xs sm:text-sm font-extrabold shadow-lg backdrop-blur-md -mt-4">
            <ShieldAlert className="w-4 h-4 text-brand-orange" />
            <span>पृष्ठ फेला परेन • Page Not Found</span>
          </div>
        </div>

        {/* Narrative */}
        <div className="max-w-xl space-y-3">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Oops! The destination you requested does not exist.
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            The listing, category, or portal route may have expired, moved to a verified URL, or is temporarily under maintenance. Use the search bar below to find any verified Nepal business.
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearchSubmit} className="w-full max-w-lg relative">
          <div className="relative flex items-center">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search 1,200+ verified businesses in Kathmandu, Biratnagar, Pokhara..."
              className="w-full bg-slate-900/90 border-2 border-brand-teal/40 hover:border-brand-teal focus:border-brand-orange rounded-2xl pl-12 pr-28 py-3.5 text-xs sm:text-sm text-white placeholder:text-slate-400 shadow-2xl focus:outline-none transition-all"
            />
            <button
              type="submit"
              className="absolute right-2 px-4 py-2 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-bold transition-all shadow-md cursor-pointer"
            >
              Search
            </button>
          </div>
        </form>

        {/* Quick Action Navigation Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-brand-orange to-brand-orange-hover hover:scale-105 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-brand-orange/20 transition-all cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage (गृहपृष्ठ फर्कनुहोस्)</span>
          </button>

          <button
            onClick={() => {
              if (onSelectCategory) onSelectCategory('all');
              else onNavigateHome();
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-800/90 hover:bg-slate-700/90 text-slate-200 border border-slate-700 hover:border-brand-teal-light text-xs sm:text-sm font-bold shadow-lg transition-all cursor-pointer"
          >
            <Compass className="w-4 h-4 text-brand-teal-light" />
            <span>Browse Complete Directory</span>
          </button>
        </div>

        {/* Popular Category Shortcuts */}
        <div className="pt-6 border-t border-white/10 w-full max-w-2xl">
          <span className="text-xs uppercase font-extrabold text-slate-400 tracking-wider block mb-3">
            Popular Verified Directory Categories
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {popularCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  if (onSelectCategory) {
                    onSelectCategory(cat.id);
                  } else {
                    onNavigateHome();
                  }
                }}
                className="px-3.5 py-1.5 rounded-full bg-slate-900/80 hover:bg-brand-teal hover:text-white border border-slate-700/80 text-xs font-semibold text-slate-300 transition-all cursor-pointer shadow-xs flex items-center gap-1.5"
              >
                <span>{cat.name}</span>
                <span className="text-[10px] text-brand-teal-light opacity-80">({cat.count})</span>
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* Emergency & Footer Strip */}
      <footer className="p-4 border-t border-white/10 bg-slate-950/80 backdrop-blur-md relative z-10 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2 text-slate-300">
          <PhoneCall className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-bold text-white">Emergency Dispatches in Nepal:</span>
          <span>Police: 100 • Ambulance: 102 • Fire: 101</span>
        </div>
        <div>
          <span>Clicks Library • Powered by ClickDigitals</span>
        </div>
      </footer>
    </div>
  );
};
