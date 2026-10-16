import React, { useState } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  QrCode, 
  Download, 
  Save, 
  MessageSquare, 
  Star, 
  Users, 
  Plus, 
  Trash2, 
  Calendar, 
  TrendingUp, 
  Award, 
  Search, 
  Megaphone, 
  ExternalLink, 
  Check, 
  Image, 
  Copy, 
  X, 
  Edit3, 
  Sliders, 
  Gift, 
  MessageCircle,
  Activity,
  ArrowUpRight
} from 'lucide-react';
import { BusinessListing, InquiryData } from '../types/directory';
import { 
  BusinessBooking, 
  PromotionOffer, 
  BusinessTeamMember, 
  SEARCH_RANKING_KEYWORDS 
} from '../data/businessMockData';

// -------------------------------------------------------------
// 1. REAL-TIME STATUS & LIVE ALERTS VIEW
// -------------------------------------------------------------
interface RealtimeStatusViewProps {
  realtimeOverride: 'auto' | 'open' | 'busy' | 'emergency-only' | 'closed';
  setRealtimeOverride: (val: 'auto' | 'open' | 'busy' | 'emergency-only' | 'closed') => void;
  announcementText: string;
  setAnnouncementText: (val: string) => void;
  onSave: () => void;
  onBackToOverview: () => void;
}

