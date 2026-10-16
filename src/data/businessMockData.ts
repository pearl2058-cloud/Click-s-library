// Rich Mock Data for Clicks Library Verified Business Dashboard

export interface BusinessKPI {
  id: string;
  label: string;
  value: string;
  count: number;
  growth: string;
  positive: boolean;
  subtext: string;
  sparkline: number[];
  iconName: string;
  color: string;
}

export const INITIAL_BUSINESS_KPIS: BusinessKPI[] = [
  {
    id: 'profile-views',
    label: 'Profile Views',
    value: '8,420',
    count: 8420,
    growth: '+24.5%',
    positive: true,
    subtext: 'vs. 6,760 last month',
    sparkline: [30, 42, 50, 62, 58, 75, 88],
    iconName: 'Eye',
    color: '#8b5cf6',
  },
  {
    id: 'search-appearances',
    label: 'Search Appearances',
    value: '14,280',
    count: 14280,
    growth: '+18.2%',
    positive: true,
    subtext: 'in Biratnagar & Koshi searches',
    sparkline: [40, 52, 60, 68, 78, 85, 96],
    iconName: 'Search',
    color: '#3b82f6',
  },
  {
    id: 'phone-clicks',
    label: 'Phone Call Clicks',
    value: '384',
    count: 384,
    growth: '+15.4%',
    positive: true,
    subtext: 'Direct patient / client dials',
    sparkline: [20, 25, 32, 28, 36, 42, 48],
    iconName: 'Phone',
    color: '#10b981',
  },
  {
    id: 'website-clicks',
    label: 'Website Clicks',
    value: '296',
    count: 296,
    growth: '+12.0%',
    positive: true,
    subtext: 'Official portal referrals',
    sparkline: [15, 20, 24, 30, 28, 35, 40],
    iconName: 'Globe',
    color: '#06b6d4',
  },
  {
    id: 'direct-inquiries',
    label: 'Direct Inquiries',
    value: '313',
    count: 313,
    growth: '+32.8%',
    positive: true,
    subtext: 'Quotes & OPD tickets',
    sparkline: [18, 22, 29, 35, 42, 50, 62],
    iconName: 'MessageSquare',
    color: '#ec4899',
  },
  {
    id: 'reviews-received',
    label: 'Reviews Received',
    value: '1,235',
    count: 1235,
    growth: '+45 new',
    positive: true,
    subtext: '980 5-star customer ratings',
    sparkline: [35, 40, 48, 55, 62, 70, 80],
    iconName: 'Star',
    color: '#f59e0b',
  },
  {
    id: 'average-rating',
    label: 'Average Rating',
    value: '4.8 / 5.0',
    count: 4.8,
    growth: '+0.2★',
    positive: true,
    subtext: 'Top 5% in Koshi Province',
    sparkline: [4.5, 4.6, 4.6, 4.7, 4.7, 4.8, 4.8],
    iconName: 'Award',
    color: '#eab308',
  },
  {
    id: 'saved-by-users',
    label: 'Saved by Users',
    value: '420',
    count: 420,
    growth: '+38 saves',
    positive: true,
    subtext: 'Bookmarked by residents',
    sparkline: [25, 30, 36, 42, 48, 55, 65],
    iconName: 'Bookmark',
    color: '#6366f1',
  },
];

export interface BusinessBooking {
  id: string;
  customerName: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
  notes?: string;
}

export const INITIAL_BOOKINGS: BusinessBooking[] = [
  {
    id: 'bk-1',
    customerName: 'Anil Adhikari',
    phone: '+977-9842019922',
    service: 'Senior Cardiology OPD Consultation',
    date: 'Today',
    time: '02:30 PM',
    status: 'Confirmed',
    notes: 'Prior ECG reports attached',
  },
  {
    id: 'bk-2',
    customerName: 'Sarita Karki',
    phone: '+977-9807218844',
    service: 'General Health Executive Checkup',
    date: 'Today',
    time: '04:15 PM',
    status: 'Confirmed',
    notes: 'Fasting blood glucose scheduled',
  },
  {
    id: 'bk-3',
    customerName: 'Bikram Thapa',
    phone: '+977-9819234455',
    service: 'Orthopedic Joint Consultation',
    date: 'Tomorrow',
    time: '11:00 AM',
    status: 'Pending',
    notes: 'Knee X-ray consultation',
  },
];

export interface PromotionOffer {
  id: string;
  title: string;
  discount: string;
  code: string;
  expiryDate: string;
  views: number;
  claims: number;
  status: 'Active' | 'Scheduled' | 'Expired';
}

export const INITIAL_PROMOTIONS: PromotionOffer[] = [
  {
    id: 'p-1',
    title: 'Dashain Festive Health Checkup Package',
    discount: '25% OFF',
    code: 'DASHAIN25',
    expiryDate: '30 Kartik 2083',
    views: 1840,
    claims: 142,
    status: 'Active',
  },
  {
    id: 'p-2',
    title: 'Free OPD Consultation for Senior Citizens (65+)',
    discount: '100% OFF',
    code: 'SENIORCARE',
    expiryDate: '15 Mangsir 2083',
    views: 3120,
    claims: 295,
    status: 'Active',
  },
];

export interface BusinessTeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Manager' | 'Marketing Staff' | 'Customer Support';
  status: 'Active' | 'Invited';
}

export const INITIAL_TEAM: BusinessTeamMember[] = [
  { id: 'tm-1', name: 'Dr. Hemant K. Shrestha', email: 'registrar@biratmedicalcollege.com.np', role: 'Owner', status: 'Active' },
  { id: 'tm-2', name: 'Bipul Sharma', email: 'bipul.opd@biratmedicalcollege.com.np', role: 'Manager', status: 'Active' },
  { id: 'tm-3', name: 'Alina Basnet', email: 'alina.marketing@biratmedicalcollege.com.np', role: 'Marketing Staff', status: 'Active' },
  { id: 'tm-4', name: 'Ramesh Chaudhary', email: 'helpdesk@biratmedicalcollege.com.np', role: 'Customer Support', status: 'Active' },
];

export interface SearchRankingKeyword {
  keyword: string;
  position: number;
  monthlySearches: number;
  change: string;
  visibility: string;
}

export const SEARCH_RANKING_KEYWORDS: SearchRankingKeyword[] = [
  { keyword: 'best teaching hospital biratnagar', position: 1, monthlySearches: 4200, change: '▲ 2 spots', visibility: 'Top #1' },
  { keyword: '24/7 emergency icu biratnagar', position: 2, monthlySearches: 3800, change: '▲ 1 spot', visibility: 'Top #2' },
  { keyword: 'mbbs college in koshi province', position: 1, monthlySearches: 2900, change: '— Steady', visibility: 'Top #1' },
  { keyword: 'ct scan and mri center morang', position: 3, monthlySearches: 1850, change: '▲ 3 spots', visibility: 'Top #3' },
  { keyword: 'cardiology heart specialist biratnagar', position: 2, monthlySearches: 1450, change: '▲ 1 spot', visibility: 'Top #2' },
];
