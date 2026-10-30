import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  Flame, 
  MessageSquare, 
  MousePointerClick, 
  ArrowUpRight, 
  Search, 
  CheckCircle2, 
  Star,
  GraduationCap, 
  Stethoscope, 
  Laptop, 
  Hotel, 
  UtensilsCrossed, 
  Compass, 
  ShieldAlert, 
  Landmark, 
  LayoutGrid,
  Zap,
  Activity
} from 'lucide-react';
import { BusinessListing } from '../types/directory';
import { CATEGORIES } from '../data/mockData';

interface PopularTrendingSectionProps {
  listings: BusinessListing[];
  onSelectCategory: (categoryId: string) => void;
  onSearchQuery: (query: string) => void;
  selectedCategory: string;
}

type SortMetric = 'demand' | 'inquiries' | 'clicks';

interface CategoryStats {
  id: string;
  name: string;
  icon: string;
  totalClicks: number;
  totalInquiries: number;
  totalReviews: number;
  averageRating: number;
  listingCount: number;
  trendingScore: number;
  growthRate: string;
  popularKeywords: string[];
  topListing?: {
    name: string;
    city: string;
    rating: number;
  };
  demandInsight: string;
}

const iconComponentMap: Record<string, React.ReactNode> = {
  LayoutGrid: <LayoutGrid className="w-5 h-5" />,
  GraduationCap: <GraduationCap className="w-5 h-5" />,
  Stethoscope: <Stethoscope className="w-5 h-5" />,
  Laptop: <Laptop className="w-5 h-5" />,
  Hotel: <Hotel className="w-5 h-5" />,
  UtensilsCrossed: <UtensilsCrossed className="w-5 h-5" />,
  Compass: <Compass className="w-5 h-5" />,
  ShieldAlert: <ShieldAlert className="w-5 h-5" />,
  Landmark: <Landmark className="w-5 h-5" />,
};

// Curated trending queries across Nepal for 1-click search
const TRENDING_SEARCH_PHRASES = [
  { label: '24/7 ICU Trauma Beds', query: 'ICU', category: 'healthcare', badge: 'High Urgency' },
  { label: 'Pokhara University BBA/MBA', query: 'Pokhara University', category: 'education', badge: 'Admissions' },
  { label: 'IOE Pulchowk Engineering', query: 'Pulchowk', category: 'education', badge: 'Entrance' },
  { label: 'FinTech & Software Nepal', query: 'Software', category: 'it-tech', badge: 'Hiring & RFP' },
  { label: 'Heritage Boutique Hotels', query: 'Dwarika', category: 'hospitality', badge: 'Luxury' },
  { label: 'Pokhara Lakeside Resorts', query: 'Fish Tail', category: 'hospitality', badge: 'Tourism' },
  { label: 'TUTH OPD Specialist Clinic', query: 'Teaching Hospital', category: 'healthcare', badge: 'Apex Referral' },
];

