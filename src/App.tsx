import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategoryGrid } from './components/CategoryGrid';
import { PopularTrendingSection } from './components/PopularTrendingSection';
import { DirectorySearchFilter } from './components/DirectorySearchFilter';
import { BusinessCard } from './components/BusinessCard';
import { BusinessDetailModal } from './components/BusinessDetailModal';
import { AddBusinessModal } from './components/AddBusinessModal';
import { EmergencyServicesModal } from './components/EmergencyServicesModal';
import { ComparisonView } from './components/ComparisonView';
import { SitemapView } from './components/SitemapView';
import { AdminDashboard } from './components/AdminDashboard';
import { BusinessDashboard } from './components/BusinessDashboard';
import { UserDashboard } from './components/UserDashboard';
import { LoginPage } from './components/LoginPage';
import { Footer } from './components/Footer';
import { NepalGeographicSection } from './components/NepalGeographicSection';
import { CalendarPage } from './components/CalendarPage';
import { BlogPage } from './components/BlogPage';
import { BlogSection } from './components/BlogSection';
import { FluidShowcase } from './components/FluidShowcase';
import { InteractiveFluid } from '../fluid/index';
import { INITIAL_LISTINGS, CATEGORIES, CategoryItem } from './data/mockData';
import { NEPAL_PROVINCES_DATA, ProvinceStat } from './data/adminMockData';
import { BusinessListing, Review, AuthUser } from './types/directory';
import { calculateRealtimeStatus } from './utils/nepalTime';
import { 
  Building2, 
  Bookmark, 
  CheckCircle2, 
  ShieldCheck, 
  Phone, 
  Search,
  ArrowRight,
  Frown,
  MapPin,
  Coins
} from 'lucide-react';

