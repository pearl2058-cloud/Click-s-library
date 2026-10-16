import React, { useState } from 'react';
import {
  Bookmark,
  Star,
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Building2,
  ShieldCheck,
  ShieldAlert,
  Trash2,
  ArrowUpRight,
  ExternalLink,
  CheckCircle2,
  Send,
  User,
  Compass,
  Heart,
  Calendar,
  AlertCircle,
  Bell,
  Award,
  Gift,
  Search,
  Share2,
  ThumbsUp,
  MessageSquare,
  ChevronRight,
  X,
  Flame,
  Layers,
  Lock,
  Copy,
  Check,
  Sparkles,
  Smartphone,
  Laptop,
  Globe,
  Key
} from 'lucide-react';
import { BusinessListing } from '../types/directory';
import { UserProfileData } from './UserProfileModal';

// -------------------------------------------------------------
// 1. SAVED PLACES VIEW
// -------------------------------------------------------------
interface SavedPlacesViewProps {
  listings: BusinessListing[];
  savedIds: string[];
  onToggleSave: (id: string, e?: React.MouseEvent) => void;
  onSelectListing: (listing: BusinessListing) => void;
  onNavigate: (view: string) => void;
  onBackToOverview: () => void;
  showToast: (msg: string) => void;
}

export const SavedPlacesView: React.FC<SavedPlacesViewProps> = ({
  listings,
  savedIds,
  onToggleSave,
  onSelectListing,
  onNavigate,
  onBackToOverview,
  showToast,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const savedListings = listings.filter((l) => savedIds.includes(l.id));
  const displayListings = savedListings.length > 0 ? savedListings : listings.slice(0, 4);

  const categories = ['All', ...Array.from(new Set(displayListings.map((l) => l.category)))];

  const filteredListings = displayListings.filter((l) => {
    const matchesSearch =
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || l.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleShare = (name: string) => {
    if (navigator.share) {
      navigator.share({ title: name, url: window.location.href }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast(`Link for "${name}" copied to clipboard!`);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs self-start"
        >
          ← Back to Dashboard Overview
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
            {displayListings.length} Saved Places
          </span>
          <button
            onClick={() => onNavigate('home')}
            className="px-3.5 py-1.5 rounded-xl bg-[#1e60f2] text-white hover:bg-blue-700 text-xs font-bold transition-colors cursor-pointer shadow-xs"
          >
            + Explore More Places
          </button>
        </div>
      </div>

      {/* Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 text-white shadow-xl flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
            <Bookmark className="w-6 h-6 text-purple-200" />
            <span>My Bookmarked & Saved Places</span>
          </h2>
          <p className="text-xs text-purple-100 mt-1 max-w-xl">
            Quick access to your preferred healthcare clinics, tech partners, educational institutes, and weekend stays in Nepal.
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search saved places by name, category, or city..."
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#1e60f2]"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                selectedCategory === cat
                  ? 'bg-purple-600 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Listings Grid */}
      {filteredListings.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-200/80 space-y-3">
          <Bookmark className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">No saved places found</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Try adjusting your search query or category filter, or explore Nepal's verified business directory.
          </p>
          <button
            onClick={() => onNavigate('home')}
            className="px-5 py-2.5 rounded-xl bg-[#1e60f2] text-white font-bold text-xs hover:bg-blue-700 cursor-pointer shadow-xs"
          >
            Explore Directory
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredListings.map((listing) => (
            <div
              key={listing.id}
              className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="flex items-start gap-4">
                <img
                  src={listing.images[0]}
                  alt={listing.name}
                  className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-slate-100 group-hover:scale-102 transition-transform"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-100">
                      {listing.category}
                    </span>
                    <span className="text-xs font-bold text-amber-500 flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{listing.rating.toFixed(1)}</span>
                      <span className="text-slate-400 text-[10px]">({listing.reviewCount})</span>
                    </span>
                  </div>

                  <h3 className="font-extrabold text-sm sm:text-base text-slate-900 mt-1 truncate">
                    {listing.name}
                  </h3>

                  <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                    <span className="truncate">{listing.area}, {listing.city}</span>
                  </p>

                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                    {listing.tagline || listing.description}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-rose-600 flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 fill-rose-500" />
                  <span>Saved in Favorites</span>
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleShare(listing.name)}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                    title="Share place"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => {
                      onToggleSave(listing.id, e);
                      showToast(`Removed "${listing.name}" from saved places.`);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs transition-colors cursor-pointer"
                  >
                    Remove
                  </button>
                  <button
                    onClick={() => onSelectListing(listing)}
                    className="px-4 py-1.5 rounded-xl bg-[#1e60f2] hover:bg-blue-700 text-white font-bold text-xs transition-colors cursor-pointer shadow-xs"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// -------------------------------------------------------------
// 2. INQUIRIES VIEW
// -------------------------------------------------------------
interface InquiriesViewProps {
  inquiries: any[];
  onSelectInquiryThread: (inquiry: any) => void;
  onBackToOverview: () => void;
  showToast: (msg: string) => void;
}

export const InquiriesView: React.FC<InquiriesViewProps> = ({
  inquiries,
  onSelectInquiryThread,
  onBackToOverview,
}) => {
  const [filter, setFilter] = useState<'all' | 'Responded' | 'Pending' | 'Closed'>('all');

  const filteredInquiries = inquiries.filter((inq) => {
    if (filter === 'all') return true;
    return inq.status === filter;
  });

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex items-center justify-between pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs"
        >
          ← Back to Dashboard Overview
        </button>

        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          {inquiries.length} Active Consultations
        </span>
      </div>

      <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 text-white shadow-xl">
        <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
          <MessageSquare className="w-6 h-6 text-emerald-200" />
          <span>My Inquiries & Business Consultations</span>
        </h2>
        <p className="text-xs text-emerald-100 mt-1 max-w-xl">
          Track real-time responses from service providers, clinic appointment confirmations, and customized project quotations.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {(['all', 'Responded', 'Pending', 'Closed'] as const).map((st) => (
          <button
            key={st}
            onClick={() => setFilter(st)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              filter === st
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {st === 'all' ? 'All Inquiries' : st}
          </button>
        ))}
      </div>

      {/* Inquiries Table Card */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                <th className="py-3">Business Entity</th>
                <th className="py-3">Location</th>
                <th className="py-3">Subject & Details</th>
                <th className="py-3">Status</th>
                <th className="py-3">Date</th>
                <th className="py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredInquiries.map((inq) => (
                <tr key={inq.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-4 font-bold text-slate-900">
                    <span className="text-sm block">{inq.businessName}</span>
                  </td>
                  <td className="py-4 text-slate-500 font-medium">{inq.businessCity}</td>
                  <td className="py-4 text-slate-700 max-w-xs truncate font-medium">
                    {inq.subject}
                  </td>
                  <td className="py-4">
                    <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] border ${inq.statusColor}`}>
                      {inq.status === 'Responded' && '🟢 '}
                      {inq.status === 'Pending' && '🟡 '}
                      {inq.status === 'Closed' && '✅ '}
                      {inq.status}
                    </span>
                  </td>
                  <td className="py-4 text-slate-500 font-medium">{inq.date}</td>
                  <td className="py-4 text-right">
                    <button
                      onClick={() => onSelectInquiryThread(inq)}
                      className="px-4 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs transition-colors cursor-pointer"
                    >
                      View Conversation
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 3. REVIEWS VIEW
// -------------------------------------------------------------
interface ReviewsViewProps {
  userReviews: any[];
  onOpenWriteReview: () => void;
  onBackToOverview: () => void;
  showToast: (msg: string) => void;
}

export const ReviewsView: React.FC<ReviewsViewProps> = ({
  userReviews,
  onOpenWriteReview,
  onBackToOverview,
  showToast,
}) => {
  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex items-center justify-between pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs"
        >
          ← Back to Dashboard Overview
        </button>

        <button
          onClick={onOpenWriteReview}
          className="px-4 py-2 rounded-xl bg-[#1e60f2] hover:bg-blue-700 text-white font-bold text-xs transition-colors cursor-pointer shadow-xs flex items-center gap-1.5"
        >
          <Star className="w-3.5 h-3.5 fill-amber-300" />
          <span>+ Write New Community Review</span>
        </button>
      </div>

      <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
            <Star className="w-6 h-6 text-amber-200 fill-amber-200" />
            <span>My Verified Reviews & Ratings</span>
          </h2>
          <p className="text-xs text-amber-100 mt-1 max-w-xl">
            You are ranked in the Top 5% of local contributors in Nepal. Your ratings help residents identify genuine businesses.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white/20 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20 shrink-0">
          <div className="text-center">
            <span className="text-2xl font-black block font-['Outfit']">15</span>
            <span className="text-[10px] text-amber-100 uppercase font-bold">Reviews</span>
          </div>
          <div className="w-px h-8 bg-white/30" />
          <div className="text-center">
            <span className="text-2xl font-black block font-['Outfit']">4.8★</span>
            <span className="text-[10px] text-amber-100 uppercase font-bold">Average</span>
          </div>
          <div className="w-px h-8 bg-white/30" />
          <div className="text-center">
            <span className="text-2xl font-black block font-['Outfit']">128</span>
            <span className="text-[10px] text-amber-100 uppercase font-bold">Helpful</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {userReviews.map((rev) => (
          <div
            key={rev.id}
            className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-extrabold text-base text-slate-900 font-['Outfit']">
                  {rev.businessName}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-amber-400' : 'text-slate-200'}`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-slate-700">{rev.rating}.0★</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-xs text-slate-400 font-medium">{rev.date}</span>
                </div>
              </div>

              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 self-start sm:self-auto flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Verified Local Review</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              "{rev.comment}"
            </p>

            <div className="pt-2 flex items-center justify-between text-xs">
              <span className="font-semibold text-rose-600 flex items-center gap-1.5">
                <Heart className="w-4 h-4 fill-rose-500" />
                <span>{rev.helpfulVotes || 24} community members found this helpful</span>
              </span>

              <button
                onClick={() => showToast('Review details up-to-date.')}
                className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
              >
                Manage Review
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 4. CITIES VIEW
// -------------------------------------------------------------
interface CitiesViewProps {
  onNavigate: (view: string) => void;
  onBackToOverview: () => void;
}

export const CitiesView: React.FC<CitiesViewProps> = ({ onNavigate, onBackToOverview }) => {
  const cities = [
    {
      name: 'Biratnagar',
      province: 'Koshi Province',
      count: 840,
      tags: ['Industrial Hub', 'Top Hospitals', 'Software Studios'],
      highlight: 'Home to Clicks Library Headquarters',
      gradient: 'from-blue-600 to-indigo-700',
    },
    {
      name: 'Kathmandu',
      province: 'Bagmati Province',
      count: 1420,
      tags: ['Capital City', 'Corporate HQs', 'Universities'],
      highlight: 'Highest listing density in Nepal',
      gradient: 'from-purple-600 to-indigo-800',
    },
    {
      name: 'Pokhara',
      province: 'Gandaki Province',
      count: 680,
      tags: ['Tourism Capital', 'Adventure Stays', 'Cafes & Lounges'],
      highlight: 'Lakeside verified hospitality network',
      gradient: 'from-cyan-600 to-blue-700',
    },
    {
      name: 'Lalitpur',
      province: 'Bagmati Province',
      count: 520,
      tags: ['Creative Arts', 'Tech Labs', 'Heritage Districts'],
      highlight: 'Patan historic business quarter',
      gradient: 'from-emerald-600 to-teal-700',
    },
    {
      name: 'Dharan',
      province: 'Koshi Province',
      count: 340,
      tags: ['BPKIHS Medical Center', 'Colleges', 'Eastern Cuisine'],
      highlight: 'Pioneer medical & university district',
      gradient: 'from-amber-600 to-orange-700',
    },
    {
      name: 'Butwal',
      province: 'Lumbini Province',
      count: 410,
      tags: ['Trade Crossroads', 'Manufacturing', 'Logistics'],
      highlight: 'Western gateway economic center',
      gradient: 'from-rose-600 to-red-700',
    },
    {
      name: 'Bharatpur',
      province: 'Bagmati Province',
      count: 390,
      tags: ['Medical City', 'Agriculture', 'Chitwan Safaris'],
      highlight: 'Specialized surgical & diagnostic hubs',
      gradient: 'from-teal-600 to-emerald-800',
    },
    {
      name: 'Itahari',
      province: 'Koshi Province',
      count: 310,
      tags: ['Transportation Junction', 'Retail Centers', 'Hotels'],
      highlight: 'Eastern transit commercial hub',
      gradient: 'from-indigo-600 to-purple-700',
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex items-center justify-between pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs"
        >
          ← Back to Dashboard Overview
        </button>

        <span className="text-xs font-bold text-cyan-700 bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200">
          8 Explored Cities
        </span>
      </div>

      <div className="p-6 rounded-3xl bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 text-white shadow-xl">
        <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
          <Compass className="w-6 h-6 text-cyan-200" />
          <span>Explore Nepal Geographic Ecosystem</span>
        </h2>
        <p className="text-xs text-cyan-100 mt-1 max-w-xl">
          Browse verified business ecosystems, medical centers, and academic institutions across all major cities in Nepal.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cities.map((city) => (
          <div
            key={city.name}
            className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 group"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {city.province}
                </span>
                <span className="text-xs font-black text-[#1e60f2] font-['Outfit']">
                  {city.count}+ Listings
                </span>
              </div>

              <h3 className="text-lg font-black text-slate-900 mt-2 font-['Outfit'] group-hover:text-[#1e60f2] transition-colors">
                {city.name}
              </h3>

              <p className="text-[11px] text-slate-500 mt-1 font-medium">{city.highlight}</p>

              <div className="flex flex-wrap gap-1 mt-3">
                {city.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[9px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => onNavigate('home')}
              className="w-full py-2 rounded-xl bg-blue-50 hover:bg-[#1e60f2] text-blue-700 hover:text-white font-bold text-xs transition-colors cursor-pointer text-center"
            >
              Explore {city.name}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 5. CATEGORIES VIEW
// -------------------------------------------------------------
interface CategoriesViewProps {
  onNavigate: (view: string) => void;
  onBackToOverview: () => void;
}

export const CategoriesView: React.FC<CategoriesViewProps> = ({ onNavigate, onBackToOverview }) => {
  const categoriesList = [
    { title: 'Information Technology', icon: Laptop, count: '120+', desc: 'Software firms, mobile apps, web development & UI/UX studios' },
    { title: 'Hospitals & Healthcare', icon: ShieldCheck, count: '180+', desc: '24/7 ICU trauma centers, diagnostic clinics & pathology labs' },
    { title: 'Colleges & Institutes', icon: Award, count: '145+', desc: 'Engineering, medical faculties, +2 colleges & test preps' },
    { title: 'Hotels & Resorts', icon: Building2, count: '210+', desc: 'Executive business hotels, boutique lodges & luxury suites' },
    { title: 'Restaurants & Cafes', icon: Flame, count: '340+', desc: 'Authentic Nepali dining, rooftop lounges & artisan bakeries' },
    { title: 'Real Estate & Properties', icon: MapPin, count: '95+', desc: 'Verified housing colonies, commercial land & office leasing' },
    { title: 'Automotive & Motors', icon: Compass, count: '115+', desc: 'EV dealerships, authorized service stations & bike showrooms' },
    { title: 'Shopping Malls & Retail', icon: Gift, count: '280+', desc: 'Supermarkets, apparel stores & traditional handicraft hubs' },
    { title: 'Legal & Law Firms', icon: Lock, count: '75+', desc: 'Corporate advocates, tax consultants & patent attorneys' },
    { title: 'Banks & Cooperatives', icon: Globe, count: '160+', desc: 'Class-A commercial banks, microfinances & remit centers' },
    { title: 'Salons & Spas', icon: Sparkles, count: '130+', desc: 'Unisex hair salons, organic day spas & aesthetic clinics' },
    { title: 'Home & Maintenance', icon: Key, count: '90+', desc: 'Plumbers, solar technicians, electricians & interior decor' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex items-center justify-between pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs"
        >
          ← Back to Dashboard Overview
        </button>

        <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
          12 Core Categories
        </span>
      </div>

      <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-700 text-white shadow-xl">
        <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
          <Layers className="w-6 h-6 text-indigo-200" />
          <span>Directory Category Catalog</span>
        </h2>
        <p className="text-xs text-indigo-100 mt-1 max-w-xl">
          Quickly navigate businesses indexed by sector across all provinces of Nepal.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categoriesList.map((cat, i) => (
          <div
            key={i}
            onClick={() => onNavigate('home')}
            className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-[#1e60f2] transition-all cursor-pointer group flex flex-col justify-between space-y-3"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#1e60f2] flex items-center justify-center shrink-0 group-hover:bg-[#1e60f2] group-hover:text-white transition-colors">
                <cat.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-slate-900 group-hover:text-[#1e60f2] transition-colors">
                    {cat.title}
                  </h3>
                </div>
                <span className="text-[10px] font-bold text-slate-400 block mt-0.5">
                  {cat.count} Verified Listings
                </span>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                  {cat.desc}
                </p>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end text-xs font-bold text-[#1e60f2] group-hover:translate-x-1 transition-transform">
              <span>Browse Category →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 6. OFFERS VIEW
// -------------------------------------------------------------
interface OffersViewProps {
  onBackToOverview: () => void;
  showToast: (msg: string) => void;
}

export const OffersView: React.FC<OffersViewProps> = ({ onBackToOverview, showToast }) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const offers = [
    {
      id: 'deal-1',
      title: '25% Festive Discount on Dining & Lounges',
      business: 'Elite Rooftop Lounge & Birat Kitchen',
      city: 'Biratnagar',
      code: 'DASHAIN25',
      validTill: '30 Kartik 2081',
      badge: 'Festive Special',
      desc: 'Applicable on total food bill for table reservations of 4 or more members.',
    },
    {
      id: 'deal-2',
      title: '30% Off Full Body Diagnostic Checkup Package',
      business: 'Everest Hospital & Research Center',
      city: 'Kathmandu',
      code: 'HEALTH30',
      validTill: '15 Mangsir 2081',
      badge: 'Medical Care',
      desc: 'Includes lipid profile, CBC, renal panel, ECG, and consultation with specialist OPD.',
    },
    {
      id: 'deal-3',
      title: 'Free Enterprise Mobile & Web Architecture Consultation',
      business: 'Click Digitals Pvt. Ltd.',
      city: 'Biratnagar',
      code: 'DEVFREE',
      validTill: '30 Mangsir 2081',
      badge: 'IT Services',
      desc: '90-minute executive wireframe & technical feasibility discovery session with senior architects.',
    },
    {
      id: 'deal-4',
      title: '20% Off Weekend Suite Getaways in Pokhara',
      business: 'Lakeside Grand Resort & Spa',
      city: 'Pokhara',
      code: 'POKHARA20',
      validTill: '20 Poush 2081',
      badge: 'Hospitality',
      desc: 'Valid for Friday and Saturday bookings with complimentary breakfast and boat ride.',
    },
  ];

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    showToast(`Promo voucher code "${code}" copied to clipboard!`);
    setTimeout(() => setCopiedCode(null), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex items-center justify-between pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs"
        >
          ← Back to Dashboard Overview
        </button>

        <span className="text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
          4 Exclusive Resident Deals
        </span>
      </div>

      <div className="p-6 rounded-3xl bg-gradient-to-r from-rose-600 via-pink-600 to-purple-700 text-white shadow-xl">
        <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
          <Gift className="w-6 h-6 text-rose-200" />
          <span>Exclusive Resident Member Deals & Vouchers</span>
        </h2>
        <p className="text-xs text-rose-100 mt-1 max-w-xl">
          Show your Clicks Library resident status to claim exclusive promo discounts from verified partners in Nepal.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-100">
                  {offer.badge}
                </span>
                <span className="text-xs text-slate-400 font-medium">Valid until: {offer.validTill}</span>
              </div>

              <h3 className="font-extrabold text-base text-slate-900 mt-2 font-['Outfit']">
                {offer.title}
              </h3>

              <p className="text-xs font-bold text-slate-600 mt-0.5">
                {offer.business} • {offer.city}
              </p>

              <p className="text-xs text-slate-500 mt-2 leading-relaxed">{offer.desc}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
              <div className="bg-slate-100 px-3 py-1.5 rounded-xl border border-dashed border-slate-300 font-mono text-xs font-black text-slate-800">
                {offer.code}
              </div>

              <button
                onClick={() => handleCopyCode(offer.code)}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors cursor-pointer shadow-xs flex items-center gap-1.5"
              >
                {copiedCode === offer.code ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 7. NOTIFICATIONS VIEW
// -------------------------------------------------------------
interface NotificationsViewProps {
  notifications: any[];
  onMarkAllRead: () => void;
  onToggleRead: (id: string) => void;
  onDeleteNotification: (id: string) => void;
  onClearAll: () => void;
  onBackToOverview: () => void;
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  notifications,
  onMarkAllRead,
  onToggleRead,
  onDeleteNotification,
  onClearAll,
  onBackToOverview,
}) => {
  const [filter, setFilter] = useState<'all' | 'unread' | 'inquiries' | 'community'>('all');

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'unread') return !n.read;
    if (filter === 'inquiries') return n.type === 'inquiry' || n.title.toLowerCase().includes('inquiry');
    if (filter === 'community') return n.type === 'review' || n.type === 'offer' || n.title.toLowerCase().includes('review');
    return true;
  });

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs self-start"
        >
          ← Back to Dashboard Overview
        </button>

        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button
              onClick={onMarkAllRead}
              className="px-3.5 py-1.5 rounded-xl bg-blue-50 text-[#1e60f2] hover:bg-blue-100 text-xs font-bold transition-colors cursor-pointer"
            >
              Mark all as read
            </button>
          )}
          <button
            onClick={onClearAll}
            className="px-3.5 py-1.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-rose-50 hover:text-rose-600 text-xs font-bold transition-colors cursor-pointer"
          >
            Clear all
          </button>
        </div>
      </div>

      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-slate-900 text-white shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
              <Bell className="w-6 h-6 text-amber-300" />
              <span>Notifications & Community Feed</span>
            </h2>
            <p className="text-xs text-blue-100 mt-1 max-w-xl">
              Stay updated on direct responses from business owners, community likes on your reviews, and platform alerts.
            </p>
          </div>
          {unreadCount > 0 && (
            <span className="text-xs font-black bg-rose-500 text-white px-3 py-1 rounded-full shadow-sm">
              {unreadCount} Unread
            </span>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {[
          { id: 'all', label: 'All Notifications' },
          { id: 'unread', label: `Unread (${unreadCount})` },
          { id: 'inquiries', label: 'Inquiries' },
          { id: 'community', label: 'Community' },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id as any)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              filter === f.id
                ? 'bg-[#1e60f2] text-white shadow-2xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
        {filteredNotifications.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-xs">
            No notifications in this filter.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredNotifications.map((n) => (
              <div
                key={n.id}
                onClick={() => onToggleRead(n.id)}
                className={`p-4 rounded-2xl transition-all cursor-pointer flex items-start gap-4 group ${
                  n.read ? 'hover:bg-slate-50' : 'bg-blue-50/50 hover:bg-blue-50/80'
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-blue-100 text-[#1e60f2] flex items-center justify-center shrink-0 mt-0.5">
                  <Bell className="w-4 h-4" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-sm ${n.read ? 'font-semibold text-slate-800' : 'font-extrabold text-slate-900'}`}>
                      {n.title}
                    </span>
                    {!n.read && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#1e60f2] shrink-0" />
                    )}
                  </div>

                  {n.desc && (
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{n.desc}</p>
                  )}

                  <div className="flex items-center justify-between mt-2 text-[11px] text-slate-400">
                    <span>{n.time}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteNotification(n.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-500 transition-opacity p-1"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 8. ACHIEVEMENTS VIEW
// -------------------------------------------------------------
interface AchievementsViewProps {
  userProfile: UserProfileData;
  onBackToOverview: () => void;
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({
  userProfile,
  onBackToOverview,
}) => {
  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex items-center justify-between pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs"
        >
          ← Back to Dashboard Overview
        </button>

        <span className="text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
          Rank: Top 5% in Nepal
        </span>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-600 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-200">
            CLICKS LIBRARY RESIDENT REPUTATION
          </span>
          <h2 className="text-3xl font-black font-['Outfit'] mt-1 flex items-center gap-3">
            <Award className="w-8 h-8 text-yellow-200" />
            <span>940 Reputation Score</span>
          </h2>
          <p className="text-xs text-amber-100 mt-1 max-w-xl">
            Earned through authentic customer reviews, helpful answers, and verified interactions across Nepal.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white/20 backdrop-blur-md text-center border border-white/30 shrink-0">
          <span className="text-xs font-bold text-amber-100 block">Next Milestone</span>
          <span className="text-xl font-black font-['Outfit'] block mt-0.5">Level 5 Ambassador</span>
          <span className="text-[10px] text-white/90 block mt-1">60 points needed to reach 1,000</span>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            icon: '🥉',
            title: 'Explorer Badge',
            desc: 'Explored 8+ Nepal cities and discovered local businesses.',
            status: 'Unlocked',
            color: 'border-amber-200 bg-amber-50/40',
          },
          {
            icon: '🥈',
            title: 'Verified Reviewer',
            desc: 'Contributed 15+ trusted, detailed community reviews.',
            status: 'Unlocked',
            color: 'border-slate-200 bg-slate-50',
          },
          {
            icon: '🥇',
            title: 'Helpful Contributor',
            desc: 'Accumulated 128 helpful community upvotes from readers.',
            status: 'Unlocked',
            color: 'border-yellow-200 bg-yellow-50/50',
          },
          {
            icon: '⭐',
            title: 'Top 5% Reviewer',
            desc: 'Achieved elite status among directory contributors nationwide.',
            status: 'Elite Status',
            color: 'border-purple-200 bg-purple-50/50',
          },
        ].map((badge, i) => (
          <div
            key={i}
            className={`p-6 rounded-3xl border shadow-2xs text-center space-y-3 ${badge.color}`}
          >
            <span className="text-4xl block">{badge.icon}</span>
            <div>
              <h3 className="font-bold text-sm text-slate-900">{badge.title}</h3>
              <p className="text-xs text-slate-500 mt-1">{badge.desc}</p>
            </div>
            <span className="inline-block text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-white text-emerald-700 border border-emerald-200 shadow-2xs">
              ✓ {badge.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 9. SECURITY & PASSWORDS VIEW
// -------------------------------------------------------------
interface SecurityViewProps {
  userProfile: UserProfileData;
  onBackToOverview: () => void;
  showToast: (msg: string) => void;
}

export const SecurityView: React.FC<SecurityViewProps> = ({
  onBackToOverview,
  showToast,
}) => {
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [twoFactor, setTwoFactor] = useState(true);

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPass || !newPass) {
      showToast('Please fill in password fields.');
      return;
    }
    if (newPass !== confirmPass) {
      showToast('New passwords do not match.');
      return;
    }
    setCurrentPass('');
    setNewPass('');
    setConfirmPass('');
    showToast('Password successfully updated!');
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex items-center justify-between pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs"
        >
          ← Back to Dashboard Overview
        </button>

        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Account Protected</span>
        </span>
      </div>

      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white shadow-xl">
        <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
          <Lock className="w-6 h-6 text-emerald-400" />
          <span>Security & Authentication Settings</span>
        </h2>
        <p className="text-xs text-slate-300 mt-1 max-w-xl">
          Manage your account credentials, enable two-factor protection, and audit active login sessions across devices.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Change Password Form */}
        <form
          onSubmit={handleUpdatePassword}
          className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4"
        >
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Key className="w-4 h-4 text-[#1e60f2]" />
            <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider font-['Outfit']">
              Change Password
            </h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Current Password</label>
              <input
                type="password"
                value={currentPass}
                onChange={(e) => setCurrentPass(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#1e60f2]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">New Password</label>
              <input
                type="password"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                placeholder="At least 8 characters"
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#1e60f2]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Confirm New Password</label>
              <input
                type="password"
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
                placeholder="Re-enter new password"
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#1e60f2]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-[#1e60f2] hover:bg-blue-700 text-white font-bold text-xs transition-colors cursor-pointer shadow-xs"
          >
            Update Password
          </button>
        </form>

        {/* 2FA & Active Sessions */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-emerald-600" />
                <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider font-['Outfit']">
                  Two-Factor Authentication (2FA)
                </h3>
              </div>
              <input
                type="checkbox"
                checked={twoFactor}
                onChange={() => {
                  setTwoFactor(!twoFactor);
                  showToast(twoFactor ? '2FA disabled.' : '2FA activated via SMS/Email OTP.');
                }}
                className="w-4 h-4 accent-[#1e60f2] cursor-pointer"
              />
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Require an OTP verification code sent via SMS to your registered Nepal phone number (+977 9801234567) whenever logging in from a new browser.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <Laptop className="w-4 h-4 text-blue-600" />
              <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider font-['Outfit']">
                Active Devices & Sessions
              </h3>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">Chrome on Windows 11</span>
                    <span className="text-[10px] text-slate-500">Biratnagar, Nepal • Current Session</span>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-white px-2 py-0.5 rounded-md">
                  Active
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-slate-400 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">Safari on iPhone 15 Pro</span>
                    <span className="text-[10px] text-slate-500">Kathmandu, Nepal • 2 hours ago</span>
                  </div>
                </div>
                <button
                  onClick={() => showToast('Session revoked.')}
                  className="text-[10px] font-bold text-red-600 hover:underline cursor-pointer"
                >
                  Revoke
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
