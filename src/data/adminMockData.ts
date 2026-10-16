// Rich Mock Dataset for Clicks Library Super Admin Command Center

export interface SparklinePoint {
  val: number;
}

export interface AdminKPI {
  id: string;
  label: string;
  value: number | string;
  formattedValue: string;
  trend: number; // e.g. +14.2%
  trendLabel: string;
  trendPositive: boolean;
  sparkline: number[];
  color: string;
  iconName: string;
  isLive?: boolean;
}

export const ADMIN_KPIS: AdminKPI[] = [
  {
    id: 'total-businesses',
    label: 'Total Businesses',
    value: 1428,
    formattedValue: '1,428',
    trend: 12.4,
    trendLabel: '+158 this month',
    trendPositive: true,
    sparkline: [25, 30, 38, 45, 42, 55, 68],
    color: '#2dd4bf',
    iconName: 'Building2',
  },
  {
    id: 'active-listings',
    label: 'Active Listings',
    value: 1380,
    formattedValue: '1,380',
    trend: 9.8,
    trendLabel: '96.6% active rate',
    trendPositive: true,
    sparkline: [22, 28, 35, 40, 48, 52, 60],
    color: '#38bdf8',
    iconName: 'CheckCircle2',
  },
  {
    id: 'pending-approvals',
    label: 'Pending Approvals',
    value: 48,
    formattedValue: '48',
    trend: -15.3,
    trendLabel: 'Requires review',
    trendPositive: false,
    sparkline: [60, 52, 45, 58, 42, 38, 48],
    color: '#f59e0b',
    iconName: 'Clock',
    isLive: true,
  },
  {
    id: 'total-users',
    label: 'Total Users',
    value: 8920,
    formattedValue: '8,920',
    trend: 18.5,
    trendLabel: '+1,240 new users',
    trendPositive: true,
    sparkline: [40, 45, 55, 62, 70, 82, 95],
    color: '#a855f7',
    iconName: 'Users',
  },
  {
    id: 'premium-businesses',
    label: 'Premium Businesses',
    value: 312,
    formattedValue: '312',
    trend: 24.0,
    trendLabel: '+28 upgrades',
    trendPositive: true,
    sparkline: [10, 14, 18, 22, 25, 28, 35],
    color: '#ec4899',
    iconName: 'Sparkles',
  },
  {
    id: 'monthly-revenue',
    label: 'Monthly Revenue',
    value: 440000,
    formattedValue: 'NPR 440,000',
    trend: 16.8,
    trendLabel: 'Goal: NPR 500k (88%)',
    trendPositive: true,
    sparkline: [28, 35, 42, 50, 58, 70, 88],
    color: '#10b981',
    iconName: 'BadgeDollarSign',
  },
  {
    id: 'reviews-submitted',
    label: 'Reviews Submitted',
    value: 4120,
    formattedValue: '4,120',
    trend: 8.2,
    trendLabel: '4.8★ avg platform score',
    trendPositive: true,
    sparkline: [30, 34, 40, 42, 48, 52, 60],
    color: '#f97316',
    iconName: 'Star',
  },
  {
    id: 'categories-count',
    label: 'Categories',
    value: 12,
    formattedValue: '12',
    trend: 0,
    trendLabel: 'All sectors active',
    trendPositive: true,
    sparkline: [12, 12, 12, 12, 12, 12, 12],
    color: '#6366f1',
    iconName: 'LayoutGrid',
  },
  {
    id: 'cities-covered',
    label: 'Cities Covered',
    value: 14,
    formattedValue: '14 Hubs',
    trend: 16.6,
    trendLabel: 'All 7 Provinces',
    trendPositive: true,
    sparkline: [8, 9, 10, 11, 12, 13, 14],
    color: '#06b6d4',
    iconName: 'MapPin',
  },
  {
    id: 'website-traffic',
    label: 'Website Traffic',
    value: 128400,
    formattedValue: '128.4K',
    trend: 22.1,
    trendLabel: 'Monthly unique visits',
    trendPositive: true,
    sparkline: [45, 55, 68, 80, 95, 112, 128],
    color: '#2dd4bf',
    iconName: 'Globe',
    isLive: true,
  },
  {
    id: 'search-queries',
    label: 'Search Queries',
    value: 64200,
    formattedValue: '64.2K',
    trend: 19.4,
    trendLabel: '94% success rate',
    trendPositive: true,
    sparkline: [20, 28, 35, 42, 50, 58, 64],
    color: '#3b82f6',
    iconName: 'Search',
  },
  {
    id: 'leads-generated',
    label: 'Leads Generated',
    value: 18940,
    formattedValue: '18,940',
    trend: 31.2,
    trendLabel: 'Phone & WhatsApp',
    trendPositive: true,
    sparkline: [15, 22, 30, 42, 58, 75, 95],
    color: '#14b8a6',
    iconName: 'PhoneCall',
  },
];

