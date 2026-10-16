import React, { useState, useEffect } from 'react';
import { 
  X, 
  Check, 
  Trash2, 
  Plus, 
  Sparkles, 
  Layers, 
  Hotel, 
  UtensilsCrossed, 
  Stethoscope, 
  GraduationCap, 
  Globe, 
  Laptop, 
  Compass, 
  Car, 
  ShoppingBag, 
  Landmark, 
  Building2,
  Heart,
  Camera,
  Coffee,
  Briefcase
} from 'lucide-react';
import { CategoryItem } from '../data/mockData';

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  categoryToEdit: CategoryItem | null;
  onSave: (category: CategoryItem) => void;
  onDelete?: (categoryId: string) => void;
  existingCategories: CategoryItem[];
}

export const AVAILABLE_ICONS = [
  { id: 'Hotel', label: 'Hotel & Stays', icon: Hotel },
  { id: 'UtensilsCrossed', label: 'Restaurants & Dining', icon: UtensilsCrossed },
  { id: 'Stethoscope', label: 'Healthcare & Hospital', icon: Stethoscope },
  { id: 'GraduationCap', label: 'Education & College', icon: GraduationCap },
  { id: 'Globe', label: 'Consultancy & Global', icon: Globe },
  { id: 'Laptop', label: 'IT & Software', icon: Laptop },
  { id: 'Compass', label: 'Travel & Trekking', icon: Compass },
  { id: 'Car', label: 'Transport & Vehicles', icon: Car },
  { id: 'Sparkles', label: 'Beauty & Wellness', icon: Sparkles },
  { id: 'ShoppingBag', label: 'Retail & Shopping', icon: ShoppingBag },
  { id: 'Landmark', label: 'Finance & Banking', icon: Landmark },
  { id: 'Building2', label: 'Government & Corporate', icon: Building2 },
  { id: 'Heart', label: 'NGO & Community', icon: Heart },
  { id: 'Camera', label: 'Media & Photography', icon: Camera },
  { id: 'Coffee', label: 'Café & Bakery', icon: Coffee },
  { id: 'Briefcase', label: 'Professional Services', icon: Briefcase },
];

