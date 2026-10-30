import React, { useEffect, useState, useRef } from 'react';
import { 
  Search, 
  Sparkles, 
  Menu, 
  X, 
  ChevronDown, 
  Scale, 
  ShieldAlert, 
  Bookmark, 
  Clock, 
  CheckCircle2, 
  Building2, 
  User, 
  Briefcase, 
  ShieldCheck,
  Stethoscope,
  GraduationCap,
  Laptop,
  Hotel,
  UtensilsCrossed,
  Compass,
  Landmark,
  Calendar,
  BookOpen
} from 'lucide-react';
import { getNepalTime, NepalTimeState } from '../utils/nepalTime';
import { CATEGORIES } from '../data/mockData';
import { AuthModal } from './AuthModal';
import { BusinessListing, AuthUser } from '../types/directory';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string, param?: string) => void;
  savedCount: number;
  onOpenAddBusiness: () => void;
  onOpenEmergency: () => void;
  searchQuery?: string;
  setSearchQuery?: (q: string) => void;
  onSearchSubmit?: () => void;
  selectedCategory?: string;
  setSelectedCategory?: (c: string) => void;
  listings?: BusinessListing[];
  onSelectListing?: (listing: BusinessListing) => void;
  currentUser?: AuthUser | null;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  savedCount,
  onOpenAddBusiness,
  onOpenEmergency,
  searchQuery = '',
  setSearchQuery,
  onSearchSubmit,
  selectedCategory = 'all',
  setSelectedCategory,
  listings = [],
  onSelectListing,
  currentUser = null,
  onLogout,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoriesDropdownOpen, setIsCategoriesDropdownOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [nepalTime, setNepalTime] = useState<NepalTimeState>(getNepalTime());

  const categoriesDropdownRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Update real-time clock every 10 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setNepalTime(getNepalTime());
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (categoriesDropdownRef.current && !categoriesDropdownRef.current.contains(e.target as Node)) {
        setIsCategoriesDropdownOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit();
    } else {
      if (currentView !== 'home') {
        onNavigate('home');
      }
      setTimeout(() => {
        const el = document.getElementById('directory-results');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const handleSelectCategory = (catId: string) => {
    if (setSelectedCategory) {
      setSelectedCategory(catId);
    }
    setIsCategoriesDropdownOpen(false);
    if (currentView !== 'home') {
      onNavigate('home');
    }
    setTimeout(() => {
      const el = document.getElementById('directory-results');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 shadow-lg text-slate-100 transition-colors">
        {/* Main Sleek Navigation Bar matching uploaded screenshot */}
        <div className="max-w-10xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-3 lg:gap-6">
            
            {/* Left: Brand Identity Logo */}
            <div 
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 cursor-pointer shrink-0 select-none group"
            >
              {/* ClickDigitals Logo container */}
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white p-1 flex items-center justify-center shadow-md shadow-brand-orange/20 group-hover:scale-105 transition-transform shrink-0 border border-slate-700/50">
                <img 
                  src="/assets/aistudio/image_384131dd.png" 
                  alt="ClickDigitals Logo" 
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Brand Text: Clicks (white) + Library (brand orange) */}
              <div className="flex flex-col justify-center">
                <div className="flex items-center">
                  <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-white font-['Outfit']">
                    Clicks<span className="text-brand-orange">Library</span>
                  </span>
                </div>
                <span className="hidden sm:inline-block text-[9px] uppercase font-bold tracking-widest text-brand-teal-light leading-none -mt-0.5">
                  by ClickDigitals
                </span>
              </div>
            </div>

            {/* Pill Search Form in Header */}
            <form 
              onSubmit={handleSearchFormSubmit}
              className="hidden md:flex items-center gap-2 flex-1 max-w-sm lg:max-w-md xl:max-w-lg"
            >
              <div className="flex items-center rounded-full border border-slate-700/80 bg-slate-900/80 hover:border-slate-600 focus-within:border-brand-teal focus-within:ring-2 focus-within:ring-brand-teal/20 transition-all px-3.5 py-2 w-full shadow-inner">
                <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery && setSearchQuery(e.target.value)}
                  placeholder="Search hotels, clinics, colleges..."
                  className="bg-transparent border-none outline-none text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 w-full font-medium"
                />
              </div>

              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-brand-orange to-brand-orange-hover hover:from-brand-orange-hover hover:to-brand-orange text-white text-xs sm:text-sm font-semibold px-5 py-2 shadow-md shadow-brand-orange/20 transition-colors shrink-0 cursor-pointer active:scale-98"
              >
                Search
              </button>
            </form>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-slate-300 shrink-0">
              <button
                onClick={() => {
                  if (setSearchQuery) setSearchQuery('');
                  if (setSelectedCategory) setSelectedCategory('all');
                  onNavigate('home');
                  const el = document.getElementById('directory-results');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`hover:text-brand-orange transition-colors cursor-pointer ${
                  currentView === 'home' && !searchQuery ? 'text-brand-orange font-semibold' : ''
                }`}
              >
                Browse
              </button>

              {/* Categories Dropdown */}
              <div className="relative" ref={categoriesDropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsCategoriesDropdownOpen(!isCategoriesDropdownOpen)}
                  className="flex items-center gap-1 hover:text-brand-teal-light transition-colors cursor-pointer py-1"
                >
                  <span>Categories</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isCategoriesDropdownOpen ? 'rotate-180 text-brand-orange' : 'text-slate-400'}`} />
                </button>

                {isCategoriesDropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-slate-900/95 backdrop-blur-2xl rounded-2xl shadow-2xl border border-slate-700/80 p-2 z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="p-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Explore Sectors
                    </div>
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleSelectCategory(cat.id)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                          selectedCategory === cat.id ? 'bg-brand-teal/20 text-brand-teal-light border border-brand-teal/40' : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                        }`}
                      >
                        <span>{cat.name}</span>
                        {cat.count && (
                          <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded-full">
                            {cat.count}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Emergency */}
              <button
                onClick={onOpenEmergency}
                className="hover:text-rose-400 transition-colors cursor-pointer font-medium text-slate-300"
              >
                Emergency
              </button>

              {/* Compare */}
              <button
                onClick={() => onNavigate('compare-hub')}
                className={`hover:text-brand-orange transition-colors cursor-pointer ${
                  currentView.startsWith('compare') ? 'text-brand-orange font-semibold' : ''
                }`}
              >
                Compare
              </button>

              {/* Calendar */}
              <button
                onClick={() => onNavigate('calendar')}
                className={`flex items-center gap-1.5 hover:text-brand-orange transition-colors cursor-pointer ${
                  currentView === 'calendar' ? 'text-brand-orange font-semibold' : ''
                }`}
              >
                <Calendar className="w-4 h-4 text-slate-400" />
                <span>Calendar</span>
              </button>

              {/* Blog */}
              <button
                onClick={() => onNavigate('blog')}
                className={`flex items-center gap-1.5 hover:text-brand-orange transition-colors cursor-pointer ${
                  currentView === 'blog' ? 'text-brand-orange font-semibold' : ''
                }`}
              >
                <BookOpen className="w-4 h-4 text-slate-400" />
                <span>Blog</span>
              </button>
            </nav>

            {/* Right Action: User Icon button */}
            <div className="hidden sm:flex items-center shrink-0">
              {currentUser ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="w-10 h-10 rounded-full border border-slate-700 hover:border-slate-600 bg-slate-900/80 hover:bg-slate-800 text-slate-100 shadow-md transition-all cursor-pointer flex items-center justify-center relative active:scale-95"
                    title={`Account: ${currentUser.name}`}
                    aria-label="User Account Menu"
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                      currentUser.role === 'superadmin' ? 'bg-emerald-600' : currentUser.role === 'owner' ? 'bg-indigo-600' : 'bg-blue-600'
                    }`}>
                      {currentUser.name[0]?.toUpperCase() || <User className="w-4 h-4 text-white" />}
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-slate-900" />
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-slate-900/95 backdrop-blur-2xl rounded-2xl shadow-2xl border border-slate-700/80 p-2 z-50 animate-in fade-in">
                      <div className="px-3 py-2 border-b border-slate-800 mb-1">
                        <p className="text-xs font-bold text-white truncate">{currentUser.name}</p>
                        <p className="text-[11px] text-slate-400 truncate">{currentUser.email}</p>
                        <span className={`inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          currentUser.role === 'superadmin' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : currentUser.role === 'owner' ? 'bg-indigo-950 text-indigo-300 border border-indigo-800' : 'bg-blue-950 text-blue-300 border border-blue-800'
                        }`}>
                          {currentUser.role === 'superadmin' ? 'Super Admin' : currentUser.role === 'owner' ? 'Business Owner' : 'Resident Member'}
                        </span>
                      </div>

                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          if (currentUser.role === 'superadmin') onNavigate('admin-dashboard');
                          else if (currentUser.role === 'owner') onNavigate('business-dashboard');
                          else onNavigate('user-dashboard');
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-200 hover:bg-slate-800/80 hover:text-white flex items-center gap-2 cursor-pointer transition-colors"
                      >
                        {currentUser.role === 'superadmin' ? (
                          <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        ) : currentUser.role === 'owner' ? (
                          <Briefcase className="w-4 h-4 text-indigo-400" />
                        ) : (
                          <User className="w-4 h-4 text-blue-400" />
                        )}
                        <span>Open My Dashboard</span>
                      </button>

                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          if (onLogout) onLogout();
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 flex items-center gap-2 cursor-pointer mt-1 transition-colors"
                      >
                        <span>Log out</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => onNavigate('login')}
                  className="w-10 h-10 rounded-full border border-slate-700 hover:border-slate-600 bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white shadow-md transition-all flex items-center justify-center cursor-pointer active:scale-95 group"
                  title="User Account / Log in"
                  aria-label="User Account"
                >
                  <User className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
                </button>
              )}
            </div>

            {/* Mobile Actions: User Icon + Menu Toggle */}
            <div className="flex items-center gap-2 sm:hidden">
              <button
                onClick={() => {
                  if (currentUser) {
                    if (currentUser.role === 'superadmin') onNavigate('admin-dashboard');
                    else if (currentUser.role === 'owner') onNavigate('business-dashboard');
                    else onNavigate('user-dashboard');
                  } else {
                    onNavigate('login');
                  }
                }}
                className="w-9 h-9 rounded-full border border-slate-700 bg-slate-900/80 text-slate-200 hover:bg-slate-800 flex items-center justify-center cursor-pointer active:scale-95 shadow-md"
                title={currentUser ? currentUser.name : "User Account / Log in"}
                aria-label="User Account"
              >
                {currentUser ? (
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-[11px] font-bold ${
                    currentUser.role === 'superadmin' ? 'bg-emerald-600' : currentUser.role === 'owner' ? 'bg-indigo-600' : 'bg-blue-600'
                  }`}>
                    {currentUser.name[0]?.toUpperCase() || 'U'}
                  </div>
                ) : (
                  <User className="w-4 h-4 text-slate-300" />
                )}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-full border border-slate-700 bg-slate-900/80 text-slate-200 hover:bg-slate-800 cursor-pointer"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
              </button>
            </div>

          </div>

          {/* Mobile Search Input Bar */}
          <div className="md:hidden pb-3">
            <form onSubmit={handleSearchFormSubmit} className="flex items-center gap-2">
              <div className="flex items-center rounded-full border border-slate-700/80 bg-slate-900/90 px-3.5 py-2 flex-1 shadow-inner focus-within:border-brand-teal focus-within:ring-2 focus-within:ring-brand-teal/20">
                <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery && setSearchQuery(e.target.value)}
                  placeholder="Search hotels, clinics, colleges..."
                  className="bg-transparent border-none outline-none text-base sm:text-sm text-slate-100 placeholder:text-slate-500 w-full font-medium"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-brand-orange to-brand-orange-hover text-white text-xs sm:text-sm font-semibold px-4 py-2 shadow-md shadow-brand-orange/20 cursor-pointer shrink-0 active:scale-95"
              >
                Search
              </button>
            </form>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-slate-950/95 backdrop-blur-2xl border-t border-slate-800/80 px-4 pt-3 pb-6 space-y-2 shadow-2xl animate-in slide-in-from-top-2">
            <div className="p-3 bg-slate-900/90 rounded-2xl border border-slate-800 text-xs flex items-center justify-between text-slate-300">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>NPT (Nepal Time): <strong className="text-white">{nepalTime.formattedTime}</strong></span>
              </div>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                Live
              </span>
            </div>

            <button
              onClick={() => {
                onNavigate('home');
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-slate-900 hover:text-white transition-colors"
            >
              Browse Directory
            </button>

            <button
              onClick={() => {
                onOpenEmergency();
                setIsMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-slate-900 hover:text-white transition-colors"
            >
              <span>Emergency (24/7 Helpline)</span>
              <span className="text-[10px] bg-red-950/80 text-red-300 border border-red-800/50 px-2 py-0.5 rounded-full font-bold">24/7</span>
            </button>

            <button
              onClick={() => {
                onNavigate('compare-hub');
                setIsMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-slate-900 hover:text-white transition-colors"
            >
              <Scale className="w-4 h-4 text-cyan-400" />
              <span>Compare Portals</span>
            </button>

            <button
              onClick={() => {
                onNavigate('calendar');
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                currentView === 'calendar' ? 'bg-cyan-950/60 text-cyan-300 border border-cyan-800/50' : 'text-slate-200 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-cyan-400" />
                <span>Nepal Events & Calendar</span>
              </div>
              <span className="text-[10px] bg-blue-950 text-blue-300 border border-blue-800/50 px-2 py-0.5 rounded-full font-bold">2083 BS</span>
            </button>

            <button
              onClick={() => {
                onNavigate('blog');
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                currentView === 'blog' ? 'bg-cyan-950/60 text-cyan-300 border border-cyan-800/50' : 'text-slate-200 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <span>Blog & Photo Essays</span>
              </div>
              <span className="text-[10px] bg-rose-950 text-rose-300 border border-rose-800/50 px-2 py-0.5 rounded-full font-bold">New</span>
            </button>

            <button
              onClick={() => {
                onNavigate('user-dashboard');
                setIsMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-slate-900 hover:text-white transition-colors"
            >
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-cyan-400" />
                <span>Resident & User Dashboard</span>
              </div>
              {savedCount > 0 && (
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {savedCount}
                </span>
              )}
            </button>

            <button
              onClick={() => {
                onNavigate('business-dashboard');
                setIsMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-slate-900 hover:text-white transition-colors"
            >
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-indigo-400" />
                <span>Business Owner Portal</span>
              </div>
              <span className="text-[10px] bg-indigo-950 text-indigo-300 border border-indigo-800/50 px-2 py-0.5 rounded-full font-bold">
                Manage
              </span>
            </button>

            <button
              onClick={() => {
                onNavigate('admin-dashboard');
                setIsMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-slate-900 hover:text-white transition-colors"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Admin Panel</span>
              </div>
              <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full font-bold">
                Admin
              </span>
            </button>

            <div className="pt-2 flex flex-col gap-2">
              {currentUser ? (
                <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white truncate">{currentUser.name}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-950 text-blue-300 border border-blue-800/60 uppercase">
                      {currentUser.role}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      if (onLogout) onLogout();
                    }}
                    className="w-full py-2 rounded-xl text-xs font-semibold text-rose-400 hover:text-rose-300 bg-slate-800/80 border border-rose-900/50 text-center cursor-pointer transition-colors"
                  >
                    Log out
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onNavigate('login');
                  }}
                  className="w-full py-2.5 rounded-full border border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-slate-200 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-md transition-colors"
                >
                  <User className="w-4 h-4 text-cyan-400" />
                  <span>User Account / Log in</span>
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Account / Portal Switcher Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onNavigate={onNavigate}
      />
    </>
  );
};
