import React, { useState, useMemo, useEffect, useRef } from 'react';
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
  Eye, 
  MousePointerClick, 
  MessageCircle, 
  Plus, 
  Trash2, 
  AlertCircle, 
  ChevronRight,
  Send,
  Share2,
  ExternalLink,
  Flame,
  Activity,
  Check,
  Calendar,
  Briefcase,
  Tag,
  CreditCard,
  TrendingUp,
  Award,
  Bookmark,
  Search,
  Megaphone,
  Percent,
  Layers,
  ArrowUpRight,
  UserCheck,
  Lock,
  ThumbsUp,
  Flag,
  Filter,
  BarChart2,
  Image,
  UploadCloud,
  FileCheck,
  Navigation,
  Sliders,
  Bell,
  RefreshCw,
  LayoutGrid,
  Edit3,
  X,
  Menu,
  ChevronDown,
  Gift,
  FileText,
  Copy,
  Smartphone,
  Laptop
} from 'lucide-react';
import { BusinessListing, Review, InquiryData, AuthUser } from '../types/directory';
import { CITIES, CATEGORIES } from '../data/mockData';
import { calculateRealtimeStatus } from '../utils/nepalTime';
import { BusinessQrCodeModal } from './BusinessQrCodeModal';
import { 
  INITIAL_BUSINESS_KPIS, 
  INITIAL_BOOKINGS, 
  INITIAL_PROMOTIONS, 
  INITIAL_TEAM, 
  SEARCH_RANKING_KEYWORDS,
  BusinessKPI,
  BusinessBooking,
  PromotionOffer,
  BusinessTeamMember
} from '../data/businessMockData';
import {
  RealtimeStatusView,
  StorefrontProfileView,
  GalleryView,
  LeadsView,
  BookingsView,
  PromotionsView,
  RankingsView,
  SubscriptionView,
  QrKitView,
  TeamView,
  CompetitorsView,
  BusinessReviewsView,
} from './BusinessDashboardViews';

interface BusinessDashboardProps {
  listings: BusinessListing[];
  onUpdateListings: React.Dispatch<React.SetStateAction<BusinessListing[]>>;
  onOpenAddBusiness: () => void;
  onNavigate: (view: string) => void;
  onSelectListing: (listing: BusinessListing) => void;
  currentUser?: AuthUser | null;
}

