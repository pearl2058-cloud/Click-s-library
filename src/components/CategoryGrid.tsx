import React, { useState } from 'react';
import { 
  Hotel, 
  UtensilsCrossed, 
  Stethoscope, 
  GraduationCap, 
  Globe, 
  Laptop, 
  Compass, 
  Car, 
  Sparkles, 
  ShoppingBag, 
  Landmark, 
  Building2,
  ArrowRight,
  Plus,
  Edit3,
  Trash2,
  Layers,
  Heart,
  Camera,
  Coffee,
  Briefcase
} from 'lucide-react';
import { CategoryItem } from '../data/mockData';
import { BusinessListing, AuthUser } from '../types/directory';
import { CategoryModal } from './CategoryModal';

interface CategoryGridProps {
  categories?: CategoryItem[];
  onUpdateCategories?: React.Dispatch<React.SetStateAction<CategoryItem[]>>;
  selectedCategory: string;
  onSelectCategory: (catId: string) => void;
  listings?: BusinessListing[];
  currentUser?: AuthUser | null;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  categories = [],
  onUpdateCategories,
  selectedCategory,
  onSelectCategory,
  listings = [],
  currentUser,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [categoryToEdit, setCategoryToEdit] = useState<CategoryItem | null>(null);

  // Filter out 'all' category for the card grid
  const displayCategories = categories.filter((c) => c.id !== 'all');

  // Dynamically calculate live listing count for any category
  const getDynamicCount = (cat: CategoryItem) => {
    const catId = (cat.id || '').toLowerCase();
    const catName = (cat.name || '').toLowerCase();

    const matched = listings.filter((l) => {
      const lCat = (l.category || '').toLowerCase();
      if (lCat === catId || lCat === catName) return true;
      if (catId === 'hospitality' && (lCat.includes('hotel') || lCat.includes('stay') || lCat.includes('resort') || lCat.includes('hospitality'))) return true;
      if (catId === 'restaurants' && (lCat.includes('restaurant') || lCat.includes('dining') || lCat.includes('cafe') || lCat.includes('food'))) return true;
      if (catId === 'healthcare' && (lCat.includes('hospital') || lCat.includes('clinic') || lCat.includes('health') || lCat.includes('medical'))) return true;
      if (catId === 'education' && (lCat.includes('education') || lCat.includes('college') || lCat.includes('university') || lCat.includes('school'))) return true;
      if (catId === 'consultancy' && (lCat.includes('consultan') || lCat.includes('abroad'))) return true;
      if (catId === 'it-tech' && (lCat.includes('it') || lCat.includes('tech') || lCat.includes('software'))) return true;
      if (catId === 'travel' && (lCat.includes('travel') || lCat.includes('trek') || lCat.includes('tour'))) return true;
      if (catId === 'transport' && (lCat.includes('transport') || lCat.includes('taxi') || lCat.includes('rental'))) return true;
      if (catId === 'beauty-spa' && (lCat.includes('beauty') || lCat.includes('spa') || lCat.includes('salon'))) return true;
      if (catId === 'retail' && (lCat.includes('retail') || lCat.includes('shop') || lCat.includes('store'))) return true;
      if (catId === 'financial' && (lCat.includes('finan') || lCat.includes('bank') || lCat.includes('coop'))) return true;
      if (catId === 'government' && (lCat.includes('gov') || lCat.includes('ward') || lCat.includes('municipality'))) return true;
      return false;
    });

    return matched.length;
  };

