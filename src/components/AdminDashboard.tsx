import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { 
  LayoutGrid, 
  Users, 
  Calendar, 
  Clock, 
  FileText, 
  Briefcase, 
  CheckSquare, 
  UserCheck, 
  LogOut, 
  Search, 
  Sun, 
  Bell, 
  RefreshCw, 
  Download, 
  Plus, 
  Check, 
  ArrowRight, 
  ShieldCheck, 
  Building2, 
  Star, 
  MapPin, 
  Eye, 
  Trash2, 
  AlertTriangle,
  Send,
  X,
  FileCheck,
  CheckCircle2,
  ChevronDown,
  BarChart3,
  TrendingUp,
  CreditCard,
  MessageCircle,
  Phone,
  Mail,
  Navigation,
  Globe,
  Sparkles,
  Lock,
  Sliders,
  Settings,
  HelpCircle,
  Megaphone,
  Palette,
  Compass,
  ArrowUpRight,
  ShieldAlert,
  Edit,
  BadgeDollarSign,
  Activity,
  Layers,
  CheckCheck,
  Filter,
  DollarSign,
  User,
  ExternalLink,
  Key,
  Menu,
  ArrowLeft,
  Edit3
} from 'lucide-react';
import { BusinessListing, BusinessClaimRequest, Review, AuthUser } from '../types/directory';
import { CITIES, CATEGORIES, CategoryItem } from '../data/mockData';
import { 
  ADMIN_KPIS, 
  NEPAL_PROVINCES_DATA, 
  SEARCH_ANALYTICS_DATA, 
  NO_RESULTS_SEARCHES, 
  LEADS_DATA, 
  MOCK_TICKETS, 
  MOCK_AUDIT_LOGS, 
  MOCK_ADVERTISEMENTS,
  SupportTicket,
  AuditLogItem,
  AdvertisementCampaign,
  ProvinceStat
} from '../data/adminMockData';
import { AdminListingModal } from './AdminListingModal';
import { AdminUserModal, AdminUser, UserRole, UserStatus, ALL_PERMISSIONS, ROLE_DEFAULT_PERMISSIONS } from './AdminUserModal';
import { RolePermissionMatrix } from './RolePermissionMatrix';
import { CategoryModal } from './CategoryModal';
import { ProvinceCardModal } from './ProvinceCardModal';
import { AdminProfileModal } from './AdminProfileModal';

interface AdminDashboardProps {
  listings: BusinessListing[];
  onUpdateListings: React.Dispatch<React.SetStateAction<BusinessListing[]>>;
  onOpenAddBusiness: () => void;
  onSelectListing: (listing: BusinessListing) => void;
  onNavigate: (view: string) => void;
  currentUser?: AuthUser | null;
  onUpdateCurrentUser?: (user: AuthUser) => void;
  onLogout?: () => void;
  categories?: CategoryItem[];
  onUpdateCategories?: React.Dispatch<React.SetStateAction<CategoryItem[]>>;
  provinces?: ProvinceStat[];
  onUpdateProvinces?: React.Dispatch<React.SetStateAction<ProvinceStat[]>>;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  listings,
  onUpdateListings,
  onOpenAddBusiness,
  onSelectListing,
  onNavigate,
  currentUser,
  onUpdateCurrentUser,
  onLogout,
  categories,
  onUpdateCategories,
  provinces,
  onUpdateProvinces,
}) => {
  const activeUserName = currentUser?.name || currentUser?.username || (currentUser?.email ? currentUser.email.split('@')[0] : 'pearl2058');
  const activeUserEmail = currentUser?.email || 'pearl2058@gmail.com';
  const activeUserRole = currentUser?.role || 'Super Admin';

  // 30-day analytics data for Recharts (Business inquiries & User growth)
  const thirtyDaysData = useMemo(() => {
    const data = [];
    const today = new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      
      const inquiries = Math.floor(28 + Math.sin(i * 0.4) * 16 + Math.random() * 22);
      const users = Math.floor(12 + Math.cos(i * 0.3) * 9 + Math.random() * 14 + (29 - i) * 0.6);
      const activeVisitorsCount = Math.floor(130 + Math.sin(i * 0.5) * 45 + Math.random() * 35);

      data.push({
        date: dateStr,
        inquiries,
        users,
        visitors: activeVisitorsCount,
      });
    }
    return data;
  }, []);

  // Navigation Module State
  const [activeModule, setActiveModule] = useState<
    | 'dashboard'
    | 'businesses'
    | 'users'
    | 'admin-roles'
    | 'reviews'
    | 'analytics'
    | 'revenue'
    | 'leads'
    | 'newsletter'
    | 'geo'
    | 'categories'
    | 'blog'
    | 'builder'
    | 'ads'
    | 'seo'
    | 'tickets'
    | 'audit'
    | 'settings'
  >('dashboard');

  const [searchQuery, setSearchQuery] = useState('');
  const [lastUpdated, setLastUpdated] = useState('23:31');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [liveVisitors, setLiveVisitors] = useState(142);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const notificationsRef = useRef<HTMLDivElement>(null);

  // In-App Deletion Confirm Modal State (Never use window.confirm which is blocked in iframes)
  const [deleteTarget, setDeleteTarget] = useState<{
    type: 'listing' | 'user';
    id: string;
    name: string;
  } | null>(null);

  // New Creation Highlight & Mobile Drawer States
  const [newUserInitialRole, setNewUserInitialRole] = useState<UserRole>('user');
  const [highlightedListingId, setHighlightedListingId] = useState<string | null>(null);
  const [highlightedUserId, setHighlightedUserId] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAdminProfileModalOpen, setIsAdminProfileModalOpen] = useState(false);
  const [userModuleSubTab, setUserModuleSubTab] = useState<'users' | 'roles'>('users');

  // -------------------------------------------------------------
  // LISTING CRUD MODAL STATE
  // -------------------------------------------------------------
  const [isListingModalOpen, setIsListingModalOpen] = useState(false);
  const [listingToEdit, setListingToEdit] = useState<BusinessListing | null>(null);
  const [businessFilterTab, setBusinessFilterTab] = useState<'all' | 'pending' | 'verified' | 'premium'>('all');
  const [businessCategoryFilter, setBusinessCategoryFilter] = useState('All');

  // -------------------------------------------------------------
  // USER CRUD MODAL & USERS STATE
  // -------------------------------------------------------------
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState<AdminUser | null>(null);
  const [userRoleFilter, setUserRoleFilter] = useState<UserRole | 'all'>('all');
  const [userStatusFilter, setUserStatusFilter] = useState<UserStatus | 'all'>('all');
  const [userSearchQuery, setUserSearchQuery] = useState('');

  // -------------------------------------------------------------
  // AUDIT LOGS (Backend-Connected)
  // -------------------------------------------------------------