export const COLOR_THEMES = [
  { id: 'rose', label: 'Rose Coral', bg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-200', hoverBg: 'hover:bg-rose-50/90' },
  { id: 'purple', label: 'Purple Violet', bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200', hoverBg: 'hover:bg-purple-50/90' },
  { id: 'blue', label: 'Royal Blue', bg: 'bg-blue-50', text: 'text-[#1e60f2]', border: 'border-blue-200', hoverBg: 'hover:bg-blue-50/90' },
  { id: 'indigo', label: 'Deep Indigo', bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-200', hoverBg: 'hover:bg-indigo-50/90' },
  { id: 'cyan', label: 'Cyan Ocean', bg: 'bg-cyan-50', text: 'text-cyan-600', border: 'border-cyan-200', hoverBg: 'hover:bg-cyan-50/90' },
  { id: 'sky', label: 'Sky Blue', bg: 'bg-sky-50', text: 'text-sky-600', border: 'border-sky-200', hoverBg: 'hover:bg-sky-50/90' },
  { id: 'amber', label: 'Amber Gold', bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-200', hoverBg: 'hover:bg-amber-50/90' },
  { id: 'emerald', label: 'Emerald Mint', bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-200', hoverBg: 'hover:bg-emerald-50/90' },
  { id: 'fuchsia', label: 'Fuchsia Pink', bg: 'bg-fuchsia-50', text: 'text-fuchsia-600', border: 'border-fuchsia-200', hoverBg: 'hover:bg-fuchsia-50/90' },
  { id: 'teal', label: 'Teal Jade', bg: 'bg-teal-50', text: 'text-teal-600', border: 'border-teal-200', hoverBg: 'hover:bg-teal-50/90' },
  { id: 'slate', label: 'Slate Platinum', bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-300', hoverBg: 'hover:bg-slate-100/90' },
];

export const CategoryModal: React.FC<CategoryModalProps> = ({
  isOpen,
  onClose,
  categoryToEdit,
  onSave,
  onDelete,
  existingCategories,
}) => {
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('Building2');
  const [selectedColor, setSelectedColor] = useState('blue');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (categoryToEdit) {
      setName(categoryToEdit.name);
      setSlug(categoryToEdit.id);
      setDescription(categoryToEdit.description || '');
      setSelectedIcon(categoryToEdit.icon || 'Building2');
      // match color
      const foundTheme = COLOR_THEMES.find(t => categoryToEdit.color?.includes(t.id));
      setSelectedColor(foundTheme ? foundTheme.id : 'blue');
    } else {
      setName('');
      setSlug('');
      setDescription('');
      setSelectedIcon('Building2');
      setSelectedColor('blue');
    }
    setShowDeleteConfirm(false);
    setError(null);
  }, [categoryToEdit, isOpen]);

  if (!isOpen) return null;

  const handleNameChange = (val: string) => {
    setName(val);
    if (!categoryToEdit) {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
      setSlug(generatedSlug);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedDesc = description.trim();
    const trimmedSlug = (slug || trimmedName.toLowerCase().replace(/[^a-z0-9]+/g, '-')).trim();

    if (!trimmedName) {
      setError('Category name is required.');
      return;
    }
    if (!trimmedDesc) {
      setError('Please provide a short description for this category card.');
      return;
    }
    if (!trimmedSlug) {
      setError('Category slug is required.');
      return;
    }

    // Check duplicate slug if creating new
    if (!categoryToEdit) {
      const isDuplicate = existingCategories.some(c => c.id.toLowerCase() === trimmedSlug.toLowerCase());
      if (isDuplicate) {
        setError(`A category with identifier "${trimmedSlug}" already exists. Please choose a different slug.`);
        return;
      }
    }

    const theme = COLOR_THEMES.find(t => t.id === selectedColor) || COLOR_THEMES[2];
    const colorClass = `${theme.bg} ${theme.text} ${theme.border}`;

    const updatedCat: CategoryItem = {
      id: categoryToEdit ? categoryToEdit.id : trimmedSlug,
      name: trimmedName,
      description: trimmedDesc,
      icon: selectedIcon,
      count: categoryToEdit?.count || 0,
      color: colorClass,
    };

    onSave(updatedCat);
    onClose();
  };

  const SelectedIconComp = AVAILABLE_ICONS.find(i => i.id === selectedIcon)?.icon || Building2;
  const currentTheme = COLOR_THEMES.find(t => t.id === selectedColor) || COLOR_THEMES[2];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
      <div 
        className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${currentTheme.bg} ${currentTheme.text} border ${currentTheme.border} shadow-2xs`}>
              <SelectedIconComp className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 font-['Outfit']">
                {categoryToEdit ? 'Edit Category Card' : 'Create New Category Card'}
              </h2>
              <p className="text-xs text-slate-500">
                {categoryToEdit ? `Updating "${categoryToEdit.name}" taxonomy & description` : 'Add a new business sector with auto-updating directory counters'}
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

          {/* Category Name & Slug */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Category Title *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Organic Agribusiness"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#1e60f2] focus:ring-2 focus:ring-blue-100 font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Category Slug / ID *
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ''))}
                placeholder="e.g. agribusiness"
                disabled={!!categoryToEdit}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#1e60f2] focus:ring-2 focus:ring-blue-100 font-mono disabled:bg-slate-100 disabled:text-slate-500"
                required
              />
              <span className="text-[10px] text-slate-400 mt-1 block">Used internally for business classification</span>
            </div>
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Short Description * (Displayed on Card)
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Tea estates, organic dairy farms, cardamom processing and seed suppliers across Nepal."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#1e60f2] focus:ring-2 focus:ring-blue-100 resize-none font-normal"
              required
            />
            <span className="text-[10px] text-slate-400 mt-1 block">Keep concise (1-2 sentences) for clean card presentation</span>
          </div>

          {/* Icon Picker */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Select Icon Emblem
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {AVAILABLE_ICONS.map((item) => {
                const Icon = item.icon;
                const isSelected = selectedIcon === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIcon(item.id)}
                    title={item.label}
                    className={`p-2.5 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                      isSelected 
                        ? 'border-[#1e60f2] bg-blue-50 text-[#1e60f2] shadow-xs ring-2 ring-blue-200' 
                        : 'border-slate-200 hover:border-slate-300 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Theme */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Card Color Theme & Hover Accent
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {COLOR_THEMES.map((theme) => {
                const isSelected = selectedColor === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setSelectedColor(theme.id)}
                    className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${theme.bg} ${theme.text} ${theme.border} ${
                      isSelected ? 'ring-2 ring-slate-900 shadow-xs' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <span>{theme.label}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 ml-1" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Card Preview */}
          <div className="pt-2">
            <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
              Live Card Hover Preview
            </span>
            <div className={`p-4 rounded-2xl border border-slate-200/90 shadow-2xs transition-all duration-200 flex items-start gap-3.5 bg-white ${currentTheme.hoverBg} hover:shadow-md cursor-pointer`}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-2xs ${currentTheme.bg} ${currentTheme.text} border ${currentTheme.border}`}>
                <SelectedIconComp className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-slate-900 text-sm font-['Outfit']">
                  {name || 'Category Title Preview'}
                </h4>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                  {description || 'Short description preview explaining this sector across Nepal.'}
                </p>
                <span className="text-xs font-bold text-[#1e60f2] mt-2 inline-block">
                  Auto-updated with business entries →
                </span>
              </div>
            </div>
          </div>

          {/* Danger Zone: Delete Option for Existing Category */}
          {categoryToEdit && onDelete && (
            <div className="pt-4 border-t border-slate-100">
              {!showDeleteConfirm ? (
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(true)}
                  className="text-xs text-rose-600 hover:text-rose-700 font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete this category card</span>
                </button>
              ) : (
                <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 space-y-2">
                  <p className="text-xs font-bold text-rose-800">
                    Are you sure you want to delete "{categoryToEdit.name}"?
                  </p>
                  <p className="text-[11px] text-rose-700">
                    This will remove the category card from the public homepage and admin dashboard. Listings previously under this category will still exist.
                  </p>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        onDelete(categoryToEdit.id);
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
              {categoryToEdit ? 'Save Category Changes' : 'Create Category Card'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
