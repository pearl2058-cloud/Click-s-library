import React, { useState, useEffect } from 'react';
import { 
  X, 
  Check, 
  Trash2, 
  Compass, 
  MapPin, 
  TrendingUp, 
  Coins, 
  Building2, 
  Sparkles 
} from 'lucide-react';
import { ProvinceStat } from '../data/adminMockData';

interface ProvinceCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  provinceToEdit: ProvinceStat | null;
  onSave: (province: ProvinceStat) => void;
  onDelete?: (provinceId: string) => void;
  existingProvinces: ProvinceStat[];
}

const PROVINCE_THEMES = [
  { id: 'blue', label: 'Sapphire Blue', color: 'from-blue-500/10 to-indigo-500/10 text-blue-700 border-blue-200', hoverBg: 'hover:from-blue-50 hover:to-indigo-50' },
  { id: 'purple', label: 'Violet Purple', color: 'from-purple-500/10 to-violet-500/10 text-purple-700 border-purple-200', hoverBg: 'hover:from-purple-50 hover:to-violet-50' },
  { id: 'emerald', label: 'Emerald Green', color: 'from-emerald-500/10 to-teal-500/10 text-emerald-700 border-emerald-200', hoverBg: 'hover:from-emerald-50 hover:to-teal-50' },
  { id: 'amber', label: 'Amber Orange', color: 'from-amber-500/10 to-orange-500/10 text-amber-700 border-amber-200', hoverBg: 'hover:from-amber-50 hover:to-orange-50' },
  { id: 'rose', label: 'Crimson Rose', color: 'from-rose-500/10 to-pink-500/10 text-rose-700 border-rose-200', hoverBg: 'hover:from-rose-50 hover:to-pink-50' },
  { id: 'cyan', label: 'Cyan Glacier', color: 'from-cyan-500/10 to-sky-500/10 text-cyan-700 border-cyan-200', hoverBg: 'hover:from-cyan-50 hover:to-sky-50' },
  { id: 'teal', label: 'Teal Forest', color: 'from-teal-500/10 to-emerald-500/10 text-teal-700 border-teal-200', hoverBg: 'hover:from-teal-50 hover:to-emerald-50' },
];