export default function App() {
  // State for all listings (merges initial verified data + user created listings)
  const [listings, setListings] = useState<BusinessListing[]>(() => {
    let baseList = INITIAL_LISTINGS;
    try {
      const saved = localStorage.getItem('clickslibrary_listings');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          baseList = parsed;
        }
      }
    } catch (e) {
      console.error(e);
    }
    return baseList.map((l) => ({
      ...l,
      clicks: l.clicks ?? Math.round((l.reviewCount || 10) * 7.8 + (l.isFeatured ? 480 : 150) + (l.isVerified ? 190 : 40)),
      inquiries: l.inquiries ?? Math.round((l.reviewCount || 10) * 0.9 + (l.isFeatured ? 65 : 20)),
    }));
  });

  // Saved bookmarks state
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('clickslibrary_saved');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Inquiries history
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Navigation State & URL sync
  const [currentView, setCurrentView] = useState<'home' | 'saved' | 'compare-hub' | 'compare-item' | 'sitemap' | 'admin-dashboard' | 'business-dashboard' | 'user-dashboard' | 'login' | 'calendar' | 'blog' | 'fluid'>('home');
  const [activeSlug, setActiveSlug] = useState<string | undefined>(undefined);

  // Authenticated User State
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => {
    try {
      const saved = localStorage.getItem('clickslibrary_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('clickslibrary_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('clickslibrary_user');
    }
  }, [currentUser]);

  // Dynamic Categories State (persisted)
  const [categories, setCategories] = useState<CategoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('clickslibrary_categories');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error(e);
    }
    return CATEGORIES;
  });

  useEffect(() => {
    localStorage.setItem('clickslibrary_categories', JSON.stringify(categories));
  }, [categories]);

  // Dynamic Nepal Provinces State (persisted)
  const [provinces, setProvinces] = useState<ProvinceStat[]>(() => {
    try {
      const saved = localStorage.getItem('clickslibrary_provinces');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error(e);
    }
    return NEPAL_PROVINCES_DATA;
  });

  useEffect(() => {
    localStorage.setItem('clickslibrary_provinces', JSON.stringify(provinces));
  }, [provinces]);

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedBudget, setSelectedBudget] = useState('all');
  const [onlyVerified, setOnlyVerified] = useState(false);
  const [onlyOpenNow, setOnlyOpenNow] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Modals & Drawers
  const [selectedListing, setSelectedListing] = useState<BusinessListing | null>(null);
  const [isAddBusinessOpen, setIsAddBusinessOpen] = useState(false);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('clickslibrary_listings', JSON.stringify(listings));
  }, [listings]);

  useEffect(() => {
    localStorage.setItem('clickslibrary_saved', JSON.stringify(savedIds));
  }, [savedIds]);

  // Handle URL routing based on window.location.pathname
  useEffect(() => {
    const handleUrlChange = () => {
      const path = window.location.pathname;
      if (path === '/compare' || path === '/compare/') {
        setCurrentView('compare-hub');
        setActiveSlug(undefined);
      } else if (path.startsWith('/compare/')) {
        const slug = path.replace('/compare/', '').replace(/\/$/, '');
        setCurrentView('compare-item');
        setActiveSlug(slug);
      } else if (path === '/sitemap' || path === '/sitemap/') {
        setCurrentView('sitemap');
      } else if (path === '/saved' || path === '/saved/') {
        setCurrentView('saved');
      } else if (path === '/admin' || path === '/admin/' || path === '/admin-dashboard') {
        setCurrentView('admin-dashboard');
      } else if (path === '/business' || path === '/business/' || path === '/owner' || path === '/business-dashboard') {
        setCurrentView('business-dashboard');
      } else if (path === '/dashboard' || path === '/dashboard/' || path === '/user-dashboard') {
        setCurrentView('user-dashboard');
      } else if (path === '/login' || path === '/login/') {
        setCurrentView('login');
      } else if (path === '/calendar' || path === '/calendar/') {
        setCurrentView('calendar');
      } else if (path === '/blog' || path === '/blog/') {
        setCurrentView('blog');
      } else {
        setCurrentView('home');
      }

      // Check query parameter for direct business profile (e.g. from QR code scan)
      const urlParams = new URLSearchParams(window.location.search);
      const busParam = urlParams.get('business');
      if (busParam) {
        const match = listings.find((l) => l.id === busParam);
        if (match) setSelectedListing(match);
      }

      // Check query parameter for Google OAuth callback
      const oauthParam = urlParams.get('oauth');
      if (oauthParam === 'success') {
        const email = urlParams.get('email');
        const name = urlParams.get('name') || (email ? email.split('@')[0] : 'Resident User');
        const role = (urlParams.get('role') as any) || 'user';
        const businessName = urlParams.get('businessName') || undefined;
        if (email) {
          const authUser: AuthUser = { email, name, role, businessName };
          setCurrentUser(authUser);
          showToast(`Welcome back, ${name}! Signed in via Google.`);
          const target = role === 'superadmin' ? 'admin-dashboard' : role === 'owner' ? 'business-dashboard' : 'user-dashboard';
          setCurrentView(target);
          window.history.replaceState({}, '', role === 'superadmin' ? '/admin' : role === 'owner' ? '/owner' : '/dashboard');
        }
      }
    };

    handleUrlChange();
    window.addEventListener('popstate', handleUrlChange);
    return () => window.removeEventListener('popstate', handleUrlChange);
  }, [listings]);

  // Dynamic Meta Tag Manager for SEO
  useEffect(() => {
    let title = "Clicks Library - Nepal's Premier Business & Services Directory";
    let description = "Clicks Library is Nepal's premier verified business directory and smart discovery platform. Explore verified businesses, healthcare facilities, IT companies, colleges, hotels, and emergency hubs across Nepal.";

    if (selectedListing) {
      title = `${selectedListing.name} (${selectedListing.city}, Nepal) - Verified Details | Clicks Library`;
      description = selectedListing.description || `${selectedListing.name} in ${selectedListing.city}, Nepal. View contact info, operating hours, verified reviews, and directions.`;
    } else if (currentView === 'compare-hub') {
      title = "Compare Businesses & Services in Nepal | Clicks Library";
      description = "Compare side-by-side verified businesses, hospitals, IT companies, and colleges across Nepal.";
    } else if (currentView === 'sitemap') {
      title = "Sitemap & Regional Directory Index | Clicks Library";
      description = "Explore complete directory sitemap across all 7 provinces and 77 districts of Nepal.";
    } else if (currentView === 'admin-dashboard') {
      title = "Super Admin Command Center | Clicks Library";
      description = "Manage business listings, user accounts, and platform analytics.";
    } else if (currentView === 'business-dashboard') {
      title = "Business Owner Portal | Clicks Library";
      description = "Manage business profile, leads, and customer inquiries.";
    } else if (currentView === 'user-dashboard') {
      title = "User Dashboard & Saved Bookmarks | Clicks Library";
      description = "View your saved listings, reviews, and community activity.";
    } else if (currentView === 'calendar') {
      title = "Nepali Patro & Festival Calendar 2082/2083 | Clicks Library";
      description = "Check Nepali calendar dates, public holidays, and festival events.";
    } else if (currentView === 'blog') {
      title = "Nepal Business & Tech Blog | Clicks Library";
      description = "Read expert articles, startup insights, and business guides across Nepal.";
    } else if (selectedCategory !== 'all') {
      const catObj = categories.find((c) => c.id === selectedCategory || c.name.toLowerCase() === selectedCategory.toLowerCase());
      const catName = catObj ? catObj.name : selectedCategory;
      title = `${catName} in ${selectedCity !== 'All Cities' ? selectedCity : 'Nepal'} - Verified Directory | Clicks Library`;
      description = `Discover verified ${catName} businesses, service providers, and offices in ${selectedCity !== 'All Cities' ? selectedCity : 'Nepal'}.`;
    } else if (selectedCity !== 'All Cities') {
      title = `Verified Businesses & Services in ${selectedCity}, Nepal | Clicks Library`;
      description = `Explore top-rated verified hotels, hospitals, IT firms, and services in ${selectedCity}, Nepal.`;
    }

    document.title = title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      metaDesc.setAttribute('content', description);
      document.head.appendChild(metaDesc);
    }

    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description);
    }
  }, [currentView, selectedListing, selectedCategory, selectedCity, categories]);

  const navigateTo = (view: string, param?: string) => {
    let targetPath = '/';
    if (view === 'compare-hub') {
      targetPath = '/compare';
      setCurrentView('compare-hub');
      setActiveSlug(undefined);
    } else if (view === 'compare-item') {
      targetPath = `/compare/${param}`;
      setCurrentView('compare-item');
      setActiveSlug(param);
    } else if (view === 'sitemap') {
      targetPath = '/sitemap';
      setCurrentView('sitemap');
    } else if (view === 'saved') {
      targetPath = '/saved';
      setCurrentView('saved');
    } else if (view === 'admin-dashboard') {
      targetPath = '/admin';
      setCurrentView('admin-dashboard');
    } else if (view === 'business-dashboard') {
      targetPath = '/owner';
      setCurrentView('business-dashboard');
    } else if (view === 'user-dashboard') {
      targetPath = '/dashboard';
      setCurrentView('user-dashboard');
    } else if (view === 'login') {
      targetPath = '/login';
      setCurrentView('login');
    } else if (view === 'calendar') {
      targetPath = '/calendar';
      setCurrentView('calendar');
    } else if (view === 'blog') {
      targetPath = '/blog';
      setCurrentView('blog');
    } else {
      targetPath = '/';
      setCurrentView('home');
      setActiveSlug(undefined);
    }

    window.history.pushState({}, '', targetPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Category Redirection (for blog badges and directory links)
  const handleRedirectToCategory = (catId: string) => {
    setSelectedCategory(catId);
    if (currentView !== 'home') {
      setCurrentView('home');
      window.history.pushState({}, '', '/');
    }
    setTimeout(() => {
      const el = document.getElementById('directory-results');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  // Toast notification helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleLoginSuccess = (user: AuthUser) => {
    setCurrentUser(user);
    showToast(`Verified credentials for ${user.email} (${user.role.toUpperCase()})`);
    // Redirect to respective dashboard after verification of credentials:
    if (user.role === 'superadmin') {
      navigateTo('admin-dashboard');
    } else if (user.role === 'owner') {
      navigateTo('business-dashboard');
    } else {
      navigateTo('user-dashboard');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    showToast('Logged out successfully.');
    navigateTo('home');
  };

  // Toggle Save / Bookmark
  const handleToggleSave = (listingId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSavedIds((prev) => {
      const exists = prev.includes(listingId);
      if (exists) {
        showToast('Removed from your saved places');
        return prev.filter((id) => id !== listingId);
      } else {
        showToast('Place saved to your favorites');
        return [...prev, listingId];
      }
    });
  };

  // Add Review to Listing
  const handleAddReview = (listingId: string, reviewData: Omit<Review, 'id' | 'date'>) => {
    setListings((prevListings) =>
      prevListings.map((listing) => {
        if (listing.id !== listingId) return listing;

        const newReview: Review = {
          id: `rev-${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          ...reviewData,
        };

        const updatedReviews = [newReview, ...listing.reviews];
        const newAvg =
          updatedReviews.reduce((sum, r) => sum + r.rating, 0) /
          updatedReviews.length;

        const updatedListing = {
          ...listing,
          reviews: updatedReviews,
          rating: Number(newAvg.toFixed(1)),
          reviewCount: updatedReviews.length,
        };

        if (selectedListing && selectedListing.id === listingId) {
          setSelectedListing(updatedListing);
        }

        return updatedListing;
      })
    );

    showToast('Your verified review was published successfully!');
  };

  // Select listing & record click dynamically
  const handleSelectListing = (listing: BusinessListing) => {
    setListings((prevListings) =>
      prevListings.map((l) => {
        if (l.id !== listing.id) return l;
        const currentClicks = l.clicks ?? Math.round((l.reviewCount || 10) * 7.8 + (l.isFeatured ? 480 : 150));
        return {
          ...l,
          clicks: currentClicks + 1,
        };
      })
    );
    setSelectedListing(listing);
  };

  // Submit Inquiry to Listing & record inquiry dynamically
  const handleSubmitInquiry = (
    listingId: string,
    data: { name: string; email: string; phone: string; message: string }
  ) => {
    setListings((prev) =>
      prev.map((l) => {
        if (l.id !== listingId) return l;
        const currentInq = l.inquiries ?? Math.round((l.reviewCount || 10) * 0.9 + (l.isFeatured ? 65 : 20));
        const updated = {
          ...l,
          inquiries: currentInq + 1,
        };
        if (selectedListing && selectedListing.id === listingId) {
          setSelectedListing(updated);
        }
        return updated;
      })
    );
    showToast(`Inquiry ticket sent to business owner! Confirmation code: #CL-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  // Add New Business
  const handleAddListing = (newListing: BusinessListing) => {
    setListings((prev) => [newListing, ...prev]);
    setSelectedListing(newListing);
    showToast(`"${newListing.name}" has been published and is now live on the directory!`);
  };

  // Filter listings
  const filteredListings = useMemo(() => {
    let result = listings;

    // View filter: saved places
    if (currentView === 'saved') {
      result = result.filter((l) => savedIds.includes(l.id));
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter((l) => {
        if (selectedCategory === 'hospitality' || selectedCategory === 'hotels-stays') {
          return l.category === 'hospitality' || l.category === 'hotels-stays';
        }
        if (selectedCategory === 'consultancy') {
          return l.category === 'consultancy' || l.subcategory?.toLowerCase().includes('consultan') || l.category === 'education';
        }
        if (selectedCategory === 'transport') {
          return l.category === 'transport' || l.subcategory?.toLowerCase().includes('transport') || l.subcategory?.toLowerCase().includes('taxi') || l.category === 'travel';
        }
        if (selectedCategory === 'beauty-spa') {
          return l.category === 'beauty-spa' || l.subcategory?.toLowerCase().includes('spa') || l.subcategory?.toLowerCase().includes('salon') || l.category === 'hospitality';
        }
        if (selectedCategory === 'retail') {
          return l.category === 'retail' || l.category === 'shops' || l.subcategory?.toLowerCase().includes('retail') || l.subcategory?.toLowerCase().includes('shop') || l.subcategory?.toLowerCase().includes('sweet') || l.category === 'restaurants';
        }
        if (selectedCategory === 'government') {
          return l.category === 'government' || l.category === 'emergency' || l.subcategory?.toLowerCase().includes('public') || l.subcategory?.toLowerCase().includes('government');
        }
        return l.category === selectedCategory;
      });
    }

    // City filter
    if (selectedCity !== 'All Cities') {
      result = result.filter((l) => l.city.toLowerCase() === selectedCity.toLowerCase());
    }

    // NPR Budget tier filter
    if (selectedBudget !== 'all') {
      result = result.filter((l) => l.priceRange === selectedBudget);
    }

    // Verified filter
    if (onlyVerified) {
      result = result.filter((l) => l.isVerified);
    }

    // Open now filter (Calculated against live Nepal Standard Time)
    if (onlyOpenNow) {
      result = result.filter((l) => calculateRealtimeStatus(l.openingHours).isOpen);
    }

    // Search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          (l.nepaliName && l.nepaliName.toLowerCase().includes(q)) ||
          l.tagline.toLowerCase().includes(q) ||
          l.description.toLowerCase().includes(q) ||
          l.address.toLowerCase().includes(q) ||
          (l.province && l.province.toLowerCase().includes(q)) ||
          l.subcategory.toLowerCase().includes(q) ||
          (l.affiliation && l.affiliation.toLowerCase().includes(q)) ||
          l.services.some((s) => s.toLowerCase().includes(q))
      );
    }

    // Sorting
    return [...result].sort((a, b) => {
      if (sortBy === 'clicks') {
        const aClicks = a.clicks ?? Math.round(a.reviewCount * 7.5 + (a.isFeatured ? 420 : 120));
        const bClicks = b.clicks ?? Math.round(b.reviewCount * 7.5 + (b.isFeatured ? 420 : 120));
        return bClicks - aClicks;
      }
      if (sortBy === 'inquiries') {
        const aInq = a.inquiries ?? Math.round(a.reviewCount * 0.85 + (a.isFeatured ? 55 : 18));
        const bInq = b.inquiries ?? Math.round(b.reviewCount * 0.85 + (b.isFeatured ? 55 : 18));
        return bInq - aInq;
      }
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      if (sortBy === 'reviews') {
        return b.reviewCount - a.reviewCount;
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      // Featured (default)
      if (a.isFeatured === b.isFeatured) return b.rating - a.rating;
      return a.isFeatured ? -1 : 1;
    });
  }, [
    listings,
    currentView,
    savedIds,
    selectedCategory,
    selectedCity,
    selectedBudget,
    onlyVerified,
    onlyOpenNow,
    searchQuery,
    sortBy,
  ]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedCity('All Cities');
    setSelectedBudget('all');
    setOnlyVerified(false);
    setOnlyOpenNow(false);
    setSortBy('featured');
  };

  // SEPARATE PAGE: ADMIN COMMAND CENTER (STANDALONE FULL-PAGE APPLICATION)
  if (currentView === 'admin-dashboard') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in slide-in-from-bottom-5">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
          </div>
        )}
        <AdminDashboard
          listings={listings}
          onUpdateListings={setListings}
          onOpenAddBusiness={() => setIsAddBusinessOpen(true)}
          onSelectListing={(listing) => setSelectedListing(listing)}
          onNavigate={navigateTo}
          currentUser={currentUser}
          onLogout={handleLogout}
          categories={categories}
          onUpdateCategories={setCategories}
          provinces={provinces}
          onUpdateProvinces={setProvinces}
        />
        {selectedListing && (
          <BusinessDetailModal
            listing={selectedListing}
            onClose={() => setSelectedListing(null)}
            isSaved={savedIds.includes(selectedListing.id)}
            onToggleSave={(id) => handleToggleSave(id)}
            onAddReview={handleAddReview}
            onSubmitInquiry={handleSubmitInquiry}
          />
        )}
        <AddBusinessModal
          isOpen={isAddBusinessOpen}
          onClose={() => setIsAddBusinessOpen(false)}
          onAddListing={handleAddListing}
        />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col text-slate-100 selection:bg-brand-orange/30 selection:text-brand-orange">
      {/* Whole Background Interactive Fluid Simulation (WebGPU) */}
      <div className="fixed inset-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
        <InteractiveFluid
          className="w-full h-full"
          listenToWindow={true}
          showInstructions={false}
          showFallbackNotice={false}
        />
        {/* Subtle ambient tint overlay for crisp card contrast and readability */}
        <div className="absolute inset-0 bg-slate-950/25 pointer-events-none" />
      </div>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in slide-in-from-bottom-5">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Main Header */}
      <Header
        currentView={currentView}
        onNavigate={navigateTo}
        savedCount={savedIds.length}
        onOpenAddBusiness={() => setIsAddBusinessOpen(true)}
        onOpenEmergency={() => setIsEmergencyOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={() => {
          if (currentView !== 'home') {
            navigateTo('home');
          }
          setTimeout(() => {
            const el = document.getElementById('directory-results');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        listings={listings}
        onSelectListing={handleSelectListing}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Main Content Router */}
      <main className="flex-1">
        {/* VIEW 1: HOME DIRECTORY */}
        {currentView === 'home' && (
          <div>
            {/* Hero Search Section */}
            <HeroSection
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedCity={selectedCity}
              setSelectedCity={setSelectedCity}
              onSearchSubmit={() => {
                const el = document.getElementById('directory-results');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              onOpenFluidShowcase={() => navigateTo('fluid')}
            />

            {/* Popular Now & Trending Searches Section */}
            <PopularTrendingSection
              listings={listings}
              selectedCategory={selectedCategory}
              onSelectCategory={(catId) => {
                setSelectedCategory(catId);
                const el = document.getElementById('directory-results');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              onSearchQuery={(query) => {
                setSearchQuery(query);
                const el = document.getElementById('directory-results');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* Category Grid Section with dynamic categories & auto-counts */}
            <CategoryGrid
              categories={categories}
              onUpdateCategories={setCategories}
              selectedCategory={selectedCategory}
              onSelectCategory={(catId) => {
                setSelectedCategory(catId);
                const el = document.getElementById('directory-results');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              listings={listings}
              currentUser={currentUser}
            />

            {/* Nepal Geographic Map & 7 Provinces Section */}
            <NepalGeographicSection
              provinces={provinces}
              onUpdateProvinces={setProvinces}
              listings={listings}
              selectedCity={selectedCity}
              onSelectProvince={(provName) => {
                const matched = provinces.find((p) => p.name.toLowerCase() === provName.toLowerCase());
                if (matched && matched.topCity) {
                  const primaryCity = matched.topCity.split('/')[0].trim();
                  setSelectedCity(primaryCity);
                }
                setSearchQuery(provName.replace(' Province', ''));
                const el = document.getElementById('directory-results');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              isAdmin={true}
            />

            {/* Directory Listings & Filter Section */}
            <section id="directory-results" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
              {/* Filter controls bar */}
              <DirectorySearchFilter
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                selectedCity={selectedCity}
                setSelectedCity={setSelectedCity}
                selectedBudget={selectedBudget}
                setSelectedBudget={setSelectedBudget}
                onlyVerified={onlyVerified}
                setOnlyVerified={setOnlyVerified}
                onlyOpenNow={onlyOpenNow}
                setOnlyOpenNow={setOnlyOpenNow}
                sortBy={sortBy}
                setSortBy={setSortBy}
                viewMode={viewMode}
                setViewMode={setViewMode}
                totalResults={filteredListings.length}
                onResetFilters={handleResetFilters}
              />

              {/* Listings Results Render */}
              {filteredListings.length > 0 ? (
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                      : 'space-y-4'
                  }
                >
                  {filteredListings.map((listing) => (
                    <BusinessCard
                      key={listing.id}
                      listing={listing}
                      viewMode={viewMode}
                      onSelect={(item) => handleSelectListing(item)}
                      isSaved={savedIds.includes(listing.id)}
                      onToggleSave={handleToggleSave}
                      onOpenInquiry={(item, e) => {
                        e.stopPropagation();
                        handleSelectListing(item);
                      }}
                    />
                  ))}
                </div>
              ) : (
                /* Empty state */
                <div className="bg-slate-900/80 backdrop-blur-xl rounded-3xl p-8 sm:p-12 text-center border border-slate-800/80 shadow-2xl space-y-4 max-w-lg mx-auto text-white">
                  <div className="w-16 h-16 rounded-2xl bg-brand-orange/15 border border-brand-orange/40 text-brand-orange flex items-center justify-center mx-auto">
                    <Frown className="w-8 h-8" />
                  </div>
                  <h3 className="font-extrabold text-xl text-white font-['Outfit']">
                    No matching listings found
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Try clearing filters, searching a different city or category, or submit your business to Clicks Library.
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-2">
                    <button
                      onClick={handleResetFilters}
                      className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700/80 cursor-pointer transition-colors"
                    >
                      Reset All Filters
                    </button>
                    <button
                      onClick={() => setIsAddBusinessOpen(true)}
                      className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-brand-orange hover:bg-brand-orange-hover shadow-md shadow-brand-orange/20 cursor-pointer transition-colors"
                    >
                      + List Your Business
                    </button>
                  </div>
                </div>
              )}

              {/* Nationwide Nepal 7 Provinces Highlight Strip */}
              <div className="mt-12 bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 sm:p-10 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-800/80">
                <div className="space-y-2 max-w-2xl">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-teal/20 text-brand-teal-light text-xs font-bold border border-brand-teal/40">
                    <ShieldCheck className="w-4 h-4 text-brand-teal-light" />
                    <span>Clicks Library • Nationwide Verified Network</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-['Outfit']">
                    Complete Coverage Across All 7 Provinces
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    From apex universities (TU, PU, KU) and tertiary hospitals (TUTH, Manipal, BPKIHS, Patan, Nobel) to leading software agencies and hotels across Kathmandu, Pokhara, Lalitpur, Chitwan, Dharan, Butwal, Biratnagar, Nepalgunj, Birgunj, Janakpur, and Dhangadhi. All with real-time status and NPR rates.
                  </p>
                </div>
                <button
                  onClick={() => {
                    handleResetFilters();
                    const el = document.getElementById('directory-results');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3.5 rounded-2xl font-bold text-xs sm:text-sm bg-gradient-to-r from-brand-orange to-brand-teal hover:from-brand-orange-hover hover:to-brand-teal-hover text-white transition-all shadow-lg shadow-brand-orange/25 shrink-0 cursor-pointer"
                >
                  Explore All Nepal Listings
                </button>
              </div>

              {/* Blog Stories Section with Photo Feature & Category Redirection */}
              <BlogSection
                onSelectCategory={handleRedirectToCategory}
                onNavigateToBlogPage={() => navigateTo('blog')}
              />
            </section>
          </div>
        )}

        {/* VIEW 2: SAVED PLACES */}
        {currentView === 'saved' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-6">
              <div>
                <h1 className="text-3xl font-extrabold text-white font-['Outfit']">
                  Your Saved Places & Bookmarks
                </h1>
                <p className="text-sm text-slate-300 mt-1">
                  Access your shortlisted colleges, hospitals, clinics, and cafes anytime.
                </p>
              </div>
              <span className="text-xs font-bold bg-rose-950/80 text-rose-300 border border-rose-800/50 px-3 py-1.5 rounded-full self-start sm:self-auto">
                {savedIds.length} Saved {savedIds.length === 1 ? 'Item' : 'Items'}
              </span>
            </div>

            {filteredListings.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredListings.map((listing) => (
                  <BusinessCard
                    key={listing.id}
                    listing={listing}
                    viewMode="grid"
                    onSelect={(item) => handleSelectListing(item)}
                    isSaved={true}
                    onToggleSave={handleToggleSave}
                    onOpenInquiry={(item, e) => {
                      e.stopPropagation();
                      handleSelectListing(item);
                    }}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-slate-900/80 backdrop-blur-xl rounded-3xl p-8 sm:p-12 text-center border border-slate-800/80 max-w-md mx-auto space-y-4 text-white">
                <Bookmark className="w-12 h-12 text-slate-500 mx-auto" />
                <h3 className="font-extrabold text-lg text-white font-['Outfit']">
                  No saved places yet
                </h3>
                <p className="text-xs text-slate-300">
                  Tap the bookmark icon on any college, hospital, or business card in the directory to save it here.
                </p>
                <button
                  onClick={() => navigateTo('home')}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 cursor-pointer transition-all shadow-md"
                >
                  Explore Directory
                </button>
              </div>
            )}
          </div>
        )}

        {/* VIEW 3: COMPARISON HUB & COMPETITOR PAGES */}
        {(currentView === 'compare-hub' || currentView === 'compare-item') && (
          <ComparisonView
            currentSlug={activeSlug}
            onNavigate={navigateTo}
            onOpenAddBusiness={() => setIsAddBusinessOpen(true)}
          />
        )}

        {/* VIEW 4: SITEMAP */}
        {currentView === 'sitemap' && (
          <SitemapView
            listings={listings}
            onNavigate={navigateTo}
            onSelectListing={(item) => setSelectedListing(item)}
          />
        )}



        {/* VIEW 6: BUSINESS OWNER PORTAL DASHBOARD */}
        {currentView === 'business-dashboard' && (
          <BusinessDashboard
            listings={listings}
            onUpdateListings={setListings}
            onOpenAddBusiness={() => setIsAddBusinessOpen(true)}
            onNavigate={navigateTo}
            onSelectListing={(listing) => setSelectedListing(listing)}
            currentUser={currentUser}
          />
        )}

        {/* VIEW 7: USER DASHBOARD */}
        {currentView === 'user-dashboard' && (
          <UserDashboard
            listings={listings}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onSelectListing={(listing) => setSelectedListing(listing)}
            onNavigate={navigateTo}
            onOpenEmergency={() => setIsEmergencyOpen(true)}
            currentUser={currentUser}
            onUpdateUser={(updated) => {
              setCurrentUser(updated);
              showToast(`Profile updated for ${updated.name}`);
            }}
          />
        )}

        {/* VIEW 8: LOGIN PAGE (EXACT SCREENSHOT DESIGN) */}
        {currentView === 'login' && (
          <LoginPage
            onLoginSuccess={handleLoginSuccess}
            onNavigate={navigateTo}
          />
        )}

        {/* VIEW 9: CALENDAR (NEPAL EVENTS, EXPOS & PUBLIC HOLIDAYS) */}
        {currentView === 'calendar' && (
          <CalendarPage
            onNavigateHome={() => navigateTo('home')}
            onSelectBusiness={(id) => {
              const b = listings.find(l => l.id === id);
              if (b) setSelectedListing(b);
            }}
            onSelectCategory={handleRedirectToCategory}
          />
        )}

        {/* VIEW 10: BLOG (NEPAL BUSINESS STORIES & PHOTO FEATURE) */}
        {currentView === 'blog' && (
          <BlogPage
            onNavigateHome={() => navigateTo('home')}
            onSelectCategory={handleRedirectToCategory}
            onSelectBusiness={(id) => {
              const b = listings.find(l => l.id === id);
              if (b) setSelectedListing(b);
            }}
            listings={listings}
          />
        )}

        {/* VIEW 11: INTERACTIVE FLUID SIMULATION (WEBGPU) */}
        {currentView === 'fluid' && (
          <FluidShowcase onBack={() => navigateTo('home')} />
        )}
      </main>

      {/* Global Modals & Drawers */}
      {selectedListing && (
        <BusinessDetailModal
          listing={selectedListing}
          onClose={() => setSelectedListing(null)}
          isSaved={savedIds.includes(selectedListing.id)}
          onToggleSave={(id) => handleToggleSave(id)}
          onAddReview={handleAddReview}
          onSubmitInquiry={handleSubmitInquiry}
        />
      )}

      {/* Add Business Free Wizard */}
      <AddBusinessModal
        isOpen={isAddBusinessOpen}
        onClose={() => setIsAddBusinessOpen(false)}
        onAddListing={handleAddListing}
      />

      {/* Emergency Helplines 1-Tap Board */}
      <EmergencyServicesModal
        isOpen={isEmergencyOpen}
        onClose={() => setIsEmergencyOpen(false)}
      />

      {/* Main Footer */}
      <Footer
        onNavigate={navigateTo}
        onOpenEmergency={() => setIsEmergencyOpen(true)}
        onOpenAddBusiness={() => setIsAddBusinessOpen(true)}
        currentUserEmail={currentUser?.email}
      />
    </div>
  );
}