  const getIcon = (id: string, iconName?: string) => {
    const key = (iconName || id).toLowerCase();
    if (key.includes('hotel') || key.includes('stay')) return <Hotel className="w-6 h-6 text-rose-500" />;
    if (key.includes('restaurant') || key.includes('utensils') || key.includes('food')) return <UtensilsCrossed className="w-6 h-6 text-purple-500" />;
    if (key.includes('health') || key.includes('stethoscope') || key.includes('hospital')) return <Stethoscope className="w-6 h-6 text-blue-500" />;
    if (key.includes('education') || key.includes('graduat') || key.includes('college')) return <GraduationCap className="w-6 h-6 text-indigo-600" />;
    if (key.includes('consultan') || key.includes('globe')) return <Globe className="w-6 h-6 text-cyan-600" />;
    if (key.includes('it') || key.includes('laptop') || key.includes('tech')) return <Laptop className="w-6 h-6 text-sky-500" />;
    if (key.includes('travel') || key.includes('compass') || key.includes('trek')) return <Compass className="w-6 h-6 text-amber-500" />;
    if (key.includes('transport') || key.includes('car')) return <Car className="w-6 h-6 text-emerald-500" />;
    if (key.includes('beauty') || key.includes('sparkle') || key.includes('spa')) return <Sparkles className="w-6 h-6 text-fuchsia-500" />;
    if (key.includes('retail') || key.includes('shop')) return <ShoppingBag className="w-6 h-6 text-teal-500" />;
    if (key.includes('financial') || key.includes('bank') || key.includes('landmark')) return <Landmark className="w-6 h-6 text-slate-600" />;
    if (key.includes('coffee') || key.includes('cafe')) return <Coffee className="w-6 h-6 text-amber-700" />;
    if (key.includes('heart')) return <Heart className="w-6 h-6 text-rose-600" />;
    if (key.includes('camera')) return <Camera className="w-6 h-6 text-violet-600" />;
    if (key.includes('briefcase')) return <Briefcase className="w-6 h-6 text-blue-600" />;
    return <Building2 className="w-6 h-6 text-blue-700" />;
  };

  const getHoverStyles = (id: string, color?: string) => {
    const key = (color || id).toLowerCase();
    if (key.includes('rose')) return 'hover:border-rose-500/50 hover:bg-slate-800/80 hover:shadow-rose-950/30';
    if (key.includes('purple') || key.includes('violet')) return 'hover:border-purple-500/50 hover:bg-slate-800/80 hover:shadow-purple-950/30';
    if (key.includes('blue')) return 'hover:border-blue-500/50 hover:bg-slate-800/80 hover:shadow-blue-950/30';
    if (key.includes('indigo')) return 'hover:border-indigo-500/50 hover:bg-slate-800/80 hover:shadow-indigo-950/30';
    if (key.includes('cyan')) return 'hover:border-cyan-500/50 hover:bg-slate-800/80 hover:shadow-cyan-950/30';
    if (key.includes('sky')) return 'hover:border-sky-500/50 hover:bg-slate-800/80 hover:shadow-sky-950/30';
    if (key.includes('amber') || key.includes('orange')) return 'hover:border-amber-500/50 hover:bg-slate-800/80 hover:shadow-amber-950/30';
    if (key.includes('emerald') || key.includes('green')) return 'hover:border-emerald-500/50 hover:bg-slate-800/80 hover:shadow-emerald-950/30';
    if (key.includes('teal')) return 'hover:border-teal-500/50 hover:bg-slate-800/80 hover:shadow-teal-950/30';
    return 'hover:border-cyan-500/40 hover:bg-slate-800/80 hover:shadow-cyan-950/30';
  };

  const getIconBg = (id: string) => {
    switch (id) {
      case 'hospitality': return 'bg-rose-950/70 border border-rose-800/50 text-rose-300';
      case 'restaurants': return 'bg-purple-950/70 border border-purple-800/50 text-purple-300';
      case 'healthcare': return 'bg-blue-950/70 border border-blue-800/50 text-blue-300';
      case 'education': return 'bg-indigo-950/70 border border-indigo-800/50 text-indigo-300';
      case 'consultancy': return 'bg-cyan-950/70 border border-cyan-800/50 text-cyan-300';
      case 'it-tech': return 'bg-sky-950/70 border border-sky-800/50 text-sky-300';
      case 'travel': return 'bg-amber-950/70 border border-amber-800/50 text-amber-300';
      case 'transport': return 'bg-emerald-950/70 border border-emerald-800/50 text-emerald-300';
      case 'beauty-spa': return 'bg-fuchsia-950/70 border border-fuchsia-800/50 text-fuchsia-300';
      case 'retail': return 'bg-teal-950/70 border border-teal-800/50 text-teal-300';
      case 'financial': return 'bg-slate-800/80 border border-slate-700/80 text-amber-300';
      case 'government': return 'bg-blue-950/70 border border-blue-800/50 text-blue-300';
      default: return 'bg-slate-850/80 border border-slate-700/80 text-cyan-300';
    }
  };

