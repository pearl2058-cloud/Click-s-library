import React, { useState, useRef, useEffect } from 'react';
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
  QrCode, 
  Calendar, 
  AlertCircle, 
  Bell, 
  Award, 
  Gift, 
  Search, 
  Share2, 
  ThumbsUp, 
  MessageSquare, 
  TrendingUp, 
  ChevronRight, 
  X, 
  Plus, 
  Edit3, 
  Flame, 
  Layers, 
  Lock, 
  HelpCircle, 
  Sliders, 
  Check, 
  Sparkles,
  ChevronDown,
  Camera,
  Save,
  Mail,
  Briefcase,
  Copy,
  Key,
  Smartphone,
  Laptop,
  Globe
} from 'lucide-react';
import { BusinessListing, Review, AuthUser } from '../types/directory';
import { calculateRealtimeStatus } from '../utils/nepalTime';
import { UserProfileModal, UserProfileData } from './UserProfileModal';
import {
  SavedPlacesView,
  InquiriesView,
  ReviewsView,
  CitiesView,
  CategoriesView,
  OffersView,
  NotificationsView,
  AchievementsView,
  SecurityView,
} from './UserDashboardViews';

interface UserDashboardProps {
  listings: BusinessListing[];
  savedIds: string[];
  onToggleSave: (id: string, e?: React.MouseEvent) => void;
  onSelectListing: (listing: BusinessListing) => void;
  onNavigate: (view: string) => void;
  onOpenEmergency: () => void;
  currentUser?: AuthUser | null;
  onUpdateUser?: (user: AuthUser) => void;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({
  listings,
  savedIds,
  onToggleSave,
  onSelectListing,
  onNavigate,
  onOpenEmergency,
  currentUser,
  onUpdateUser,
}) => {
  // Navigation / Sidebar active item
  const [activeTab, setActiveTab] = useState<
    | 'dashboard'
    | 'saved'
    | 'inquiries'
    | 'reviews'
    | 'cities'
    | 'categories'
    | 'offers'
    | 'notifications'
    | 'achievements'
    | 'profile'
    | 'security'
    | 'support'
  >('dashboard');

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // User Profile State (persisted to localStorage)
  const [userProfile, setUserProfile] = useState<UserProfileData>(() => {
    try {
      const saved = localStorage.getItem('clickslibrary_user_profile');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return {
      name: currentUser?.name || 'Alex Shrestha',
      username: 'alex_shrestha',
      email: currentUser?.email || 'pearl2058@gmail.com',
      phone: '+977 9801234567',
      avatar: '',
      avatarType: 'initials',
      city: 'Biratnagar',
      province: 'Koshi Province',
      address: 'Main Road, Traffic Chowk, Ward No. 3',
      bio: 'Resident explorer, tech enthusiast, and community reviewer in eastern Nepal. Helping locals discover verified healthcare, education, and services.',
      profession: 'Resident Member & Local Guide',
      emergencyContactName: 'Bikash Shrestha (Brother)',
      emergencyContactPhone: '+977 9842012345',
      emailNotifications: true,
      smsNotifications: true,
      offersNotifications: true,
      joinedDate: 'Bhadra 2081 (Aug 2024)',
      reputationScore: 940,
    };
  });

  // Profile Edit & Notifications Modal / Popover States
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notificationFilter, setNotificationFilter] = useState<'all' | 'unread' | 'inquiries' | 'community'>('all');
  const notificationsRef = useRef<HTMLDivElement>(null);

  // Modals
  const [isWriteReviewOpen, setIsWriteReviewOpen] = useState(false);
  const [selectedInquiryThread, setSelectedInquiryThread] = useState<any | null>(null);
  const [reviewBusinessName, setReviewBusinessName] = useState('Click Digitals');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  // Sub-tab states for search, filters, security, and deals
  const [savedSearchQuery, setSavedSearchQuery] = useState('');
  const [savedCategoryFilter, setSavedCategoryFilter] = useState('All');
  const [twoFactorAuth, setTwoFactorAuth] = useState(true);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [copiedVoucher, setCopiedVoucher] = useState<string | null>(null);
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState<'all' | 'Responded' | 'Pending' | 'Closed'>('all');

  // Outside click listener for notification popover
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

  // Save profile updates to state, localStorage and parent
  const handleSaveProfile = (updated: UserProfileData) => {
    setUserProfile(updated);
    try {
      localStorage.setItem('clickslibrary_user_profile', JSON.stringify(updated));
      const authUserRaw = localStorage.getItem('clickslibrary_user');
      if (authUserRaw) {
        const authUser = JSON.parse(authUserRaw);
        authUser.name = updated.name;
        authUser.email = updated.email;
        localStorage.setItem('clickslibrary_user', JSON.stringify(authUser));
      }
    } catch (e) {
      console.error(e);
    }
    if (onUpdateUser) {
      onUpdateUser({
        name: updated.name,
        email: updated.email,
        role: 'user',
      });
    }
    showToast(`Profile details updated for ${updated.name}!`);
  };

  // User simulated inquiries
  const [inquiries, setInquiries] = useState([
    {
      id: 'inq-1',
      businessName: 'Click Digitals',
      businessCity: 'Biratnagar',
      status: 'Responded',
      statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      date: '24 Sep',
      subject: 'Custom Web & Mobile Application Development Quotation',
      thread: [
        { sender: 'You', time: '24 Sep 10:15 AM', text: 'Namaste! Looking for mobile app and ERP development services for healthcare clinic.' },
        { sender: 'Click Digitals', time: '24 Sep 11:30 AM', text: 'Namaste Alex! Thank you for reaching out. We have prepared an executive quotation and wireframe proposal. Connecting you with our tech lead via WhatsApp.' }
      ]
    },
    {
      id: 'inq-2',
      businessName: 'Everest Hospital',
      businessCity: 'Kathmandu',
      status: 'Pending',
      statusColor: 'text-amber-700 bg-amber-50 border-amber-200',
      date: '23 Sep',
      subject: 'Cardiology Specialist OPD Appointment Reservation',
      thread: [
        { sender: 'You', time: '23 Sep 04:00 PM', text: 'Inquiring regarding Dr. Sharma OPD schedule and diagnostic lab timings for Friday.' }
      ]
    },
    {
      id: 'inq-3',
      businessName: 'ABC Academy',
      businessCity: 'Lalitpur',
      status: 'Closed',
      statusColor: 'text-slate-600 bg-slate-100 border-slate-200',
      date: '18 Sep',
      subject: 'A-Level Science & Test Preparation Fee Structure',
      thread: [
        { sender: 'You', time: '18 Sep 02:20 PM', text: 'Requesting prospectus and fee schedule for winter intake.' },
        { sender: 'ABC Academy', time: '18 Sep 03:45 PM', text: 'Prospectus delivered to your email. Admissions closed for this semester.' }
      ]
    },
  ]);

  // User reviews
  const [userReviews, setUserReviews] = useState([
    {
      id: 'rev-1',
      businessName: 'Click Digitals',
      rating: 5,
      date: '12 Sep 2026',
      city: 'Biratnagar',
      comment: 'Excellent service and quick support! Built our entire responsive platform within deadline. Highly recommended software team in eastern Nepal.',
      likes: 64,
    },
    {
      id: 'rev-2',
      businessName: 'Motherland Academy',
      rating: 4,
      date: '02 Aug 2026',
      city: 'Biratnagar',
      comment: 'Great educational environment and caring faculty. Labs and sports facilities are well maintained.',
      likes: 24,
    },
  ]);

  // Notifications
  const [notifications, setNotifications] = useState<Array<{
    id: string;
    title: string;
    desc?: string;
    time: string;
    read: boolean;
    type?: 'inquiry' | 'review' | 'listing' | 'offer' | 'emergency';
  }>>([
    { 
      id: 'notif-1', 
      title: 'Click Digitals replied to your quotation', 
      desc: 'Quotation and project scope proposal prepared for your mobile application inquiry.',
      time: '2 hours ago', 
      read: false,
      type: 'inquiry'
    },
    { 
      id: 'notif-2', 
      title: 'Your review received 10 helpful likes', 
      desc: 'Community members in Biratnagar found your review on Motherland Academy helpful.',
      time: '1 day ago', 
      read: false,
      type: 'review'
    },
    { 
      id: 'notif-3', 
      title: 'New verified hospital listed in Biratnagar', 
      desc: 'Birat Medical College OPD schedule updated with real-time consultation timings.',
      time: '2 days ago', 
      read: true,
      type: 'listing'
    },
    { 
      id: 'notif-4', 
      title: 'Exclusive 25% Dashain discount near you', 
      desc: 'Verified restaurants in eastern Nepal released special festive meal deals.',
      time: '3 days ago', 
      read: true,
      type: 'offer'
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredNotifications = notifications.filter((n) => {
    if (notificationFilter === 'unread') return !n.read;
    if (notificationFilter === 'inquiries') return n.type === 'inquiry' || n.title.toLowerCase().includes('quotation') || n.title.toLowerCase().includes('inquiry');
    if (notificationFilter === 'community') return n.type === 'review' || n.type === 'offer' || n.title.toLowerCase().includes('review');
    return true;
  });

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('All notifications marked as read.');
  };

  const handleToggleRead = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  const handleDeleteNotification = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    showToast('Notification cleared.');
  };

  // Render avatar in top bar button
  const renderHeaderAvatar = () => {
    if (userProfile.avatarType === 'photo' && userProfile.avatar) {
      return (
        <img
          src={userProfile.avatar}
          alt={userProfile.name}
          className="w-5 h-5 rounded-full object-cover shrink-0 ring-1 ring-blue-500/30"
        />
      );
    }
    if (userProfile.avatarType === 'preset' && userProfile.presetAvatarId) {
      const presetEmojis: Record<string, string> = {
        'nepali-gentleman': '🧔‍♂️',
        'nepali-lady': '👩',
        'tech-dev': '👨‍💻',
        'explorer': '🧭',
        'doctor': '🩺',
        'creative': '🎨',
      };
      const emoji = presetEmojis[userProfile.presetAvatarId] || '🧔‍♂️';
      return <span className="text-xs leading-none shrink-0">{emoji}</span>;
    }
    return <User className="w-4 h-4 text-blue-600 shrink-0" />;
  };

  // Render avatar in sidebar footer
  const renderSidebarAvatar = () => {
    if (userProfile.avatarType === 'photo' && userProfile.avatar) {
      return (
        <img
          src={userProfile.avatar}
          alt={userProfile.name}
          className="w-10 h-10 rounded-2xl object-cover shrink-0 shadow-xs ring-2 ring-blue-100"
        />
      );
    }
    if (userProfile.avatarType === 'preset' && userProfile.presetAvatarId) {
      const presetEmojis: Record<string, string> = {
        'nepali-gentleman': '🧔‍♂️',
        'nepali-lady': '👩',
        'tech-dev': '👨‍💻',
        'explorer': '🧭',
        'doctor': '🩺',
        'creative': '🎨',
      };
      const emoji = presetEmojis[userProfile.presetAvatarId] || '🧔‍♂️';
      return (
        <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-200 text-xl flex items-center justify-center shadow-xs shrink-0">
          {emoji}
        </div>
      );
    }
    const initial = userProfile.name ? userProfile.name.charAt(0).toUpperCase() : 'A';
    return (
      <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-black text-sm flex items-center justify-center shadow-xs shrink-0">
        {initial}
      </div>
    );
  };

  // Filter saved listings from actual IDs or default favorites
  const actualSavedListings = listings.filter((l) => savedIds.includes(l.id));
  const fallbackListings = listings.slice(0, 3);
  const displaySavedListings = actualSavedListings.length > 0 ? actualSavedListings : fallbackListings;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleShare = (name: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast(`Link for ${name} copied to clipboard!`);
    }
  };

  const handleCreateReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    const newRev = {
      id: `rev-${Date.now()}`,
      businessName: reviewBusinessName,
      rating: reviewRating,
      date: 'Just now',
      city: 'Biratnagar',
      comment: reviewComment.trim(),
      likes: 1,
    };

    setUserReviews([newRev, ...userReviews]);
    setReviewComment('');
    setIsWriteReviewOpen(false);
    showToast('Your community review has been submitted and verified!');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in slide-in-from-bottom-5">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* LEFT SIDEBAR (EXACT MATCH WITH WIREFRAME) */}
      <aside className="w-64 bg-white border-r border-slate-200/90 flex flex-col justify-between shrink-0 select-none hidden lg:flex">
        <div>
          {/* Top Logo */}
          <div className="p-6 pb-4 border-b border-slate-100 flex items-center gap-3 cursor-pointer group" onClick={() => onNavigate('home')}>
            <div className="w-10 h-10 rounded-2xl bg-white p-1 flex items-center justify-center shadow-xs border border-slate-200 shrink-0 group-hover:scale-105 transition-transform">
              <img 
                src="/assets/aistudio/image_384131dd.png" 
                alt="ClickDigitals Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-slate-900 font-['Outfit'] block leading-none">
                Clicks<span className="text-brand-orange">Library</span>
              </span>
              <p className="text-[10px] text-brand-teal font-extrabold mt-1">User Community Portal</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'dashboard' ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Building2 className="w-4 h-4 text-blue-600" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('saved')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'saved' ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Bookmark className="w-4 h-4 text-purple-600" />
                <span>Saved Places</span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">
                {savedIds.length || 24}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('inquiries')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'inquiries' ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>My Inquiries</span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                12
              </span>
            </button>

            <button
              onClick={() => setActiveTab('reviews')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'reviews' ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Star className="w-4 h-4 text-amber-500" />
                <span>My Reviews</span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                15
              </span>
            </button>

            <div className="pt-3 pb-1 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              EXPLORE
            </div>

            <button
              onClick={() => setActiveTab('cities')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'cities' ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Compass className="w-4 h-4 text-cyan-600" />
                <span>Explore Cities</span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-700">
                8
              </span>
            </button>

            <button
              onClick={() => setActiveTab('categories')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'categories' ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Layers className="w-4 h-4 text-indigo-600" />
                <span>Categories</span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                12
              </span>
            </button>

            <button
              onClick={() => setActiveTab('offers')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'offers' ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Gift className="w-4 h-4 text-rose-500" />
                <span>Offers & Deals</span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">
                12
              </span>
            </button>

            <button
              onClick={() => setActiveTab('notifications')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'notifications' ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Bell className="w-4 h-4 text-amber-500" />
                <span>Notifications</span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                {unreadCount > 0 ? `${unreadCount} New` : '4'}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('achievements')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'achievements' ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Award className="w-4 h-4 text-amber-500" />
              <span>Achievements & Badges</span>
            </button>

            <div className="pt-3 pb-1 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              ACCOUNT & HELP
            </div>

            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'profile' ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <User className="w-4 h-4 text-blue-600" />
              <span>Profile Settings</span>
            </button>

            <button
              onClick={() => setActiveTab('security')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'security' ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Lock className="w-4 h-4 text-emerald-600" />
              <span>Security & Passwords</span>
            </button>

            <button
              onClick={() => onOpenEmergency()}
              className="w-full flex items-center gap-3 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-medium text-rose-700 hover:bg-rose-50 cursor-pointer"
            >
              <ShieldAlert className="w-4 h-4 text-rose-600" />
              <span>Emergency 24/7 (100 / 102)</span>
            </button>
          </nav>
        </div>

        {/* User Footer */}
        <div 
          onClick={() => setIsEditProfileOpen(true)}
          className="p-4 border-t border-slate-100 bg-slate-50/50 hover:bg-slate-100/80 transition-colors cursor-pointer group"
          title="Click to edit user profile details"
        >
          <div className="flex items-center gap-3">
            {renderSidebarAvatar()}
            <div className="min-w-0 flex-1">
              <span className="text-xs font-bold text-slate-900 group-hover:text-[#1e60f2] transition-colors block truncate">
                {userProfile.name}
              </span>
              <span className="text-[10px] text-[#1e60f2] font-extrabold uppercase truncate block">
                {userProfile.profession || 'Resident Member'}
              </span>
            </div>
            <Edit3 className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#1e60f2] transition-colors shrink-0" />
          </div>
        </div>
      </aside>

      {/* MAIN VIEWPORT */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* TOP BAR FROM WIREFRAME */}
        <header className="px-6 py-4 bg-white border-b border-slate-200/90 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <span className="font-extrabold text-base sm:text-lg text-slate-900 font-['Outfit'] lg:hidden">
              Clicks<span className="text-brand-orange">Library</span>
            </span>
            <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
              <span>Reputation Score:</span>
              <span className="text-brand-orange font-extrabold">940 pts (Top 5%)</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* View Public Directory Button */}
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-brand-orange text-xs font-bold transition-colors cursor-pointer shadow-2xs mr-1"
              title="Return to Public Website Directory"
            >
              <Compass className="w-3.5 h-3.5 text-brand-teal" />
              <span className="hidden sm:inline">Public Directory</span>
            </button>
            {/* Notifications with interactive popover */}
            <div className="relative" ref={notificationsRef}>
              <button
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className={`p-2 rounded-2xl transition-colors relative cursor-pointer ${
                  isNotificationsOpen ? 'bg-blue-50 text-[#1e60f2]' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
                title="Notifications"
                aria-label="View notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 absolute top-1.5 right-1.5 ring-2 ring-white" />
                )}
              </button>

              {/* Floating Notifications Popover Dropdown */}
              {isNotificationsOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-slate-200 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                  {/* Popover Header */}
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-xl bg-blue-100 text-[#1e60f2] flex items-center justify-center">
                        <Bell className="w-4 h-4" />
                      </div>
                      <span className="font-extrabold text-sm text-slate-900 font-['Outfit']">
                        Notifications
                      </span>
                      {unreadCount > 0 && (
                        <span className="text-[10px] bg-rose-100 text-rose-700 font-extrabold px-2 py-0.5 rounded-full">
                          {unreadCount} new
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {unreadCount > 0 && (
                        <button
                          onClick={handleMarkAllRead}
                          className="text-xs font-bold text-[#1e60f2] hover:text-blue-700 cursor-pointer"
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

                  {/* Filter Pills */}
                  <div className="px-4 py-2 border-b border-slate-100 bg-white flex items-center gap-1.5 overflow-x-auto">
                    {[
                      { id: 'all', label: 'All' },
                      { id: 'unread', label: `Unread (${unreadCount})` },
                      { id: 'inquiries', label: 'Inquiries' },
                      { id: 'community', label: 'Community' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setNotificationFilter(f.id as any)}
                        className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-colors cursor-pointer shrink-0 ${
                          notificationFilter === f.id
                            ? 'bg-[#1e60f2] text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  {/* Notification List */}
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
                            handleToggleRead(n.id);
                            if (n.id === 'notif-1') {
                              setSelectedInquiryThread(inquiries[0]);
                              setIsNotificationsOpen(false);
                            }
                          }}
                          className={`p-3 rounded-2xl transition-all cursor-pointer flex items-start gap-3 group ${
                            n.read ? 'hover:bg-slate-50' : 'bg-blue-50/40 hover:bg-blue-50/70'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                            n.id === 'notif-1' ? 'bg-emerald-100 text-emerald-700' :
                            n.id === 'notif-2' ? 'bg-amber-100 text-amber-700' :
                            n.id === 'notif-3' ? 'bg-blue-100 text-blue-700' :
                            'bg-rose-100 text-rose-700'
                          }`}>
                            {n.id === 'notif-1' ? <MessageSquare className="w-4 h-4" /> :
                             n.id === 'notif-2' ? <Heart className="w-4 h-4" /> :
                             n.id === 'notif-3' ? <Building2 className="w-4 h-4" /> :
                             <Gift className="w-4 h-4" />}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1">
                              <span className={`text-xs block truncate ${n.read ? 'font-semibold text-slate-800' : 'font-extrabold text-slate-900'}`}>
                                {n.title}
                              </span>
                              {!n.read && (
                                <span className="w-2 h-2 rounded-full bg-[#1e60f2] shrink-0" />
                              )}
                            </div>
                            {n.desc && (
                              <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5 leading-snug">
                                {n.desc}
                              </p>
                            )}
                            <div className="flex items-center justify-between mt-1 text-[10px] text-slate-400">
                              <span>{n.time}</span>
                              <button
                                onClick={(e) => handleDeleteNotification(n.id, e)}
                                className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-500 transition-opacity p-0.5"
                                title="Dismiss notification"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Popover Footer */}
                  <div className="p-3 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between text-xs">
                    <button
                      onClick={() => {
                        setNotifications([]);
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
                        const el = document.getElementById('notifications-feed-card');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-[#1e60f2] hover:underline font-bold cursor-pointer"
                    >
                      View in Dashboard ↓
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Button showing Alex Shrestha: Opens User Details Editing Page */}
            <button
              onClick={() => setIsEditProfileOpen(true)}
              className="flex items-center gap-2 p-1.5 pl-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer group"
              title="Click to edit profile picture, name, and details"
            >
              {renderHeaderAvatar()}
              <span className="text-xs font-bold text-slate-800 group-hover:text-[#1e60f2] transition-colors hidden sm:inline">
                {userProfile.name}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#1e60f2] transition-colors" />
            </button>
          </div>
        </header>

        {/* MAIN BODY CONTENT */}
        <main className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {activeTab === 'profile' ? (
            /* DEDICATED USER DETAILS EDITING PAGE */
            <div className="space-y-6 animate-in fade-in">
              <div className="flex items-center justify-between pb-2">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs"
                >
                  ← Back to Dashboard Overview
                </button>
                <button
                  onClick={() => setIsEditProfileOpen(true)}
                  className="px-4 py-2 rounded-xl bg-[#1e60f2] hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Open Fullscreen Editor</span>
                </button>
              </div>

              {/* Profile Card Header */}
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white shadow-xl flex flex-col sm:flex-row items-center gap-6">
                <div className="relative shrink-0">
                  {userProfile.avatarType === 'photo' && userProfile.avatar ? (
                    <img
                      src={userProfile.avatar}
                      alt={userProfile.name}
                      className="w-24 h-24 rounded-3xl object-cover border-4 border-white/80 shadow-md"
                    />
                  ) : userProfile.avatarType === 'preset' && userProfile.presetAvatarId ? (
                    <div className="w-24 h-24 rounded-3xl bg-white/20 backdrop-blur-md border-4 border-white/80 flex items-center justify-center text-5xl shadow-md">
                      {userProfile.presetAvatarId === 'nepali-gentleman' ? '🧔‍♂️' :
                       userProfile.presetAvatarId === 'nepali-lady' ? '👩' :
                       userProfile.presetAvatarId === 'tech-dev' ? '👨‍💻' :
                       userProfile.presetAvatarId === 'explorer' ? '🧭' :
                       userProfile.presetAvatarId === 'doctor' ? '🩺' : '🎨'}
                    </div>
                  ) : (
                    <div className="w-24 h-24 rounded-3xl bg-white text-[#1e60f2] font-black text-4xl flex items-center justify-center border-4 border-white shadow-md">
                      {userProfile.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <button
                    onClick={() => setIsEditProfileOpen(true)}
                    className="absolute -bottom-1 -right-1 p-2 rounded-full bg-white text-[#1e60f2] hover:bg-blue-50 shadow-md cursor-pointer transition-transform hover:scale-105"
                    title="Change Profile Picture"
                  >
                    <Camera className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex-1 text-center sm:text-left space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <h2 className="text-2xl font-black font-['Outfit']">{userProfile.name}</h2>
                    <span className="text-xs bg-white/20 text-white px-2.5 py-0.5 rounded-full font-bold self-center sm:self-auto">
                      @{userProfile.username || 'alex_shrestha'}
                    </span>
                  </div>
                  <p className="text-xs text-blue-100">{userProfile.profession || 'Resident Member'}</p>
                  <p className="text-xs text-blue-200 flex items-center justify-center sm:justify-start gap-1 pt-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{userProfile.city}, {userProfile.province}</span>
                  </p>
                </div>

                <button
                  onClick={() => setIsEditProfileOpen(true)}
                  className="px-5 py-2.5 rounded-2xl bg-white text-[#1e60f2] font-extrabold text-xs hover:bg-blue-50 transition-all shadow-md cursor-pointer shrink-0"
                >
                  Edit Profile & Photo
                </button>
              </div>

              {/* Inline Details Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Personal Information */}
                <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider font-['Outfit'] flex items-center gap-2">
                      <User className="w-4 h-4 text-[#1e60f2]" />
                      <span>Personal Information</span>
                    </h3>
                    <button
                      onClick={() => setIsEditProfileOpen(true)}
                      className="text-xs font-bold text-[#1e60f2] hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="text-slate-400 font-medium block">Full Name:</span>
                      <span className="font-bold text-slate-900 text-sm">{userProfile.name}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block">Username / Handle:</span>
                      <span className="font-semibold text-slate-800">@{userProfile.username}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block">Bio:</span>
                      <p className="text-slate-600 mt-0.5 leading-relaxed font-normal">{userProfile.bio}</p>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block">Role & Status:</span>
                      <span className="inline-flex items-center gap-1.5 font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 mt-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Verified Resident Reviewer (Top 5%)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Contact & Nepal Location */}
                <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider font-['Outfit'] flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-red-500" />
                      <span>Contact & Location</span>
                    </h3>
                    <button
                      onClick={() => setIsEditProfileOpen(true)}
                      className="text-xs font-bold text-[#1e60f2] hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="text-slate-400 font-medium block">Email Address:</span>
                      <span className="font-bold text-slate-900">{userProfile.email}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block">Phone Number:</span>
                      <span className="font-bold text-slate-900">{userProfile.phone}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block">Province & City:</span>
                      <span className="font-bold text-slate-900">{userProfile.city}, {userProfile.province}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block">Address / Chowk:</span>
                      <span className="font-semibold text-slate-700">{userProfile.address}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block">24/7 Emergency Contact:</span>
                      <span className="font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-lg border border-rose-100 inline-block mt-0.5">
                        {userProfile.emergencyContactName} ({userProfile.emergencyContactPhone})
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : activeTab === 'saved' ? (
            <SavedPlacesView
              listings={listings}
              savedIds={savedIds}
              onToggleSave={onToggleSave}
              onSelectListing={onSelectListing}
              onNavigate={onNavigate}
              onBackToOverview={() => setActiveTab('dashboard')}
              showToast={showToast}
            />
          ) : activeTab === 'inquiries' ? (
            <InquiriesView
              inquiries={inquiries}
              onSelectInquiryThread={setSelectedInquiryThread}
              onBackToOverview={() => setActiveTab('dashboard')}
              showToast={showToast}
            />
          ) : activeTab === 'reviews' ? (
            <ReviewsView
              userReviews={userReviews}
              onOpenWriteReview={() => setIsWriteReviewOpen(true)}
              onBackToOverview={() => setActiveTab('dashboard')}
              showToast={showToast}
            />
          ) : activeTab === 'cities' ? (
            <CitiesView
              onNavigate={onNavigate}
              onBackToOverview={() => setActiveTab('dashboard')}
            />
          ) : activeTab === 'categories' ? (
            <CategoriesView
              onNavigate={onNavigate}
              onBackToOverview={() => setActiveTab('dashboard')}
            />
          ) : activeTab === 'offers' ? (
            <OffersView
              onBackToOverview={() => setActiveTab('dashboard')}
              showToast={showToast}
            />
          ) : activeTab === 'notifications' ? (
            <NotificationsView
              notifications={notifications}
              onMarkAllRead={handleMarkAllRead}
              onToggleRead={handleToggleRead}
              onDeleteNotification={handleDeleteNotification}
              onClearAll={() => {
                setNotifications([]);
                showToast('All notifications cleared.');
              }}
              onBackToOverview={() => setActiveTab('dashboard')}
            />
          ) : activeTab === 'achievements' ? (
            <AchievementsView
              userProfile={userProfile}
              onBackToOverview={() => setActiveTab('dashboard')}
            />
          ) : activeTab === 'security' ? (
            <SecurityView
              userProfile={userProfile}
              onBackToOverview={() => setActiveTab('dashboard')}
              showToast={showToast}
            />
          ) : (
            <>
              {/* 1. NAMASTE GREETING CARD (EXACT MATCH WITH WIREFRAME) */}
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 space-y-3">
                  <h1 className="text-2xl sm:text-3xl font-black font-['Outfit'] tracking-tight flex items-center gap-2.5">
                    <span>👋 Namaste, {userProfile.name}</span>
                  </h1>
                  <p className="text-xs sm:text-sm text-blue-100 max-w-xl leading-relaxed">
                    Welcome back to Clicks Library. Discover trusted businesses across Nepal, manage your saved places, send inquiries, and write community reviews.
                  </p>

              {/* Call-To-Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onNavigate('home')}
                  className="px-5 py-2.5 rounded-2xl bg-white text-blue-700 font-extrabold text-xs sm:text-sm hover:bg-blue-50 transition-all shadow-sm cursor-pointer"
                >
                  Explore Directory
                </button>
                <button
                  onClick={() => {
                    onNavigate('home');
                    const el = document.getElementById('directory-results');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-5 py-2.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs sm:text-sm backdrop-blur-md transition-all cursor-pointer"
                >
                  Find Nearby
                </button>
                <button
                  onClick={() => setIsWriteReviewOpen(true)}
                  className="px-5 py-2.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs sm:text-sm backdrop-blur-md transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Star className="w-4 h-4 text-amber-300" />
                  <span>Write Review</span>
                </button>
                <button
                  onClick={() => setIsEditProfileOpen(true)}
                  className="px-5 py-2.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs sm:text-sm backdrop-blur-md transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Edit3 className="w-4 h-4 text-blue-200" />
                  <span>Edit Profile Details</span>
                </button>
              </div>
            </div>

            {/* Ambient Background Accents */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          </div>

          {/* 2. 8 KPI STAT CARDS (EXACT MATCH WITH WIREFRAME) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            
            {/* 1. Saved Places */}
            <div 
              onClick={() => setActiveTab('saved')}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-blue-400 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                <Bookmark className="w-4 h-4 text-purple-600" />
                <span>Saved Places</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-['Outfit'] group-hover:text-purple-600 transition-colors">
                {savedIds.length || 24}
              </div>
              <span className="text-[10px] text-slate-400 font-medium block mt-1">+3 added this week</span>
            </div>

            {/* 2. Inquiries */}
            <div 
              onClick={() => setActiveTab('inquiries')}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-blue-400 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>Inquiries</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-['Outfit'] group-hover:text-emerald-600 transition-colors">
                12
              </div>
              <span className="text-[10px] text-emerald-600 font-bold block mt-1">1 active reply today</span>
            </div>

            {/* 3. Reviews */}
            <div 
              onClick={() => setActiveTab('reviews')}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-blue-400 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                <Star className="w-4 h-4 text-amber-500" />
                <span>Reviews</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-['Outfit'] group-hover:text-amber-500 transition-colors">
                15
              </div>
              <span className="text-[10px] text-slate-400 font-medium block mt-1">4.8★ avg submitted</span>
            </div>

            {/* 4. Helpful Votes */}
            <div 
              onClick={() => setActiveTab('reviews')}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-rose-400 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                <Heart className="w-4 h-4 text-rose-500" />
                <span>Helpful Votes</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-['Outfit'] group-hover:text-rose-600 transition-colors">
                128
              </div>
              <span className="text-[10px] text-rose-600 font-bold block mt-1">Community appreciated</span>
            </div>

            {/* 5. Viewed Businesses */}
            <div 
              onClick={() => setActiveTab('saved')}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-blue-400 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                <Building2 className="w-4 h-4 text-blue-600" />
                <span>Viewed Businesses</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-['Outfit'] group-hover:text-blue-600 transition-colors">
                43
              </div>
              <span className="text-[10px] text-slate-400 font-medium block mt-1">Across 12 categories</span>
            </div>

            {/* 6. Cities Explored */}
            <div 
              onClick={() => setActiveTab('cities')}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-cyan-400 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                <MapPin className="w-4 h-4 text-cyan-600" />
                <span>Cities Explored</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-['Outfit'] group-hover:text-cyan-600 transition-colors">
                8
              </div>
              <span className="text-[10px] text-cyan-600 font-bold block mt-1">Biratnagar, KTM, PKR...</span>
            </div>

            {/* 7. Offers Available */}
            <div 
              onClick={() => setActiveTab('offers')}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-rose-400 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                <Gift className="w-4 h-4 text-rose-500" />
                <span>Offers Available</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-['Outfit'] group-hover:text-rose-600 transition-colors">
                12
              </div>
              <span className="text-[10px] text-emerald-600 font-bold block mt-1">Up to 25% festive deals</span>
            </div>

            {/* 8. Reputation Score */}
            <div 
              onClick={() => setActiveTab('achievements')}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-amber-400 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                <Award className="w-4 h-4 text-amber-500" />
                <span>Reputation Score</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-['Outfit'] text-amber-500 group-hover:scale-105 transition-transform origin-left">
                940
              </div>
              <span className="text-[10px] text-amber-600 font-bold block mt-1">Top 5% Reviewer 🥇</span>
            </div>

          </div>

          {/* 3. TWO-COLUMN: QUICK ACTIONS & RECENT ACTIVITY (EXACT MATCH WITH WIREFRAME) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            
            {/* Left: Quick Actions - 5 cols */}
            <div className="md:col-span-5 p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
              <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider font-['Outfit'] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>QUICK ACTIONS</span>
              </h3>

              <div className="space-y-2">
                <button
                  onClick={() => onNavigate('home')}
                  className="w-full p-3 rounded-2xl bg-slate-50 hover:bg-blue-50/80 text-slate-800 hover:text-blue-700 text-xs font-bold transition-all flex items-center gap-2.5 text-left border border-slate-100 cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Find Business</span>
                </button>

                <button
                  onClick={() => setIsWriteReviewOpen(true)}
                  className="w-full p-3 rounded-2xl bg-slate-50 hover:bg-blue-50/80 text-slate-800 hover:text-blue-700 text-xs font-bold transition-all flex items-center gap-2.5 text-left border border-slate-100 cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Write Review</span>
                </button>

                <button
                  onClick={() => {
                    onNavigate('home');
                    const el = document.getElementById('directory-results');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full p-3 rounded-2xl bg-slate-50 hover:bg-blue-50/80 text-slate-800 hover:text-blue-700 text-xs font-bold transition-all flex items-center gap-2.5 text-left border border-slate-100 cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span>Browse Categories</span>
                </button>

                <button
                  onClick={() => setActiveTab('saved')}
                  className="w-full p-3 rounded-2xl bg-slate-50 hover:bg-blue-50/80 text-slate-800 hover:text-blue-700 text-xs font-bold transition-all flex items-center gap-2.5 text-left border border-slate-100 cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>View Saved Places</span>
                </button>

                <button
                  onClick={() => onOpenEmergency()}
                  className="w-full p-3 rounded-2xl bg-slate-50 hover:bg-rose-50 text-slate-800 hover:text-rose-700 text-xs font-bold transition-all flex items-center gap-2.5 text-left border border-slate-100 cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>Contact Emergency Support</span>
                </button>
              </div>
            </div>

            {/* Right: Recent Activity Timeline - 7 cols */}
            <div className="md:col-span-7 p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
              <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider font-['Outfit'] flex items-center gap-2">
                <Clock className="w-4 h-4 text-purple-600" />
                <span>RECENT ACTIVITY</span>
              </h3>

              <div className="divide-y divide-slate-100">
                {[
                  { text: 'Saved: Everest Hospital', date: '2 hours ago', icon: Bookmark, color: 'text-purple-600 bg-purple-50' },
                  { text: 'Reviewed: Click Digitals (5.0★)', date: 'Yesterday', icon: Star, color: 'text-amber-500 bg-amber-50' },
                  { text: 'Inquiry Sent: ABC Academy', date: '18 Sep', icon: MessageSquare, color: 'text-emerald-600 bg-emerald-50' },
                  { text: 'Saved: Hotel Elite & Banquet', date: '16 Sep', icon: Bookmark, color: 'text-purple-600 bg-purple-50' },
                  { text: 'Review Received 12 Helpful Votes', date: '14 Sep', icon: Heart, color: 'text-rose-500 bg-rose-50' },
                ].map((act, i) => (
                  <div key={i} className="py-2.5 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <div className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${act.color}`}>
                        <act.icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-semibold text-slate-800">{act.text}</span>
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium">{act.date}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* 4. MY SAVED PLACES (EXACT MATCH WITH WIREFRAME) */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-extrabold text-base text-slate-900 font-['Outfit'] flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-purple-600" />
                <span>MY SAVED PLACES</span>
              </h3>
              <span className="text-xs text-slate-400 font-medium">
                {displaySavedListings.length} Saved Places
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {displaySavedListings.map((listing) => (
                <div key={listing.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={listing.images[0]}
                      alt={listing.name}
                      className="w-12 h-12 rounded-2xl object-cover shrink-0 border border-slate-100"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-slate-900 truncate">{listing.name}</h4>
                        <span className="text-xs font-bold text-amber-500 flex items-center gap-0.5">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span>{listing.rating.toFixed(1)}</span>
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
                        <span><MapPin className="w-3 h-3 inline text-red-500" /> {listing.area}, {listing.city}</span>
                        <span>•</span>
                        <span className="text-rose-500 font-semibold flex items-center gap-1">
                          <Heart className="w-3 h-3 fill-rose-500" /> Saved
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                    <button
                      onClick={() => onSelectListing(listing)}
                      className="px-3.5 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs cursor-pointer"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleShare(listing.name)}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer flex items-center gap-1"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share</span>
                    </button>
                    <button
                      onClick={(e) => {
                        onToggleSave(listing.id, e);
                        showToast(`Removed ${listing.name} from saved places.`);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5. MY INQUIRIES TABLE (EXACT MATCH WITH WIREFRAME) */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-extrabold text-base text-slate-900 font-['Outfit'] flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>MY INQUIRIES</span>
              </h3>
              <span className="text-xs text-slate-400 font-medium">Customer Consultation Logs</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                    <th className="py-2.5">Business</th>
                    <th className="py-2.5">Status</th>
                    <th className="py-2.5">Date</th>
                    <th className="py-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {inquiries.map((inq) => (
                    <tr key={inq.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3.5 font-bold text-slate-900">
                        {inq.businessName}
                        <span className="block text-[11px] text-slate-400 font-normal">{inq.subject}</span>
                      </td>
                      <td className="py-3.5">
                        <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] border ${inq.statusColor}`}>
                          {inq.status === 'Responded' && '🟢 '}
                          {inq.status === 'Pending' && '🟡 '}
                          {inq.status === 'Closed' && '✅ '}
                          {inq.status}
                        </span>
                      </td>
                      <td className="py-3.5 text-slate-500 font-medium">{inq.date}</td>
                      <td className="py-3.5 text-right">
                        <button
                          onClick={() => setSelectedInquiryThread(inq)}
                          className="px-3.5 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs cursor-pointer"
                        >
                          View Thread
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 6. MY REVIEWS (EXACT MATCH WITH WIREFRAME) */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-extrabold text-base text-slate-900 font-['Outfit'] flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-500" />
                <span>MY REVIEWS</span>
              </h3>
              <button
                onClick={() => setIsWriteReviewOpen(true)}
                className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
              >
                + Write Another Review
              </button>
            </div>

            <div className="space-y-4">
              {userReviews.map((rev) => (
                <div key={rev.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-0.5 text-amber-400">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                          ))}
                        </div>
                        <span className="font-bold text-sm text-slate-900">{rev.businessName}</span>
                      </div>
                      <span className="text-[11px] text-slate-400 block mt-0.5">{rev.city} • {rev.date}</span>
                    </div>

                    <span className="text-xs font-bold text-rose-600 flex items-center gap-1 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-100">
                      <ThumbsUp className="w-3 h-3" />
                      <span>{rev.likes} Likes</span>
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    "{rev.comment}"
                  </p>

                  <div className="pt-2 flex items-center gap-3 text-xs">
                    <button
                      onClick={() => showToast('Review updated!')}
                      className="text-slate-500 hover:text-blue-600 font-bold cursor-pointer"
                    >
                      [Edit]
                    </button>
                    <button
                      onClick={() => handleShare(rev.businessName)}
                      className="text-slate-500 hover:text-blue-600 font-bold cursor-pointer"
                    >
                      [Share]
                    </button>
                    <button
                      onClick={() => {
                        setUserReviews(userReviews.filter(r => r.id !== rev.id));
                        showToast('Review deleted.');
                      }}
                      className="text-slate-500 hover:text-rose-600 font-bold cursor-pointer"
                    >
                      [Delete]
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 7. TWO-COLUMN DISCOVERY: RECOMMENDED & TRENDING (EXACT MATCH WITH WIREFRAME) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            
            {/* Recommended For You */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
              <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider font-['Outfit'] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>RECOMMENDED FOR YOU</span>
              </h3>
              <div className="space-y-2">
                {[
                  { title: 'Top IT Companies in Eastern Nepal', desc: 'Software studios & SEO houses in Biratnagar' },
                  { title: 'Popular Cafes & Rooftops', desc: 'Newari kitchens and cozy lounges' },
                  { title: 'Best Hospitals & Diagnostic Centers', desc: '24/7 ICU & trauma units' },
                  { title: 'Hotels Near You', desc: 'Boutique stays & executive conference suites' },
                ].map((item, i) => (
                  <div
                    key={i}
                    onClick={() => onNavigate('home')}
                    className="p-3 rounded-2xl bg-slate-50 hover:bg-blue-50/70 border border-slate-100 flex items-center justify-between transition-colors cursor-pointer group"
                  >
                    <div>
                      <span className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </span>
                      <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                ))}
              </div>
            </div>

            {/* Trending In Your City */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
              <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider font-['Outfit'] flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-500" />
                <span>TRENDING IN YOUR CITY (BIRATNAGAR)</span>
              </h3>
              <div className="space-y-2">
                {[
                  { badge: '🔥', title: 'Most Viewed This Week', desc: 'Birat Medical College & Clicks Digital Media' },
                  { badge: '⭐', title: 'Highest Rated Businesses', desc: '4.8★+ verified establishments with 100+ reviews' },
                  { badge: '🏆', title: 'New Verified Businesses', desc: 'Recently audited PAN & registration profiles' },
                  { badge: '📈', title: 'Fast Growing Listings', desc: '+150% inquiries surge this month' },
                ].map((item, i) => (
                  <div
                    key={i}
                    onClick={() => onNavigate('home')}
                    className="p-3 rounded-2xl bg-slate-50 hover:bg-blue-50/70 border border-slate-100 flex items-center justify-between transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-base">{item.badge}</span>
                      <div>
                        <span className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                          {item.title}
                        </span>
                        <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* 8. ACHIEVEMENTS & BADGES (EXACT MATCH WITH WIREFRAME) */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-extrabold text-base text-slate-900 font-['Outfit'] flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                <span>ACHIEVEMENTS & BADGES</span>
              </h3>
              <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                4/4 Badges Unlocked
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-1">
                <span className="text-2xl block">🥉</span>
                <span className="font-bold text-slate-900 block text-xs">Explorer Badge</span>
                <span className="text-[10px] text-slate-400 block">Explored 8+ Nepal cities</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-1">
                <span className="text-2xl block">🥈</span>
                <span className="font-bold text-slate-900 block text-xs">Verified Reviewer</span>
                <span className="text-[10px] text-slate-400 block">15+ published reviews</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-1">
                <span className="text-2xl block">🥇</span>
                <span className="font-bold text-slate-900 block text-xs">Helpful Contributor</span>
                <span className="text-[10px] text-slate-400 block">128 community likes</span>
              </div>
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center space-y-1">
                <span className="text-2xl block">⭐</span>
                <span className="font-bold text-amber-900 block text-xs">Top 5% Reviewer</span>
                <span className="text-[10px] text-amber-700 font-bold block">Elite Community Status</span>
              </div>
            </div>
          </div>

          {/* 9. NOTIFICATIONS FEED (EXACT MATCH WITH WIREFRAME) */}
          <div id="notifications-feed-card" className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-extrabold text-base text-slate-900 font-['Outfit'] flex items-center gap-2">
                <Bell className="w-4 h-4 text-amber-500" />
                <span>NOTIFICATIONS</span>
              </h3>
              <button
                onClick={() => {
                  setNotifications(notifications.map(n => ({ ...n, read: true })));
                  showToast('All notifications marked as read.');
                }}
                className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
              >
                Mark all as read
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {notifications.map((n) => (
                <div key={n.id} className="py-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="text-amber-500 font-bold text-sm">🔔</span>
                    <span className={`font-semibold ${n.read ? 'text-slate-600' : 'text-slate-900 font-bold'}`}>
                      {n.title}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400">{n.time}</span>
                </div>
              ))}
            </div>
          </div>
            </>
          )}

        </main>
      </div>

      {/* WRITE REVIEW MODAL */}
      {isWriteReviewOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-900 font-['Outfit'] flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-500" />
                <span>Write Community Review</span>
              </h3>
              <button onClick={() => setIsWriteReviewOpen(false)} className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateReview} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Select Business</label>
                <select
                  value={reviewBusinessName}
                  onChange={(e) => setReviewBusinessName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold"
                >
                  {listings.map((l) => (
                    <option key={l.id} value={l.name}>
                      {l.name} ({l.city})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setReviewRating(star)}
                      className="p-1 cursor-pointer"
                    >
                      <Star className={`w-6 h-6 ${star <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                    </button>
                  ))}
                  <span className="text-xs font-bold text-slate-700 ml-2">{reviewRating}.0 Stars</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Honest Review</label>
                <textarea
                  rows={4}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share details of your experience, staff service, pricing, and quality..."
                  className="w-full p-3.5 rounded-xl border border-slate-200 text-xs focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsWriteReviewOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm cursor-pointer"
                >
                  Submit Verified Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW INQUIRY THREAD MODAL */}
      {selectedInquiryThread && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-base text-slate-900 font-['Outfit']">
                  Inquiry: {selectedInquiryThread.businessName}
                </h3>
                <span className="text-xs text-slate-400">{selectedInquiryThread.subject}</span>
              </div>
              <button onClick={() => setSelectedInquiryThread(null)} className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 max-h-60 overflow-y-auto p-2 bg-slate-50 rounded-2xl">
              {selectedInquiryThread.thread.map((msg: any, i: number) => (
                <div key={i} className={`p-3 rounded-xl text-xs ${msg.sender === 'You' ? 'bg-blue-600 text-white ml-6' : 'bg-white text-slate-800 border border-slate-200 mr-6'}`}>
                  <div className="flex justify-between font-bold text-[10px] opacity-80 mb-1">
                    <span>{msg.sender}</span>
                    <span>{msg.time}</span>
                  </div>
                  <p>{msg.text}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center justify-end">
              <button
                onClick={() => setSelectedInquiryThread(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs cursor-pointer"
              >
                Close Thread
              </button>
            </div>
          </div>
        </div>
      )}

      {/* USER PROFILE & DETAILS EDITING MODAL */}
      <UserProfileModal
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
        profile={userProfile}
        onSave={handleSaveProfile}
      />

    </div>
  );
};
