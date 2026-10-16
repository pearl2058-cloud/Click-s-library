import React from 'react';
import { 
  Network, 
  ChevronRight, 
  Building2, 
  GraduationCap, 
  Stethoscope, 
  Laptop, 
  Hotel, 
  UtensilsCrossed, 
  ShieldAlert, 
  Scale, 
  MapPin,
  ExternalLink
} from 'lucide-react';
import { CATEGORIES, CITIES, EMERGENCY_CONTACTS } from '../data/mockData';
import { COMPETITORS } from '../data/comparisonsData';
import { BusinessListing } from '../types/directory';

interface SitemapViewProps {
  listings: BusinessListing[];
  onNavigate: (view: string, param?: string) => void;
  onSelectListing: (listing: BusinessListing) => void;
}

export const SitemapView: React.FC<SitemapViewProps> = ({
  listings,
  onNavigate,
  onSelectListing,
}) => {
  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <button onClick={() => onNavigate('home')} className="hover:text-slate-900 cursor-pointer">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-red-600">HTML Sitemap & SEO Directory Index</span>
        </nav>

        {/* Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200 text-slate-800 text-xs font-bold">
            <Network className="w-4 h-4 text-slate-600" />
            <span>Semantic Site Architecture</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit']">
            Sitemap & Directory Index
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
            Index of all verified businesses, universities, healthcare centers, emergency helplines, cities, and comparison reviews across Clicks Library.
          </p>
        </div>

        {/* Section 1: Main Pages & Tools */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
          <h2 className="font-extrabold text-lg text-slate-900 font-['Outfit'] flex items-center gap-2">
            <Building2 className="w-5 h-5 text-red-600" />
            <span>Main Platform Pages</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
            <button
              onClick={() => onNavigate('home')}
              className="p-3 rounded-xl bg-slate-50 hover:bg-red-50 text-left font-semibold text-slate-800 hover:text-red-600 transition-colors border border-slate-200 flex items-center justify-between"
            >
              <span>Directory Homepage & Search</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => onNavigate('compare-hub')}
              className="p-3 rounded-xl bg-slate-50 hover:bg-red-50 text-left font-semibold text-slate-800 hover:text-red-600 transition-colors border border-slate-200 flex items-center justify-between"
            >
              <span>Directory Comparison Hub (/compare)</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => onNavigate('saved')}
              className="p-3 rounded-xl bg-slate-50 hover:bg-red-50 text-left font-semibold text-slate-800 hover:text-red-600 transition-colors border border-slate-200 flex items-center justify-between"
            >
              <span>Saved Places & Bookmarks</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Section 2: Competitor Comparison Pages (SEO Slugs) */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
          <h2 className="font-extrabold text-lg text-slate-900 font-['Outfit'] flex items-center gap-2">
            <Scale className="w-5 h-5 text-indigo-600" />
            <span>SEO Comparison Pages (Competitor Slugs)</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            {COMPETITORS.map((c) => (
              <button
                key={c.slug}
                onClick={() => onNavigate('compare-item', c.slug)}
                className="p-3 rounded-xl bg-slate-50 hover:bg-indigo-50 text-left font-medium text-slate-800 hover:text-indigo-700 transition-colors border border-slate-200 flex items-center justify-between"
              >
                <div>
                  <span className="font-bold block text-slate-900">/compare/{c.slug}</span>
                  <span className="text-slate-500 text-xs">{c.name} vs Clicks Library</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* Section 3: Verified Businesses & Institutions */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
          <h2 className="font-extrabold text-lg text-slate-900 font-['Outfit'] flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-emerald-600" />
            <span>Indexed Verified Institutions & Businesses ({listings.length})</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            {listings.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectListing(item)}
                className="p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 text-left transition-all border border-slate-200 cursor-pointer group"
              >
                <span className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors block truncate">
                  {item.name}
                </span>
                <span className="text-slate-500 text-[11px] block truncate">
                  {item.area}, {item.city} • {item.subcategory}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Cities & Regions */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
          <h2 className="font-extrabold text-lg text-slate-900 font-['Outfit'] flex items-center gap-2">
            <MapPin className="w-5 h-5 text-red-600" />
            <span>Coverage by Cities & Hubs</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            {CITIES.filter(c => c !== 'All Cities').map((city) => (
              <span
                key={city}
                className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-semibold"
              >
                {city}, Nepal
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
