import React from 'react';
import { 
  Search, 
  MapPin, 
  ShieldCheck, 
  GraduationCap, 
  MessageCircle,
  Building,
  Clock,
  Coins
} from 'lucide-react';
import { CATEGORIES, CITIES } from '../data/mockData';

interface HeroSectionProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (c: string) => void;
  selectedCity: string;
  setSelectedCity: (c: string) => void;
  onSearchSubmit: () => void;
  onOpenFluidShowcase?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedCity,
  setSelectedCity,
  onSearchSubmit,
  onOpenFluidShowcase,
}) => {

  const quickSearches = [
    { label: '24/7 Tertiary Hospitals', query: 'Hospital', cat: 'healthcare' },
    { label: 'Central Universities', query: 'University', cat: 'education' },
    { label: 'Software & AI Firms', query: 'Software', cat: 'it-tech' },
    { label: 'Heritage & Safari Lodges', query: 'Lodge', cat: 'hospitality' },
    { label: 'EV Fast Charging (NEA)', query: 'EV', cat: 'emergency' },
    { label: 'Class-A Banks (NPR)', query: 'Bank', cat: 'financial' },
  ];

  const handleQuickSearch = (item: typeof quickSearches[0]) => {
    setSearchQuery(item.query);
    setSelectedCategory(item.cat);
    onSearchSubmit();
  };

  return (
    <section className="relative overflow-hidden bg-slate-950/40 text-white py-12 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-800/80 backdrop-blur-[2px]">
      {/* Background Decorative Himalayan Contour Elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none z-1">
        <svg className="w-full h-full object-cover" viewBox="0 0 1440 400" fill="none">
          <path d="M0,192L60,176C120,160,240,128,360,138.7C480,149,600,203,720,208C840,213,960,171,1080,144C1200,117,1320,107,1380,101.3L1440,96L1440,400L1380,400C1320,400,1200,400,1080,400C960,400,840,400,720,400C600,400,480,400,360,400C240,400,120,400,60,400L0,400Z" fill="white" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6 pointer-events-auto">
        {/* Top pill badge */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs sm:text-sm text-slate-200 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-bold text-emerald-400">Clicks Library</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">Nepal's Premier Smart Directory</span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-['Outfit'] text-white">
          Real-Time Verified Directory for <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-brand-orange via-amber-300 to-brand-teal-light bg-clip-text text-transparent">
            The Whole of Nepal
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
          Search authentic registered enterprises, apex hospitals, universities, tech innovators, and emergency helplines across all 7 provinces with live opening hours and instant WhatsApp connectivity.
        </p>

        {/* Main Search Filter Box */}
        <div className="max-w-4xl mx-auto bg-slate-900/80 backdrop-blur-2xl rounded-3xl p-2.5 sm:p-3.5 shadow-2xl border border-slate-700/80 text-white">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              onSearchSubmit();
            }}
            className="flex flex-col md:flex-row items-center gap-2"
          >
            {/* Keyword Input */}
            <div className="relative flex-1 w-full flex items-center">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search verified business, university, hospital, or city..."
                className="w-full pl-11 pr-4 py-3 text-sm sm:text-base rounded-2xl border border-slate-800 bg-slate-950/60 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal/40 focus:bg-slate-950/90 focus:outline-hidden text-white placeholder:text-slate-500 font-medium transition-colors"
              />
            </div>

            {/* Category Dropdown */}
            <div className="w-full md:w-56 relative border-t md:border-t-0 md:border-l border-slate-800/80 pt-2 md:pt-0">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3.5 py-3 text-sm rounded-2xl bg-slate-950/60 md:bg-transparent border border-slate-800 md:border-transparent focus:outline-hidden text-slate-200 font-semibold cursor-pointer"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id} className="bg-slate-900 text-slate-200">
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* City Dropdown */}
            <div className="w-full md:w-48 relative border-t md:border-t-0 md:border-l border-slate-800/80 pt-2 md:pt-0">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 text-brand-teal-light ml-2.5 shrink-0" />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full pl-2 pr-4 py-3 text-sm rounded-2xl bg-slate-950/60 md:bg-transparent border border-slate-800 md:border-transparent focus:outline-hidden text-slate-200 font-semibold cursor-pointer"
                >
                  {CITIES.map((city) => (
                    <option key={city} value={city} className="bg-slate-900 text-slate-200">
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="w-full md:w-auto px-7 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-brand-orange to-brand-teal hover:from-brand-orange-hover hover:to-brand-teal-hover transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-brand-orange/25 active:scale-98"
            >
              <Search className="w-4 h-4 text-white" />
              <span>Explore</span>
            </button>
          </form>
        </div>

        {/* Quick Search Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs">
          <span className="text-slate-400 font-medium">Quick Discovery:</span>
          {quickSearches.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleQuickSearch(item)}
              className="px-3 py-1 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-brand-orange hover:border-brand-orange/40 border border-slate-700/80 transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Feature Trust Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-800/80 text-slate-300 text-xs sm:text-sm">
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>100% Real Verified Listings</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Clock className="w-4 h-4 text-amber-400" />
            <span>Real-Time NPT Operating Hours</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>Direct WhatsApp Connectivity</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Coins className="w-4 h-4 text-rose-400" />
            <span>All Rates in NPR (रू)</span>
          </div>
        </div>
      </div>
    </section>
  );
};