export interface ProvinceStat {
  id: string;
  name: string;
  nepaliName: string;
  shortDescription: string;
  businesses: number;
  users: number;
  revenueNPR: number;
  reviews: number;
  topCity: string;
  growth: string;
  baseBusinesses?: number;
  baseRevenueNPR?: number;
  color?: string;
  hoverBg?: string;
}

export const NEPAL_PROVINCES_DATA: ProvinceStat[] = [
  { 
    id: 'koshi',
    name: 'Koshi Province', 
    nepaliName: 'कोशी प्रदेश', 
    shortDescription: 'Industrial corridor, Tea gardens, Eastern universities & Biratnagar healthcare hub.',
    businesses: 412, 
    baseBusinesses: 412,
    users: 2680, 
    revenueNPR: 128000, 
    baseRevenueNPR: 128000,
    reviews: 1140, 
    topCity: 'Biratnagar / Dharan', 
    growth: '+28%',
    color: 'from-blue-500/10 to-indigo-500/10 text-blue-700 border-blue-200'
  },
  { 
    id: 'bagmati',
    name: 'Bagmati Province', 
    nepaliName: 'बागमती प्रदेश', 
    shortDescription: 'Capital valley, Central apex tertiary hospitals, software firms & financial headquarters.',
    businesses: 520, 
    baseBusinesses: 520,
    users: 3450, 
    revenueNPR: 185000, 
    baseRevenueNPR: 185000,
    reviews: 1680, 
    topCity: 'Kathmandu / Lalitpur', 
    growth: '+22%',
    color: 'from-purple-500/10 to-violet-500/10 text-purple-700 border-purple-200'
  },
  { 
    id: 'gandaki',
    name: 'Gandaki Province', 
    nepaliName: 'गण्डकी प्रदेश', 
    shortDescription: 'Tourism capital, Annapurna trekking hubs, lakeside hospitality & tech agencies.',
    businesses: 215, 
    baseBusinesses: 215,
    users: 1180, 
    revenueNPR: 62000, 
    baseRevenueNPR: 62000,
    reviews: 620, 
    topCity: 'Pokhara', 
    growth: '+19%',
    color: 'from-emerald-500/10 to-teal-500/10 text-emerald-700 border-emerald-200'
  },
  { 
    id: 'madhesh',
    name: 'Madhesh Province', 
    nepaliName: 'मधेश प्रदेश', 
    shortDescription: 'Tarai trade gateway, Mithila heritage, Birgunj dry port & agro-processing enterprises.',
    businesses: 118, 
    baseBusinesses: 118,
    users: 690, 
    revenueNPR: 28000, 
    baseRevenueNPR: 28000,
    reviews: 290, 
    topCity: 'Janakpur / Birgunj', 
    growth: '+15%',
    color: 'from-amber-500/10 to-orange-500/10 text-amber-700 border-amber-200'
  },
  { 
    id: 'lumbini',
    name: 'Lumbini Province', 
    nepaliName: 'लुम्बिनी प्रदेश', 
    shortDescription: 'Birthplace of Lord Buddha, highway connectivity, Butwal commerce & medical centers.',
    businesses: 98, 
    baseBusinesses: 98,
    users: 540, 
    revenueNPR: 22000, 
    baseRevenueNPR: 22000,
    reviews: 210, 
    topCity: 'Butwal / Nepalgunj', 
    growth: '+14%',
    color: 'from-rose-500/10 to-pink-500/10 text-rose-700 border-rose-200'
  },
  { 
    id: 'karnali',
    name: 'Karnali Province', 
    nepaliName: 'कर्णाली प्रदेश', 
    shortDescription: 'Mountain landscapes, Rara Lake eco-tourism, medicinal herbs & Birendranagar hub.',
    businesses: 35, 
    baseBusinesses: 35,
    users: 210, 
    revenueNPR: 8000, 
    baseRevenueNPR: 8000,
    reviews: 85, 
    topCity: 'Birendranagar', 
    growth: '+32%',
    color: 'from-cyan-500/10 to-sky-500/10 text-cyan-700 border-cyan-200'
  },
  { 
    id: 'sudurpashchim',
    name: 'Sudurpashchim Province', 
    nepaliName: 'सुदूरपश्चिम प्रदेश', 
    shortDescription: 'Far-western frontiers, Seti referral network, cross-border commerce & agriculture.',
    businesses: 30, 
    baseBusinesses: 30,
    users: 170, 
    revenueNPR: 7000, 
    baseRevenueNPR: 7000,
    reviews: 95, 
    topCity: 'Dhangadhi', 
    growth: '+25%',
    color: 'from-teal-500/10 to-emerald-500/10 text-teal-700 border-teal-200'
  },
];

