export interface Review {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  date: string;
  comment: string;
  verifiedStudentOrCustomer?: boolean;
  helpfulCount?: number;
  ownerResponse?: {
    text: string;
    date: string;
  };
}

export interface BusinessListing {
  id: string;
  name: string;
  nepaliName?: string;
  tagline: string;
  category: string;
  subcategory: string;
  city: string;
  district?: string;
  province?: string;
  area: string;
  address: string;
  phone: string;
  mobile: string;
  whatsapp: string;
  email: string;
  website: string;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  isFeatured: boolean;
  priceRange: 'रू' | 'रूरू' | 'रूरूरू' | 'रूरूरूरू' | '$' | '$$' | '$$$' | '$$$$' | string;
  openingHours: {
    open: string;
    close: string;
    days: string;
    isOpen24Hours?: boolean;
  };
  amenities: string[];
  description: string;
  services: string[];
  establishedYear: number;
  images: string[];
  reviews: Review[];
  affiliation?: string;
  latitude?: number;
  longitude?: number;
  claimed?: boolean;
  claimedByEmail?: string;
  clicks?: number;
  inquiries?: number;
  // Real-time live status and announcements
  realtimeStatusOverride?: 'auto' | 'open' | 'closed' | 'busy' | 'emergency-only';
  liveAnnouncement?: string;
  announcementBanner?: string;
  liveBusyLevel?: 'Low' | 'Moderate' | 'High' | 'Peak (Rush Hour)';
}

export interface BusinessClaimRequest {
  id: string;
  businessId: string;
  businessName: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  panOrRegistrationDoc: string;
  role: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
}

export interface InquiryData {
  id: string;
  businessId: string;
  businessName: string;
  userName: string;
  customerName?: string;
  userEmail: string;
  customerEmail?: string;
  userPhone: string;
  customerPhone?: string;
  message: string;
  date: string;
  status?: 'new' | 'in-progress' | 'responded' | 'archived';
  category?: string;
  serviceRequested?: string;
  confirmationCode?: string;
}

export interface ComparisonCompetitor {
  slug: string;
  name: string;
  tagline: string;
  logoText: string;
  headquarters: string;
  foundedYear: number;
  pricingModel: string;
  rating: number;
  reviewCount: number;
  verdictSummary: string;
  honestIntro: string;
  pros: string[];
  cons: string[];
  targetAudience: string;
  features: {
    aiSearch: { has: boolean; detail: string };
    directWhatsApp: { has: boolean; detail: string };
    freeListingOption: { has: boolean; detail: string };
    puUniversityCoverage: { has: boolean; detail: string };
    emergencyHotlineBoard: { has: boolean; detail: string };
    mobileResponsiveSpeed: { score: string; detail: string };
    verifiedBadgeCheck: { has: boolean; detail: string };
    mapIntegration: { has: boolean; detail: string };
    quoteInquirySystem: { has: boolean; detail: string };
  };
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface AuthUser {
  id?: string;
  email: string;
  name: string;
  username?: string;
  role: 'superadmin' | 'owner' | 'user' | string;
  businessId?: string;
  businessName?: string;
  avatar?: string;
}