export const RealtimeStatusView: React.FC<RealtimeStatusViewProps> = ({
  realtimeOverride,
  setRealtimeOverride,
  announcementText,
  setAnnouncementText,
  onSave,
  onBackToOverview,
}) => {
  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Top Navigation Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs self-start"
        >
          ← Back to Dashboard Overview
        </button>

        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1.5 self-start sm:self-auto">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Real-Time Broadcast Engine Active</span>
        </span>
      </div>

      {/* Signature Gradient Banner Card */}
      <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-xs">
              <Clock className="w-5 h-5 text-cyan-200" />
            </div>
            <span>Real-Time Operating Status & Live Alerts</span>
          </h2>
          <p className="text-xs text-blue-100 mt-1.5 max-w-xl leading-relaxed">
            Instantly broadcast verified door openings, 24/7 emergency care triage, peak rush hours, and consumer advisories across all Nepal searches.
          </p>
        </div>

        <div className="relative z-10 bg-white/20 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/20 text-xs font-bold text-white flex items-center gap-2 shrink-0 shadow-xs">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Live on Directory Map</span>
        </div>

        {/* Subtle Ambient Light */}
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Status Override Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-2xs space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-base font-black text-slate-900 flex items-center gap-2 font-['Outfit']">
              <Sliders className="w-4 h-4 text-[#1e60f2]" />
              <span>Instant Operating Status Override</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Overrides normal operating hours immediately on search badges and detail cards.
            </p>
          </div>

          <div className="space-y-2.5">
            {[
              { id: 'open', label: 'Confirmed Open Now', desc: 'Live owner confirmation that front doors & standard services are active.', color: 'text-emerald-700 border-emerald-300 bg-emerald-50/60' },
              { id: 'busy', label: 'Rush Hours / High Traffic Active', desc: 'Advises incoming patients and clients to expect queues or waiting times.', color: 'text-amber-700 border-amber-300 bg-amber-50/60' },
              { id: 'emergency-only', label: 'Emergency Patients / Urgent Care Only', desc: 'Used by hospitals & clinics during late-night triage or emergency shifts.', color: 'text-rose-700 border-rose-300 bg-rose-50/60' },
              { id: 'closed', label: 'Temporarily Closed', desc: 'Closed for public holiday, festival, renovations, or private session.', color: 'text-slate-700 border-slate-300 bg-slate-100' },
              { id: 'auto', label: 'Automatic (Nepal Standard Time schedule)', desc: 'Automatically toggles based on regular opening & closing hours.', color: 'text-blue-700 border-blue-300 bg-blue-50/60' },
            ].map((st) => (
              <label
                key={st.id}
                onClick={() => setRealtimeOverride(st.id as any)}
                className={`flex items-start gap-3 p-3.5 rounded-2xl border transition-all cursor-pointer ${
                  realtimeOverride === st.id ? `${st.color} shadow-xs font-semibold` : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <input
                  type="radio"
                  name="realtime_status_opt"
                  checked={realtimeOverride === st.id}
                  onChange={() => {}}
                  className="mt-1 accent-[#1e60f2]"
                />
                <div>
                  <span className="text-xs font-bold block">{st.label}</span>
                  <span className="text-[11px] opacity-80 block">{st.desc}</span>
                </div>
              </label>
            ))}
          </div>

          <button
            onClick={onSave}
            className="w-full py-3 rounded-2xl bg-[#1e60f2] hover:bg-blue-700 text-white font-extrabold text-xs transition-colors cursor-pointer shadow-xs flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Publish Real-Time Status</span>
          </button>
        </div>

        {/* Live Announcement Ticker */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-2xs space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2 font-['Outfit']">
                <Megaphone className="w-4 h-4 text-amber-500" />
                <span>Live Public Announcement Banner</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Broadcast real-time announcements, festive schedules, or emergency advisories.
              </p>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Banner Message (appears prominently on your listing):
              </label>
              <textarea
                rows={4}
                value={announcementText}
                onChange={(e) => setAnnouncementText(e.target.value)}
                placeholder="e.g. 24/7 Level-1 Emergency & ICU Admissions active. Senior cardiology OPD registration open until 5 PM..."
                className="w-full p-3.5 text-xs rounded-2xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
              />
            </div>

            {/* Live Consumer Preview */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                Live Directory Preview:
              </span>
              <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-center gap-3">
                <span className="text-xl">📢</span>
                <p className="text-xs text-amber-900 font-semibold line-clamp-2">
                  {announcementText || 'No active announcement banner currently broadcasted.'}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={onSave}
            className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs transition-colors cursor-pointer shadow-xs flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Update Live Announcement</span>
          </button>
        </div>

      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 2. STOREFRONT PROFILE & SERVICES VIEW
// -------------------------------------------------------------
interface StorefrontProfileViewProps {
  listing?: BusinessListing;
  editName: string;
  setEditName: (v: string) => void;
  editNepaliName: string;
  setEditNepaliName: (v: string) => void;
  editTagline: string;
  setEditTagline: (v: string) => void;
  editDescription: string;
  setEditDescription: (v: string) => void;
  editPhone: string;
  setEditPhone: (v: string) => void;
  editWhatsapp: string;
  setEditWhatsapp: (v: string) => void;
  editEmail: string;
  setEditEmail: (v: string) => void;
  editWebsite: string;
  setEditWebsite: (v: string) => void;
  editAddress: string;
  setEditAddress: (v: string) => void;
  editServices: string[];
  newServiceInput: string;
  setNewServiceInput: (v: string) => void;
  onAddService: () => void;
  onRemoveService: (svc: string) => void;
  onSaveProfile: (e: React.FormEvent) => void;
  onBackToOverview: () => void;
}

export const StorefrontProfileView: React.FC<StorefrontProfileViewProps> = ({
  listing,
  editName,
  setEditName,
  editNepaliName,
  setEditNepaliName,
  editTagline,
  setEditTagline,
  editDescription,
  setEditDescription,
  editPhone,
  setEditPhone,
  editWhatsapp,
  setEditWhatsapp,
  editEmail,
  setEditEmail,
  editWebsite,
  setEditWebsite,
  editAddress,
  setEditAddress,
  editServices,
  newServiceInput,
  setNewServiceInput,
  onAddService,
  onRemoveService,
  onSaveProfile,
  onBackToOverview,
}) => {
  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Top Navigation Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs self-start"
        >
          ← Back to Dashboard Overview
        </button>

        <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200 flex items-center gap-1.5 self-start sm:self-auto">
          <ShieldCheck className="w-4 h-4 text-blue-600" />
          <span>PAN & Municipality Verified Entity</span>
        </span>
      </div>

      {/* Signature Profile Hero Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white shadow-xl flex flex-col sm:flex-row items-center gap-6 relative overflow-hidden">
        <div className="relative shrink-0">
          <div className="w-24 h-24 rounded-3xl bg-white text-[#1e60f2] font-black text-4xl flex items-center justify-center border-4 border-white shadow-md">
            {editName ? editName.charAt(0).toUpperCase() : 'B'}
          </div>
          <span className="absolute -bottom-1 -right-1 p-2 rounded-full bg-emerald-500 text-white shadow-md flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4" />
          </span>
        </div>

        <div className="text-center sm:text-left space-y-2 flex-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-blue-200 bg-white/10 px-2.5 py-0.5 rounded-full border border-white/20">
              Verified Business Profile
            </span>
            <span className="text-xs font-bold text-emerald-200 bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-emerald-400/30">
              Active Storefront
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black font-['Outfit'] tracking-tight">
            {editName || 'Storefront Details'}
          </h1>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-xs text-blue-100 font-medium">
            <span>📍 {editAddress || `${listing?.area}, ${listing?.city}`}</span>
            <span>•</span>
            <span>Category: {listing?.subcategory || listing?.category || 'Healthcare'}</span>
            <span>•</span>
            <span>Hotline: {editPhone || listing?.phone}</span>
          </div>
        </div>

        {/* Subtle Ambient Light */}
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* Profile Form */}
      <form onSubmit={onSaveProfile} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-xl font-black text-slate-900 font-['Outfit']">
              Commercial Profile & Contact Details
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Update official contact channels, specialty services, and map coordinates.
            </p>
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-2xl bg-[#1e60f2] hover:bg-blue-700 text-white font-extrabold text-xs transition-colors cursor-pointer shadow-xs flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Changes</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Business Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Nepali Name (नेपाली नाम)
            </label>
            <input
              type="text"
              value={editNepaliName}
              onChange={(e) => setEditNepaliName(e.target.value)}
              placeholder="उदा. नोबेल मेडिकल कलेज"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Tagline / Catchphrase
            </label>
            <input
              type="text"
              value={editTagline}
              onChange={(e) => setEditTagline(e.target.value)}
              placeholder="e.g. Leading tertiary care healthcare and medical academy in eastern Nepal"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Detailed Commercial Description
            </label>
            <textarea
              rows={3}
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden resize-none"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Official Phone / Hotline
            </label>
            <input
              type="text"
              value={editPhone}
              onChange={(e) => setEditPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Mobile & WhatsApp
            </label>
            <input
              type="text"
              value={editWhatsapp}
              onChange={(e) => setEditWhatsapp(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Official Email Address
            </label>
            <input
              type="email"
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Website URL
            </label>
            <input
              type="url"
              value={editWebsite}
              onChange={(e) => setEditWebsite(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Physical Street Address
            </label>
            <input
              type="text"
              value={editAddress}
              onChange={(e) => setEditAddress(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
            />
          </div>
        </div>

        {/* Services Tags Manager */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 font-['Outfit']">
            Specialist Services & Departments Offered
          </h4>
          <div className="flex gap-2">
            <input
              type="text"
              value={newServiceInput}
              onChange={(e) => setNewServiceInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  onAddService();
                }
              }}
              placeholder="e.g. 24/7 Trauma ICU, Dialysis Center, 24/7 Pharmacy..."
              className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
            />
            <button
              type="button"
              onClick={onAddService}
              className="px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-xl text-xs font-bold cursor-pointer transition-colors shadow-2xs"
            >
              + Add Tag
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {editServices.map((svc) => (
              <span
                key={svc}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
              >
                <span>{svc}</span>
                <button
                  type="button"
                  onClick={() => onRemoveService(svc)}
                  className="text-slate-400 hover:text-rose-600 cursor-pointer"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-2xl bg-[#1e60f2] hover:bg-blue-700 text-white font-extrabold text-xs transition-colors cursor-pointer shadow-xs flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save & Update Directory Profile</span>
          </button>
        </div>
      </form>
    </div>
  );
};

// -------------------------------------------------------------
// 3. PHOTOS & GALLERY VIEW
// -------------------------------------------------------------
interface GalleryViewProps {
  galleryImages: string[];
  newImageUrlInput: string;
  setNewImageUrlInput: (v: string) => void;
  onAddImage: () => void;
  onRemoveImage: (index: number) => void;
  onBackToOverview: () => void;
}

export const GalleryView: React.FC<GalleryViewProps> = ({
  galleryImages,
  newImageUrlInput,
  setNewImageUrlInput,
  onAddImage,
  onRemoveImage,
  onBackToOverview,
}) => {
  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs self-start"
        >
          ← Back to Dashboard Overview
        </button>

        <span className="text-xs font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200 self-start sm:self-auto">
          {galleryImages.length} High-Res Visuals Active
        </span>
      </div>

      {/* Signature Gradient Banner */}
      <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden">
        <div>
          <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-xs">
              <Image className="w-5 h-5 text-purple-200" />
            </div>
            <span>Storefront Photos & Visual Showcase</span>
          </h2>
          <p className="text-xs text-purple-100 mt-1 max-w-xl">
            Showcase clinical facilities, reception halls, diagnostic units, and certifications. Establishments with 5+ photos receive 3.4x more customer inquiries.
          </p>
        </div>
        <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 text-xs font-bold text-white shrink-0">
          HD Gallery Mode
        </span>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs space-y-5">
        <div>
          <h3 className="text-base font-black text-slate-900 font-['Outfit']">
            Add New High-Resolution Photo
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Paste a public image URL from Unsplash or your cloud CDN.
          </p>
        </div>

        {/* Add Photo Bar */}
        <div className="flex gap-2">
          <input
            type="url"
            value={newImageUrlInput}
            onChange={(e) => setNewImageUrlInput(e.target.value)}
            placeholder="Paste image URL (e.g. https://images.unsplash.com/...)"
            className="flex-1 px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
          />
          <button
            onClick={onAddImage}
            className="px-5 py-2.5 rounded-xl bg-[#1e60f2] hover:bg-blue-700 text-white font-bold text-xs cursor-pointer shadow-2xs flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Photo</span>
          </button>
        </div>

        {/* Images Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {galleryImages.map((img, i) => (
            <div key={i} className="relative rounded-2xl overflow-hidden group border border-slate-200 aspect-video bg-slate-100 shadow-2xs">
              <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  onClick={() => onRemoveImage(i)}
                  className="p-2 rounded-xl bg-white text-rose-600 hover:bg-rose-50 cursor-pointer shadow-md"
                  title="Delete photo"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              {i === 0 && (
                <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-blue-600 text-white text-[9px] font-black uppercase shadow-xs">
                  COVER PHOTO
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 4. CUSTOMER LEADS & INQUIRIES VIEW
// -------------------------------------------------------------
interface LeadsViewProps {
  inquiries: InquiryData[];
  leadFilter: 'all' | 'new' | 'in-progress' | 'responded';
  setLeadFilter: (v: 'all' | 'new' | 'in-progress' | 'responded') => void;
  onResolveLead: (id: string) => void;
  onBackToOverview: () => void;
  showToast: (msg: string) => void;
}

export const LeadsView: React.FC<LeadsViewProps> = ({
  inquiries,
  leadFilter,
  setLeadFilter,
  onResolveLead,
  onBackToOverview,
  showToast,
}) => {
  const filteredLeads = leadFilter === 'all' 
    ? inquiries 
    : inquiries.filter((inq) => inq.status === leadFilter);

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs self-start"
        >
          ← Back to Dashboard Overview
        </button>

        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 self-start sm:self-auto">
          {inquiries.length} Active Consultations Logged
        </span>
      </div>

      {/* Signature Gradient Banner */}
      <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden">
        <div>
          <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-xs">
              <MessageSquare className="w-5 h-5 text-emerald-200" />
            </div>
            <span>Patient Inquiries & Customer Leads</span>
          </h2>
          <p className="text-xs text-emerald-100 mt-1 max-w-xl">
            Real-time direct inquiries, doctor appointment requests, and service quotations submitted by consumers on Clicks Library.
          </p>
        </div>
        <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 text-xs font-bold text-white shrink-0">
          Fast Response Guaranteed
        </div>
      </div>

      {/* Filter Tabs matching User Dashboard */}
      <div className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto">
          {[
            { id: 'all', label: `All Inquiries (${inquiries.length})` },
            { id: 'new', label: `New Unread (${inquiries.filter((q) => q.status === 'new').length})` },
            { id: 'in-progress', label: 'In Progress' },
            { id: 'responded', label: 'Closed / Responded' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setLeadFilter(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                leadFilter === tab.id
                  ? 'bg-[#1e60f2] text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <span className="text-xs text-slate-500 font-medium hidden sm:inline">
          Direct leads via Clicks Library Nepal
        </span>
      </div>

      {/* Leads Table */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                <th className="py-3 px-3">Patient / Customer</th>
                <th className="py-3 px-3">Contact Channels</th>
                <th className="py-3 px-3">Service Inquired</th>
                <th className="py-3 px-3">Received</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLeads.map((inq) => (
                <tr key={inq.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-3">
                    <span className="font-bold text-slate-900 block">{inq.userName}</span>
                    <span className="text-[11px] text-slate-400 font-mono">{inq.confirmationCode}</span>
                  </td>
                  <td className="py-3 px-3 text-slate-600">
                    <div className="font-semibold text-slate-900">{inq.userPhone}</div>
                    <div className="text-[11px] text-slate-400">{inq.userEmail}</div>
                  </td>
                  <td className="py-3 px-3 font-semibold text-blue-700 max-w-xs">
                    <div>{inq.serviceRequested}</div>
                    <div className="text-[11px] text-slate-500 line-clamp-1 italic mt-0.5">"{inq.message}"</div>
                  </td>
                  <td className="py-3 px-3 text-slate-500 whitespace-nowrap">{inq.date}</td>
                  <td className="py-3 px-3 text-center">
                    <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${
                      inq.status === 'new' ? 'bg-rose-100 text-rose-700' :
                      inq.status === 'in-progress' ? 'bg-amber-100 text-amber-700' :
                      'bg-emerald-100 text-emerald-700'
                    }`}>
                      {inq.status ? inq.status.toUpperCase() : 'NEW'}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right whitespace-nowrap">
                    <a
                      href={`tel:${inq.userPhone}`}
                      className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs inline-flex items-center gap-1 cursor-pointer mr-2 shadow-2xs"
                    >
                      <Phone className="w-3 h-3" />
                      <span>Call</span>
                    </a>
                    <button
                      onClick={() => onResolveLead(inq.id)}
                      className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs cursor-pointer shadow-2xs"
                    >
                      Resolve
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
// 5. APPOINTMENTS & BOOKINGS VIEW
// -------------------------------------------------------------
interface BookingsViewProps {
  bookings: BusinessBooking[];
  onBackToOverview: () => void;
  showToast: (msg: string) => void;
}

export const BookingsView: React.FC<BookingsViewProps> = ({
  bookings,
  onBackToOverview,
  showToast,
}) => {
  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs self-start"
        >
          ← Back to Dashboard Overview
        </button>

        <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200 self-start sm:self-auto">
          {bookings.length} Direct Appointments Scheduled
        </span>
      </div>

      {/* Signature Gradient Banner */}
      <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden">
        <div>
          <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-xs">
              <Calendar className="w-5 h-5 text-cyan-200" />
            </div>
            <span>Scheduled Appointments & Service Slots</span>
          </h2>
          <p className="text-xs text-blue-100 mt-1 max-w-xl">
            Live patient consultations, diagnostic testing slots, and OPD doctor appointments with automated status tracking.
          </p>
        </div>
        <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 text-xs font-bold text-white shrink-0">
          Automated SMS Reminders
        </div>
      </div>

      <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <h3 className="font-extrabold text-base text-slate-900 font-['Outfit']">
            Confirmed Client Slots ({bookings.length})
          </h3>
          <span className="text-xs text-slate-400">Integrated Nepal Timezone Engine</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                <th className="py-3 px-3">Patient / Client</th>
                <th className="py-3 px-3">Service Department</th>
                <th className="py-3 px-3">Date & Time</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bookings.map((bk) => (
                <tr key={bk.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-3">
                    <span className="font-bold text-slate-900 block">{bk.customerName}</span>
                    <span className="text-[11px] text-slate-400">{bk.phone}</span>
                  </td>
                  <td className="py-3 px-3 font-semibold text-slate-700">{bk.service}</td>
                  <td className="py-3 px-3 font-medium text-slate-600">{bk.date} @ {bk.time}</td>
                  <td className="py-3 px-3 text-center">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800">
                      {bk.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      onClick={() => showToast(`Booking #${bk.id} schedule managed.`)}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer shadow-2xs"
                    >
                      Manage Slot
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
// 6. OFFERS & PROMOTIONS VIEW
// -------------------------------------------------------------
interface PromotionsViewProps {
  promotions: PromotionOffer[];
  newPromoTitle: string;
  setNewPromoTitle: (v: string) => void;
  newPromoDiscount: string;
  setNewPromoDiscount: (v: string) => void;
  newPromoCode: string;
  setNewPromoCode: (v: string) => void;
  onCreatePromo: () => void;
  onBackToOverview: () => void;
}

export const PromotionsView: React.FC<PromotionsViewProps> = ({
  promotions,
  newPromoTitle,
  setNewPromoTitle,
  newPromoDiscount,
  setNewPromoDiscount,
  newPromoCode,
  setNewPromoCode,
  onCreatePromo,
  onBackToOverview,
}) => {
  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs self-start"
        >
          ← Back to Dashboard Overview
        </button>

        <span className="text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1 rounded-full border border-rose-200 self-start sm:self-auto">
          {promotions.length} Active Vouchers Live
        </span>
      </div>

      {/* Signature Gradient Banner */}
      <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-rose-600 via-pink-600 to-rose-700 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden">
        <div>
          <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-xs">
              <Gift className="w-5 h-5 text-rose-200" />
            </div>
            <span>Offers, Deals & Festive Discounts</span>
          </h2>
          <p className="text-xs text-rose-100 mt-1 max-w-xl">
            Promote special healthcare checkup packages, student discounts, and seasonal vouchers to thousands of residents across Nepal.
          </p>
        </div>
        <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 text-xs font-bold text-white shrink-0">
          Featured in Offers Tab
        </div>
      </div>

      {/* Create Promo Bar */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
        <div>
          <h3 className="font-extrabold text-base text-slate-900 font-['Outfit']">
            Launch New Promotional Campaign
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Active promotions display on directory search cards and consumer dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            value={newPromoTitle}
            onChange={(e) => setNewPromoTitle(e.target.value)}
            placeholder="Offer Title (e.g. Dashain Full Body Health Package)"
            className="px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
          />
          <input
            type="text"
            value={newPromoDiscount}
            onChange={(e) => setNewPromoDiscount(e.target.value)}
            placeholder="Discount (e.g. 20% OFF or NPR 500 Flat)"
            className="px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
          />
          <input
            type="text"
            value={newPromoCode}
            onChange={(e) => setNewPromoCode(e.target.value)}
            placeholder="Voucher Code (e.g. FESTIVE20)"
            className="px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
          />
        </div>

        <button
          onClick={onCreatePromo}
          className="px-5 py-2.5 rounded-2xl bg-[#1e60f2] hover:bg-blue-700 text-white font-bold text-xs transition-colors cursor-pointer shadow-xs flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>Publish Offer to Clicks Library</span>
        </button>
      </div>

      {/* Active Promos Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {promotions.map((p) => (
          <div key={p.id} className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs flex items-start justify-between">
            <div>
              <span className="text-xs font-black text-rose-600 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-200">
                {p.discount}
              </span>
              <h4 className="font-extrabold text-sm text-slate-900 mt-2.5 font-['Outfit']">{p.title}</h4>
              <p className="text-xs text-slate-500 mt-1">
                Coupon Code: <code className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded-md">{p.code}</code>
              </p>
              <span className="text-[11px] text-slate-400 mt-1 block">Valid through {p.expiryDate}</span>
            </div>
            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
              Active Live
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 7. SEARCH RANKINGS & SEO ANALYTICS VIEW
// -------------------------------------------------------------
interface RankingsViewProps {
  onBackToOverview: () => void;
}

export const RankingsView: React.FC<RankingsViewProps> = ({ onBackToOverview }) => {
  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs self-start"
        >
          ← Back to Dashboard Overview
        </button>

        <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200 self-start sm:self-auto">
          Top 5% Highest Ranking in Koshi
        </span>
      </div>

      {/* Signature Gradient Banner */}
      <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden">
        <div>
          <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-xs">
              <TrendingUp className="w-5 h-5 text-purple-200" />
            </div>
            <span>Search Rankings & Organic SEO Analytics</span>
          </h2>
          <p className="text-xs text-blue-100 mt-1 max-w-xl">
            Live search keyword positioning, impressions volume, and click-through rates across Biratnagar and Koshi Province.
          </p>
        </div>
        <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 text-xs font-bold text-white shrink-0">
          Rank #1 Category Position
        </div>
      </div>

      <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
        <div>
          <h3 className="font-extrabold text-base text-slate-900 font-['Outfit']">
            High-Intent Search Keyword Performance
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Direct searches query data collected through Clicks Library web and mobile search bars.
          </p>
        </div>

        <div className="divide-y divide-slate-100 text-xs">
          {SEARCH_RANKING_KEYWORDS.map((kw, idx) => (
            <div key={idx} className="py-3.5 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 text-sm">{kw.keyword}</span>
                <span className="text-slate-400 text-[11px] block mt-0.5">{kw.monthlySearches} monthly search queries</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-black text-sm text-blue-600 font-['Outfit']">Rank #{kw.position}</span>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                  {kw.visibility || 'Top Spot'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 8. VERIFIED PRO PLAN VIEW
// -------------------------------------------------------------
interface SubscriptionViewProps {
  onBackToOverview: () => void;
  showToast: (msg: string) => void;
}

export const SubscriptionView: React.FC<SubscriptionViewProps> = ({ onBackToOverview, showToast }) => {
  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs self-start"
        >
          ← Back to Dashboard Overview
        </button>

        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 self-start sm:self-auto">
          PRO Tier Active through Ashoj 2083
        </span>
      </div>

      {/* Signature Gradient Banner */}
      <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-700 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden">
        <div>
          <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-xs">
              <ShieldCheck className="w-5 h-5 text-emerald-200" />
            </div>
            <span>Verified Pro Enterprise Tier</span>
          </h2>
          <p className="text-xs text-emerald-100 mt-1 max-w-xl">
            Official audited government verification badge, guaranteed top 3 placement in category searches, and unlimited customer leads.
          </p>
        </div>
        <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 text-xs font-bold text-white shrink-0">
          Audited Commercial License
        </div>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              PLAN ACTIVE: VERIFIED PRO ANNUAL
            </span>
            <h3 className="text-2xl font-black text-slate-900 mt-2 font-['Outfit']">
              NPR 15,000 / Year (Active through Ashoj 2083)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Full commercial tier with PAN verification badge, unlimited leads, and priority search placement.
            </p>
          </div>
          <button
            onClick={() => showToast('Subscription billing receipt downloaded.')}
            className="px-5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer self-start sm:self-auto shadow-2xs"
          >
            Download VAT Invoice
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
          {[
            'Audited Government & PAN Verification Badge',
            'Top 3 Guaranteed Placement in Category Searches',
            'Direct Patient & Client Inquiry Routing via WhatsApp & SMS',
            'Storefront QR Code Physical Display Counter Kit',
            'Real-Time Emergency & Operational Status Overrides',
            'Unlimited Photo & Promotional Offer Campaigns',
          ].map((feat, i) => (
            <div key={i} className="flex items-center gap-2 text-slate-700 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 9. STOREFRONT QR POSTER KIT VIEW
// -------------------------------------------------------------
interface QrKitViewProps {
  listing?: BusinessListing;
  onOpenModal: () => void;
  onBackToOverview: () => void;
  showToast: (msg: string) => void;
}

export const QrKitView: React.FC<QrKitViewProps> = ({
  listing,
  onOpenModal,
  onBackToOverview,
  showToast,
}) => {
  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs self-start"
        >
          ← Back to Dashboard Overview
        </button>

        <span className="text-xs font-bold text-cyan-700 bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200 self-start sm:self-auto">
          Print Ready Standee Kit (PDF)
        </span>
      </div>

      {/* Signature Gradient Banner */}
      <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden">
        <div>
          <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-xs">
              <QrCode className="w-5 h-5 text-cyan-200" />
            </div>
            <span>Storefront QR Poster & Physical Standee Kit</span>
          </h2>
          <p className="text-xs text-cyan-100 mt-1 max-w-xl">
            Place this QR code on reception desks, cash billing counters, or clinic waiting lounges for instant mobile scanning.
          </p>
        </div>
        <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 text-xs font-bold text-white shrink-0">
          Instant Mobile Scanning
        </div>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-2xs flex flex-col md:flex-row items-center gap-8">
        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 text-center space-y-3 shrink-0">
          <div className="w-44 h-44 bg-white p-3 rounded-2xl shadow-sm mx-auto flex items-center justify-center">
            <QrCode className="w-36 h-36 text-slate-900" />
          </div>
          <span className="text-[10px] font-bold text-slate-400 block font-mono">
            clickslibrary.com.np?business={listing?.id}
          </span>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-black text-slate-900 font-['Outfit']">
            Physical Storefront Counter Standee & Sticker Kit
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Patients and visitors can instantly scan using their phone camera to view operating hours, leave reviews, and send inquiries. No app installation needed.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={onOpenModal}
              className="px-5 py-2.5 rounded-2xl bg-[#1e60f2] hover:bg-blue-700 text-white font-bold text-xs cursor-pointer shadow-xs flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              <span>Download Printable PDF Standee</span>
            </button>
            <button
              onClick={() => {
                navigator.clipboard?.writeText?.(window.location.href);
                showToast('Storefront link copied to clipboard.');
              }}
              className="px-5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer flex items-center gap-1.5 shadow-2xs"
            >
              <Copy className="w-4 h-4" />
              <span>Copy Storefront Link</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 10. TEAM PERMISSIONS VIEW
// -------------------------------------------------------------
interface TeamViewProps {
  teamMembers: BusinessTeamMember[];
  onBackToOverview: () => void;
  showToast: (msg: string) => void;
}

export const TeamView: React.FC<TeamViewProps> = ({ teamMembers, onBackToOverview, showToast }) => {
  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs self-start"
        >
          ← Back to Dashboard Overview
        </button>

        <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200 self-start sm:self-auto">
          {teamMembers.length} Authorized Staff Accounts
        </span>
      </div>

      {/* Signature Gradient Banner */}
      <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden">
        <div>
          <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-xs">
              <Users className="w-5 h-5 text-indigo-200" />
            </div>
            <span>Authorized Staff & Role Permissions</span>
          </h2>
          <p className="text-xs text-indigo-100 mt-1 max-w-xl">
            Grant granular role-based permissions to branch managers, reception coordinators, and billing supervisors.
          </p>
        </div>
        <button
          onClick={() => showToast('Staff invitation invitation dialog opened.')}
          className="px-4 py-2 rounded-2xl bg-white text-indigo-700 hover:bg-indigo-50 font-bold text-xs cursor-pointer shadow-xs shrink-0 flex items-center gap-1.5"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Invite Member</span>
        </button>
      </div>

      <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <h3 className="font-extrabold text-base text-slate-900 font-['Outfit']">
            Branch Staff Roster ({teamMembers.length})
          </h3>
          <span className="text-xs text-slate-400">Multi-user RBAC enabled</span>
        </div>

        <div className="divide-y divide-slate-100 text-xs">
          {teamMembers.map((tm) => (
            <div key={tm.id} className="py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs shadow-2xs">
                  {tm.name.charAt(0)}
                </div>
                <div>
                  <span className="font-bold text-slate-900 block text-sm">{tm.name}</span>
                  <span className="text-[11px] text-slate-400">{tm.email}</span>
                </div>
              </div>
              <span className="text-[10px] font-extrabold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                {tm.role}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 11. REGIONAL COMPETITOR BENCHMARKS VIEW
// -------------------------------------------------------------
interface CompetitorsViewProps {
  listing?: BusinessListing;
  onBackToOverview: () => void;
}

export const CompetitorsView: React.FC<CompetitorsViewProps> = ({ listing, onBackToOverview }) => {
  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
        <button
          onClick={onBackToOverview}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs self-start"
        >
          ← Back to Dashboard Overview
        </button>

        <span className="text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 self-start sm:self-auto">
          Rank #1 Leader in Koshi Province
        </span>
      </div>

      {/* Signature Gradient Banner */}
      <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden">
        <div>
          <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-xs">
              <Award className="w-5 h-5 text-amber-200" />
            </div>
            <span>Regional Competitive Intelligence & Benchmarks</span>
          </h2>
          <p className="text-xs text-amber-100 mt-1 max-w-xl">
            Compare verified patient ratings, response speeds, and search appearance shares against peer healthcare and education establishments in eastern Nepal.
          </p>
        </div>
        <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 text-xs font-bold text-white shrink-0">
          Updated Daily
        </div>
      </div>

      <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
        <div>
          <h3 className="font-extrabold text-base text-slate-900 font-['Outfit']">
            Regional Peer Comparison (Koshi Province)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Comparative performance across healthcare and academic teaching hospitals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200 text-center shadow-xs">
            <span className="text-[10px] font-bold uppercase text-blue-600 block">Your Hospital</span>
            <h4 className="text-base font-black text-slate-900 mt-1 font-['Outfit']">{listing?.name}</h4>
            <span className="text-sm font-extrabold text-blue-700 block mt-2">4.8★ (1,235 Reviews)</span>
            <span className="text-[11px] text-emerald-600 font-bold block mt-1">Rank #1 in Koshi</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <span className="text-[10px] font-bold uppercase text-slate-400 block">Regional Peer 1</span>
            <h4 className="text-base font-black text-slate-900 mt-1 font-['Outfit']">Birat Medical College</h4>
            <span className="text-sm font-bold text-slate-700 block mt-2">4.7★ (310 Reviews)</span>
            <span className="text-[11px] text-slate-500 font-medium block mt-1">Rank #2 in Koshi</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <span className="text-[10px] font-bold uppercase text-slate-400 block">Regional Peer 2</span>
            <h4 className="text-base font-black text-slate-900 mt-1 font-['Outfit']">BPKIHS Teaching Hospital</h4>
            <span className="text-sm font-bold text-slate-700 block mt-2">4.6★ (890 Reviews)</span>
            <span className="text-[11px] text-slate-500 font-medium block mt-1">Rank #3 in Koshi</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 12. CUSTOMER REVIEWS & REPUTATION VIEW
// -------------------------------------------------------------
interface BusinessReviewsViewProps {
  listing?: BusinessListing;
  onReplyReview: (reviewId: string, replyText: string) => void;
  onBackToOverview: () => void;
}

export const BusinessReviewsView: React.FC<BusinessReviewsViewProps> = ({
  listing,
  onReplyReview,
  onBackToOverview,
}) => {
  const [filter, setFilter] = useState<'all' | '5-star' | '4-star' | 'needs-reply'>('all');
  const [replyInputs, setReplyInputs] = useState<Record<string, string>>({});

  const sampleReviews = [
    {
      id: 'rev-1',
      author: 'Suman Adhikari',
      rating: 5,
      date: 'Yesterday 04:15 PM',
      comment: 'Emergency staff was extremely prompt during midnight accident trauma. High quality ICU facilities and clear billing transparency.',
      response: 'Thank you Suman ji for trusting Nobel Medical College hospital. Our emergency and surgical units remain on 24/7 duty.',
    },
    {
      id: 'rev-2',
      author: 'Priya Shrestha',
      rating: 5,
      date: '3 days ago',
      comment: 'Very polite OPD doctors and clean hospital environment. Lab reports delivered quickly via mobile SMS.',
      response: null,
    },
    {
      id: 'rev-3',
      author: 'Rajesh K. Thapa',
      rating: 4,
      date: '1 week ago',
      comment: 'Consulted cardiology specialist Dr. Karki. Good explanation of medications. Parking area gets crowded during morning 10 AM rush.',
      response: 'Thank you Rajesh ji for the feedback. We have expanded our designated patient parking bays at Gate 2.',
    },
    {
      id: 'rev-4',
      author: 'Sunita Rai',
      rating: 5,
      date: '2 weeks ago',
      comment: 'Pharmacy is open 24 hours with all essential and imported medicines readily available. Highly recommended.',
      response: null,
    },
  ];

  const filteredReviews = sampleReviews.filter((r) => {
    if (filter === '5-star') return r.rating === 5;
    if (filter === '4-star') return r.rating === 4;
    if (filter === 'needs-reply') return !r.response;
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

        <span className="text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 self-start sm:self-auto">
          1,235 Total Verified Ratings
        </span>
      </div>

      {/* Signature Gradient Banner */}
      <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden">
        <div>
          <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-xs">
              <Star className="w-5 h-5 fill-amber-200 text-amber-200" />
            </div>
            <span>Customer Reviews & Reputation Manager</span>
          </h2>
          <p className="text-xs text-amber-100 mt-1 max-w-xl">
            Verified ratings and real community feedback across Koshi Province. Quick owner responses boost patient trust and directory SEO score.
          </p>
        </div>
        <div className="bg-white/20 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20 text-center shrink-0 shadow-xs">
          <span className="text-2xl font-black block font-['Outfit']">4.8★</span>
          <span className="text-[10px] uppercase font-bold text-amber-100">Top 5% Rated</span>
        </div>
      </div>

      {/* Filter Tabs matching User Dashboard */}
      <div className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto">
          {[
            { id: 'all', label: `All Reviews (${sampleReviews.length})` },
            { id: '5-star', label: '5-Star Ratings' },
            { id: '4-star', label: '4-Star Ratings' },
            { id: 'needs-reply', label: `Needs Reply (${sampleReviews.filter((r) => !r.response).length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                filter === tab.id
                  ? 'bg-amber-500 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <span className="text-xs text-slate-500 font-medium hidden sm:inline">
          Official responses display publicly on listing
        </span>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map((rev) => (
          <div key={rev.id} className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="font-bold text-slate-900 text-sm">{rev.author}</span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-amber-400' : 'text-slate-200'}`} />
                    ))}
                  </div>
                  <span className="text-[11px] text-slate-400">• {rev.date}</span>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                Verified Resident Review
              </span>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed italic">"{rev.comment}"</p>

            {rev.response ? (
              <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-100 text-xs space-y-1">
                <span className="font-bold text-blue-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Official Verified Response:</span>
                </span>
                <p className="text-slate-700 leading-relaxed">{rev.response}</p>
              </div>
            ) : (
              <div className="pt-2 flex gap-2">
                <input
                  type="text"
                  value={replyInputs[rev.id] || ''}
                  onChange={(e) => setReplyInputs({ ...replyInputs, [rev.id]: e.target.value })}
                  placeholder="Type official owner reply to patient/customer..."
                  className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
                />
                <button
                  onClick={() => {
                    const text = replyInputs[rev.id];
                    if (text && text.trim()) {
                      onReplyReview(rev.id, text.trim());
                      setReplyInputs({ ...replyInputs, [rev.id]: '' });
                    }
                  }}
                  className="px-4 py-2 bg-[#1e60f2] hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-2xs"
                >
                  Post Reply
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