export const SEARCH_ANALYTICS_DATA = [
  { query: 'restaurant in biratnagar', count: 4210, resultsFound: 28, trend: '+34%', category: 'Restaurants' },
  { query: 'hotel in kathmandu', count: 3890, resultsFound: 45, trend: '+18%', category: 'Hotels & Stays' },
  { query: 'hospital near me', count: 3420, resultsFound: 18, trend: '+45%', category: 'Hospitals & Clinics' },
  { query: 'best gym in itahari', count: 1840, resultsFound: 6, trend: '+62%', category: 'Fitness & Sports' },
  { query: 'tu engineering colleges dharan', count: 1650, resultsFound: 4, trend: '+29%', category: 'Education' },
  { query: 'software company biratnagar', count: 1420, resultsFound: 5, trend: '+40%', category: 'IT Companies' },
  { query: '24/7 ambulance kathmandu', count: 980, resultsFound: 3, trend: '+12%', category: 'Emergency' },
  { query: 'dental clinic biratnagar', count: 850, resultsFound: 8, trend: '+22%', category: 'Hospitals & Clinics' },
  { query: 'foreign employment consultancy pokhara', count: 720, resultsFound: 7, trend: '+15%', category: 'Education Consultancy' },
];

export const NO_RESULTS_SEARCHES = [
  { query: 'helicopter charter lukla weather', count: 340, suggestedCategory: 'Travel & Airlines' },
  { query: 'ev charging station bardibas', count: 285, suggestedCategory: 'Taxi & Transport' },
  { query: 'pet hospice lalitpur', count: 190, suggestedCategory: 'Veterinary & Pets' },
  { query: '24 hour pharmacy dhankuta', count: 140, suggestedCategory: 'Healthcare' },
];

export interface LeadAnalyticsBreakdown {
  type: string;
  count: number;
  percentage: number;
  revenueValueNPR: number;
  icon: string;
  color: string;
}

export const LEADS_DATA: LeadAnalyticsBreakdown[] = [
  { type: 'WhatsApp Direct Chat', count: 8420, percentage: 44.5, revenueValueNPR: 168000, icon: 'MessageCircle', color: '#10b981' },
  { type: 'Phone Call Clicks', count: 5640, percentage: 29.8, revenueValueNPR: 112000, icon: 'Phone', color: '#2dd4bf' },
  { type: 'Website & Portfolio Visits', count: 2890, percentage: 15.3, revenueValueNPR: 57000, icon: 'Globe', color: '#3b82f6' },
  { type: 'Email Inquiry Submissions', count: 1050, percentage: 5.5, revenueValueNPR: 21000, icon: 'Mail', color: '#a855f7' },
  { type: 'GPS Direction Requests', count: 940, percentage: 4.9, revenueValueNPR: 18000, icon: 'Navigation', color: '#f59e0b' },
];

