import React, { useState } from 'react';
import { 
  Compass, 
  MapPin, 
  TrendingUp, 
  Coins, 
  Building2, 
  Plus, 
  Edit3, 
  Trash2, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck,
  Sparkles,
  Users
} from 'lucide-react';
import { ProvinceStat } from '../data/adminMockData';
import { BusinessListing } from '../types/directory';
import { ProvinceCardModal } from './ProvinceCardModal';

interface NepalGeographicSectionProps {
  provinces: ProvinceStat[];
  onUpdateProvinces: React.Dispatch<React.SetStateAction<ProvinceStat[]>>;
  listings: BusinessListing[];
  selectedCity?: string;
  onSelectProvince: (provinceName: string) => void;
  isAdmin?: boolean;
}

export const NepalGeographicSection: React.FC<NepalGeographicSectionProps> = ({
  provinces,
  onUpdateProvinces,
  listings,
  selectedCity,
  onSelectProvince,
  isAdmin = false,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [provinceToEdit, setProvinceToEdit] = useState<ProvinceStat | null>(null);

  // Dynamic calculation for all provinces:
  // Count entries, percentages, and revenue in NPR dynamically!
  const calculatedProvinces = provinces.map((p) => {
    // Match listings belonging to this province or its top city
    const matchedListings = listings.filter((l) => {
      const pName = (p.name || '').toLowerCase();
      const lProvince = (l.province || '').toLowerCase();
      if (lProvince && (lProvince.includes(pName) || pName.includes(lProvince))) return true;
      
      // Also match cities associated with this province
      const pCity = (p.topCity || '').toLowerCase();
      const lCity = (l.city || '').toLowerCase();
      if (lCity && pCity.includes(lCity)) return true;
      return false;
    });

    const currentBusinesses = (p.baseBusinesses ?? p.businesses ?? 0) + matchedListings.length;
    
    // Revenue calculated dynamically:
    // Base revenue + dynamic listing monetization (Verified listings: NPR 5,000, Featured: NPR 12,000, Standard: NPR 2,500)
    const listingRevenue = matchedListings.reduce((sum, item) => {
      let fee = 2500;
      if (item.isFeatured) fee += 12000;
      if (item.isVerified) fee += 5000;
      return sum + fee;
    }, 0);

    const dynamicRevenue = (p.baseRevenueNPR ?? p.revenueNPR ?? 0) + listingRevenue;

    return {
      ...p,
      currentBusinesses,
      dynamicRevenue,
      matchedListingsCount: matchedListings.length,
    };
  });

  // Calculate total across all provinces for real percentage
  const totalBusinessesAcrossAll = calculatedProvinces.reduce((sum, p) => sum + p.currentBusinesses, 0);

  const handleOpenAdd = () => {
    setProvinceToEdit(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p: ProvinceStat, e: React.MouseEvent) => {
    e.stopPropagation();
    setProvinceToEdit(p);
    setIsModalOpen(true);
  };

  const handleDelete = (provinceId: string) => {
    onUpdateProvinces((prev) => prev.filter((p) => p.id !== provinceId && p.name !== provinceId));
  };

  const handleSave = (updated: ProvinceStat) => {
    onUpdateProvinces((prev) => {
      const index = prev.findIndex((p) => (p.id && p.id === updated.id) || p.name === updated.name);
      if (index >= 0) {
        const copy = [...prev];
        copy[index] = updated;
        return copy;
      }
      return [...prev, updated];
    });
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-teal/15 text-brand-teal-light text-xs font-bold border border-brand-teal/30 mb-2">
            <Compass className="w-3.5 h-3.5 text-brand-teal-light" />
            <span>Nepal Geographic Distribution & 7 Provinces Hub</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Nationwide Geographic Coverage
          </h2>
          <p className="text-sm text-slate-300 max-w-2xl mt-1.5 leading-relaxed">
            Click any province card to filter businesses. All regional counts, directory percentages, and estimated commercial revenue automatically update as new entries are added.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
          <button
            type="button"
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-brand-orange to-brand-orange-hover hover:from-brand-orange-hover hover:to-brand-orange text-white shadow-md shadow-brand-orange/20 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Province / Region</span>
          </button>
        </div>
      </div>

      {/* 7 Province Geographic Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
        {calculatedProvinces.map((p) => {
          const percentage = totalBusinessesAcrossAll > 0
            ? ((p.currentBusinesses / totalBusinessesAcrossAll) * 100).toFixed(1)
            : '0.0';

          return (
            <div
              key={p.id || p.name}
              onClick={() => onSelectProvince(p.name)}
              className="group relative bg-slate-900/70 hover:bg-slate-850/90 backdrop-blur-xl rounded-3xl p-4 sm:p-5 border border-slate-800/80 hover:border-brand-orange/50 shadow-lg hover:shadow-brand-orange/10 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between text-white"
            >
              <div>
                {/* Top Row: Nepali Name & Growth / Edit Controls */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-slate-400 group-hover:text-brand-orange transition-colors">
                    {p.nepaliName}
                  </span>
                  
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-emerald-300 bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-800/50 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-emerald-400" />
                      {p.growth}
                    </span>

                    {/* Quick Edit Button */}
                    <button
                      type="button"
                      onClick={(e) => handleOpenEdit(p, e)}
                      title={`Edit ${p.name}`}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-brand-orange hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Province Title */}
                <h3 className="font-extrabold text-base text-white font-['Outfit'] group-hover:text-brand-orange transition-colors flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-brand-teal-light shrink-0" />
                  <span>{p.name}</span>
                </h3>

                {/* Short Description */}
                <p className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors mt-1.5 line-clamp-2 leading-relaxed">
                  {p.shortDescription}
                </p>

                {/* Hub City & Live Business Count */}
                <div className="mt-3.5 pt-3 border-t border-slate-800/80 group-hover:border-slate-700 transition-colors flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium truncate max-w-[140px]">
                    📍 {p.topCity}
                  </span>
                  <span className="font-bold text-slate-200 group-hover:text-white">
                    {p.currentBusinesses.toLocaleString()} Businesses
                  </span>
                </div>
              </div>

              {/* Bottom Metrics: Auto-Updated Percentage & Revenue */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 group-hover:border-slate-700 transition-colors flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                    Directory Share
                  </span>
                  <span className="text-xs font-extrabold text-brand-teal-light group-hover:text-brand-teal">
                    {percentage}% of Nepal
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                    Est. Revenue (NPR)
                  </span>
                  <span className="text-xs font-extrabold text-amber-400 group-hover:text-amber-300">
                    रू {p.dynamicRevenue.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Hover Click Indicator Bar */}
              <div className="mt-3 flex items-center justify-between text-[11px] font-bold text-brand-orange opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Filter listings in {p.name}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal for Creating / Editing Geographic Cards */}
      <ProvinceCardModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        provinceToEdit={provinceToEdit}
        onSave={handleSave}
        onDelete={handleDelete}
        existingProvinces={provinces}
      />
    </section>
  );
};