  const handleOpenAdd = () => {
    setCategoryToEdit(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (cat: CategoryItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setCategoryToEdit(cat);
    setIsModalOpen(true);
  };

  const handleDelete = (categoryId: string) => {
    if (onUpdateCategories) {
      onUpdateCategories((prev) => prev.filter((c) => c.id !== categoryId));
    }
  };

  const handleSave = (updated: CategoryItem) => {
    if (onUpdateCategories) {
      onUpdateCategories((prev) => {
        const index = prev.findIndex((c) => c.id === updated.id);
        if (index >= 0) {
          const copy = [...prev];
          copy[index] = updated;
          return copy;
        }
        return [...prev, updated];
      });
    }
  };

  const isSuperAdminOrAuthorized = currentUser && (
    currentUser.role === 'superadmin' || 
    ((currentUser as any).permissions && (currentUser as any).permissions.includes('manage_categories'))
  );

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Browse Every Category
          </h2>
          <p className="text-sm text-slate-300 max-w-2xl mt-1.5 leading-relaxed">
            Click any category card to browse verified, contactable businesses across Nepal. Cards update live counts automatically.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto shrink-0">
          {selectedCategory !== 'all' && (
            <button
              onClick={() => onSelectCategory('all')}
              className="text-xs font-semibold text-brand-teal-light hover:text-brand-teal underline cursor-pointer"
            >
              Reset to all categories
            </button>
          )}

          {onUpdateCategories && isSuperAdminOrAuthorized && (
            <button
              type="button"
              onClick={handleOpenAdd}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-brand-orange to-brand-orange-hover hover:from-brand-orange-hover hover:to-brand-orange text-white shadow-md shadow-brand-orange/20 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Category</span>
            </button>
          )}
        </div>
      </div>

      {/* Categories Grid with Responsive Columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
        {displayCategories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const liveCount = getDynamicCount(cat);
          const hoverClass = getHoverStyles(cat.id, cat.color);

          return (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`relative bg-slate-900/70 hover:bg-slate-850/90 backdrop-blur-xl rounded-3xl p-4 sm:p-5 border transition-all duration-300 flex items-start gap-4 cursor-pointer group shadow-lg hover:-translate-y-1 ${hoverClass} ${
                isSelected
                  ? 'border-brand-orange ring-2 ring-brand-orange/30 bg-slate-800/95 shadow-brand-orange/10'
                  : 'border-slate-800/80'
              }`}
            >
              {/* Circular Avatar / Badge Container */}
              <div 
                className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300 ${getIconBg(cat.id)}`}
              >
                {getIcon(cat.id, cat.icon)}
              </div>

              {/* Text Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h3 className="font-bold text-white text-base font-['Outfit'] group-hover:text-brand-orange transition-colors truncate">
                    {cat.name}
                  </h3>

                  {/* Edit Controls */}
                  {onUpdateCategories && isSuperAdminOrAuthorized && (
                    <button
                      type="button"
                      onClick={(e) => handleOpenEdit(cat, e)}
                      title={`Edit ${cat.name}`}
                      className="p-1 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <p className="text-xs text-slate-400 group-hover:text-slate-300 mt-1 line-clamp-2 leading-relaxed transition-colors">
                  {cat.description}
                </p>

                <div className="text-xs font-semibold text-cyan-400 group-hover:text-cyan-300 flex items-center gap-1.5 mt-2 transition-colors">
                  <span>{liveCount} {liveCount === 1 ? 'listing' : 'listings'}</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Category CRUD Modal */}
      {onUpdateCategories && (
        <CategoryModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          categoryToEdit={categoryToEdit}
          onSave={handleSave}
          onDelete={handleDelete}
          existingCategories={categories}
        />
      )}
    </section>
  );
};