export interface SupportTicket {
  id: string;
  ticketNo: string;
  subject: string;
  sender: string;
  email: string;
  category: 'Billing' | 'Listing Verification' | 'Technical' | 'Spam Report' | 'Account';
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'Open' | 'In Progress' | 'Waiting' | 'Closed';
  createdAt: string;
  assignedTo: string;
}

export const MOCK_TICKETS: SupportTicket[] = [
  { id: 't-1', ticketNo: '#TK-2083-049', subject: 'Urgent: Update OPD timing for Birat Medical College', sender: 'Dr. Hemant K. Shrestha', email: 'registrar@biratmedicalcollege.com.np', category: 'Listing Verification', priority: 'Urgent', status: 'In Progress', createdAt: '18 mins ago', assignedTo: 'Alex Shrestha' },
  { id: 't-2', ticketNo: '#TK-2083-048', subject: 'eSewa Payment Deducted but Featured Slot Not Activated', sender: 'Roshan Adhikari', email: 'contact@clickdigitals.com.np', category: 'Billing', priority: 'High', status: 'Open', createdAt: '45 mins ago', assignedTo: 'Finance Desk' },
  { id: 't-3', ticketNo: '#TK-2083-047', subject: 'Report defamatory fake review on Nobel Medical', sender: 'Legal Officer', email: 'admin@nobelmedical.edu.np', category: 'Spam Report', priority: 'High', status: 'Waiting', createdAt: '2 hours ago', assignedTo: 'AI Moderation' },
  { id: 't-4', ticketNo: '#TK-2083-046', subject: 'Add sub-category: Solar EPC & Inverter Dealers', sender: 'Suman Thapa', email: 'suman@himalayansolar.np', category: 'Technical', priority: 'Medium', status: 'In Progress', createdAt: '4 hours ago', assignedTo: 'Alex Shrestha' },
  { id: 't-5', ticketNo: '#TK-2083-045', subject: 'Account verification for new Pokhara resort', sender: 'Pema Gurung', email: 'pema@lakeheavenpokhara.com', category: 'Listing Verification', priority: 'Low', status: 'Closed', createdAt: '1 day ago', assignedTo: 'System Admin' },
];

export interface AuditLogItem {
  id: string;
  adminName: string;
  adminId?: string;
  action: string;
  details?: string;
  module?: 'Listing' | 'Review' | 'Billing' | 'Security' | 'User' | 'SEO' | string;
  timestamp: string;
  ipAddress?: string;
  status?: 'Success' | 'Warning' | 'Blocked' | string;
}

export const MOCK_AUDIT_LOGS: AuditLogItem[] = [
  { id: 'log-1', adminName: 'Alex Shrestha', action: 'Approved listing: Birat Medical College Teaching Hospital', module: 'Listing', timestamp: '14:22 • Bhadra 29, 2083', ipAddress: '103.104.28.12 (Biratnagar)', status: 'Success' },
  { id: 'log-2', adminName: 'AI Moderation Bot', action: 'Flagged suspicious 1-star spam review on BPKIHS Dharan', module: 'Review', timestamp: '14:02 • Bhadra 29, 2083', ipAddress: '127.0.0.1 (System Bot)', status: 'Warning' },
  { id: 'log-3', adminName: 'Finance Manager', action: 'Verified eSewa transaction #TXN-ES-91823 (NPR 15,000)', module: 'Billing', timestamp: '13:30 • Bhadra 28, 2083', ipAddress: '202.51.76.10 (Kathmandu)', status: 'Success' },
  { id: 'log-4', adminName: 'System Admin', action: 'IP 45.132.88.9 banned after 5 failed brute-force attempts', module: 'Security', timestamp: '13:25 • Bhadra 28, 2083', ipAddress: '45.132.88.9 (Blocked Proxy)', status: 'Blocked' },
  { id: 'log-5', adminName: 'Alex Shrestha', action: 'Promoted Clicks Digital Media to Featured Homepage Carousel', module: 'Listing', timestamp: '12:15 • Bhadra 28, 2083', ipAddress: '103.104.28.12 (Biratnagar)', status: 'Success' },
  { id: 'log-6', adminName: 'SEO Manager', action: 'Re-indexed sitemap.xml with 1,428 URLs to Google Search Console', module: 'SEO', timestamp: '11:00 • Bhadra 27, 2083', ipAddress: '103.10.22.4 (Lalitpur)', status: 'Success' },
];