export const ProvinceCardModal: React.FC<ProvinceCardModalProps> = ({
  isOpen,
  onClose,
  provinceToEdit,
  onSave,
  onDelete,
  existingProvinces,
}) => {
  const [name, setName] = useState('');
  const [nepaliName, setNepaliName] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [topCity, setTopCity] = useState('');
  const [growth, setGrowth] = useState('+20%');
  const [baseBusinesses, setBaseBusinesses] = useState(50);
  const [baseRevenueNPR, setBaseRevenueNPR] = useState(25000);
  const [selectedTheme, setSelectedTheme] = useState('blue');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (provinceToEdit) {
      setName(provinceToEdit.name);
      setNepaliName(provinceToEdit.nepaliName || '');
      setShortDescription(provinceToEdit.shortDescription || '');
      setTopCity(provinceToEdit.topCity || '');
      setGrowth(provinceToEdit.growth || '+20%');
      setBaseBusinesses(provinceToEdit.baseBusinesses ?? provinceToEdit.businesses ?? 50);
      setBaseRevenueNPR(provinceToEdit.baseRevenueNPR ?? provinceToEdit.revenueNPR ?? 25000);
      const foundTheme = PROVINCE_THEMES.find(t => provinceToEdit.color?.includes(t.id));
      setSelectedTheme(foundTheme ? foundTheme.id : 'blue');
    } else {
      setName('');
      setNepaliName('');
      setShortDescription('');
      setTopCity('');
      setGrowth('+15%');
      setBaseBusinesses(40);
      setBaseRevenueNPR(15000);
      setSelectedTheme('blue');
    }
    setShowDeleteConfirm(false);
    setError(null);
  }, [provinceToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedNepali = nepaliName.trim();
    const trimmedDesc = shortDescription.trim();
    const trimmedCity = topCity.trim();

    if (!trimmedName) {
      setError('Province / Region name is required.');
      return;
    }
    if (!trimmedDesc) {
      setError('Please provide a short description for this region card.');
      return;
    }
    if (!trimmedCity) {
      setError('Please enter the focal city (e.g. Pokhara, Biratnagar).');
      return;
    }

    const theme = PROVINCE_THEMES.find(t => t.id === selectedTheme) || PROVINCE_THEMES[0];
    const generatedId = provinceToEdit 
      ? provinceToEdit.id 
      : trimmedName.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const updatedProvince: ProvinceStat = {
      id: generatedId,
      name: trimmedName,
      nepaliName: trimmedNepali || trimmedName,
      shortDescription: trimmedDesc,
      topCity: trimmedCity,
      growth: growth.startsWith('+') ? growth : `+${growth}`,
      baseBusinesses: Number(baseBusinesses) || 0,
      businesses: Number(baseBusinesses) || 0,
      users: provinceToEdit?.users || Math.round((Number(baseBusinesses) || 10) * 6.5),
      baseRevenueNPR: Number(baseRevenueNPR) || 0,
      revenueNPR: Number(baseRevenueNPR) || 0,
      reviews: provinceToEdit?.reviews || Math.round((Number(baseBusinesses) || 10) * 2.8),
      color: theme.color,
      hoverBg: theme.hoverBg,
    };

    onSave(updatedProvince);
    onClose();
  };

  const currentTheme = PROVINCE_THEMES.find(t => t.id === selectedTheme) || PROVINCE_THEMES[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
      <div 
        className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#1e60f2] border border-blue-200 flex items-center justify-center shadow-2xs">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 font-['Outfit']">
                {provinceToEdit ? 'Edit Geographic Card' : 'Add Nepal Geographic Card'}
              </h2>
              <p className="text-xs text-slate-500">
                {provinceToEdit ? `Updating "${provinceToEdit.name}" metrics & regional description` : 'Add province or economic cluster with auto-updating percentages and revenue'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto flex-1">
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {error}
            </div>
          )}

          {/* Province Name & Nepali Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Province / Region Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Koshi Province"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#1e60f2] focus:ring-2 focus:ring-blue-100 font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Nepali Name (नेपाली नाम)
              </label>
              <input
                type="text"
                value={nepaliName}
                onChange={(e) => setNepaliName(e.target.value)}
                placeholder="e.g. कोशी प्रदेश"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#1e60f2] focus:ring-2 focus:ring-blue-100 font-medium"
              />
            </div>
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Short Description * (Displayed on Card)
            </label>
            <textarea
              rows={2}
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="e.g. Industrial corridor, Tea gardens, Eastern universities & Biratnagar healthcare network."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#1e60f2] focus:ring-2 focus:ring-blue-100 resize-none font-normal"
              required
            />
            <span className="text-[10px] text-slate-400 mt-1 block">Highlight regional economic traits and key hubs</span>
          </div>

          {/* Top City & Growth Rate */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Top Focal City / Hub *
              </label>
              <input
                type="text"
                value={topCity}
                onChange={(e) => setTopCity(e.target.value)}
                placeholder="e.g. Biratnagar / Dharan"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#1e60f2] focus:ring-2 focus:ring-blue-100 font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                YoY Growth Trend (%)
              </label>
              <input
                type="text"
                value={growth}
                onChange={(e) => setGrowth(e.target.value)}
                placeholder="e.g. +28%"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#1e60f2] focus:ring-2 focus:ring-blue-100 font-medium"
              />
            </div>
          </div>

          {/* Base Directory Count & Base Revenue */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Base Businesses Count
              </label>
              <input
                type="number"
                min="0"
                value={baseBusinesses}
                onChange={(e) => setBaseBusinesses(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#1e60f2] focus:ring-2 focus:ring-blue-100 font-medium"
              />
              <span className="text-[10px] text-slate-400 mt-1 block">Auto-increments with newly added businesses</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Base Annual Revenue (NPR / रू)
              </label>
              <input
                type="number"
                min="0"
                step="1000"
                value={baseRevenueNPR}
                onChange={(e) => setBaseRevenueNPR(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#1e60f2] focus:ring-2 focus:ring-blue-100 font-medium"
              />
              <span className="text-[10px] text-slate-400 mt-1 block">Auto-updates as businesses are verified or added</span>
            </div>
          </div>

          {/* Color Theme */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Card Color Accent & Hover Tint
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {PROVINCE_THEMES.map((theme) => {
                const isSelected = selectedTheme === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setSelectedTheme(theme.id)}
                    className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                      isSelected ? 'border-[#1e60f2] bg-blue-50 text-[#1e60f2] ring-2 ring-blue-200' : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{theme.label}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 ml-1" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Card Hover Preview */}
          <div className="pt-2">
            <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
              Live Card Hover Preview
            </span>
            <div className={`p-5 rounded-3xl bg-white border border-slate-200 shadow-2xs hover:shadow-lg hover:border-[#1e60f2]/50 transition-all duration-300 space-y-2 cursor-pointer bg-gradient-to-br ${currentTheme.color}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">{nepaliName || 'नेपाली नाम'}</span>
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {growth}
                </span>
              </div>
              <h4 className="font-extrabold text-base text-slate-900 font-['Outfit']">
                {name || 'Province Name Preview'}
              </h4>
              <p className="text-xs text-slate-600 line-clamp-2">
                {shortDescription || 'Short description preview for this geographic region.'}
              </p>
              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold">
                <span className="text-slate-700">{baseBusinesses} Businesses</span>
                <span className="text-[#1e60f2]">NPR {Number(baseRevenueNPR).toLocaleString()} Revenue</span>
              </div>
            </div>
          </div>

          {/* Delete confirmation */}
          {provinceToEdit && onDelete && (
            <div className="pt-4 border-t border-slate-100">
              {!showDeleteConfirm ? (
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(true)}
                  className="text-xs text-rose-600 hover:text-rose-700 font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete this province card</span>
                </button>
              ) : (
                <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 space-y-2">
                  <p className="text-xs font-bold text-rose-800">
                    Delete "{provinceToEdit.name}" geographic card?
                  </p>
                  <p className="text-[11px] text-rose-700">
                    This will remove the region card from the nationwide coverage directory and admin analytics.
                  </p>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        onDelete(provinceToEdit.id);
                        onClose();
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer shadow-2xs"
                    >
                      Confirm Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowDeleteConfirm(false)}
                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-medium hover:bg-slate-100 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Footer Submit Buttons */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-xs hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#1e60f2] hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
            >
              {provinceToEdit ? 'Save Province Changes' : 'Create Geographic Card'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