export const BusinessDashboard: React.FC<BusinessDashboardProps> = ({
  listings,
  onUpdateListings,
  onOpenAddBusiness,
  onNavigate,
  onSelectListing,
  currentUser,
}) => {
  // Current managed business ID
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>(() => {
    const nobelBusiness = listings.find((l) => l.name.toLowerCase().includes('nobel'));
    if (nobelBusiness) return nobelBusiness.id;
    const biratBusiness = listings.find((l) => l.city === 'Biratnagar');
    return biratBusiness ? biratBusiness.id : listings[0]?.id || '';
  });

  // Current Active Dashboard Module Tab
  const [activeTab, setActiveTab] = useState<
    | 'overview'
    | 'realtime'
    | 'profile'
    | 'gallery'
    | 'reviews'
    | 'leads'
    | 'bookings'
    | 'promotions'
    | 'rankings'
    | 'subscription'
    | 'competitors'
    | 'team'
    | 'qr'
  >('overview');

  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notificationFilter, setNotificationFilter] = useState<'all' | 'unread' | 'lead' | 'review' | 'promo'>('all');
  const notificationsRef = useRef<HTMLDivElement>(null);

  // Business Owner Profile
  const ownerName = currentUser?.name || 'Alex Shrestha';
  const ownerEmail = currentUser?.email || 'alex.owner@clickslibrary.np';

  // Leads & Inquiries Local State
  const [inquiries, setInquiries] = useState<InquiryData[]>([
    {
      id: 'inq-101',
      businessId: selectedBusinessId,
      businessName: 'Nobel Medical College Teaching Hospital',
      userName: 'Roshan K. Adhikari',
      userPhone: '+977-9802773344',
      userEmail: 'roshan.adhikari@gmail.com',
      serviceRequested: 'Executive Health Checkup & OPD Consultation',
      message: 'Namaste, seeking appointment details for senior cardiology and general surgery consultation this week.',
      date: 'Today 10:15 AM',
      confirmationCode: '#CL-918234',
      status: 'new',
    },
    {
      id: 'inq-102',
      businessId: selectedBusinessId,
      businessName: 'Nobel Medical College Teaching Hospital',
      userName: 'Pooja Subedi',
      userPhone: '+977-9842019944',
      userEmail: 'pooja.subedi@gmail.com',
      serviceRequested: 'Dental Maxillofacial Surgery Consultation',
      message: 'Looking to confirm doctor OPD schedule for Saturday morning trauma/dental clinic.',
      date: 'Yesterday 04:30 PM',
      confirmationCode: '#CL-883192',
      status: 'in-progress',
    },
    {
      id: 'inq-103',
      businessId: selectedBusinessId,
      businessName: 'Nobel Medical College Teaching Hospital',
      userName: 'Bikram Thapa',
      userPhone: '+977-9811224455',
      userEmail: 'bikram.thapa@gmail.com',
      serviceRequested: '24/7 ICU & Ambulance Dispatch',
      message: 'Patient transfer from Itahari to Biratnagar Nobel trauma center requested.',
      date: '08 Oct 09:12 AM',
      confirmationCode: '#CL-774910',
      status: 'responded',
    },
  ]);

  // Lead Filter Tab
  const [leadFilter, setLeadFilter] = useState<'all' | 'new' | 'in-progress' | 'responded'>('all');

  // Bookings State
  const [bookings, setBookings] = useState<BusinessBooking[]>(INITIAL_BOOKINGS);

  // Promotions State
  const [promotions, setPromotions] = useState<PromotionOffer[]>(INITIAL_PROMOTIONS);
  const [newPromoTitle, setNewPromoTitle] = useState('');
  const [newPromoDiscount, setNewPromoDiscount] = useState('20% OFF');
  const [newPromoCode, setNewPromoCode] = useState('FESTIVE20');

  // Team State
  const [teamMembers, setTeamMembers] = useState<BusinessTeamMember[]>(INITIAL_TEAM);
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberRole, setNewMemberRole] = useState<'Manager' | 'Staff' | 'Support'>('Manager');

  // Notifications State for Header Popover
  const [businessNotifications, setBusinessNotifications] = useState([
    { id: 'bn-1', title: 'New Patient Inquiry Received', desc: 'Roshan K. Adhikari requested Cardiology Consultation.', time: '15m ago', read: false, type: 'lead' },
    { id: 'bn-2', title: 'New 5-Star Review Received', desc: 'Suman Adhikari: "Emergency staff was prompt during midnight accident."', time: '2h ago', read: false, type: 'review' },
    { id: 'bn-3', title: 'Search Milestone Reached', desc: 'Nobel Hospital crossed 14,000 monthly search appearances.', time: '1d ago', read: true, type: 'milestone' },
    { id: 'bn-4', title: 'Festive Promo Claimed', desc: '18 users clipped the Dashain 20% OPD Discount voucher.', time: '2d ago', read: true, type: 'promo' },
  ]);

  const unreadNotifCount = businessNotifications.filter((n) => !n.read).length;

  const filteredNotifications = businessNotifications.filter((n) => {
    if (notificationFilter === 'unread') return !n.read;
    if (notificationFilter === 'all') return true;
    return n.type === notificationFilter;
  });

  const handleDeleteNotification = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBusinessNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Selected Listing
  const selectedListing = useMemo(() => {
    return listings.find((l) => l.id === selectedBusinessId) || listings[0];
  }, [listings, selectedBusinessId]);

  // Operational State Override
  const [realtimeOverride, setRealtimeOverride] = useState<
    'auto' | 'open' | 'closed' | 'busy' | 'emergency-only'
  >(selectedListing?.realtimeStatusOverride || 'open');

  // Announcement Banner State
  const [announcementText, setAnnouncementText] = useState(
    selectedListing?.announcementBanner || '24/7 Level-1 Emergency, Trauma & ICU Admissions active. OPD registration open.'
  );

  // Form Fields for Profile Edit
  const [editName, setEditName] = useState(selectedListing?.name || '');
  const [editNepaliName, setEditNepaliName] = useState(selectedListing?.nepaliName || '');
  const [editTagline, setEditTagline] = useState(selectedListing?.tagline || '');
  const [editDescription, setEditDescription] = useState(selectedListing?.description || '');
  const [editPhone, setEditPhone] = useState(selectedListing?.phone || '');
  const [editMobile, setEditMobile] = useState(selectedListing?.mobile || '');
  const [editWhatsapp, setEditWhatsapp] = useState(selectedListing?.whatsapp || '');
  const [editEmail, setEditEmail] = useState(selectedListing?.email || '');
  const [editWebsite, setEditWebsite] = useState(selectedListing?.website || '');
  const [editAddress, setEditAddress] = useState(selectedListing?.address || '');
  const [editLat, setEditLat] = useState(selectedListing?.latitude?.toString() || '26.4525');
  const [editLng, setEditLng] = useState(selectedListing?.longitude?.toString() || '87.2718');
  const [editServices, setEditServices] = useState<string[]>(selectedListing?.services || []);
  const [newServiceInput, setNewServiceInput] = useState('');

  // Gallery Photos State
  const [galleryImages, setGalleryImages] = useState<string[]>(() => {
    return selectedListing?.images && selectedListing.images.length > 0
      ? selectedListing.images
      : [
          'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1200&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1200&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1200&auto=format&fit=crop',
        ];
  });
  const [newImageUrlInput, setNewImageUrlInput] = useState('');

  // Outside click listener for notifications popover
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    if (isNotificationsOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isNotificationsOpen]);

  // Sync state when selected business switches
  const handleSelectBusiness = (id: string) => {
    setSelectedBusinessId(id);
    const target = listings.find((l) => l.id === id);
    if (target) {
      setRealtimeOverride(target.realtimeStatusOverride || 'open');
      setAnnouncementText(target.announcementBanner || '24/7 Level-1 Emergency & ICU Admissions active.');
      setEditName(target.name);
      setEditNepaliName(target.nepaliName || '');
      setEditTagline(target.tagline);
      setEditDescription(target.description);
      setEditPhone(target.phone);
      setEditMobile(target.mobile);
      setEditWhatsapp(target.whatsapp);
      setEditEmail(target.email);
      setEditWebsite(target.website);
      setEditAddress(target.address);
      setEditLat(target.latitude?.toString() || '26.4525');
      setEditLng(target.longitude?.toString() || '87.2718');
      setEditServices(target.services || []);
      setGalleryImages(target.images && target.images.length > 0 ? target.images : [
        'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&auto=format&fit=crop'
      ]);
    }
    showToast(`Switched managed entity to "${target?.name || 'Selected Listing'}".`);
  };

  const showToast = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 3500);
  };

  // Save Real-Time Status
  const handleSaveRealtimeStatus = () => {
    if (!selectedListing) return;
    onUpdateListings((prev) =>
      prev.map((l) => {
        if (l.id === selectedListing.id) {
          return {
            ...l,
            realtimeStatusOverride: realtimeOverride,
            announcementBanner: announcementText.trim() || undefined,
          };
        }
        return l;
      })
    );
    showToast('Real-time operational status & announcement updated live across Nepal.');
  };

  // Save Profile Info
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedListing) return;
    onUpdateListings((prev) =>
      prev.map((l) => {
        if (l.id === selectedListing.id) {
          return {
            ...l,
            name: editName.trim(),
            nepaliName: editNepaliName.trim() || undefined,
            tagline: editTagline.trim(),
            description: editDescription.trim(),
            phone: editPhone.trim(),
            mobile: editMobile.trim(),
            whatsapp: editWhatsapp.trim(),
            email: editEmail.trim(),
            website: editWebsite.trim(),
            address: editAddress.trim(),
            latitude: parseFloat(editLat) || l.latitude,
            longitude: parseFloat(editLng) || l.longitude,
            services: editServices,
          };
        }
        return l;
      })
    );
    showToast('Business profile & specialty services updated live in Clicks Library.');
  };

  // Add Service Tag
  const handleAddService = () => {
    if (!newServiceInput.trim()) return;
    if (!editServices.includes(newServiceInput.trim())) {
      setEditServices([...editServices, newServiceInput.trim()]);
    }
    setNewServiceInput('');
  };

  // Remove Service Tag
  const handleRemoveService = (serviceToRemove: string) => {
    setEditServices(editServices.filter((s) => s !== serviceToRemove));
  };

  // Reply to review
  const handleReplyReview = (reviewId: string, replyText: string) => {
    if (!selectedListing || !replyText.trim()) return;
    onUpdateListings((prev) =>
      prev.map((l) => {
        if (l.id === selectedListing.id) {
          const updatedReviews = (l.reviews || []).map((rev) => {
            if (rev.id === reviewId) {
              return {
                ...rev,
                ownerResponse: {
                  text: replyText.trim(),
                  date: 'Just now (Official Verified Response)',
                },
              };
            }
            return rev;
          });
          return { ...l, reviews: updatedReviews };
        }
        return l;
      })
    );
    showToast('Official owner response posted publicly to customer review.');
  };

  // Add promotion offer
  const handleCreatePromo = () => {
    if (!newPromoTitle.trim()) return;
    const promo: PromotionOffer = {
      id: `p-${Date.now()}`,
      title: newPromoTitle.trim(),
      discount: newPromoDiscount,
      code: newPromoCode.trim().toUpperCase(),
      expiryDate: '30 Mangsir 2083',
      views: 0,
      claims: 0,
      status: 'Active',
    };
    setPromotions([promo, ...promotions]);
    setNewPromoTitle('');
    showToast(`Published promotional offer "${promo.title}"!`);
  };

  // Add gallery image
  const handleAddGalleryImage = () => {
    if (!newImageUrlInput.trim()) return;
    const updated = [newImageUrlInput.trim(), ...galleryImages];
    setGalleryImages(updated);
    setNewImageUrlInput('');
    if (selectedListing) {
      onUpdateListings((prev) =>
        prev.map((l) => (l.id === selectedListing.id ? { ...l, images: updated } : l))
      );
    }
    showToast('High-resolution photo added to business gallery.');
  };

  // Filtered Leads
  const filteredLeads = useMemo(() => {
    if (leadFilter === 'all') return inquiries;
    return inquiries.filter((inq) => inq.status === leadFilter);
  }, [inquiries, leadFilter]);

  // Operational status display helper
  const getStatusBadge = () => {
    if (realtimeOverride === 'open') {
      return { label: 'Open Now • Regular Hours', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' };
    }
    if (realtimeOverride === 'emergency-only') {
      return { label: '24/7 Emergency Care Active', color: 'bg-rose-100 text-rose-800 border-rose-200' };
    }
    if (realtimeOverride === 'busy') {
      return { label: 'Rush Hours / Peak Volume', color: 'bg-amber-100 text-amber-800 border-amber-200' };
    }
    if (realtimeOverride === 'closed') {
      return { label: 'Temporarily Closed', color: 'bg-slate-200 text-slate-800 border-slate-300' };
    }
    return { label: 'Nepal Standard Time (Auto)', color: 'bg-blue-100 text-blue-800 border-blue-200' };
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Toast Notification */}
      {statusMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in slide-in-from-bottom-5">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs sm:text-sm font-semibold">{statusMessage}</span>
        </div>
      )}

      {/* ======================================================== */}
      {/* LEFT SIDEBAR (EXACT CLEAN WHITE THEME MATCHING USER DASHBOARD) */}
      {/* ======================================================== */}
      <aside className="w-64 bg-white border-r border-slate-200/90 flex flex-col justify-between shrink-0 select-none overflow-y-auto max-h-screen scrollbar-thin hidden lg:flex">
        <div>
          {/* Top Logo */}
          <div 
            onClick={() => onNavigate('home')}
            className="p-6 pb-4 border-b border-slate-100 flex items-center gap-3 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-[#1e60f2] flex items-center justify-center text-white shadow-xs shrink-0">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="5" x2="7" y2="19" />
                <line x1="12" y1="4" x2="12" y2="20" />
                <line x1="17" y1="6" x2="19" y2="19" />
              </svg>
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-slate-900 font-['Outfit']">
                Clicks<span className="text-[#1e60f2]">Library</span>
              </span>
              <p className="text-[10px] text-slate-400 font-medium">Business Owner Portal</p>
            </div>
          </div>

          {/* Managed Business Quick Switcher Card */}
          <div className="p-3 border-b border-slate-100 bg-slate-50/60">
            <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1.5 px-1">
              Active Storefront Entity
            </label>
            <div className="relative">
              <select
                value={selectedBusinessId}
                onChange={(e) => handleSelectBusiness(e.target.value)}
                className="w-full bg-white border border-slate-200 text-slate-800 text-xs font-bold rounded-xl py-2 pl-2.5 pr-8 truncate focus:border-[#1e60f2] focus:outline-hidden cursor-pointer shadow-2xs"
              >
                {listings.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name} ({l.city})
                  </option>
                ))}
              </select>
              <Building2 className="w-3.5 h-3.5 text-blue-600 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Navigation Links Grouped with Headers matching User Dashboard */}
          <nav className="p-3 space-y-4">
            
            {/* GROUP 1: MAIN OPERATIONS */}
            <div>
              <div className="px-3 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Storefront Operations
              </div>
              <div className="space-y-1">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    activeTab === 'overview'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4 text-blue-600" />
                  <span>Dashboard Overview</span>
                </button>

                <button
                  onClick={() => setActiveTab('realtime')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeTab === 'realtime'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-emerald-600" />
                    <span>Real-Time Status</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </button>

                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeTab === 'profile'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Edit3 className="w-4 h-4 text-indigo-600" />
                  <span>Profile & Services</span>
                </button>

                <button
                  onClick={() => setActiveTab('gallery')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeTab === 'gallery'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Image className="w-4 h-4 text-sky-600" />
                    <span>Photos & Gallery</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-700">
                    {galleryImages.length}
                  </span>
                </button>
              </div>
            </div>

            {/* GROUP 2: CUSTOMER ENGAGEMENT */}
            <div>
              <div className="px-3 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Customer Engagement
              </div>
              <div className="space-y-1">
                <button
                  onClick={() => setActiveTab('leads')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeTab === 'leads'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <span>Customer Leads</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                    {inquiries.length} New
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeTab === 'reviews'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Star className="w-4 h-4 text-amber-500" />
                    <span>Reviews & Ratings</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                    4.8★
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab('bookings')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeTab === 'bookings'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-purple-600" />
                    <span>Appointments</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">
                    {bookings.length}
                  </span>
                </button>
              </div>
            </div>

            {/* GROUP 3: GROWTH & MARKETING */}
            <div>
              <div className="px-3 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Marketing & Growth
              </div>
              <div className="space-y-1">
                <button
                  onClick={() => setActiveTab('promotions')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeTab === 'promotions'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Gift className="w-4 h-4 text-rose-500" />
                    <span>Offers & Promo Deals</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">
                    {promotions.length} Active
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab('rankings')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeTab === 'rankings'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                    <span>Search Ranking & SEO</span>
                  </div>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                    Top 5%
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab('qr')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeTab === 'qr'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <QrCode className="w-4 h-4 text-cyan-600" />
                  <span>Storefront QR Kit</span>
                </button>
              </div>
            </div>

            {/* GROUP 4: SETTINGS & GOVERNANCE */}
            <div>
              <div className="px-3 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Enterprise & Plan
              </div>
              <div className="space-y-1">
                <button
                  onClick={() => setActiveTab('team')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeTab === 'team'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Users className="w-4 h-4 text-indigo-600" />
                  <span>Team Permissions</span>
                </button>

                <button
                  onClick={() => setActiveTab('competitors')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeTab === 'competitors'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>Competitor Benchmarks</span>
                </button>

                <button
                  onClick={() => setActiveTab('subscription')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeTab === 'subscription'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Verified Pro Plan</span>
                  </div>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                    PRO
                  </span>
                </button>
              </div>
            </div>

          </nav>
        </div>

        {/* User Footer matching User Dashboard */}
        <div 
          onClick={() => setActiveTab('profile')}
          className="p-4 border-t border-slate-100 bg-slate-50/50 hover:bg-slate-100/80 transition-colors cursor-pointer group"
          title="Click to view owner account settings"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-black text-sm flex items-center justify-center shadow-xs ring-2 ring-blue-100 shrink-0">
              {ownerName.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-xs font-bold text-slate-900 group-hover:text-[#1e60f2] transition-colors block truncate">
                {ownerName}
              </span>
              <span className="text-[10px] text-[#1e60f2] font-extrabold uppercase truncate block">
                VERIFIED BUSINESS OWNER
              </span>
            </div>
            <Sliders className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#1e60f2] transition-colors shrink-0" />
          </div>
        </div>
      </aside>

      {/* ======================================================== */}
      {/* MAIN VIEWPORT */}
      {/* ======================================================== */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* TOP BAR (CLEAN WHITE TOP HEADER MATCHING USER DASHBOARD) */}
        <header className="px-4 sm:px-6 py-4 bg-white border-b border-slate-200/90 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer lg:hidden"
              title="Open Navigation Menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <span className="font-extrabold text-base sm:text-lg text-slate-900 font-['Outfit'] lg:hidden">
              Clicks<span className="text-[#1e60f2]">Library</span>
            </span>

            {/* Current Real-Time Operational Status Pill */}
            <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-100 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Live Status:</span>
              <span className="text-emerald-700 font-extrabold">{getStatusBadge().label}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* View Public Profile on Directory */}
            {selectedListing && (
              <button
                onClick={() => onSelectListing(selectedListing)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold text-xs transition-colors cursor-pointer shadow-2xs"
                title="View live public listing page"
              >
                <span>View Public Page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Storefront QR Kit Trigger */}
            <button
              onClick={() => setIsQrModalOpen(true)}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
              title="Print Storefront QR Code Poster"
            >
              <QrCode className="w-4 h-4" />
            </button>

            {/* Notifications with interactive popover dropdown */}
            <div className="relative" ref={notificationsRef}>
              <button
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className={`p-2 rounded-xl transition-colors relative cursor-pointer ${
                  isNotificationsOpen ? 'bg-blue-50 text-[#1e60f2]' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
                title="Business Inquiries & Reviews"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifCount > 0 && (
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 absolute top-1.5 right-1.5 ring-2 ring-white" />
                )}
              </button>

              {/* Notification Popover Dropdown matching User Dashboard */}
              {isNotificationsOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-slate-200 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-xl bg-blue-100 text-[#1e60f2] flex items-center justify-center">
                        <Bell className="w-4 h-4" />
                      </div>
                      <span className="font-extrabold text-sm text-slate-900 font-['Outfit']">
                        Business Alerts
                      </span>
                      {unreadNotifCount > 0 && (
                        <span className="text-[10px] bg-rose-100 text-rose-700 font-extrabold px-2 py-0.5 rounded-full">
                          {unreadNotifCount} new
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {unreadNotifCount > 0 && (
                        <button
                          onClick={() => {
                            setBusinessNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
                            showToast('All notifications marked as read.');
                          }}
                          className="text-xs font-bold text-[#1e60f2] hover:underline cursor-pointer"
                        >
                          Mark all read
                        </button>
                      )}
                      <button
                        onClick={() => setIsNotificationsOpen(false)}
                        className="p-1 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Filter Pills matching User Dashboard */}
                  <div className="px-4 py-2 border-b border-slate-100 bg-white flex items-center gap-1.5 overflow-x-auto">
                    {[
                      { id: 'all', label: 'All' },
                      { id: 'unread', label: `Unread (${unreadNotifCount})` },
                      { id: 'lead', label: 'Leads' },
                      { id: 'review', label: 'Reviews' },
                      { id: 'promo', label: 'Promos' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setNotificationFilter(f.id as any)}
                        className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-colors cursor-pointer shrink-0 ${
                          notificationFilter === f.id
                            ? 'bg-[#1e60f2] text-white shadow-2xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  {/* Notification List with Dismiss */}
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 p-1">
                    {filteredNotifications.length === 0 ? (
                      <div className="p-6 text-center text-slate-400 text-xs">
                        No notifications in this filter.
                      </div>
                    ) : (
                      filteredNotifications.map((n) => (
                        <div
                          key={n.id}
                          onClick={() => {
                            setBusinessNotifications((prev) =>
                              prev.map((item) => (item.id === n.id ? { ...item, read: true } : item))
                            );
                            if (n.type === 'lead') setActiveTab('leads');
                            if (n.type === 'review') setActiveTab('reviews');
                            if (n.type === 'promo') setActiveTab('promotions');
                            setIsNotificationsOpen(false);
                          }}
                          className={`p-3 rounded-2xl transition-all cursor-pointer flex items-start gap-3 group ${
                            n.read ? 'hover:bg-slate-50' : 'bg-blue-50/40 hover:bg-blue-50/70'
                          }`}
                        >
                          <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                            {n.type === 'lead' ? <MessageSquare className="w-4 h-4" /> :
                             n.type === 'review' ? <Star className="w-4 h-4" /> :
                             n.type === 'promo' ? <Gift className="w-4 h-4" /> :
                             <TrendingUp className="w-4 h-4" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1">
                              <span className={`text-xs truncate block ${n.read ? 'font-semibold text-slate-800' : 'font-extrabold text-slate-900'}`}>
                                {n.title}
                              </span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                {!n.read && <span className="w-2 h-2 rounded-full bg-blue-600" />}
                                <button
                                  onClick={(e) => handleDeleteNotification(n.id, e)}
                                  className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-500 transition-opacity p-0.5"
                                  title="Dismiss notification"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                            <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{n.desc}</p>
                            <span className="text-[10px] text-slate-400 mt-1 block">{n.time}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Popover Footer matching User Dashboard */}
                  <div className="p-3 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between text-xs">
                    <button
                      onClick={() => {
                        setBusinessNotifications([]);
                        setIsNotificationsOpen(false);
                        showToast('All notifications cleared.');
                      }}
                      className="text-slate-500 hover:text-red-600 font-bold transition-colors cursor-pointer"
                    >
                      Clear all
                    </button>
                    <button
                      onClick={() => {
                        setIsNotificationsOpen(false);
                        setActiveTab('leads');
                      }}
                      className="text-[#1e60f2] hover:underline font-bold cursor-pointer"
                    >
                      View All Leads & Activity →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Pill */}
            <div 
              onClick={() => setActiveTab('profile')}
              className="flex items-center gap-2 p-1.5 pl-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer group"
              title="Verified Owner Profile"
            >
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center text-[10px] font-black shrink-0">
                {ownerName.charAt(0)}
              </div>
              <span className="text-xs font-bold text-slate-800 group-hover:text-[#1e60f2] transition-colors hidden sm:inline">
                {ownerName}
              </span>
              <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-700 hidden md:inline">
                VERIFIED OWNER
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#1e60f2] transition-colors" />
            </div>
          </div>
        </header>

        {/* ======================================================== */}
        {/* MAIN BODY CONTAINER */}
        {/* ======================================================== */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 flex-1 w-full">
          
          {/* ======================================================== */}
          {/* VIEW 1: DASHBOARD OVERVIEW */}
          {/* ======================================================== */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-in fade-in">
              
              {/* 1. HERO GREETING CARD (BLENDED WITH USER DASHBOARD THEME) */}
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-blue-200 bg-white/10 px-2.5 py-1 rounded-full border border-white/20">
                      🛡️ VERIFIED BUSINESS PORTAL
                    </span>
                    <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-emerald-400/20 text-emerald-200 border border-emerald-300/30">
                      Verified Pro Plan Active
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-black font-['Outfit'] tracking-tight flex items-center gap-2.5">
                    <span>👋 Namaste, {ownerName}</span>
                  </h1>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-blue-100 font-medium">
                    <span className="font-bold text-white">🏢 {selectedListing?.name}</span>
                    <span>•</span>
                    <span>📍 {selectedListing?.area}, {selectedListing?.city}</span>
                    <span>•</span>
                    <span>Category: <strong>{selectedListing?.subcategory || selectedListing?.category}</strong></span>
                  </div>

                  <p className="text-xs sm:text-sm text-blue-100 max-w-2xl leading-relaxed pt-1">
                    Welcome back to Clicks Library Verified Dashboard. Track patient and customer discovery, reply to leads, update real-time operational status, and grow your presence across Nepal.
                  </p>

                  {/* Direct Action Buttons matching User Dashboard */}
                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <button
                      onClick={() => setActiveTab('profile')}
                      className="px-4 py-2.5 rounded-2xl bg-white text-blue-700 font-extrabold text-xs sm:text-sm hover:bg-blue-50 transition-all shadow-sm cursor-pointer flex items-center gap-1.5"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Profile</span>
                    </button>

                    <button
                      onClick={() => setActiveTab('realtime')}
                      className="px-4 py-2.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs sm:text-sm backdrop-blur-md transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>Real-Time Status</span>
                    </button>

                    <button
                      onClick={() => setActiveTab('leads')}
                      className="px-4 py-2.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs sm:text-sm backdrop-blur-md transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>View Leads ({inquiries.length})</span>
                    </button>

                    <button
                      onClick={() => setActiveTab('reviews')}
                      className="px-4 py-2.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs sm:text-sm backdrop-blur-md transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Star className="w-3.5 h-3.5 text-amber-300" />
                      <span>Reply Reviews</span>
                    </button>

                    <button
                      onClick={() => setActiveTab('promotions')}
                      className="px-4 py-2.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs sm:text-sm backdrop-blur-md transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Gift className="w-3.5 h-3.5 text-rose-300" />
                      <span>Add Offer</span>
                    </button>

                    <button
                      onClick={() => setIsQrModalOpen(true)}
                      className="px-4 py-2.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs sm:text-sm backdrop-blur-md transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span>Storefront QR</span>
                    </button>
                  </div>
                </div>

                {/* Subtle Ambient Shapes */}
                <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />
              </div>

              {/* 2. 8 QUICK KPI CARDS (MATCHING USER DASHBOARD 4x2 GRID & WIREFRAME) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-5">
                
                {/* 1. Profile Views */}
                <div
                  onClick={() => setActiveTab('overview')}
                  className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-blue-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                      <Eye className="w-4 h-4 text-purple-600" />
                      <span>Profile Views</span>
                    </span>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      +24.5%
                    </span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
                    8,420
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span>vs. 6,760 last month</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                </div>

                {/* 2. Search Appearances */}
                <div
                  onClick={() => setActiveTab('rankings')}
                  className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-blue-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                      <Search className="w-4 h-4 text-blue-600" />
                      <span>Search Appearances</span>
                    </span>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      +18.2%
                    </span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
                    14,280
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span>in Biratnagar & Koshi searches</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                </div>

                {/* 3. Phone Call Clicks */}
                <div
                  onClick={() => setActiveTab('leads')}
                  className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-emerald-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-emerald-600" />
                      <span>Phone Call Clicks</span>
                    </span>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      +15.4%
                    </span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
                    384
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Direct patient / client dials</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                  </div>
                </div>

                {/* 4. Website Referrals */}
                <div
                  onClick={() => setActiveTab('profile')}
                  className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-cyan-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                      <Globe className="w-4 h-4 text-cyan-600" />
                      <span>Website Clicks</span>
                    </span>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      +12.0%
                    </span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
                    296
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Official portal referrals</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-600 transition-colors" />
                  </div>
                </div>

                {/* 5. Direct Inquiries */}
                <div
                  onClick={() => setActiveTab('leads')}
                  className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-rose-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                      <MessageSquare className="w-4 h-4 text-rose-500" />
                      <span>Direct Inquiries</span>
                    </span>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      +32.8%
                    </span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
                    313
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Quotes & appointment leads</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-rose-600 transition-colors" />
                  </div>
                </div>

                {/* 6. Reviews Received */}
                <div
                  onClick={() => setActiveTab('reviews')}
                  className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-amber-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                      <Star className="w-4 h-4 text-amber-500" />
                      <span>Reviews Received</span>
                    </span>
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                      +45 new
                    </span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
                    1,235
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span>980 5-star customer ratings</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-500 transition-colors" />
                  </div>
                </div>

                {/* 7. Average Rating */}
                <div
                  onClick={() => setActiveTab('reviews')}
                  className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-amber-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-amber-500" />
                      <span>Average Rating</span>
                    </span>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      Top 5%
                    </span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
                    4.8 / 5.0
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Ranked #1 in category</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-500 transition-colors" />
                  </div>
                </div>

                {/* 8. Saved by Users */}
                <div
                  onClick={() => setActiveTab('overview')}
                  className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-indigo-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                      <Bookmark className="w-4 h-4 text-indigo-600" />
                      <span>Saved by Users</span>
                    </span>
                    <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
                      +38 saves
                    </span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
                    420
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Bookmarked by local community</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                  </div>
                </div>

              </div>

              {/* 3. BUSINESS HEALTH SCORE WIDGET */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col items-center justify-center shrink-0 shadow-2xs">
                    <span className="text-[10px] font-bold uppercase text-emerald-700">Health</span>
                    <span className="text-lg font-black text-emerald-800 font-['Outfit']">92%</span>
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-sm sm:text-base flex items-center gap-2 font-['Outfit']">
                      <span>Business Listing Health Score: 92/100</span>
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        Excellent
                      </span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Top 5% verified establishment in Koshi Province. Your listing is fully optimized for customer discovery.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 w-full md:w-auto text-xs">
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                    <span className="text-slate-400 block text-[10px] font-medium">Profile Completion</span>
                    <span className="font-bold text-emerald-600 text-xs">100% Complete</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                    <span className="text-slate-400 block text-[10px] font-medium">Reviews Score</span>
                    <span className="font-bold text-amber-600 text-xs">4.8★ (1,235)</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                    <span className="text-slate-400 block text-[10px] font-medium">Photos Uploaded</span>
                    <span className="font-bold text-blue-600 text-xs">12 High-Res</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                    <span className="text-slate-400 block text-[10px] font-medium">Response Rate</span>
                    <span className="font-bold text-emerald-600 text-xs">95% (Fast)</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                    <span className="text-slate-400 block text-[10px] font-medium">SEO Quality</span>
                    <span className="font-bold text-indigo-600 text-xs">Very Good</span>
                  </div>
                </div>
              </div>

              {/* 4. TWO-COLUMN WIREFRAME MATCH: QUICK ACTIONS & RECENT ACTIVITY */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Left Column: QUICK ACTIONS */}
                <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
                  <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider font-['Outfit'] flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-[#1e60f2]" />
                    <span>QUICK ACTIONS</span>
                  </h3>
                  <div className="space-y-2">
                    {[
                      { icon: <Clock className="w-4 h-4 text-emerald-600" />, label: 'Update Operating Hours & Real-Time Status', action: () => setActiveTab('realtime') },
                      { icon: <Edit3 className="w-4 h-4 text-blue-600" />, label: 'Edit Hospital Services & Specialties', action: () => setActiveTab('profile') },
                      { icon: <MessageSquare className="w-4 h-4 text-emerald-600" />, label: 'Reply to Pending Patient Inquiries', action: () => setActiveTab('leads') },
                      { icon: <Image className="w-4 h-4 text-sky-600" />, label: 'Upload New High-Res Facility Photos', action: () => setActiveTab('gallery') },
                      { icon: <Gift className="w-4 h-4 text-rose-500" />, label: 'Publish 20% Festive Offer Voucher', action: () => setActiveTab('promotions') },
                      { icon: <QrCode className="w-4 h-4 text-cyan-600" />, label: 'Download Storefront QR Counter Kit', action: () => setIsQrModalOpen(true) },
                    ].map((item, idx) => (
                      <button
                        key={idx}
                        onClick={item.action}
                        className="w-full flex items-center justify-between p-3 rounded-2xl bg-slate-50 hover:bg-blue-50/80 transition-all text-left group cursor-pointer border border-transparent hover:border-blue-100"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center shrink-0">
                            {item.icon}
                          </div>
                          <span className="text-xs font-bold text-slate-700 group-hover:text-blue-700 transition-colors">
                            {item.label}
                          </span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Right Column: RECENT ACTIVITY & LEADS */}
                <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider font-['Outfit'] flex items-center gap-2">
                      <Activity className="w-4 h-4 text-emerald-600" />
                      <span>RECENT ACTIVITY & LEADS</span>
                    </h3>
                    <button
                      onClick={() => setActiveTab('leads')}
                      className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                    >
                      View all leads
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      { icon: '📩', title: 'Inquiry from Roshan K. Adhikari', desc: 'Cardiology Consultation • Today 10:15 AM', status: 'New Lead' },
                      { icon: '⭐', title: '5-Star Review from Suman Adhikari', desc: '"Prompt midnight trauma care & high quality ICU."', status: 'Pending Reply' },
                      { icon: '📅', title: 'OPD Appointment: Anil Adhikari', desc: 'Cardiology Clinic • Confirmed for Today 02:30 PM', status: 'Confirmed' },
                      { icon: '🎯', title: 'Dashain Health Voucher Claimed', desc: 'Code "FESTIVE20" saved by 18 residents', status: 'Marketing' },
                      { icon: '🔍', title: 'Milestone: 14,000 Search Hits', desc: 'Top searched healthcare center in eastern Nepal', status: 'SEO' },
                    ].map((act, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-start justify-between gap-3"
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="text-base leading-none mt-0.5">{act.icon}</span>
                          <div>
                            <span className="text-xs font-bold text-slate-900 block">{act.title}</span>
                            <span className="text-[11px] text-slate-500 block mt-0.5">{act.desc}</span>
                          </div>
                        </div>
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100 shrink-0">
                          {act.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* 5. VISITOR DISCOVERY GRAPH & LEAD CONVERSION FUNNEL */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* 7-Day Discovery Graph */}
                <div className="lg:col-span-2 p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div>
                      <h3 className="font-extrabold text-base text-slate-900 font-['Outfit']">
                        Visitor Discovery & Profile Views
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Total 8,420 profile impressions across Koshi Province this month
                      </p>
                    </div>
                    <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                      +24.5% Growth
                    </span>
                  </div>

                  <div className="pt-4 pb-2">
                    <div className="grid grid-cols-7 gap-3 items-end h-44">
                      {[
                        { day: 'Sun', views: 820 },
                        { day: 'Mon', views: 1140 },
                        { day: 'Tue', views: 1290 },
                        { day: 'Wed', views: 1420 },
                        { day: 'Thu', views: 1380 },
                        { day: 'Fri', views: 1540 },
                        { day: 'Sat', views: 830 },
                      ].map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-2 h-full justify-end group">
                          <span className="text-[10px] font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                            {item.views}
                          </span>
                          <div
                            style={{ height: `${(item.views / 1600) * 100}%` }}
                            className="w-full bg-blue-500/80 group-hover:bg-[#1e60f2] rounded-xl transition-all shadow-2xs cursor-pointer"
                          />
                          <span className="text-[11px] font-bold text-slate-500">{item.day}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Conversion Funnel */}
                <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4 flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900 font-['Outfit']">
                      Conversion Funnel
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Visitor progression to confirmed inquiries
                    </p>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <div className="flex justify-between font-bold mb-1">
                        <span className="text-slate-600">Total Views</span>
                        <span className="text-slate-900">8,420 (100%)</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div className="w-full h-full bg-blue-600 rounded-full" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between font-bold mb-1">
                        <span className="text-slate-600">Direct Actions (Calls/Clicks)</span>
                        <span className="text-slate-900">2,410 (28.6%)</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div className="w-[28.6%] h-full bg-indigo-600 rounded-full" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between font-bold mb-1">
                        <span className="text-slate-600">Leads & Quotes Sent</span>
                        <span className="text-slate-900">313 (3.7%)</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div className="w-[14%] h-full bg-emerald-500 rounded-full" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between font-bold mb-1">
                        <span className="text-slate-600">Confirmed Appointments</span>
                        <span className="text-slate-900">186 (2.2%)</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div className="w-[9%] h-full bg-emerald-600 rounded-full" />
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                    <span className="text-xs font-bold text-emerald-800">
                      High Customer Intent: 3.7% Lead Rate
                    </span>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 2: REAL-TIME OPERATIONAL STATUS & LIVE ALERTS */}
          {activeTab === 'realtime' && (
            <RealtimeStatusView
              realtimeOverride={realtimeOverride}
              setRealtimeOverride={setRealtimeOverride}
              announcementText={announcementText}
              setAnnouncementText={setAnnouncementText}
              onSave={handleSaveRealtimeStatus}
              onBackToOverview={() => setActiveTab('overview')}
            />
          )}

          {/* TAB 3: EDIT PROFILE & SERVICES */}
          {activeTab === 'profile' && (
            <StorefrontProfileView
              listing={selectedListing}
              editName={editName}
              setEditName={setEditName}
              editNepaliName={editNepaliName}
              setEditNepaliName={setEditNepaliName}
              editTagline={editTagline}
              setEditTagline={setEditTagline}
              editDescription={editDescription}
              setEditDescription={setEditDescription}
              editPhone={editPhone}
              setEditPhone={setEditPhone}
              editWhatsapp={editWhatsapp}
              setEditWhatsapp={setEditWhatsapp}
              editEmail={editEmail}
              setEditEmail={setEditEmail}
              editWebsite={editWebsite}
              setEditWebsite={setEditWebsite}
              editAddress={editAddress}
              setEditAddress={setEditAddress}
              editServices={editServices}
              newServiceInput={newServiceInput}
              setNewServiceInput={setNewServiceInput}
              onAddService={handleAddService}
              onRemoveService={handleRemoveService}
              onSaveProfile={handleSaveProfile}
              onBackToOverview={() => setActiveTab('overview')}
            />
          )}

          {/* TAB 4: PHOTOS & GALLERY */}
          {activeTab === 'gallery' && (
            <GalleryView
              galleryImages={galleryImages}
              newImageUrlInput={newImageUrlInput}
              setNewImageUrlInput={setNewImageUrlInput}
              onAddImage={handleAddGalleryImage}
              onRemoveImage={(idx) => {
                const updated = galleryImages.filter((_, i) => i !== idx);
                setGalleryImages(updated);
                if (selectedListing) {
                  onUpdateListings((prev) =>
                    prev.map((l) => (l.id === selectedListing.id ? { ...l, images: updated } : l))
                  );
                }
                showToast('Photo removed.');
              }}
              onBackToOverview={() => setActiveTab('overview')}
            />
          )}

          {/* TAB 5: REVIEWS & REPUTATION */}
          {activeTab === 'reviews' && (
            <BusinessReviewsView
              listing={selectedListing}
              onReplyReview={handleReplyReview}
              onBackToOverview={() => setActiveTab('overview')}
            />
          )}

          {/* TAB 6: CUSTOMER LEADS & INQUIRIES */}
          {activeTab === 'leads' && (
            <LeadsView
              inquiries={inquiries}
              leadFilter={leadFilter}
              setLeadFilter={setLeadFilter}
              onResolveLead={(id) => {
                setInquiries((prev) =>
                  prev.map((item) => (item.id === id ? { ...item, status: 'responded' } : item))
                );
                showToast('Inquiry marked as responded.');
              }}
              onBackToOverview={() => setActiveTab('overview')}
              showToast={showToast}
            />
          )}

          {/* TAB 7: APPOINTMENTS & BOOKINGS */}
          {activeTab === 'bookings' && (
            <BookingsView
              bookings={bookings}
              onBackToOverview={() => setActiveTab('overview')}
              showToast={showToast}
            />
          )}

          {/* TAB 8: OFFERS & PROMOTIONS */}
          {activeTab === 'promotions' && (
            <PromotionsView
              promotions={promotions}
              newPromoTitle={newPromoTitle}
              setNewPromoTitle={setNewPromoTitle}
              newPromoDiscount={newPromoDiscount}
              setNewPromoDiscount={setNewPromoDiscount}
              newPromoCode={newPromoCode}
              setNewPromoCode={setNewPromoCode}
              onCreatePromo={handleCreatePromo}
              onBackToOverview={() => setActiveTab('overview')}
            />
          )}

          {/* TAB 9: SEARCH RANKINGS & SEO */}
          {activeTab === 'rankings' && (
            <RankingsView onBackToOverview={() => setActiveTab('overview')} />
          )}

          {/* TAB 10: VERIFIED PRO SUBSCRIPTION */}
          {activeTab === 'subscription' && (
            <SubscriptionView
              onBackToOverview={() => setActiveTab('overview')}
              showToast={showToast}
            />
          )}

          {/* TAB 11: STOREFRONT QR CODE KIT */}
          {activeTab === 'qr' && (
            <QrKitView
              listing={selectedListing}
              onOpenModal={() => setIsQrModalOpen(true)}
              onBackToOverview={() => setActiveTab('overview')}
              showToast={showToast}
            />
          )}

          {/* TAB 12: TEAM & STAFF PERMISSIONS */}
          {activeTab === 'team' && (
            <TeamView
              teamMembers={teamMembers}
              onBackToOverview={() => setActiveTab('overview')}
              showToast={showToast}
            />
          )}

          {/* TAB 13: COMPETITOR BENCHMARKS */}
          {activeTab === 'competitors' && (
            <CompetitorsView
              listing={selectedListing}
              onBackToOverview={() => setActiveTab('overview')}
            />
          )}

        </main>
      </div>

      {/* ======================================================== */}
      {/* MOBILE NAVIGATION DRAWER */}
      {/* ======================================================== */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs animate-in fade-in"
          />

          <div className="relative w-72 max-w-xs bg-white h-full flex flex-col justify-between shadow-2xl z-10 p-5 overflow-y-auto animate-in slide-in-from-left">
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#1e60f2] flex items-center justify-center text-white">
                    🏢
                  </div>
                  <span className="font-extrabold text-base text-slate-900 font-['Outfit']">
                    Owner Portal
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Active Business Selector on Mobile */}
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Active Entity
                </label>
                <select
                  value={selectedBusinessId}
                  onChange={(e) => {
                    handleSelectBusiness(e.target.value);
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold rounded-xl p-2"
                >
                  {listings.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1 text-xs font-semibold">
                {[
                  { id: 'overview', label: 'Dashboard Overview', icon: <LayoutGrid className="w-4 h-4 text-blue-600" /> },
                  { id: 'realtime', label: 'Real-Time Status', icon: <Clock className="w-4 h-4 text-emerald-600" /> },
                  { id: 'profile', label: 'Profile & Services', icon: <Edit3 className="w-4 h-4 text-indigo-600" /> },
                  { id: 'gallery', label: 'Photos & Gallery', icon: <Image className="w-4 h-4 text-sky-600" /> },
                  { id: 'leads', label: `Customer Leads (${inquiries.length})`, icon: <MessageSquare className="w-4 h-4 text-emerald-600" /> },
                  { id: 'reviews', label: 'Reviews & Ratings', icon: <Star className="w-4 h-4 text-amber-500" /> },
                  { id: 'bookings', label: `Appointments (${bookings.length})`, icon: <Calendar className="w-4 h-4 text-purple-600" /> },
                  { id: 'promotions', label: 'Offers & Promo Codes', icon: <Gift className="w-4 h-4 text-rose-500" /> },
                  { id: 'rankings', label: 'Search Rankings & SEO', icon: <TrendingUp className="w-4 h-4 text-blue-600" /> },
                  { id: 'qr', label: 'Storefront QR Kit', icon: <QrCode className="w-4 h-4 text-cyan-600" /> },
                  { id: 'team', label: 'Team Permissions', icon: <Users className="w-4 h-4 text-indigo-600" /> },
                  { id: 'subscription', label: 'Verified Pro Plan', icon: <ShieldCheck className="w-4 h-4 text-emerald-600" /> },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id as any);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-all cursor-pointer ${
                      activeTab === item.id
                        ? 'bg-blue-50 text-blue-700 font-bold shadow-2xs'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onNavigate('home');
                }}
                className="font-bold text-blue-600 hover:underline"
              >
                ← Back to Directory
              </button>
              <span className="text-[10px] text-slate-400">Owner Portal</span>
            </div>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {selectedListing && (
        <BusinessQrCodeModal
          isOpen={isQrModalOpen}
          onClose={() => setIsQrModalOpen(false)}
          listing={selectedListing}
        />
      )}

    </div>
  );
};
