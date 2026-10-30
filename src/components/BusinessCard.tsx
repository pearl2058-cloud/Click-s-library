import React from 'react';
import { 
  Star, 
  MapPin, 
  MessageCircle, 
  Bookmark, 
  Clock, 
  ArrowUpRight,
  ShieldCheck,
  GraduationCap,
  Coins,
  Flame
} from 'lucide-react';
import { BusinessListing } from '../types/directory';
import { calculateRealtimeStatus } from '../utils/nepalTime';

interface BusinessCardProps {
  listing: BusinessListing;
  viewMode: 'grid' | 'list';
  onSelect: (listing: BusinessListing) => void;
  isSaved: boolean;
  onToggleSave: (listingId: string, e: React.MouseEvent) => void;
  onOpenInquiry: (listing: BusinessListing, e: React.MouseEvent) => void;
}

export const BusinessCard: React.FC<BusinessCardProps> = ({
  listing,
  viewMode,
  onSelect,
  isSaved,
  onToggleSave,
  onOpenInquiry,
}) => {
  const whatsappUrl = `https://wa.me/${listing.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    `Namaste! I found "${listing.name}" on Clicks Library (Nepal Directory). I would like to inquire about your services/details.`
  )}`;

  // Real-time status calculation based on current Nepal Standard Time and owner overrides
  const status = calculateRealtimeStatus(listing.openingHours, listing.realtimeStatusOverride);

  if (viewMode === 'list') {
    return (
      <div 
        onClick={() => onSelect(listing)}
        className="group bg-slate-900/80 hover:bg-slate-850/95 backdrop-blur-xl rounded-3xl border border-slate-800/80 hover:border-brand-orange/50 shadow-xl hover:shadow-brand-orange/10 transition-all duration-300 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 cursor-pointer text-white"
      >
        {/* Thumbnail */}
        <div className="relative w-full sm:w-52 h-44 sm:h-36 rounded-2xl overflow-hidden shrink-0 bg-slate-800">
          <img
            src={listing.images[0]}
            alt={listing.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {listing.isVerified && (
            <div className="isVerified absolute top-2.5 left-2.5 bg-emerald-600/95 backdrop-blur-xs text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-md border border-emerald-400/40">
              <ShieldCheck className="w-3 h-3 text-white" />
              <span>Verified</span>
            </div>
          )}
          {listing.clicks && listing.clicks > 1500 && (
            <div className="absolute top-2.5 right-2.5 bg-amber-500/95 backdrop-blur-xs text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-md">
              <Flame className="w-3 h-3 text-red-700 fill-red-700" />
              <span>Trending</span>
            </div>
          )}
          <div className="absolute bottom-2 left-2 bg-slate-950/85 backdrop-blur-xs text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 border border-amber-400/20">
            <Coins className="w-3 h-3 text-amber-400" />
            <span>NPR: {listing.priceRange}</span>
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0 space-y-2 w-full">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-light bg-brand-teal/15 px-2.5 py-0.5 rounded-lg border border-brand-teal/30">
              {listing.subcategory}
            </span>
            {listing.affiliation && (
              <span className="text-[11px] font-semibold text-indigo-300 bg-indigo-950/70 px-2 py-0.5 rounded-lg border border-indigo-800/60 flex items-center gap-1">
                <GraduationCap className="w-3 h-3 text-indigo-400" />
                <span className="truncate max-w-[220px]">{listing.affiliation}</span>
              </span>
            )}
            <span className="text-xs text-slate-400 font-medium ml-auto">
              Est. {listing.establishedYear}
            </span>
          </div>

          <h3 className="text-lg font-extrabold text-white group-hover:text-brand-orange transition-colors truncate">
            {listing.name}
          </h3>

          {listing.nepaliName && (
            <p className="text-xs text-slate-400 font-medium">
              {listing.nepaliName}
            </p>
          )}

          <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 leading-relaxed">
            {listing.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs pt-1">
            <div className="flex items-center gap-1 text-slate-300 font-medium">
              <MapPin className="w-3.5 h-3.5 text-brand-teal-light shrink-0" />
              <span className="truncate">{listing.area}, {listing.city} {listing.province ? `• ${listing.province}` : ''}</span>
            </div>
            <div className="flex items-center gap-1 text-amber-400 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{listing.rating.toFixed(1)}</span>
              <span className="text-slate-400 font-normal">({listing.reviewCount})</span>
            </div>

            {/* Real-time Status Chip */}
            <div className={`flex items-center gap-1.5 font-bold px-2.5 py-0.5 rounded-full text-[11px] ${
              status.isOpen 
                ? 'bg-emerald-950/70 text-emerald-300 border border-emerald-800/60' 
                : 'bg-rose-950/70 text-rose-300 border border-rose-800/60'
            }`}>
              <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'}`} />
              <span>{status.statusText}</span>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-2 w-full sm:w-auto shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-800/80">
          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
            <button
              onClick={(e) => onToggleSave(listing.id, e)}
              className={`p-2.5 rounded-2xl border transition-colors cursor-pointer ${
                isSaved 
                  ? 'bg-rose-950/80 border-rose-800/60 text-rose-400 shadow-xs' 
                  : 'bg-slate-800/80 hover:bg-slate-700 border-slate-700/80 text-slate-300'
              }`}
              title={isSaved ? 'Remove from saved' : 'Save place'}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-rose-500' : ''}`} />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors shadow-md cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span>WhatsApp</span>
            </a>
          </div>

          <button
            onClick={(e) => onOpenInquiry(listing, e)}
            className="w-full text-center px-4 py-2 rounded-xl text-xs font-bold text-brand-teal-light bg-slate-800 hover:bg-brand-orange hover:border-brand-orange hover:text-white transition-colors cursor-pointer border border-slate-700/80"
          >
            Inquire / Details
          </button>
        </div>
      </div>
    );
  }

  // Grid View (default)
  return (
    <div 
      onClick={() => onSelect(listing)}
      className="group bg-slate-900/80 hover:bg-slate-850/95 backdrop-blur-xl rounded-3xl border border-slate-800/80 hover:border-brand-orange/50 shadow-xl hover:shadow-brand-orange/10 transition-all duration-300 flex flex-col overflow-hidden cursor-pointer hover:-translate-y-1 text-white"
    >
      {/* Cover Image & Badges */}
      <div className="relative h-48 sm:h-52 w-full bg-slate-800 overflow-hidden">
        <img
          src={listing.images[0]}
          alt={listing.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {listing.isVerified && (
              <span className="isVerified bg-emerald-600/95 backdrop-blur-xs text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md border border-emerald-400/40">
                <ShieldCheck className="w-3 h-3 text-white" />
                <span>Verified</span>
              </span>
            )}
            {listing.isFeatured && (
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-md">
                Featured
              </span>
            )}
            {listing.clicks && listing.clicks > 1500 && (
              <span className="bg-amber-500/95 text-slate-950 text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                <Flame className="w-3 h-3 text-red-700 fill-red-700" />
                <span>Trending</span>
              </span>
            )}
          </div>

          <button
            onClick={(e) => onToggleSave(listing.id, e)}
            className={`p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
              isSaved 
                ? 'bg-rose-600 text-white shadow-md' 
                : 'bg-black/50 hover:bg-slate-800 text-white hover:text-brand-orange border border-white/20'
            }`}
            title={isSaved ? 'Saved to favorites' : 'Bookmark'}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
          </button>
        </div>

        {/* Bottom image strip with City & NPR Price Tier */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
          <span className="bg-slate-950/80 backdrop-blur-xs px-2.5 py-1 rounded-lg font-semibold text-[11px] flex items-center gap-1 border border-white/10 text-slate-200">
            <MapPin className="w-3 h-3 text-brand-teal-light" />
            <span>{listing.city}</span>
          </span>
          <span className="bg-slate-950/80 backdrop-blur-xs px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 border border-amber-400/30 text-amber-300">
            <Coins className="w-3 h-3 text-amber-400" />
            <span>NPR: {listing.priceRange}</span>
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Subcategory & Affiliation */}
          <div className="flex flex-wrap items-center gap-1.5 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-teal-light bg-brand-teal/15 px-2.5 py-0.5 rounded-md border border-brand-teal/30">
              {listing.subcategory}
            </span>
            {listing.affiliation && (
              <span className="text-[10px] font-semibold text-indigo-300 bg-indigo-950/70 px-2 py-0.5 rounded-md truncate max-w-[190px] border border-indigo-800/60">
                {listing.affiliation}
              </span>
            )}
          </div>

          <h3 className="font-extrabold text-base sm:text-lg text-white group-hover:text-brand-orange transition-colors line-clamp-1">
            {listing.name}
          </h3>

          {listing.nepaliName && (
            <p className="text-xs text-slate-400 font-medium line-clamp-1">
              {listing.nepaliName}
            </p>
          )}

          <p className="text-xs text-slate-300 line-clamp-2 mt-1 leading-relaxed">
            {listing.tagline}
          </p>
        </div>

        {/* Rating & Real-time Info */}
        <div className="pt-2.5 border-t border-slate-800/80 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-amber-400 font-bold">
              <Star className="w-4 h-4 fill-amber-400" />
              <span className="text-sm text-white">{listing.rating.toFixed(1)}</span>
              <span className="text-slate-400 font-normal">({listing.reviewCount})</span>
            </div>

            {/* Real-time status indicator */}
            <div className={`flex items-center gap-1 font-bold text-[11px] px-2.5 py-0.5 rounded-md ${
              status.isOpen ? 'text-emerald-300 bg-emerald-950/70 border border-emerald-800/60' : 'text-rose-300 bg-rose-950/70 border border-rose-800/60'
            }`}>
              <Clock className="w-3 h-3" />
              <span className="truncate max-w-[130px]">{status.isOpen ? 'Open Now' : 'Closed'}</span>
            </div>
          </div>

          <div className="flex items-center gap-1 text-slate-400 truncate">
            <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span className="truncate">{listing.address}</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="pt-2 flex items-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl text-xs font-bold text-emerald-300 bg-emerald-950/80 hover:bg-emerald-900/90 border border-emerald-800/60 transition-colors shadow-2xs"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>

          <button
            onClick={(e) => onOpenInquiry(listing, e)}
            className="flex-1 inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-2xl text-xs font-bold text-white bg-slate-800 hover:bg-gradient-to-r hover:from-brand-orange hover:to-brand-teal transition-all shadow-md cursor-pointer border border-slate-700/80"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