export interface AdminRoleUser {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Admin' | 'Moderator' | 'Support Staff' | 'SEO Manager' | 'Finance Manager';
  permissions: string;
  lastLogin: string;
  status: 'Active' | 'Suspended';
}

export const MOCK_ADMIN_STAFF: AdminRoleUser[] = [
  { id: 'u-1', name: 'System Admin', email: 'admin@clickslibrary.np', role: 'Super Admin', permissions: 'Full Root Access & DB Export', lastLogin: 'Active Now', status: 'Active' },
  { id: 'u-2', name: 'Alex Shrestha', email: 'alex@clickslibrary.np', role: 'Admin', permissions: 'Listings, Approvals & Broadcasts', lastLogin: '18 mins ago', status: 'Active' },
  { id: 'u-3', name: 'Sunita Basnet', email: 'sunita@clickslibrary.np', role: 'Moderator', permissions: 'Review Moderation & Spam Filter', lastLogin: '2 hours ago', status: 'Active' },
  { id: 'u-4', name: 'Pooja Karki', email: 'support@clickslibrary.np', role: 'Support Staff', permissions: 'Customer Inquiries & Tickets', lastLogin: '1 hour ago', status: 'Active' },
  { id: 'u-5', name: 'Bikash Gautam', email: 'finance@clickslibrary.np', role: 'Finance Manager', permissions: 'eSewa/Khalti Invoices & Revenue', lastLogin: 'Yesterday', status: 'Active' },
  { id: 'u-6', name: 'Nabin Acharya', email: 'seo@clickslibrary.np', role: 'SEO Manager', permissions: 'Meta Tags, Canonical & Sitemaps', lastLogin: '3 days ago', status: 'Active' },
];

export interface AdvertisementCampaign {
  id: string;
  businessName: string;
  adType: 'Header Banner' | 'Sidebar Banner' | 'Homepage Banner' | 'Category Ads' | 'Sponsored Listing';
  placement: string;
  impressions: number;
  clicks: number;
  ctr: string;
  revenueNPR: number;
  status: 'Active' | 'Scheduled' | 'Expired';
  endDate: string;
}

export const MOCK_ADVERTISEMENTS: AdvertisementCampaign[] = [
  { id: 'ad-1', businessName: 'Birat Medical College', adType: 'Header Banner', placement: 'National Top Bar', impressions: 45200, clicks: 1840, ctr: '4.07%', revenueNPR: 65000, status: 'Active', endDate: '30 Days left' },
  { id: 'ad-2', businessName: 'Big Hotel Biratnagar', adType: 'Homepage Banner', placement: 'Hero Carousel', impressions: 68100, clicks: 3120, ctr: '4.58%', revenueNPR: 80000, status: 'Active', endDate: '14 Days left' },
  { id: 'ad-3', businessName: 'Clicks Digital Media', adType: 'Category Ads', placement: 'IT & Software Category', impressions: 24500, clicks: 1290, ctr: '5.26%', revenueNPR: 35000, status: 'Active', endDate: '45 Days left' },
  { id: 'ad-4', businessName: 'Nobel Medical College', adType: 'Sidebar Banner', placement: 'Doctor Directory Sidebar', impressions: 19800, clicks: 820, ctr: '4.14%', revenueNPR: 30000, status: 'Active', endDate: '20 Days left' },
];