// Audit logs logic already handled at the top level state declaration

  const logAuditAction = async (action: string, details: string) => {
    try {
      await fetch('/api/audit-logs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          action, 
          details, 
          adminId: currentUser?.id || 'admin', 
          adminName: currentUser?.name || 'Admin' 
        }),
      });
      // Refresh logs
      const response = await fetch('/api/audit-logs');
      const data = await response.json();
      if (data.success) setAuditLogs(data.logs);
    } catch (err) {
      console.error('Failed to log audit action:', err);
    }
  };

  const [users, setUsers] = useState<AdminUser[]>(() => {
    try {
      const saved = localStorage.getItem('clickslibrary_admin_users');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [
      {
        id: 'usr-superadmin',
        name: 'oops1am_devil (System Admin)',
        email: 'pearl2058@gmail.com',
        phone: '+977 9801234567',
        city: 'Biratnagar',
        role: 'superadmin',
        status: 'active',
        joinedDate: 'Bhadra 2081',
        permissions: ALL_PERMISSIONS.map((p) => p.id),
        lastLogin: 'Active Now',
        activityCount: 248,
      },
      {
        id: 'usr-owner-1',
        name: 'Dr. Hemant K. Shrestha',
        email: 'registrar@biratmedicalcollege.com.np',
        phone: '+977 9852021182',
        city: 'Biratnagar',
        role: 'business_owner',
        status: 'active',
        joinedDate: 'Asoj 2081',
        businessesOwned: ['Birat Medical College Teaching Hospital'],
        permissions: ['listings:create', 'listings:update'],
        lastLogin: '2 hours ago',
        activityCount: 42,
      },
      {
        id: 'usr-owner-2',
        name: 'Roshan Adhikari',
        email: 'contact@clickdigitals.com.np',
        phone: '+977 9802773344',
        city: 'Biratnagar',
        role: 'business_owner',
        status: 'active',
        joinedDate: 'Bhadra 2081',
        businessesOwned: ['Clicks Digital Media'],
        permissions: ['listings:create', 'listings:update'],
        lastLogin: '18 mins ago',
        activityCount: 95,
      },
      {
        id: 'usr-owner-3',
        name: 'Sanjay Agarwal',
        email: 'gm@bighotel.com.np',
        phone: '+977 9802764646',
        city: 'Biratnagar',
        role: 'business_owner',
        status: 'active',
        joinedDate: 'Asoj 2081',
        businessesOwned: ['Big Hotel & Conference Center'],
        permissions: ['listings:create', 'listings:update'],
        lastLogin: 'Yesterday',
        activityCount: 28,
      },
      {
        id: 'usr-admin-1',
        name: 'Alex Shrestha',
        email: 'alex.admin@clickslibrary.np',
        phone: '+977 9842012345',
        city: 'Biratnagar',
        role: 'admin',
        status: 'active',
        joinedDate: 'Shrawan 2081',
        permissions: ROLE_DEFAULT_PERMISSIONS.admin,
        lastLogin: '5 mins ago',
        activityCount: 164,
      },
      {
        id: 'usr-mod-1',
        name: 'Sunita Basnet',
        email: 'sunita.mod@clickslibrary.np',
        phone: '+977 9811223344',
        city: 'Dharan',
        role: 'moderator',
        status: 'active',
        joinedDate: 'Asoj 2081',
        permissions: ROLE_DEFAULT_PERMISSIONS.moderator,
        lastLogin: '45 mins ago',
        activityCount: 78,
      },
      {
        id: 'usr-resident-1',
        name: 'Pooja Karki',
        email: 'pooja.karki@gmail.com',
        phone: '+977 9866554433',
        city: 'Kathmandu',
        role: 'user',
        status: 'active',
        joinedDate: 'Kartik 2081',
        permissions: [],
        lastLogin: '3 hours ago',
        activityCount: 12,
      },
      {
        id: 'usr-resident-2',
        name: 'Nabin Acharya',
        email: 'nabin.seo@gmail.com',
        phone: '+977 9844332211',
        city: 'Pokhara',
        role: 'user',
        status: 'active',
        joinedDate: 'Bhadra 2081',
        permissions: [],
        lastLogin: '1 day ago',
        activityCount: 19,
      },
      {
        id: 'usr-spammer',
        name: 'Spam Bot Agent',
        email: 'bot99@autoproxy.com',
        phone: '+1 555-0192',
        city: 'Unknown IP',
        role: 'user',
        status: 'banned',
        joinedDate: 'Yesterday',
        permissions: [],
        lastLogin: 'Banned',
        activityCount: 0,
      },
    ];
  });

  // Tickets & Security State
  const [tickets, setTickets] = useState<SupportTicket[]>(MOCK_TICKETS);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>(MOCK_AUDIT_LOGS);
  const [adsCampaigns, setAdsCampaigns] = useState<AdvertisementCampaign[]>(MOCK_ADVERTISEMENTS);

  // Homepage Builder Sections State
  const [homepageSections, setHomepageSections] = useState([
    { id: 'sec-hero', name: 'Hero Section (Headline, Search Pill, Gradient)', enabled: true },
    { id: 'sec-trending', name: 'Popular Now & Live Activity Ticker', enabled: true },
    { id: 'sec-categories', name: 'Browse Every Category (12 Sectors Grid)', enabled: true },
    { id: 'sec-directory', name: 'Directory Search Filter & Business Cards', enabled: true },
    { id: 'sec-emergency', name: '24/7 Emergency Services Quick Access', enabled: true },
    { id: 'sec-faq', name: 'Directory FAQ & Verification Knowledgebase', enabled: true },
    { id: 'sec-footer', name: 'Footer with Koshi, Bagmati & City Links', enabled: true },
  ]);

  // Categories & Provinces State
  const [localCategories, setLocalCategories] = useState<CategoryItem[]>(CATEGORIES);
  const allCategories = categories && categories.length > 0 ? categories : localCategories;
  const setAllCategories = onUpdateCategories || setLocalCategories;

  const [localProvinces, setLocalProvinces] = useState<ProvinceStat[]>(NEPAL_PROVINCES_DATA);
  const allProvinces = provinces && provinces.length > 0 ? provinces : localProvinces;
  const setAllProvinces = onUpdateProvinces || setLocalProvinces;

  // Category Modal State in Admin
  const [isAdminCategoryModalOpen, setIsAdminCategoryModalOpen] = useState(false);
  const [categoryToEditInAdmin, setCategoryToEditInAdmin] = useState<CategoryItem | null>(null);

  // Province Modal State in Admin
  const [isAdminProvinceModalOpen, setIsAdminProvinceModalOpen] = useState(false);
  const [provinceToEditInAdmin, setProvinceToEditInAdmin] = useState<ProvinceStat | null>(null);

  // Real-time Newsletter Subscribers state
  const [subscribers, setSubscribers] = useState<any[]>([]);
  const [subscriberFilter, setSubscriberFilter] = useState('all');
  const [subscriberSearch, setSubscriberSearch] = useState('');
  const [isLoadingSubscribers, setIsLoadingSubscribers] = useState(false);

  const fetchSubscribers = async () => {
    setIsLoadingSubscribers(true);
    try {
      const res = await fetch('/api/newsletter/subscribers');
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.subscribers)) {
          setSubscribers(data.subscribers);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingSubscribers(false);
    }
  };

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const handleDeleteSubscriber = async (email: string) => {
    if (!window.confirm(`Are you sure you want to remove ${email} from the subscriber list?`)) return;
    try {
      const res = await fetch(`/api/newsletter/subscribers/${encodeURIComponent(email)}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setSubscribers((prev) => prev.filter((s) => s.email !== email));
        showToast(`Removed subscriber ${email}`);
      }
    } catch (err) {
      showToast('Failed to delete subscriber');
    }
  };

  const handleExportSubscribersJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(subscribers, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute('href', dataStr);
    dlAnchorElem.setAttribute('download', `clickslibrary_subscribers_${new Date().toISOString().split('T')[0]}.json`);
    dlAnchorElem.click();
    showToast('Exported subscribers JSON');
  };

  const handleExportSubscribersCsv = () => {
    const headers = ['Email', 'Categories', 'Province', 'SubscribedAt', 'Status'];
    const rows = subscribers.map((s) => [
      s.email,
      (s.categories || []).join('; '),
      s.province || 'All Nepal',
      s.subscribedAt || '',
      s.status || 'active',
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.map((f) => `"${f}"`).join(','))].join('\n');
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute('href', encodeURI(csvContent));
    dlAnchorElem.setAttribute('download', `clickslibrary_subscribers_${new Date().toISOString().split('T')[0]}.csv`);
    dlAnchorElem.click();
    showToast('Exported subscribers CSV');
  };

  // Helper to dynamically calculate category listing count
  const getListingCountForCat = (cat: CategoryItem) => {
    const catId = (cat.id || '').toLowerCase();
    const catName = (cat.name || '').toLowerCase();
    return listings.filter((l) => {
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
    }).length;
  };

  // Helper to dynamically calculate province metrics
  const calculatedProvincesInAdmin = allProvinces.map((p) => {
    const matchedListings = listings.filter((l) => {
      const pName = (p.name || '').toLowerCase();
      const lProvince = (l.province || '').toLowerCase();
      if (lProvince && (lProvince.includes(pName) || pName.includes(lProvince))) return true;
      const pCity = (p.topCity || '').toLowerCase();
      const lCity = (l.city || '').toLowerCase();
      if (lCity && pCity.includes(lCity)) return true;
      return false;
    });

    const currentBusinesses = (p.baseBusinesses ?? p.businesses ?? 0) + matchedListings.length;
    
    const listingRevenue = matchedListings.reduce((sum, item) => {
      let fee = 2500;
      if (item.isFeatured) fee += 12000;
      if (item.isVerified) fee += 5000;
      return sum + fee;
    }, 0);

    const dynamicRevenue = (p.baseRevenueNPR ?? p.revenueNPR ?? 0) + listingRevenue;

    return {
      ...p,
      currentBusinesses,
      dynamicRevenue,
      matchedListingsCount: matchedListings.length,
    };
  });

  const totalAdminBusinessesAcrossAll = calculatedProvincesInAdmin.reduce((sum, p) => sum + p.currentBusinesses, 0);

  // SEO Control State
  const [seoConfig, setSeoConfig] = useState({
    siteTitle: "Clicks Library - Nepal's Premier Business & Services Directory",
    metaDesc: "Explore verified businesses, healthcare facilities, IT companies, colleges, hotels, and emergency hubs across Nepal.",
    canonicalUrl: "https://clickslibrary.com.np",
    enableAutoSitemap: true,
  });

  // Simulated Claim Requests
  const [claimRequests, setClaimRequests] = useState<BusinessClaimRequest[]>([
    {
      id: 'claim-1',
      businessId: 'birat-medical-college-biratnagar',
      businessName: 'Birat Medical College & Teaching Hospital (BMCTH)',
      applicantName: 'Dr. Hemant K. Shrestha',
      applicantEmail: 'registrar@biratmedicalcollege.com.np',
      applicantPhone: '+977-9852021182',
      panOrRegistrationDoc: 'PAN: 601928374 (Ministry of Health Reg. #4412)',
      role: 'Hospital Registrar & Medical Director',
      date: '2026-09-26',
      status: 'pending',
    },
    {
      id: 'claim-2',
      businessId: 'clicks-digital-agency-biratnagar',
      businessName: 'Clicks Digital Media & IT Solutions',
      applicantName: 'Roshan Adhikari',
      applicantEmail: 'contact@clickdigitals.com.np',
      applicantPhone: '+977-9802773344',
      panOrRegistrationDoc: 'Company Reg: 219804/075/076 • PAN: 608823194',
      role: 'Managing Director & Lead Strategist',
      date: '2026-09-25',
      status: 'approved',
    },
    {
      id: 'claim-3',
      businessId: 'big-hotel-conference-biratnagar',
      businessName: 'Big Hotel & Conference Center',
      applicantName: 'Sanjay Agarwal',
      applicantEmail: 'gm@bighotel.com.np',
      applicantPhone: '+977-9802764646',
      panOrRegistrationDoc: 'HAN Membership: HAN-BRT-019 • PAN: 604123985',
      role: 'General Manager',
      date: '2026-09-24',
      status: 'pending',
    },
  ]);

  // Notifications State for Header Popover
  const [adminNotifications, setAdminNotifications] = useState([
    { id: 'an-1', title: 'New Business Verification Requested', desc: 'Birat Health Diagnostic submitted PAN document.', time: '12m ago', read: false, type: 'approval' },
    { id: 'an-2', title: 'Suspicious Review Spike Detected', desc: 'AI flagged 2 reviews on Nobel Hospital.', time: '1h ago', read: false, type: 'review' },
    { id: 'an-3', title: 'New User Registered: Priya Sharma', desc: 'Resident user registered in Kathmandu.', time: '3h ago', read: true, type: 'user' },
    { id: 'an-4', title: 'Payment Confirmed: NPR 15,000 via eSewa', desc: 'Featured listing slot booked for 30 days.', time: '5h ago', read: true, type: 'revenue' },
  ]);

  const unreadNotifCount = adminNotifications.filter((n) => !n.read).length;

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

  // Fluctuate live visitors slightly for realistic feel
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveVisitors((prev) => Math.floor(138 + Math.random() * 12));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      const now = new Date();
      setLastUpdated(`${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`);
      showToast('Central command synchronized with real-time directory nodes.');
    }, 600);
  };

  // -------------------------------------------------------------
  // LISTING CRUD HANDLERS
  // -------------------------------------------------------------
  const handleOpenAddListing = () => {
    setListingToEdit(null);
    setIsListingModalOpen(true);
  };

  const handleOpenEditListing = (listing: BusinessListing) => {
    setListingToEdit(listing);
    setIsListingModalOpen(true);
  };

  const handleSaveListing = (listingData: Partial<BusinessListing>, isEditing: boolean) => {
    if (isEditing && listingData.id) {
      onUpdateListings((prev) =>
        prev.map((l) => (l.id === listingData.id ? ({ ...l, ...listingData } as BusinessListing) : l))
      );
      setHighlightedListingId(listingData.id);
      setTimeout(() => setHighlightedListingId(null), 6000);
      showToast(`Updated "${listingData.name}" successfully!`);
    } else {
      const newListingId = `listing-${Date.now()}`;
      const newListing: BusinessListing = {
        id: newListingId,
        name: listingData.name || 'New Business Listing',
        nepaliName: listingData.nepaliName,
        tagline: listingData.tagline || 'Verified Nepal Commercial Listing',
        category: listingData.category || 'healthcare',
        subcategory: listingData.subcategory || 'Commercial Services',
        city: listingData.city || 'Biratnagar',
        area: listingData.area || 'Traffic Chowk',
        address: listingData.address || 'Main Road',
        phone: listingData.phone || listingData.mobile || '+977 21 523456',
        mobile: listingData.mobile || listingData.phone || '+977 9801234567',
        whatsapp: listingData.whatsapp || listingData.mobile || '+977 9801234567',
        email: listingData.email || 'info@business.com.np',
        website: listingData.website || 'https://clickslibrary.np',
        rating: 5.0,
        reviewCount: 1,
        isVerified: Boolean(listingData.isVerified),
        isFeatured: Boolean(listingData.isFeatured),
        priceRange: listingData.priceRange || 'रूरू',
        openingHours: listingData.openingHours || {
          open: '09:00',
          close: '19:00',
          days: 'Sunday - Friday',
        },
        amenities: listingData.amenities || ['Parking Available', 'Customer Support'],
        description: listingData.description || 'Verified Nepal establishment providing high-quality services.',
        services: listingData.services || ['Consultation', 'Standard Services'],
        establishedYear: 2024,
        images: listingData.images && listingData.images.length > 0
          ? listingData.images
          : ['https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop'],
        reviews: [],
        clicks: 0,
        inquiries: 0,
      };
      onUpdateListings((prev) => [newListing, ...prev]);
      
      // Auto-navigate to Business Listings view, reset search/filters so new listing is visible at top!
      setActiveModule('businesses');
      setSearchQuery('');
      setBusinessFilterTab('all');
      setBusinessCategoryFilter('All');
      setHighlightedListingId(newListingId);
      setTimeout(() => setHighlightedListingId(null), 8000);
      showToast(`Published "${newListing.name}" to directory!`);
    }
  };

  const handleDeleteListing = (id: string, name: string) => {
    // Open in-app confirmation modal (reliable in iframes)
    setDeleteTarget({ type: 'listing', id, name });
  };

  const handleToggleVerified = async (id: string) => {
    const listing = listings.find((l) => l.id === id);
    if (!listing) return;

    onUpdateListings((prev) =>
      prev.map((l) => {
        if (l.id === id) {
          const next = !l.isVerified;
          return { ...l, isVerified: next };
        }
        return l;
      })
    );
    showToast(`${listing.name} is now ${!listing.isVerified ? 'Verified' : 'Unverified'}.`);
    await logAuditAction('Listing Verification Toggled', `Toggled verification for ${listing.name} to ${!listing.isVerified}`);
  };

  const handleToggleFeatured = (id: string) => {
    onUpdateListings((prev) =>
      prev.map((l) => {
        if (l.id === id) {
          const next = !l.isFeatured;
          showToast(`${l.name} is now ${next ? 'Featured Boosted' : 'Standard'}.`);
          return { ...l, isFeatured: next };
        }
        return l;
      })
    );
  };

  const handleApproveClaim = async (claimId: string) => {
    try {
      const response = await fetch(`/api/claims/${claimId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'approved' }),
      });
      const data = await response.json();
      if (data.success) {
        setClaimRequests((prev) => prev.map((c) => (c.id === claimId ? { ...c, status: 'approved' } : c)));
        const claim = claimRequests.find((c) => c.id === claimId);
        if (claim) {
          onUpdateListings((prev) =>
            prev.map((l) => (l.id === claim.businessId ? { ...l, isVerified: true } : l))
          );
        }
        showToast(`Approved claim verification for ${data.claim.listingName}.`);
        await logAuditAction('Claim Approved', `Approved claim ${claimId} for ${data.claim.listingName}`);
      } else {
        showToast(`Error: ${data.error}`);
      }
    } catch (err) {
      console.error('Failed to approve claim:', err);
      showToast('Failed to approve claim.');
    }
  };

  const handleRejectClaim = async (claimId: string) => {
    try {
      const response = await fetch(`/api/claims/${claimId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'rejected' }),
      });
      const data = await response.json();
      if (data.success) {
        setClaimRequests((prev) => prev.map((c) => (c.id === claimId ? { ...c, status: 'rejected' } : c)));
        showToast(`Rejected claim verification for ${data.claim.listingName}.`);
        await logAuditAction('Claim Rejected', `Rejected claim ${claimId} for ${data.claim.listingName}`);
      } else {
        showToast(`Error: ${data.error}`);
      }
    } catch (err) {
      console.error('Failed to reject claim:', err);
      showToast('Failed to reject claim.');
    }
  };

  // -------------------------------------------------------------
  // USER CRUD HANDLERS
  // -------------------------------------------------------------
  const handleOpenAddUser = (initialRole: UserRole = 'user') => {
    setUserToEdit(null);
    setNewUserInitialRole(initialRole);
    setIsUserModalOpen(true);
  };

  const handleOpenEditUser = (user: AdminUser) => {
    setUserToEdit(user);
    setIsUserModalOpen(true);
  };

  const handleSaveUser = (userData: AdminUser, isEditing: boolean) => {
    let nextUsers: AdminUser[];
    if (isEditing) {
      nextUsers = users.map((u) => (u.id === userData.id ? userData : u));
      setHighlightedUserId(userData.id);
      setTimeout(() => setHighlightedUserId(null), 6000);
      showToast(`Updated user account for "${userData.name}".`);
    } else {
      nextUsers = [userData, ...users];
      // Auto-navigate to Users view, reset search/filters so new user is visible at top!
      setActiveModule('users');
      setUserSearchQuery('');
      setUserRoleFilter('all');
      setUserStatusFilter('all');
      setHighlightedUserId(userData.id);
      setTimeout(() => setHighlightedUserId(null), 8000);
      showToast(`Created new user account for "${userData.name}".`);
    }
    setUsers(nextUsers);
    try {
      localStorage.setItem('clickslibrary_admin_users', JSON.stringify(nextUsers));
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteUser = (id: string, name: string) => {
    // Open in-app confirmation modal (reliable in iframes)
    setDeleteTarget({ type: 'user', id, name });
  };

  const confirmDeleteTarget = () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === 'listing') {
      onUpdateListings((prev) => prev.filter((l) => l.id !== deleteTarget.id));
      showToast(`Permanently deleted "${deleteTarget.name}" from Clicks Library.`);
    } else if (deleteTarget.type === 'user') {
      const nextUsers = users.filter((u) => u.id !== deleteTarget.id);
      setUsers(nextUsers);
      try {
        localStorage.setItem('clickslibrary_admin_users', JSON.stringify(nextUsers));
      } catch (e) {
        console.error(e);
      }
      showToast(`Deleted user account "${deleteTarget.name}".`);
    }
    setDeleteTarget(null);
  };

  const handleToggleUserStatus = (id: string) => {
    const nextUsers = users.map((u) => {
      if (u.id === id) {
        const nextStatus = u.status === 'active' ? 'suspended' : 'active';
        showToast(`User ${u.name} is now ${nextStatus.toUpperCase()}`);
        return { ...u, status: nextStatus as UserStatus };
      }
      return u;
    });
    setUsers(nextUsers);
    try {
      localStorage.setItem('clickslibrary_admin_users', JSON.stringify(nextUsers));
    } catch (e) {
      console.error(e);
    }
  };

  // Export Ecosystem Data
  const handleExportData = () => {
    const exportData = {
      exportedAt: new Date().toISOString(),
      platform: 'Clicks Library Super Admin Command Center',
      version: '3.4.0-Production',
      listingsCount: listings.length,
      usersCount: users.length,
      listings,
      users,
      tickets,
      auditLogs,
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `clickslibrary_ecosystem_backup_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Complete ecosystem data exported successfully.');
  };

  // Filtered Listings for Management
  const filteredListings = useMemo(() => {
    return listings.filter((l) => {
      const q = searchQuery.toLowerCase();
      const matchQuery = (
        l.name.toLowerCase().includes(q) ||
        l.city.toLowerCase().includes(q) ||
        l.category.toLowerCase().includes(q) ||
        (l.subcategory && l.subcategory.toLowerCase().includes(q))
      );

      if (!matchQuery) return false;
      if (businessFilterTab === 'pending') return !l.isVerified;
      if (businessFilterTab === 'verified') return l.isVerified;
      if (businessFilterTab === 'premium') return l.isFeatured;
      if (businessCategoryFilter !== 'All') {
        const catObj = CATEGORIES.find(
          (c) => c.id === businessCategoryFilter || c.name === businessCategoryFilter
        );
        const matchesCat =
          l.category === businessCategoryFilter ||
          (catObj && (l.category === catObj.id || l.category === catObj.name));
        if (!matchesCat) return false;
      }
      return true;
    });
  }, [listings, searchQuery, businessFilterTab, businessCategoryFilter]);

  const getCategoryBadgeLabel = (cat: string) => {
    const found = CATEGORIES.find(
      (c) => c.id === cat || c.name.toLowerCase() === cat.toLowerCase()
    );
    return found ? found.name : cat;
  };

  // Filtered Users for Management
  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const q = userSearchQuery.toLowerCase();
      const matchQuery = (
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.city.toLowerCase().includes(q) ||
        u.phone.includes(q)
      );

      if (!matchQuery) return false;
      if (userRoleFilter !== 'all' && u.role !== userRoleFilter) return false;
      if (userStatusFilter !== 'all' && u.status !== userStatusFilter) return false;
      return true;
    });
  }, [users, userSearchQuery, userRoleFilter, userStatusFilter]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in slide-in-from-bottom-5">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* LEFT SIDEBAR (EXACT CLEAN WHITE THEME MATCHING USER DASHBOARD) */}
      <aside className="w-64 bg-white border-r border-slate-200/90 flex flex-col justify-between shrink-0 select-none overflow-y-auto max-h-screen scrollbar-thin hidden lg:flex">
        <div>
          {/* Top Logo */}
          <div 
            onClick={() => onNavigate('home')}
            className="p-6 pb-4 border-b border-slate-100 flex items-center gap-3 cursor-pointer group"
          >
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
              <p className="text-[10px] text-brand-teal font-extrabold mt-1 tracking-wide">ClickDigitals Super Admin</p>
            </div>
          </div>

          {/* Navigation Links with User Dashboard Pill Styling */}
          <nav className="p-3 space-y-4">
            
            {/* OVERVIEW */}
            <div>
              <div className="px-3 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Overview
              </div>
              <div className="space-y-1">
                <button
                  onClick={() => setActiveModule('dashboard')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    activeModule === 'dashboard'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4 text-blue-600" />
                  <span>Dashboard Overview</span>
                </button>

                <button
                  onClick={() => setActiveModule('analytics')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeModule === 'analytics'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <BarChart3 className="w-4 h-4 text-purple-600" />
                  <span>Platform Analytics</span>
                </button>
              </div>
            </div>

            {/* CORE DIRECTORY CRUD */}
            <div>
              <div className="px-3 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Core Directory
              </div>
              <div className="space-y-1">
                <button
                  onClick={() => setActiveModule('businesses')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeModule === 'businesses'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Building2 className="w-4 h-4 text-blue-600" />
                    <span>Business Listings</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                    {listings.length}
                  </span>
                </button>

                <button
                  onClick={() => setActiveModule('categories')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeModule === 'categories'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Layers className="w-4 h-4 text-indigo-600" />
                  <span>Category Manager</span>
                </button>

                <button
                  onClick={() => setActiveModule('geo')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeModule === 'geo'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Compass className="w-4 h-4 text-cyan-600" />
                  <span>Nepal Geographic Map</span>
                </button>
              </div>
            </div>

            {/* GOVERNANCE & ROLES CRUD */}
            <div>
              <div className="px-3 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Governance & Users
              </div>
              <div className="space-y-1">
                <button
                  onClick={() => {
                    setActiveModule('users');
                    setUserModuleSubTab('users');
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeModule === 'users' || activeModule === 'admin-roles'
                      ? 'bg-brand-teal/10 text-brand-teal shadow-2xs font-bold border border-brand-teal/20'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-brand-teal" />
                    <span>Users & Role Governance</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-teal/15 text-brand-teal">
                    {users.length} Users
                  </span>
                </button>

                <button
                  onClick={() => setActiveModule('reviews')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeModule === 'reviews'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Star className="w-4 h-4 text-amber-400" />
                    <span>Review Moderation</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">
                    4 Flags
                  </span>
                </button>
              </div>
            </div>

            {/* REVENUE & ENGAGEMENT */}
            <div>
              <div className="px-3 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Revenue & Leads
              </div>
              <div className="space-y-1">
                <button
                  onClick={() => setActiveModule('revenue')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeModule === 'revenue'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <BadgeDollarSign className="w-4 h-4 text-emerald-600" />
                    <span>Revenue Center</span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600">
                    NPR 440k
                  </span>
                </button>

                <button
                  onClick={() => setActiveModule('leads')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeModule === 'leads'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <TrendingUp className="w-4 h-4 text-cyan-600" />
                  <span>Lead Analytics</span>
                </button>

                <button
                  onClick={() => {
                    setActiveModule('newsletter');
                    fetchSubscribers();
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeModule === 'newsletter'
                      ? 'bg-blue-50 text-[#1e60f2] shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-blue-600" />
                    <span>Email Subscribers</span>
                  </div>
                  <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                    {subscribers.length}
                  </span>
                </button>
              </div>
            </div>

            {/* SYSTEM CONFIGURATION */}
            <div>
              <div className="px-3 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                System & Settings
              </div>
              <div className="space-y-1">
                <button
                  onClick={() => setActiveModule('builder')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeModule === 'builder'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Palette className="w-4 h-4 text-purple-600" />
                  <span>Homepage Builder</span>
                </button>

                <button
                  onClick={() => setActiveModule('tickets')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeModule === 'tickets'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-blue-600" />
                    <span>Support Tickets</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                    {tickets.filter((t) => t.status !== 'Closed').length}
                  </span>
                </button>

                <button
                  onClick={() => setActiveModule('audit')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeModule === 'audit'
                      ? 'bg-blue-50 text-blue-700 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Lock className="w-4 h-4 text-rose-600" />
                  <span>Audit Logs & Security</span>
                </button>
              </div>
            </div>

          </nav>
        </div>

        {/* Super Admin User Footer with dynamic username */}
        <div 
          onClick={() => setIsAdminProfileModalOpen(true)}
          className="p-4 border-t border-slate-100 bg-slate-50/50 hover:bg-brand-teal/5 transition-colors cursor-pointer group"
          title="Click to Update Super Admin Information"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-orange to-brand-teal text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-xs ring-2 ring-brand-teal/20">
              {activeUserName[0]?.toUpperCase() || '⚡'}
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-xs font-bold text-slate-900 group-hover:text-brand-orange transition-colors block truncate">
                {activeUserName}
              </span>
              <span className="text-[10px] text-brand-teal font-extrabold uppercase truncate block">
                {activeUserRole}
              </span>
            </div>
            {onLogout ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onLogout();
                }}
                title="Log Out"
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            ) : (
              <Settings className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#1e60f2] transition-colors shrink-0" />
            )}
          </div>
        </div>
      </aside>

      {/* MAIN VIEWPORT */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* TOP BAR (EXACT WHITE CLEAN HEADER) */}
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

            {/* Health / System Status Badge */}
            <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-100 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>System Health:</span>
              <span className="text-emerald-700 font-extrabold">100% Operational</span>
              <span className="text-slate-300">•</span>
              <span className="text-blue-600 font-bold">{liveVisitors} Live Visitors</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* View Public Directory Button */}
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-[#1e60f2] text-xs font-bold transition-colors cursor-pointer shadow-2xs mr-1"
              title="Return to Public Website Directory"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Public Directory</span>
            </button>

            {/* Quick Action: Add Listing Button in Header */}
            <button
              onClick={handleOpenAddListing}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold text-xs transition-colors cursor-pointer shadow-2xs"
              title="Add Business Listing"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Add Listing</span>
            </button>

            {/* Quick Action: Add User Button in Header */}
            <button
              onClick={() => handleOpenAddUser('user')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 text-purple-700 hover:bg-purple-100 font-bold text-xs transition-colors cursor-pointer shadow-2xs"
              title="Add Platform User"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Add User</span>
            </button>

            {/* Synchronize Button */}
            <button
              onClick={handleRefresh}
              className="p-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
              title="Synchronize Ecosystem"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-[#1e60f2]' : ''}`} />
            </button>

            {/* Export Ecosystem Data */}
            <button
              onClick={handleExportData}
              className="p-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
              title="Export Ecosystem Backup (JSON)"
            >
              <Download className="w-4 h-4" />
            </button>

            {/* Notifications with interactive popover dropdown */}
            <div className="relative" ref={notificationsRef}>
              <button
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className={`p-2 rounded-2xl transition-colors relative cursor-pointer ${
                  isNotificationsOpen ? 'bg-blue-50 text-[#1e60f2]' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
                title="Admin Alerts & Approvals"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifCount > 0 && (
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 absolute top-1.5 right-1.5 ring-2 ring-white" />
                )}
              </button>

              {/* Notification Popover */}
              {isNotificationsOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-slate-200 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-xl bg-blue-100 text-[#1e60f2] flex items-center justify-center">
                        <Bell className="w-4 h-4" />
                      </div>
                      <span className="font-extrabold text-sm text-slate-900 font-['Outfit']">
                        Admin Alerts
                      </span>
                      {unreadNotifCount > 0 && (
                        <span className="text-[10px] bg-rose-100 text-rose-700 font-extrabold px-2 py-0.5 rounded-full">
                          {unreadNotifCount} new
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        setAdminNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
                        showToast('All admin alerts marked as read.');
                      }}
                      className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  </div>

                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 p-1">
                    {adminNotifications.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => {
                          setAdminNotifications((prev) =>
                            prev.map((item) => (item.id === n.id ? { ...item, read: true } : item))
                          );
                        }}
                        className={`p-3 rounded-2xl transition-all cursor-pointer flex items-start gap-3 ${
                          n.read ? 'hover:bg-slate-50' : 'bg-blue-50/40 hover:bg-blue-50/70'
                        }`}
                      >
                        <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                          {n.type === 'approval' ? <Building2 className="w-4 h-4" /> :
                           n.type === 'review' ? <Star className="w-4 h-4" /> :
                           n.type === 'user' ? <User className="w-4 h-4" /> :
                           <BadgeDollarSign className="w-4 h-4" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className={`text-xs truncate block ${n.read ? 'font-semibold text-slate-800' : 'font-extrabold text-slate-900'}`}>
                              {n.title}
                            </span>
                            {!n.read && <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />}
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{n.desc}</p>
                          <span className="text-[10px] text-slate-400 mt-1 block">{n.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Super Admin Profile Pill Button */}
            <div 
              onClick={() => setIsAdminProfileModalOpen(true)}
              className="flex items-center gap-2 p-1.5 pl-2.5 rounded-2xl bg-slate-100 hover:bg-brand-orange/10 border border-transparent hover:border-brand-orange/30 transition-colors cursor-pointer group"
              title="Click to Update Super Admin Information"
            >
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-brand-orange to-brand-teal text-white flex items-center justify-center text-[10px] font-black shrink-0">
                {activeUserName[0]?.toUpperCase() || '⚡'}
              </div>
              <span className="text-xs font-bold text-slate-800 group-hover:text-brand-orange transition-colors hidden sm:inline">
                {activeUserName}
              </span>
              <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-md bg-brand-teal/15 text-brand-teal hidden md:inline uppercase">
                {activeUserRole}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-orange transition-colors" />
            </div>
          </div>
        </header>

        {/* MAIN BODY CONTENT */}
        <main className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          
          {/* ======================================================== */}
          {/* MODULE: DASHBOARD OVERVIEW */}
          {/* ======================================================== */}
          {activeModule === 'dashboard' && (
            <div className="space-y-6 animate-in fade-in">
              
              {/* 1. NAMASTE HERO GREETING BANNER (CLICKDIGITALS BRAND THEMED) */}
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-brand-navy via-[#1F3D60] to-brand-teal text-white shadow-xl relative overflow-hidden border border-brand-teal/20">
                <div className="relative z-10 space-y-3">
                  <h1 className="text-2xl sm:text-3xl font-black font-['Outfit'] tracking-tight flex items-center gap-2.5">
                    <span>👋 Namaste, {activeUserName}</span>
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
                    Welcome to Clicks Library Super Admin Command Center. Manage verified business listings, govern platform users, customize role permissions, and audit directory transactions across Nepal.
                  </p>

                  {/* Direct Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      onClick={handleOpenAddListing}
                      className="px-5 py-2.5 rounded-2xl bg-brand-orange hover:bg-brand-orange-hover text-white font-extrabold text-xs sm:text-sm transition-all shadow-md shadow-brand-orange/20 cursor-pointer flex items-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" />
                      <span>+ Add Business Listing</span>
                    </button>

                    <button
                      onClick={() => handleOpenAddUser('user')}
                      className="px-5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs sm:text-sm backdrop-blur-md transition-all cursor-pointer flex items-center gap-1.5 border border-white/20"
                    >
                      <Plus className="w-4 h-4" />
                      <span>+ Add New User</span>
                    </button>

                    <button
                      onClick={() => setActiveModule('reviews')}
                      className="px-5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs sm:text-sm backdrop-blur-md transition-all cursor-pointer flex items-center gap-1.5 border border-white/20"
                    >
                      <Star className="w-4 h-4 text-amber-300" />
                      <span>Review Moderation</span>
                    </button>
                  </div>
                </div>

                {/* Ambient Glow */}
                <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
              </div>

              {/* 2. 8 KPI STAT CARDS (EXACT WIREFRAME DESIGN & CLICKABLE ROUTING) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                
                {/* 1. Total Businesses */}
                <div
                  onClick={() => setActiveModule('businesses')}
                  className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-blue-400 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    <Building2 className="w-4 h-4 text-blue-600" />
                    <span>Total Businesses</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-['Outfit'] group-hover:text-blue-600 transition-colors">
                    {listings.length}
                  </div>
                  <span className="text-[10px] text-emerald-600 font-bold block mt-1">+12.4% this month</span>
                </div>

                {/* 2. Active Listings */}
                <div
                  onClick={() => setActiveModule('businesses')}
                  className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-blue-400 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Active Listings</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-['Outfit'] group-hover:text-emerald-600 transition-colors">
                    {listings.filter((l) => l.isVerified).length}
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium block mt-1">96.6% operational</span>
                </div>

                {/* 3. Pending Approvals */}
                <div
                  onClick={() => setActiveModule('businesses')}
                  className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-amber-400 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    <Clock className="w-4 h-4 text-amber-500" />
                    <span>Pending Claims</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-['Outfit'] group-hover:text-amber-500 transition-colors">
                    {claimRequests.filter((c) => c.status === 'pending').length}
                  </div>
                  <span className="text-[10px] text-amber-600 font-bold block mt-1">Requires PAN audit</span>
                </div>

                {/* 4. Total Users */}
                <div
                  onClick={() => setActiveModule('users')}
                  className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-purple-400 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    <Users className="w-4 h-4 text-purple-600" />
                    <span>Total Accounts</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-['Outfit'] group-hover:text-purple-600 transition-colors">
                    {users.length}
                  </div>
                  <span className="text-[10px] text-purple-600 font-bold block mt-1">Across 5 roles</span>
                </div>

                {/* 5. Premium Businesses */}
                <div
                  onClick={() => setActiveModule('revenue')}
                  className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-pink-400 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    <Sparkles className="w-4 h-4 text-pink-500" />
                    <span>Premium Boosts</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-['Outfit'] group-hover:text-pink-600 transition-colors">
                    {listings.filter((l) => l.isFeatured).length}
                  </div>
                  <span className="text-[10px] text-pink-600 font-bold block mt-1">+24% upgrades</span>
                </div>

                {/* 6. Monthly Revenue */}
                <div
                  onClick={() => setActiveModule('revenue')}
                  className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-emerald-400 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    <BadgeDollarSign className="w-4 h-4 text-emerald-600" />
                    <span>Monthly Revenue</span>
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-slate-900 mt-2 font-['Outfit'] group-hover:text-emerald-600 transition-colors">
                    NPR 440,000
                  </div>
                  <span className="text-[10px] text-emerald-600 font-bold block mt-1">Goal: 500k (88%)</span>
                </div>

                {/* 7. Reviews Submitted */}
                <div
                  onClick={() => setActiveModule('reviews')}
                  className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-amber-400 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    <Star className="w-4 h-4 text-amber-500" />
                    <span>Community Reviews</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-['Outfit'] group-hover:text-amber-500 transition-colors">
                    4,120
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium block mt-1">4.8★ avg rating</span>
                </div>

                {/* 8. Cities Covered */}
                <div
                  onClick={() => setActiveModule('geo')}
                  className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-cyan-400 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    <MapPin className="w-4 h-4 text-cyan-600" />
                    <span>Nepal Coverage</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-['Outfit'] group-hover:text-cyan-600 transition-colors">
                    8 Cities
                  </div>
                  <span className="text-[10px] text-cyan-600 font-bold block mt-1">7 Provinces</span>
                </div>

              </div>

              {/* RECHARTS 30-DAY DATA VISUALIZATION SECTION */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-blue-600" />
                      <span>30-Day Business Inquiry Trends & User Growth</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Real-time analytics displaying daily business inquiries and new user registrations over the last 30 days across Nepal.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                      Last 30 Days
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Business Inquiry Trends Chart */}
                  <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/70 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MessageCircle className="w-4 h-4 text-blue-600" />
                        <h4 className="font-extrabold text-xs sm:text-sm text-slate-800">Business Inquiries Trend</h4>
                      </div>
                      <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-md">
                        +24.8% vs last month
                      </span>
                    </div>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={thirtyDaysData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorInquiries" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#1e60f2" stopOpacity={0.4}/>
                              <stop offset="95%" stopColor="#1e60f2" stopOpacity={0.0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="#94a3b8" />
                          <YAxis tick={{ fontSize: 10 }} stroke="#94a3b8" />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '1rem', color: '#fff', fontSize: '12px' }}
                            itemStyle={{ color: '#93c5fd' }}
                          />
                          <Area type="monotone" dataKey="inquiries" name="Inquiries" stroke="#1e60f2" strokeWidth={2.5} fillOpacity={1} fill="url(#colorInquiries)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* User Growth Chart */}
                  <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/70 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-emerald-600" />
                        <h4 className="font-extrabold text-xs sm:text-sm text-slate-800">New User Registrations Growth</h4>
                      </div>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                        +32.1% growth
                      </span>
                    </div>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={thirtyDaysData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="#94a3b8" />
                          <YAxis tick={{ fontSize: 10 }} stroke="#94a3b8" />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '1rem', color: '#fff', fontSize: '12px' }}
                            itemStyle={{ color: '#6ee7b7' }}
                          />
                          <Area type="monotone" dataKey="users" name="New Users" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorUsers)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. TWO-COLUMN SNAPSHOT: RECENT LISTINGS & USER DIRECTORY */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Listings Snapshot */}
                <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-blue-600" />
                      <h3 className="font-extrabold text-sm sm:text-base text-slate-900 font-['Outfit']">
                        Recent Directory Listings
                      </h3>
                    </div>
                    <button
                      onClick={() => setActiveModule('businesses')}
                      className="text-xs font-bold text-[#1e60f2] hover:underline cursor-pointer"
                    >
                      View All ({listings.length}) →
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {listings.slice(0, 5).map((l) => (
                      <div key={l.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={l.images[0]}
                            alt={l.name}
                            className="w-10 h-10 rounded-xl object-cover border border-slate-100 shrink-0"
                          />
                          <div className="min-w-0">
                            <h4 className="font-bold text-slate-900 truncate">{l.name}</h4>
                            <p className="text-[11px] text-slate-400 truncate">
                              {l.category} • {l.city}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {l.isVerified && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                              Verified
                            </span>
                          )}
                          <button
                            onClick={() => handleOpenEditListing(l)}
                            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                            title="Edit Listing"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Users Snapshot */}
                <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-emerald-600" />
                      <h3 className="font-extrabold text-sm sm:text-base text-slate-900 font-['Outfit']">
                        User Accounts Directory
                      </h3>
                    </div>
                    <button
                      onClick={() => setActiveModule('users')}
                      className="text-xs font-bold text-[#1e60f2] hover:underline cursor-pointer"
                    >
                      View All ({users.length}) →
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {users.slice(0, 5).map((u) => (
                      <div key={u.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs shrink-0">
                            {u.name.charAt(0).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-bold text-slate-900 truncate">{u.name}</h4>
                            <p className="text-[11px] text-slate-400 truncate">{u.email}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                            u.role === 'superadmin' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                            u.role === 'business_owner' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                            u.role === 'admin' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                            'bg-slate-100 text-slate-700 border-slate-200'
                          }`}>
                            {u.role.toUpperCase()}
                          </span>
                          <button
                            onClick={() => handleOpenEditUser(u)}
                            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                            title="Edit User"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ======================================================== */}
          {/* MODULE: BUSINESS LISTINGS CRUD */}
          {/* ======================================================== */}
          {activeModule === 'businesses' && (
            <div className="space-y-6 animate-in fade-in">
              
              {/* Header with Add Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-['Outfit']">
                    Business Listings Management
                  </h2>
                  <p className="text-xs text-slate-500">
                    Add, edit, verify, boost, and delete commercial listings across all provinces.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleOpenAddListing}
                    className="px-5 py-2.5 rounded-2xl bg-[#1e60f2] hover:bg-blue-700 text-white font-extrabold text-xs transition-colors cursor-pointer shadow-xs flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Add New Listing</span>
                  </button>
                </div>
              </div>

              {/* Filters & Search Toolbar */}
              <div className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <div className="relative flex-1 w-full">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search listings by name, category, or city..."
                      className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#1e60f2]"
                    />
                  </div>

                  <select
                    value={businessCategoryFilter}
                    onChange={(e) => setBusinessCategoryFilter(e.target.value)}
                    className="px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#1e60f2] bg-white font-semibold text-slate-700 w-full sm:w-auto"
                  >
                    <option value="All">All Categories ({listings.length})</option>
                    {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Status Pills */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                  {[
                    { id: 'all', label: `All Listings (${listings.length})` },
                    { id: 'verified', label: `Verified (${listings.filter((l) => l.isVerified).length})` },
                    { id: 'pending', label: `Pending Verification (${listings.filter((l) => !l.isVerified).length})` },
                    { id: 'premium', label: `Featured Boost (${listings.filter((l) => l.isFeatured).length})` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setBusinessFilterTab(tab.id as any)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                        businessFilterTab === tab.id
                          ? 'bg-[#1e60f2] text-white shadow-2xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Listings Table Card */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-xs">
                  <span className="font-extrabold text-slate-900 font-['Outfit']">
                    Showing {filteredListings.length} of {listings.length} Listings
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                        <th className="py-3 px-3">Business Entity</th>
                        <th className="py-3 px-3">Category</th>
                        <th className="py-3 px-3">City & Contact</th>
                        <th className="py-3 px-3 text-center">Verified</th>
                        <th className="py-3 px-3 text-center">Featured</th>
                        <th className="py-3 px-3 text-right">CRUD Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredListings.map((listing) => (
                        <tr 
                          key={listing.id} 
                          className={`transition-all ${
                            listing.id === highlightedListingId 
                              ? 'bg-emerald-50/90 ring-2 ring-emerald-500/40 animate-pulse' 
                              : 'hover:bg-slate-50/70'
                          }`}
                        >
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-3">
                              <img
                                src={listing.images[0]}
                                alt={listing.name}
                                className="w-10 h-10 rounded-xl object-cover border border-slate-100 shrink-0"
                              />
                              <div className="min-w-0 max-w-xs">
                                <div className="flex items-center gap-1.5">
                                  <span className="font-bold text-slate-900 block truncate">{listing.name}</span>
                                  {listing.id === highlightedListingId && (
                                    <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded-sm bg-emerald-600 text-white shrink-0">
                                      NEW
                                    </span>
                                  )}
                                </div>
                                <span className="text-[11px] text-slate-400 block truncate">{listing.tagline}</span>
                              </div>
                            </div>
                          </td>

                          <td className="py-3 px-3">
                            <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-100">
                              {getCategoryBadgeLabel(listing.category)}
                            </span>
                          </td>

                          <td className="py-3 px-3">
                            <span className="font-semibold text-slate-700 block">{listing.city}</span>
                            <span className="text-[11px] text-slate-400 block">{listing.phone}</span>
                          </td>

                          <td className="py-3 px-3 text-center">
                            <button
                              onClick={() => handleToggleVerified(listing.id)}
                              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                                listing.isVerified
                                  ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                  : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                              }`}
                              title={listing.isVerified ? 'Click to unverify' : 'Click to verify'}
                            >
                              <CheckCircle2 className="w-4 h-4" />
                            </button>
                          </td>

                          <td className="py-3 px-3 text-center">
                            <button
                              onClick={() => handleToggleFeatured(listing.id)}
                              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                                listing.isFeatured
                                  ? 'bg-amber-50 text-amber-600 hover:bg-amber-100'
                                  : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                              }`}
                              title={listing.isFeatured ? 'Click to unfeature' : 'Click to boost'}
                            >
                              <Sparkles className="w-4 h-4" />
                            </button>
                          </td>

                          <td className="py-3 px-3 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => onSelectListing(listing)}
                                className="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 transition-colors cursor-pointer"
                                title="View Details"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleOpenEditListing(listing)}
                                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                                title="Edit Listing Details"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteListing(listing.id, listing.name)}
                                className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors cursor-pointer"
                                title="Delete Listing"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Pending Claim Requests Audit */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-amber-500" />
                    <h3 className="font-extrabold text-base text-slate-900 font-['Outfit']">
                      Pending Government & PAN Claim Audits ({claimRequests.filter((c) => c.status === 'pending').length})
                    </h3>
                  </div>
                </div>

                <div className="space-y-3">
                  {claimRequests.map((claim) => (
                    <div
                      key={claim.id}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">{claim.businessName}</span>
                          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                            claim.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {claim.status.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-slate-500 mt-1">
                          Applicant: <strong className="text-slate-800">{claim.applicantName}</strong> ({claim.role}) • {claim.applicantEmail} • {claim.applicantPhone}
                        </p>
                        <p className="text-[11px] text-blue-600 font-mono mt-0.5">
                          {claim.panOrRegistrationDoc}
                        </p>
                      </div>

                      {claim.status === 'pending' && (
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => handleApproveClaim(claim.id)}
                            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors cursor-pointer shadow-xs"
                          >
                            Approve & Verify
                          </button>
                          <button
                            onClick={() => handleRejectClaim(claim.id)}
                            className="px-3.5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* ======================================================== */}
          {/* MODULE: USER MANAGEMENT & ROLES CRUD (MERGED GOVERNANCE) */}
          {/* ======================================================== */}
          {(activeModule === 'users' || activeModule === 'admin-roles') && (
            <div className="space-y-6 animate-in fade-in">
              
              {/* Header with Sub-Tabs & Add User Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-100">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-['Outfit']">
                    User Governance & Role Permissions (RBAC)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Add new users, edit details, switch roles, adjust status, and audit permission matrices.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Unified Sub-Tabs for User Accounts & RBAC */}
                  <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => {
                        setUserModuleSubTab('users');
                        setActiveModule('users');
                      }}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        (userModuleSubTab === 'users' && activeModule !== 'admin-roles')
                          ? 'bg-brand-navy text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      User Accounts ({users.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setUserModuleSubTab('roles');
                        setActiveModule('users');
                      }}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                        (userModuleSubTab === 'roles' || activeModule === 'admin-roles')
                          ? 'bg-brand-navy text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Key className="w-3.5 h-3.5 text-brand-orange" />
                      <span>Roles & Permissions (RBAC)</span>
                    </button>
                  </div>

                  <button
                    onClick={() => handleOpenAddUser('user')}
                    className="px-4 py-2 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-extrabold text-xs transition-colors cursor-pointer shadow-xs flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Add New User</span>
                  </button>
                </div>
              </div>

              {(userModuleSubTab === 'roles' || activeModule === 'admin-roles') ? (
                <RolePermissionMatrix
                  users={users}
                  onOpenAddUser={handleOpenAddUser}
                  onEditUser={handleOpenEditUser}
                  showToast={showToast}
                />
              ) : (
                <>

              {/* Filters & Search Toolbar */}
              <div className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <div className="relative flex-1 w-full">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={userSearchQuery}
                      onChange={(e) => setUserSearchQuery(e.target.value)}
                      placeholder="Search users by name, email, phone, or city..."
                      className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#1e60f2]"
                    />
                  </div>

                  <select
                    value={userStatusFilter}
                    onChange={(e) => setUserStatusFilter(e.target.value as any)}
                    className="px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#1e60f2] bg-white font-semibold text-slate-700 w-full sm:w-auto"
                  >
                    <option value="all">All Account Standings</option>
                    <option value="active">Active Accounts</option>
                    <option value="suspended">Suspended Accounts</option>
                    <option value="banned">Banned Accounts</option>
                  </select>
                </div>

                {/* Role Tabs */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                  {[
                    { id: 'all', label: `All Users (${users.length})` },
                    { id: 'superadmin', label: `Super Admin (${users.filter((u) => u.role === 'superadmin').length})` },
                    { id: 'admin', label: `Admins (${users.filter((u) => u.role === 'admin').length})` },
                    { id: 'moderator', label: `Moderators (${users.filter((u) => u.role === 'moderator').length})` },
                    { id: 'business_owner', label: `Business Owners (${users.filter((u) => u.role === 'business_owner').length})` },
                    { id: 'user', label: `Residents (${users.filter((u) => u.role === 'user').length})` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setUserRoleFilter(tab.id as any)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                        userRoleFilter === tab.id
                          ? 'bg-[#1e60f2] text-white shadow-2xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Users Table Card */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-xs">
                  <span className="font-extrabold text-slate-900 font-['Outfit']">
                    Showing {filteredUsers.length} of {users.length} User Accounts
                  </span>
                  <button
                    onClick={() => setUserModuleSubTab('roles')}
                    className="text-xs font-bold text-brand-orange hover:underline cursor-pointer flex items-center gap-1"
                  >
                    <Key className="w-3.5 h-3.5" />
                    <span>View Role Permission Matrix</span>
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                        <th className="py-3 px-3">User Identity</th>
                        <th className="py-3 px-3">Role</th>
                        <th className="py-3 px-3">Location & Phone</th>
                        <th className="py-3 px-3 text-center">Status</th>
                        <th className="py-3 px-3 text-center">Privileges</th>
                        <th className="py-3 px-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredUsers.map((user) => (
                        <tr 
                          key={user.id} 
                          className={`transition-all ${
                            user.id === highlightedUserId 
                              ? 'bg-purple-50/90 ring-2 ring-purple-500/40 animate-pulse' 
                              : 'hover:bg-slate-50/70'
                          }`}
                        >
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                                {user.name.charAt(0).toUpperCase()}
                              </div>
                              <div className="min-w-0 max-w-xs">
                                <div className="flex items-center gap-1.5">
                                  <span className="font-bold text-slate-900 block truncate">{user.name}</span>
                                  {user.id === highlightedUserId && (
                                    <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded-sm bg-purple-600 text-white shrink-0">
                                      NEW
                                    </span>
                                  )}
                                </div>
                                <span className="text-[11px] text-slate-400 block truncate">{user.email}</span>
                              </div>
                            </div>
                          </td>

                          <td className="py-3 px-3">
                            <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border ${
                              user.role === 'superadmin' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                              user.role === 'admin' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                              user.role === 'moderator' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                              user.role === 'business_owner' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                              'bg-slate-50 text-slate-700 border-slate-200'
                            }`}>
                              {user.role.toUpperCase()}
                            </span>
                          </td>

                          <td className="py-3 px-3">
                            <span className="font-semibold text-slate-700 block">{user.city}</span>
                            <span className="text-[11px] text-slate-400 block">{user.phone}</span>
                          </td>

                          <td className="py-3 px-3 text-center">
                            <button
                              onClick={() => handleToggleUserStatus(user.id)}
                              className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold transition-colors cursor-pointer ${
                                user.status === 'active' ? 'bg-emerald-100 text-emerald-800 hover:bg-amber-100 hover:text-amber-800' :
                                user.status === 'suspended' ? 'bg-amber-100 text-amber-800 hover:bg-emerald-100 hover:text-emerald-800' :
                                'bg-rose-100 text-rose-800'
                              }`}
                              title="Click to toggle account status"
                            >
                              {user.status.toUpperCase()}
                            </button>
                          </td>

                          <td className="py-3 px-3 text-center">
                            <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                              {(user.permissions || []).length} Granted
                            </span>
                          </td>

                          <td className="py-3 px-3 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleOpenEditUser(user)}
                                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                                title="Edit User & Permissions"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteUser(user.id, user.name)}
                                className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors cursor-pointer"
                                title="Delete User"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              </>
              )}

            </div>
          )}

          {/* ======================================================== */}
          {/* MODULE: AUDIT LOGS */}
          {/* ======================================================== */}
          {activeModule === 'audit' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="flex items-center justify-between gap-3 pb-2">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-['Outfit']">Audit Logs</h2>
                  <p className="text-xs text-slate-500">Track all sensitive actions across the platform.</p>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                      <th className="py-3 px-3">Timestamp</th>
                      <th className="py-3 px-3">Action</th>
                      <th className="py-3 px-3">Details</th>
                      <th className="py-3 px-3">Admin</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {auditLogs.map((log) => (
                      <tr key={log.id}>
                        <td className="py-3 px-3">{new Date(log.timestamp).toLocaleString()}</td>
                        <td className="py-3 px-3 font-bold text-slate-800">{log.action}</td>
                        <td className="py-3 px-3">{log.details}</td>
                        <td className="py-3 px-3">{log.adminName}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* MODULE: REVIEW MODERATION */}
          {/* ======================================================== */}
          {activeModule === 'reviews' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 text-white shadow-xl flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
                    <Star className="w-7 h-7 text-amber-200 fill-amber-200" />
                    <span>Review & Reputation Moderation Center</span>
                  </h2>
                  <p className="text-xs text-amber-100 mt-1 max-w-xl">
                    Filter fake reviews, investigate user disputes, approve verified testimonials, and audit reputation scores.
                  </p>
                </div>
                <span className="text-xs font-black bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
                  4 Flagged Reviews
                </span>
              </div>

              {/* Review Cards */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
                <h3 className="font-extrabold text-base text-slate-900 font-['Outfit']">
                  Pending & Flagged Testimonials
                </h3>

                <div className="space-y-3">
                  {[
                    {
                      id: 'rev-mod-1',
                      business: 'BPKIHS Hospital (Dharan)',
                      author: 'Anonymous Bot #192',
                      rating: 1,
                      flagReason: 'AI Flag: Suspicious duplicate comment from external IP proxy',
                      comment: 'Terrible place worst service do not visit scam scam',
                      date: 'Today @ 11:20 AM',
                    },
                    {
                      id: 'rev-mod-2',
                      business: 'Birat Medical College (BMCTH)',
                      author: 'Suman Adhikari',
                      rating: 5,
                      flagReason: 'Pending Verification: New resident contributor',
                      comment: 'Emergency staff was extremely prompt during midnight accident trauma. High quality ICU facilities.',
                      date: 'Yesterday @ 04:15 PM',
                    },
                  ].map((r) => (
                    <div key={r.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <span className="font-bold text-slate-900 text-sm">{r.business}</span>
                          <span className="text-slate-400 text-xs block mt-0.5">By {r.author} • {r.date}</span>
                        </div>
                        <span className="text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1 rounded-full border border-rose-200 self-start sm:self-auto">
                          {r.flagReason}
                        </span>
                      </div>

                      <p className="text-xs text-slate-700 italic">"{r.comment}"</p>

                      <div className="pt-2 flex items-center justify-end gap-2">
                        <button
                          onClick={() => showToast('Review approved & published to business profile.')}
                          className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors cursor-pointer"
                        >
                          Approve Review
                        </button>
                        <button
                          onClick={() => showToast('Review deleted & user warned.')}
                          className="px-4 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs transition-colors cursor-pointer"
                        >
                          Reject & Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* MODULE: PLATFORM ANALYTICS */}
          {/* ======================================================== */}
          {activeModule === 'analytics' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 text-white shadow-xl">
                <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
                  <BarChart3 className="w-7 h-7 text-purple-200" />
                  <span>Platform Analytics & Search Insights</span>
                </h2>
                <p className="text-xs text-purple-100 mt-1 max-w-xl">
                  Real-time visitor trends, top searched queries across Nepal, and conversion metrics.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
                  <h3 className="font-extrabold text-base text-slate-900 font-['Outfit']">
                    Trending Search Queries
                  </h3>
                  <div className="divide-y divide-slate-100 text-xs">
                    {SEARCH_ANALYTICS_DATA.slice(0, 6).map((s, i) => (
                      <div key={i} className="py-2.5 flex items-center justify-between">
                        <span className="font-bold text-slate-800">"{s.query}"</span>
                        <div className="flex items-center gap-2">
                          <span className="text-slate-400">{s.count} searches</span>
                          <span className="text-emerald-600 font-bold">{s.trend}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
                  <h3 className="font-extrabold text-base text-slate-900 font-['Outfit']">
                    No Result Searches (Expansion Opportunities)
                  </h3>
                  <div className="divide-y divide-slate-100 text-xs">
                    {NO_RESULTS_SEARCHES.map((nr, i) => (
                      <div key={i} className="py-2.5 flex items-center justify-between">
                        <div>
                          <span className="font-bold text-slate-800 block">"{nr.query}"</span>
                          <span className="text-[10px] text-blue-600 font-semibold">{nr.suggestedCategory}</span>
                        </div>
                        <span className="text-rose-600 font-bold">{nr.count} queries</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* MODULE: REVENUE CENTER */}
          {/* ======================================================== */}
          {activeModule === 'revenue' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-700 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
                    <BadgeDollarSign className="w-7 h-7 text-emerald-200" />
                    <span>Revenue & Commercial Monetization</span>
                  </h2>
                  <p className="text-xs text-emerald-100 mt-1 max-w-xl">
                    Track subscription sales, featured placement campaigns, and digital ad impressions in Nepali Rupees (NPR).
                  </p>
                </div>
                <div className="bg-white/20 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20 text-center shrink-0">
                  <span className="text-xs font-bold text-emerald-100 block">Total Monthly</span>
                  <span className="text-2xl font-black font-['Outfit'] block">NPR 440,000</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { title: 'Premium Plan Subscriptions', amount: 'NPR 150,000', count: '18 Active Subscriptions' },
                  { title: 'Homepage & Category Ads', amount: 'NPR 210,000', count: '4 Active Campaigns' },
                  { title: 'Featured Placement Slots', amount: 'NPR 80,000', count: '12 Boosted Listings' },
                ].map((src, i) => (
                  <div key={i} className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-2">
                    <span className="text-xs font-bold text-slate-500 block">{src.title}</span>
                    <span className="text-2xl font-black text-slate-900 font-['Outfit'] block">{src.amount}</span>
                    <span className="text-[11px] text-emerald-600 font-bold block">{src.count}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* MODULE: LEADS ANALYTICS */}
          {/* ======================================================== */}
          {activeModule === 'leads' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 text-white shadow-xl">
                <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
                  <TrendingUp className="w-7 h-7 text-cyan-200" />
                  <span>Lead Generation & Conversion Analytics</span>
                </h2>
                <p className="text-xs text-cyan-100 mt-1 max-w-xl">
                  Measure phone calls, WhatsApp inquiries, direction requests, and website visits delivered to Nepali businesses.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {LEADS_DATA.map((lead, i) => (
                  <div key={i} className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-2">
                    <span className="text-xs font-bold text-slate-500 block">{lead.type}</span>
                    <span className="text-2xl font-black text-slate-900 font-['Outfit'] block">{lead.count.toLocaleString()} Clicks</span>
                    <span className="text-xs text-cyan-600 font-bold block">{lead.percentage}% of all leads</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* MODULE: REAL-TIME NEWSLETTER SUBSCRIBERS */}
          {/* ======================================================== */}
          {activeModule === 'newsletter' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-blue-200 text-xs font-semibold backdrop-blur-xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Real-Time Service Sync (data/subscribers.json)</span>
                  </div>
                  <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
                    <Mail className="w-7 h-7 text-blue-300" />
                    <span>Newsletter Email Collection & Subscribers</span>
                  </h2>
                  <p className="text-xs text-blue-100 max-w-xl">
                    Live database of verified entrepreneurs and citizens subscribed to monthly Nepal business digests and verified listing announcements.
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    onClick={fetchSubscribers}
                    disabled={isLoadingSubscribers}
                    className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all border border-white/20 cursor-pointer shadow-xs"
                  >
                    {isLoadingSubscribers ? 'Refreshing...' : '↻ Refresh Live Data'}
                  </button>
                  <button
                    onClick={handleExportSubscribersJson}
                    className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all border border-white/20 cursor-pointer shadow-xs"
                  >
                    Export JSON
                  </button>
                  <button
                    onClick={handleExportSubscribersCsv}
                    className="px-4 py-2.5 rounded-xl bg-[#1e60f2] hover:bg-blue-600 text-white text-xs font-bold transition-all cursor-pointer shadow-md"
                  >
                    Export CSV
                  </button>
                </div>
              </div>

              {/* KPI Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-1">
                  <span className="text-xs font-bold text-slate-500">Live Active Subscribers</span>
                  <div className="text-2xl font-black text-slate-900 font-['Outfit']">{subscribers.length} Emails</div>
                  <span className="text-[11px] text-emerald-600 font-semibold">100% verified deliverable</span>
                </div>

                <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-1">
                  <span className="text-xs font-bold text-slate-500">JSON Storage Target</span>
                  <div className="text-sm font-mono font-bold text-blue-700 truncate">data/subscribers.json</div>
                  <span className="text-[11px] text-slate-500 font-semibold">Persistent disk registry</span>
                </div>

                <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-1">
                  <span className="text-xs font-bold text-slate-500">Top Focus Sector</span>
                  <div className="text-2xl font-black text-slate-900 font-['Outfit']">IT & Tech Startups</div>
                  <span className="text-[11px] text-indigo-600 font-semibold">42% subscriber share</span>
                </div>

                <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-1">
                  <span className="text-xs font-bold text-slate-500">Leading Province</span>
                  <div className="text-2xl font-black text-slate-900 font-['Outfit']">Bagmati Province</div>
                  <span className="text-[11px] text-blue-600 font-semibold">Kathmandu Valley hub</span>
                </div>
              </div>

              {/* Search & Filter Bar */}
              <div className="bg-white rounded-3xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="relative flex-1 w-full max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={subscriberSearch}
                    onChange={(e) => setSubscriberSearch(e.target.value)}
                    placeholder="Search by subscriber email address..."
                    className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-[#1e60f2] focus:bg-white"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <span className="text-xs font-semibold text-slate-500">Focus Topic:</span>
                  <select
                    value={subscriberFilter}
                    onChange={(e) => setSubscriberFilter(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#1e60f2]"
                  >
                    <option value="all">All Topics</option>
                    <option value="tech">Tech & IT</option>
                    <option value="tourism">Tourism & Resorts</option>
                    <option value="health">Hospitals & Medical</option>
                    <option value="kathmandu">Kathmandu Valley</option>
                    <option value="pokhara">Pokhara & Gandaki</option>
                  </select>
                </div>
              </div>

              {/* Subscribers Table */}
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xs overflow-hidden">
                <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="font-extrabold text-base text-slate-900 font-['Outfit']">
                    Collected Subscribers Registry ({subscribers.length})
                  </h3>
                  <span className="text-xs text-slate-500 font-medium">
                    Updated automatically when users sign up in footer
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50/80 border-b border-slate-200/80 text-slate-500 font-bold">
                        <th className="py-3 px-5">Subscriber Email</th>
                        <th className="py-3 px-4">Topics / Preferences</th>
                        <th className="py-3 px-4">Province</th>
                        <th className="py-3 px-4">Subscribed At</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {subscribers
                        .filter((sub) => {
                          if (subscriberSearch.trim()) {
                            if (!sub.email?.toLowerCase().includes(subscriberSearch.toLowerCase())) {
                              return false;
                            }
                          }
                          if (subscriberFilter !== 'all') {
                            if (!sub.categories?.includes(subscriberFilter)) {
                              return false;
                            }
                          }
                          return true;
                        })
                        .map((sub, idx) => (
                          <tr key={sub.id || idx} className="hover:bg-slate-50/80 transition-colors">
                            <td className="py-3.5 px-5 font-bold text-slate-900">
                              <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0">
                                  {sub.email.charAt(0).toUpperCase()}
                                </div>
                                <span className="font-mono">{sub.email}</span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="flex flex-wrap gap-1">
                                {(sub.categories || ['all']).map((c: string) => (
                                  <span key={c} className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-semibold border border-blue-200/60">
                                    {c}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-slate-700 font-medium">
                              {sub.province || 'All Nepal'}
                            </td>
                            <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                              {sub.subscribedAt ? new Date(sub.subscribedAt).toLocaleString() : 'Recent'}
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px] border border-emerald-200">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                <span>Active</span>
                              </span>
                            </td>
                            <td className="py-3.5 px-5 text-right">
                              <button
                                onClick={() => handleDeleteSubscriber(sub.email)}
                                className="px-2.5 py-1 rounded-lg text-rose-600 hover:bg-rose-50 font-bold transition-colors cursor-pointer"
                                title="Remove subscriber"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* MODULE: NEPAL GEOGRAPHIC MAP */}
          {/* ======================================================== */}
          {activeModule === 'geo' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-700 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
                    <Compass className="w-7 h-7 text-cyan-200" />
                    <span>Nepal Geographic Analytics & Province Coverage</span>
                  </h2>
                  <p className="text-xs text-blue-100 mt-1 max-w-xl">
                    Click any province card to filter businesses. All regional percentages and NPR revenue automatically update with new listing entries.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setProvinceToEditInAdmin(null);
                    setIsAdminProvinceModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-teal-800 hover:bg-teal-50 font-bold text-xs shadow-md transition-all cursor-pointer self-start md:self-auto shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Geographic Card</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {calculatedProvincesInAdmin.map((p) => {
                  const percentage = totalAdminBusinessesAcrossAll > 0
                    ? ((p.currentBusinesses / totalAdminBusinessesAcrossAll) * 100).toFixed(1)
                    : '0.0';

                  return (
                    <div 
                      key={p.id || p.name} 
                      onClick={() => {
                        setBusinessFilterTab('all');
                        setSearchQuery(p.name);
                        setActiveModule('businesses');
                      }}
                      className="group p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-xl hover:-translate-y-1 hover:border-[#1e60f2]/50 hover:bg-gradient-to-br hover:from-blue-50/70 hover:via-indigo-50/40 hover:to-white transition-all duration-300 space-y-3 cursor-pointer flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-400 group-hover:text-blue-700 transition-colors">
                            {p.nepaliName}
                          </span>
                          
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60 flex items-center gap-1">
                              <TrendingUp className="w-3 h-3" />
                              {p.growth}
                            </span>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setProvinceToEditInAdmin(p);
                                setIsAdminProvinceModalOpen(true);
                              }}
                              title={`Edit ${p.name}`}
                              className="p-1 rounded-lg text-slate-400 hover:text-[#1e60f2] hover:bg-slate-100 transition-colors cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <h3 className="font-extrabold text-base text-slate-900 font-['Outfit'] group-hover:text-[#1e60f2] transition-colors mt-1">
                          {p.name}
                        </h3>

                        <p className="text-xs text-slate-500 group-hover:text-slate-700 transition-colors mt-1 line-clamp-2 leading-relaxed">
                          {p.shortDescription}
                        </p>

                        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                          <span className="text-slate-500">📍 {p.topCity}</span>
                          <span className="font-bold text-slate-900">{p.currentBusinesses} Businesses</span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase font-bold block">Directory Share</span>
                          <span className="font-bold text-blue-600">{percentage}% of Nepal</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 uppercase font-bold block">Annual Revenue</span>
                          <span className="font-bold text-slate-900 group-hover:text-[#1e60f2]">NPR {p.dynamicRevenue.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* MODULE: CATEGORY MANAGER */}
          {/* ======================================================== */}
          {activeModule === 'categories' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-700 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
                    <Layers className="w-7 h-7 text-indigo-200" />
                    <span>Category & Sector Directory Manager</span>
                  </h2>
                  <p className="text-xs text-indigo-100 mt-1 max-w-xl">
                    Create, edit, and organize taxonomy across Nepali business sectors. Listing numbers automatically update with each business entry.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCategoryToEditInAdmin(null);
                    setIsAdminCategoryModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 font-bold text-xs shadow-md transition-all cursor-pointer self-start md:self-auto shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Category Card</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {allCategories.filter(c => c.id !== 'all').map((c) => {
                  const liveCount = getListingCountForCat(c);

                  return (
                    <div 
                      key={c.id} 
                      onClick={() => {
                        setBusinessCategoryFilter(c.name);
                        setActiveModule('businesses');
                      }}
                      className="group p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-xl hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-50/40 transition-all duration-300 space-y-2 cursor-pointer flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-extrabold text-base text-slate-900 font-['Outfit'] group-hover:text-[#1e60f2] transition-colors truncate">
                            {c.name}
                          </h3>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setCategoryToEditInAdmin(c);
                              setIsAdminCategoryModalOpen(true);
                            }}
                            title={`Edit ${c.name}`}
                            className="p-1 rounded-lg text-slate-400 hover:text-[#1e60f2] hover:bg-white transition-colors cursor-pointer shrink-0"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className="text-xs text-slate-500 group-hover:text-slate-700 transition-colors line-clamp-2 leading-relaxed mt-1">
                          {c.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span className="text-slate-400 font-medium">Slug: {c.id}</span>
                        <span className="font-extrabold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200/60">
                          {liveCount} {liveCount === 1 ? 'Listing' : 'Listings'} (Auto-updated)
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* MODULE: HOMEPAGE BUILDER */}
          {/* ======================================================== */}
          {activeModule === 'builder' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-700 text-white shadow-xl">
                <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
                  <Palette className="w-7 h-7 text-pink-200" />
                  <span>Homepage Visual Layout Builder</span>
                </h2>
                <p className="text-xs text-purple-100 mt-1 max-w-xl">
                  Toggle and order public landing page sections without code deployment.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
                {homepageSections.map((sec) => (
                  <div key={sec.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">{sec.name}</span>
                    <input
                      type="checkbox"
                      checked={sec.enabled}
                      onChange={() => {
                        setHomepageSections((prev) =>
                          prev.map((s) => (s.id === sec.id ? { ...s, enabled: !s.enabled } : s))
                        );
                        showToast(`Section "${sec.name}" visibility updated.`);
                      }}
                      className="w-4 h-4 accent-[#1e60f2] cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* MODULE: SUPPORT TICKETS */}
          {/* ======================================================== */}
          {activeModule === 'tickets' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-slate-900 text-white shadow-xl">
                <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
                  <HelpCircle className="w-7 h-7 text-blue-200" />
                  <span>Customer Support & Dispute Tickets</span>
                </h2>
                <p className="text-xs text-blue-100 mt-1 max-w-xl">
                  Resolve billing issues, profile transfer requests, and technical tickets from residents and business owners.
                </p>
              </div>

              <div className="space-y-3">
                {tickets.map((t) => (
                  <div key={t.id} className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-blue-600 font-bold">{t.ticketNo}</span>
                        <span className="font-bold text-slate-900">{t.subject}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          t.priority === 'Urgent' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          {t.priority}
                        </span>
                      </div>
                      <p className="text-slate-500 mt-1">
                        From: {t.sender} ({t.email}) • Category: {t.category} • Assigned: {t.assignedTo}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setTickets((prev) =>
                            prev.map((item) => (item.id === t.id ? { ...item, status: 'Closed' } : item))
                          );
                          showToast(`Resolved ticket ${t.ticketNo}`);
                        }}
                        className="px-4 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs transition-colors cursor-pointer"
                      >
                        {t.status === 'Closed' ? 'Resolved ✓' : 'Mark Resolved'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* MODULE: AUDIT LOGS & SECURITY */}
          {/* ======================================================== */}
          {activeModule === 'audit' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white shadow-xl">
                <h2 className="text-2xl font-black font-['Outfit'] flex items-center gap-2.5">
                  <Lock className="w-7 h-7 text-emerald-400" />
                  <span>Security Audit Trail & Access Logs</span>
                </h2>
                <p className="text-xs text-slate-300 mt-1 max-w-xl">
                  Immutable administrative action logs with IP addresses, timestamps, and security events.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs divide-y divide-slate-100 text-xs">
                {auditLogs.map((log) => (
                  <div key={log.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{log.adminName}</span>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-700">{log.action}</span>
                      </div>
                      <span className="text-[11px] text-slate-400 block mt-0.5">
                        {log.timestamp} • IP: {log.ipAddress}
                      </span>
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 self-start sm:self-auto">
                      {log.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>
      </div>

      {/* ======================================================== */}
      {/* MODALS */}
      {/* ======================================================== */}

      {/* 1. LISTING CRUD MODAL (ADD & EDIT) */}
      <AdminListingModal
        isOpen={isListingModalOpen}
        onClose={() => setIsListingModalOpen(false)}
        listingToEdit={listingToEdit}
        onSave={handleSaveListing}
      />

      {/* 2. USER CRUD MODAL (ADD & EDIT) */}
      <AdminUserModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        userToEdit={userToEdit}
        initialRole={newUserInitialRole}
        onSave={handleSaveUser}
      />

      {/* 3. IN-APP DELETION CONFIRMATION MODAL (RELIABLE IN IFRAMES) */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-100 overflow-hidden p-6 space-y-4 animate-in zoom-in-95">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto shadow-xs">
              <Trash2 className="w-6 h-6" />
            </div>

            <div className="text-center space-y-2">
              <h3 className="text-lg font-black text-slate-900 font-['Outfit']">
                {deleteTarget.type === 'listing' ? 'Delete Business Listing?' : 'Delete User Account?'}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Are you sure you want to permanently delete <strong className="text-slate-800">"{deleteTarget.name}"</strong>?
                {deleteTarget.type === 'listing'
                  ? ' This establishment will be permanently purged from directory searches, categories, and Nepal map.'
                  : ' This user profile, identity records, and access permissions will be immediately purged.'}
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="flex-1 py-2.5 rounded-2xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteTarget}
                className="flex-1 py-2.5 rounded-2xl text-xs font-extrabold text-white bg-rose-600 hover:bg-rose-700 transition-colors cursor-pointer shadow-sm flex items-center justify-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Permanently</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. MOBILE NAVIGATION DRAWER */}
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
                    ⚡
                  </div>
                  <span className="font-extrabold text-base text-slate-900 font-['Outfit']">
                    Admin Portal
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Quick Actions in Mobile Drawer */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleOpenAddListing();
                  }}
                  className="p-2.5 rounded-2xl bg-blue-50 text-blue-700 font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-blue-100"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>+ Listing</span>
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleOpenAddUser('user');
                  }}
                  className="p-2.5 rounded-2xl bg-purple-50 text-purple-700 font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-purple-100"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>+ User</span>
                </button>
              </div>

              <div className="space-y-1 text-xs font-semibold">
                {[
                  { id: 'dashboard', label: 'Dashboard Overview', icon: <LayoutGrid className="w-4 h-4 text-blue-600" /> },
                  { id: 'businesses', label: `Business Listings (${listings.length})`, icon: <Building2 className="w-4 h-4 text-blue-600" /> },
                  { id: 'users', label: `User Management (${users.length})`, icon: <Users className="w-4 h-4 text-emerald-600" /> },
                  { id: 'admin-roles', label: 'Roles & Permissions (RBAC)', icon: <Key className="w-4 h-4 text-amber-500" /> },
                  { id: 'reviews', label: 'Review Moderation', icon: <Star className="w-4 h-4 text-amber-400" /> },
                  { id: 'analytics', label: 'Platform Analytics', icon: <BarChart3 className="w-4 h-4 text-purple-600" /> },
                  { id: 'revenue', label: 'Revenue Center', icon: <BadgeDollarSign className="w-4 h-4 text-emerald-600" /> },
                  { id: 'categories', label: 'Category Manager', icon: <Layers className="w-4 h-4 text-indigo-600" /> },
                  { id: 'geo', label: 'Nepal Geographic Map', icon: <Compass className="w-4 h-4 text-cyan-600" /> },
                  { id: 'builder', label: 'Homepage Builder', icon: <Palette className="w-4 h-4 text-purple-600" /> },
                  { id: 'tickets', label: 'Support Tickets', icon: <HelpCircle className="w-4 h-4 text-blue-600" /> },
                  { id: 'audit', label: 'Audit Logs & Security', icon: <Lock className="w-4 h-4 text-rose-600" /> },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveModule(item.id as any);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-all cursor-pointer ${
                      activeModule === item.id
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
              <span className="text-[10px] text-slate-400">v3.4.0</span>
            </div>
          </div>
        </div>
      )}

      {/* 5. CATEGORY CRUD MODAL */}
      <CategoryModal
        isOpen={isAdminCategoryModalOpen}
        onClose={() => setIsAdminCategoryModalOpen(false)}
        categoryToEdit={categoryToEditInAdmin}
        onSave={(updatedCat) => {
          setAllCategories((prev) => {
            const index = prev.findIndex((c) => c.id === updatedCat.id);
            if (index >= 0) {
              const copy = [...prev];
              copy[index] = updatedCat;
              return copy;
            }
            return [...prev, updatedCat];
          });
          setToastMessage(`Category "${updatedCat.name}" saved successfully`);
        }}
        onDelete={(catId) => {
          setAllCategories((prev) => prev.filter((c) => c.id !== catId));
          setToastMessage('Category removed successfully');
        }}
        existingCategories={allCategories}
      />

      {/* 6. PROVINCE GEOGRAPHIC CRUD MODAL */}
      <ProvinceCardModal
        isOpen={isAdminProvinceModalOpen}
        onClose={() => setIsAdminProvinceModalOpen(false)}
        provinceToEdit={provinceToEditInAdmin}
        onSave={(updatedProv) => {
          setAllProvinces((prev) => {
            const index = prev.findIndex((p) => (p.id && p.id === updatedProv.id) || p.name === updatedProv.name);
            if (index >= 0) {
              const copy = [...prev];
              copy[index] = updatedProv;
              return copy;
            }
            return [...prev, updatedProv];
          });
          setToastMessage(`Province card "${updatedProv.name}" updated successfully`);
        }}
        onDelete={(provId) => {
          setAllProvinces((prev) => prev.filter((p) => p.id !== provId && p.name !== provId));
          setToastMessage('Geographic card removed successfully');
        }}
        existingProvinces={allProvinces}
      />

      {/* 7. SUPER ADMINISTRATOR PROFILE UPDATE MODAL */}
      <AdminProfileModal
        isOpen={isAdminProfileModalOpen}
        onClose={() => setIsAdminProfileModalOpen(false)}
        currentUser={currentUser}
        onSaveAdmin={(updated) => {
          if (onUpdateCurrentUser) {
            onUpdateCurrentUser({
              ...(currentUser || { role: 'superadmin' }),
              name: updated.name,
              email: updated.email,
            });
          }
          logAuditAction('Admin Profile Updated', `Admin updated profile details for ${updated.name}`);
        }}
        showToast={showToast}
      />

    </div>
  );
};