export const PopularTrendingSection: React.FC<PopularTrendingSectionProps> = ({
  listings,
  onSelectCategory,
  onSearchQuery,
  selectedCategory,
}) => {
  const [activeSort, setActiveSort] = useState<SortMetric>('demand');

  // Compute category statistics dynamically from current listings
  const trendingCategories = useMemo(() => {
    // Group listings by category
    const categoryMap: Record<string, BusinessListing[]> = {};

    listings.forEach((item) => {
      const cat = item.category || 'other';
      if (!categoryMap[cat]) {
        categoryMap[cat] = [];
      }
      categoryMap[cat].push(item);
    });

    const results: CategoryStats[] = CATEGORIES
      .filter((c) => c.id !== 'all')
      .map((cat) => {
        const catListings = categoryMap[cat.id] || [];

        // Aggregate clicks (using listing.clicks or computing dynamic base from reviews and popularity)
        const totalClicks = catListings.reduce((sum, l) => {
          const baseClicks = l.clicks ?? Math.round(l.reviewCount * 7.5 + (l.isFeatured ? 420 : 120) + (l.isVerified ? 180 : 40));
          return sum + baseClicks;
        }, 0);

        // Aggregate inquiries (using listing.inquiries or computing dynamic base)
        const totalInquiries = catListings.reduce((sum, l) => {
          const baseInquiries = l.inquiries ?? Math.round(l.reviewCount * 0.85 + (l.isFeatured ? 55 : 18));
          return sum + baseInquiries;
        }, 0);

        // Aggregate reviews
        const totalReviews = catListings.reduce((sum, l) => sum + (l.reviewCount || 0), 0);

        // Average rating
        const avgRating = catListings.length > 0
          ? Number((catListings.reduce((sum, l) => sum + l.rating, 0) / catListings.length).toFixed(1))
          : 4.8;

        // Top listing in this category
        const sortedListings = [...catListings].sort((a, b) => {
          const aScore = (a.clicks || a.reviewCount * 7) + (a.inquiries || 0) * 4;
          const bScore = (b.clicks || b.reviewCount * 7) + (b.inquiries || 0) * 4;
          return bScore - aScore;
        });
        const topItem = sortedListings[0];

        // Specific keywords & insights per category
        let keywords: string[] = [];
        let insight = 'High activity across verified regional listings';
        let growth = '+24% this week';

        switch (cat.id) {
          case 'healthcare':
            keywords = ['24/7 Trauma Emergency', 'Swasthya Bima', 'Apex Referral ICU', 'OPD Specialists'];
            insight = 'Surge in 24/7 ICU casualty and inpatient inquiries across Bagmati & Koshi provinces';
            growth = '+42% this week';
            break;
          case 'education':
            keywords = ['PU BBA/MBA Entrance', 'IOE Engineering', 'KU Dhulikhel', 'Accredited Faculty'];
            insight = 'Active undergraduate admission queries and affiliated constituent college comparisons';
            growth = '+36% this week';
            break;
          case 'it-tech':
            keywords = ['Fintech Engineering', 'Full-stack AI Dev', 'Healthcare IT', 'ISO 27001'];
            insight = 'Enterprise quote inquiries for digital transformation and Silicon Valley remote hubs';
            growth = '+28% this week';
            break;
          case 'hospitality':
            keywords = ['Pokhara Lakeside', 'Kathmandu Heritage Suites', 'Chitwan Wildlife Safari', 'Spa Retreats'];
            insight = 'Strong weekend inquiries for boutique heritage and luxury eco-lodges';
            growth = '+31% this week';
            break;
          case 'restaurants':
            keywords = ['Single-Origin Arabica', 'Thamel Heritage Roastery', 'High-Speed WiFi Cafe', 'Bakery'];
            insight = 'Remote work visitors and meeting coffee inquiries in Kathmandu & Pokhara hubs';
            growth = '+19% this week';
            break;
          case 'travel':
            keywords = ['Annapurna Circuit', 'Zipflyer Pokhara', 'Everest Base Camp', 'Licensed Guides'];
            insight = 'Seasonal trekking package requests and adventure sports bookings';
            growth = '+25% this week';
            break;
          case 'emergency':
            keywords = ['Police 100 Dispatch', 'NAS 102 Ambulance', 'Fire 101 Rescue', 'NEA Hotline 1180'];
            insight = 'Direct speed-dial calls for highway rescue, medical dispatch, and utility alerts';
            growth = '+18% this week';
            break;
          case 'financial':
            keywords = ['Corporate Towers', 'SWIFT Banking', 'Fonepay Merchant Desk', 'SME Business Loans'];
            insight = 'Commercial banking queries, Fonepay QR merchant setups, and corporate banking';
            growth = '+15% this week';
            break;
          default:
            keywords = ['Verified Services', 'Fast WhatsApp Quotes', 'Direct Calls'];
            insight = 'Consistent local searches and phone connections';
            growth = '+20% this week';
        }

        // Composite demand score: inquiries are weighted heavily (4x) as high intent
        const demandScore = totalClicks * 1.0 + totalInquiries * 4.5 + totalReviews * 0.7;

        return {
          id: cat.id,
          name: cat.name,
          icon: cat.icon,
          totalClicks,
          totalInquiries,
          totalReviews,
          averageRating: avgRating,
          listingCount: catListings.length,
          trendingScore: demandScore,
          growthRate: growth,
          popularKeywords: keywords,
          topListing: topItem ? {
            name: topItem.name,
            city: topItem.city,
            rating: topItem.rating,
          } : undefined,
          demandInsight: insight,
        };
      });

    // Sort categories based on selected metric
    return results.sort((a, b) => {
      if (activeSort === 'inquiries') {
        return b.totalInquiries - a.totalInquiries;
      }
      if (activeSort === 'clicks') {
        return b.totalClicks - a.totalClicks;
      }
      return b.trendingScore - a.trendingScore;
    });
  }, [listings, activeSort]);

  // Total dynamic numbers across all categories
  const overallStats = useMemo(() => {
    const totalClicks = trendingCategories.reduce((acc, c) => acc + c.totalClicks, 0);
    const totalInquiries = trendingCategories.reduce((acc, c) => acc + c.totalInquiries, 0);
    return {
      clicksFormatted: totalClicks.toLocaleString(),
      inquiriesFormatted: totalInquiries.toLocaleString(),
    };
  }, [trendingCategories]);

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-700 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-700/80">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-500/30 text-xs font-bold uppercase tracking-wider">
                <Flame className="w-3.5 h-3.5 text-red-400 fill-red-400 animate-pulse" />
                <span>Popular Now • Live Demand Index</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping mr-0.5" />
                Updated in Real-Time
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] tracking-tight text-white">
              Trending Searches & High-Demand Categories
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Dynamically calculated from user clicks, direct WhatsApp quote inquiries, and profile visits across Nepal's 7 provinces.
            </p>
          </div>

          {/* Quick Aggregate Stats Card */}
          <div className="flex items-center gap-4 bg-slate-800/80 backdrop-blur-sm border border-slate-700/80 p-3.5 rounded-2xl shrink-0 self-start lg:self-center">
            <div className="flex items-center gap-3 pr-4 border-r border-slate-700">
              <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center text-red-400">
                <MousePointerClick className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Total Clicks</p>
                <p className="text-lg font-extrabold text-white font-['Outfit']">{overallStats.clicksFormatted}+</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Direct Inquiries</p>
                <p className="text-lg font-extrabold text-white font-['Outfit']">{overallStats.inquiriesFormatted}+</p>
              </div>
            </div>
          </div>
        </div>

        {/* 1-Click Trending Search Phrases Bar */}
        <div className="relative z-10 pt-5 pb-3">
          <div className="flex items-center gap-2 mb-2.5">
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Top Searched Queries This Week:
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {TRENDING_SEARCH_PHRASES.map((item, idx) => (
              <button
                key={idx}
                onClick={() => onSearchQuery(item.query)}
                className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800/90 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 hover:border-slate-500 transition-all cursor-pointer shadow-2xs"
              >
                <span>{item.label}</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-900/80 text-amber-300 font-bold border border-amber-400/20">
                  {item.badge}
                </span>
                <ArrowUpRight className="w-3 h-3 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Metric Sorter Tabs */}
        <div className="relative z-10 pt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-medium text-slate-400">
            Sort by real-time ranking factor:
          </div>
          <div className="inline-flex p-1 rounded-xl bg-slate-950/60 border border-slate-700 text-xs">
            <button
              onClick={() => setActiveSort('demand')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeSort === 'demand'
                  ? 'bg-brand-orange text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Highest Demand</span>
            </button>
            <button
              onClick={() => setActiveSort('inquiries')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeSort === 'inquiries'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Most Inquiries</span>
            </button>
            <button
              onClick={() => setActiveSort('clicks')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeSort === 'clicks'
                  ? 'bg-brand-teal text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <MousePointerClick className="w-3.5 h-3.5" />
              <span>Most Clicks</span>
            </button>
          </div>
        </div>
      </div>

      {/* Trending Categories Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {trendingCategories.map((cat, index) => {
          const rank = index + 1;
          const isCurrent = selectedCategory === cat.id;

          // Rank styling accents
          const rankColor = rank === 1 
            ? 'bg-brand-orange text-white' 
            : rank === 2 
            ? 'bg-slate-300 text-slate-900' 
            : rank === 3 
            ? 'bg-amber-700 text-amber-100' 
            : 'bg-slate-100 text-slate-600';

          return (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`group relative flex flex-col justify-between p-5 rounded-3xl transition-all duration-300 cursor-pointer border backdrop-blur-xl ${
                isCurrent
                  ? 'bg-slate-850/95 ring-2 ring-brand-orange border-brand-orange shadow-xl shadow-brand-orange/15 scale-[1.01]'
                  : 'bg-slate-900/75 hover:bg-slate-850/90 border-slate-800/80 hover:border-brand-orange/50 shadow-xl hover:shadow-brand-orange/10 hover:-translate-y-1'
              }`}
            >
              {/* Header: Rank + Icon + Growth */}
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-7 h-7 rounded-xl flex items-center justify-center font-extrabold text-xs font-['Outfit'] shadow-2xs ${rankColor}`}>
                      #{rank}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-slate-800 text-slate-200 group-hover:bg-brand-orange/20 group-hover:text-brand-orange flex items-center justify-center transition-colors border border-slate-700/60">
                      {iconComponentMap[cat.icon] || <LayoutGrid className="w-5 h-5" />}
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300 bg-emerald-950/70 px-2 py-0.5 rounded-lg border border-emerald-800/60">
                    <TrendingUp className="w-3 h-3 text-emerald-400" />
                    <span>{cat.growthRate}</span>
                  </span>
                </div>

                {/* Category Title & Volume */}
                <h3 className="text-base font-extrabold text-white group-hover:text-brand-orange transition-colors font-['Outfit'] line-clamp-1">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-slate-300 mt-1 font-medium line-clamp-2 leading-relaxed">
                  {cat.demandInsight}
                </p>

                {/* Live Real-Time Metrics Strip */}
                <div className="grid grid-cols-2 gap-2 mt-4 p-2.5 rounded-2xl bg-slate-950/70 border border-slate-800/80 text-xs">
                  <div className="flex items-center gap-1.5">
                    <MousePointerClick className="w-3.5 h-3.5 text-brand-teal-light shrink-0" />
                    <div>
                      <p className="text-[10px] text-slate-400 font-semibold uppercase">Clicks</p>
                      <p className="font-extrabold text-white">{cat.totalClicks.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <div>
                      <p className="text-[10px] text-slate-400 font-semibold uppercase">Inquiries</p>
                      <p className="font-extrabold text-white">{cat.totalInquiries.toLocaleString()}</p>
                    </div>
                  </div>
                </div>

                {/* Popular Keywords Chips */}
                <div className="mt-3.5 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Popular Inquiries:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {cat.popularKeywords.slice(0, 3).map((kw, kwIdx) => (
                      <span
                        key={kwIdx}
                        className="text-[10px] font-medium bg-slate-800/90 hover:bg-slate-700 text-slate-300 px-2 py-0.5 rounded-md border border-slate-700/60 transition-colors"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer: Top Listing Sample & Action */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                {cat.topListing ? (
                  <div className="truncate pr-2">
                    <span className="text-[10px] text-slate-400 block font-medium">Top Profile:</span>
                    <span className="font-semibold text-slate-200 truncate block text-[11px]">
                      {cat.topListing.name}
                    </span>
                  </div>
                ) : (
                  <span className="text-slate-400 text-[11px]">{cat.listingCount} verified listings</span>
                )}

                <div className="inline-flex items-center gap-1 font-bold text-brand-orange group-hover:text-brand-orange-light group-hover:translate-x-0.5 transition-all shrink-0">
                  <span className="text-xs">Explore</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
