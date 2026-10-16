export interface CalendarEvent {
  id: string;
  title: string;
  nepaliTitle?: string;
  category: 'holiday' | 'expo' | 'conference' | 'networking' | 'workshop' | 'opening';
  type: string;
  date: string; // YYYY-MM-DD
  endDate?: string;
  time: string;
  location: string;
  city?: string;
  province?: string;
  organizer: string;
  isOfficialHoliday?: boolean;
  bsDate?: string; // Bikram Sambat date (e.g., 2083 Baisakh 01)
  description: string;
  ticketInfo?: string;
  badgeColor?: 'emerald' | 'blue' | 'indigo' | 'purple' | 'amber' | 'rose';
  featured?: boolean;
  websiteUrl?: string;
  registrationLink?: string;
  contactEmail?: string;
}

export const INITIAL_CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Nepali New Year 2083 (Nawa Barsha / Bisket Jatra)',
    nepaliTitle: 'नयाँ वर्ष २०८३ / विस्कट जात्रा',
    category: 'holiday',
    type: 'National Public Holiday',
    date: '2026-04-14',
    endDate: '2026-04-14',
    time: 'All Day',
    location: 'Nationwide / Bhaktapur Durbar Square',
    city: 'Nationwide',
    province: 'All Provinces',
    organizer: 'Government of Nepal',
    isOfficialHoliday: true,
    bsDate: '2083 Baisakh 01',
    description: 'Official national public holiday celebrating the Nepali New Year (Baisakh 1, Bikram Sambat 2083). Historic chariot processions and Bisket Jatra celebrated throughout Bhaktapur and Thimi.',
    badgeColor: 'emerald',
    featured: true
  },
  {
    id: 'evt-2',
    title: 'CAN InfoTech 2026 - Nepal Premier ICT Trade Fair',
    nepaliTitle: 'क्यान इन्फोटेक २०२६',
    category: 'expo',
    type: 'ICT & Startup Exhibition',
    date: '2026-04-18',
    endDate: '2026-04-22',
    time: '10:00 AM - 05:30 PM',
    location: 'Bhrikutimandap Exhibition Hall, Pradarshani Marg, Kathmandu',
    city: 'Kathmandu',
    province: 'Bagmati Province',
    organizer: 'Computer Association of Nepal (CAN Federation)',
    isOfficialHoliday: false,
    bsDate: '2083 Baisakh 05 - 09',
    description: 'Nepal’s premier flagship exhibition for tech companies, ISPs, software houses, AI startups, fintech products, and electronics distributors. Over 200 interactive stalls.',
    ticketInfo: 'Free for students in uniform / NPR 100 General',
    badgeColor: 'blue',
    featured: true
  },
  {
    id: 'evt-3',
    title: 'Kathmandu Founders & Angel Investor Pitch Night',
    nepaliTitle: 'काठमाडौँ फाउन्डर्स तथा एन्जेल इन्भेस्टर पिच',
    category: 'networking',
    type: 'Venture & Seed Networking',
    date: '2026-04-20',
    endDate: '2026-04-20',
    time: '05:00 PM - 08:30 PM',
    location: 'Aloft Kathmandu Thamel, Chhaya Center, Kathmandu',
    city: 'Kathmandu',
    province: 'Bagmati Province',
    organizer: 'Nepal Entrepreneurs Hub & NYEF',
    isOfficialHoliday: false,
    bsDate: '2083 Baisakh 07',
    description: 'Quarterly curated pitch session connecting 12 early-stage Nepali founders with venture capitalists, diaspora angel investors, and industry executives.',
    ticketInfo: 'RSVP Required for Selected Founders & Angels',
    badgeColor: 'indigo',
    featured: false
  },
  {
    id: 'evt-4',
    title: 'Loktantra Diwas (National Democracy Day)',
    nepaliTitle: 'लोकतन्त्र दिवस',
    category: 'holiday',
    type: 'National Public Holiday',
    date: '2026-04-24',
    endDate: '2026-04-24',
    time: 'All Day',
    location: 'Nationwide',
    city: 'All Cities',
    province: 'All Provinces',
    organizer: 'Government of Nepal',
    isOfficialHoliday: true,
    bsDate: '2083 Baisakh 11',
    description: 'National holiday commemorating the historic restoration of democracy in 2006 (2063 BS). All banks, government departments, and educational institutions remain closed.',
    badgeColor: 'emerald',
    featured: false
  },
  {
    id: 'evt-5',
    title: 'Nepal Hospitality & Sustainable Tourism Summit 2026',
    nepaliTitle: 'नेपाल हस्पिटालिटी तथा पर्यटन सम्मेलन पोखरा',
    category: 'conference',
    type: 'Industry Conclave',
    date: '2026-04-27',
    endDate: '2026-04-28',
    time: '09:00 AM - 05:00 PM',
    location: 'Pokhara Grande Hotel & Convention Centre, Pardi, Pokhara',
    city: 'Pokhara',
    province: 'Gandaki Province',
    organizer: 'Hotel Association Nepal (HAN) & Pokhara Tourism Council',
    isOfficialHoliday: false,
    bsDate: '2083 Baisakh 14 - 15',
    description: 'Gathering of over 350 boutique hoteliers, adventure operators, airlines, and eco-resort owners focusing on international visitor acquisition, quality hospitality standards, and digital booking adoption.',
    ticketInfo: 'NPR 2,500 Full Access Pass (Includes Networking Lunch)',
    badgeColor: 'purple',
    featured: true
  },
  {
    id: 'evt-6',
    title: 'International Labour Day (Majdoor Diwas)',
    nepaliTitle: 'अन्तर्राष्ट्रिय श्रमिक दिवस',
    category: 'holiday',
    type: 'National Public Holiday',
    date: '2026-05-01',
    endDate: '2026-05-01',
    time: 'All Day',
    location: 'Nationwide',
    city: 'All Cities',
    province: 'All Provinces',
    organizer: 'Government of Nepal',
    isOfficialHoliday: true,
    bsDate: '2083 Baisakh 18',
    description: 'Official national holiday celebrating the labor movement and workers’ rights across Nepal.',
    badgeColor: 'emerald',
    featured: false
  },
  {
    id: 'evt-7',
    title: 'Nepal Buildcon & Green Architecture Expo 2026',
    nepaliTitle: 'नेपाल बिल्डकन तथा ग्रीन आर्किटेक्चर प्रदर्शनी',
    category: 'expo',
    type: 'Infrastructure & Building Materials',
    date: '2026-05-08',
    endDate: '2026-05-11',
    time: '10:00 AM - 06:00 PM',
    location: 'Bhrikutimandap Exhibition Ground, Kathmandu',
    city: 'Kathmandu',
    province: 'Bagmati Province',
    organizer: 'Federation of Contractors Associations of Nepal (FCAN)',
    isOfficialHoliday: false,
    bsDate: '2083 Baisakh 25 - 28',
    description: 'Largest international building exhibition in the Himalayas, highlighting eco-friendly timber, seismic structural reinforcement, modular steel, and solar thermal designs.',
    ticketInfo: 'Free Entry with Business Card / Registration',
    badgeColor: 'blue',
    featured: true
  },
  {
    id: 'evt-8',
    title: 'Buddha Jayanti & Ubhauli Parva (Full Moon)',
    nepaliTitle: 'बुद्ध जयन्ती तथा उभौली पर्व (पूर्णिमा)',
    category: 'holiday',
    type: 'National Public & Cultural Holiday',
    date: '2026-05-12',
    endDate: '2026-05-12',
    time: 'All Day',
    location: 'Lumbini Sacred Garden, Swayambhu, Boudha & Nationwide',
    city: 'Lumbini & Nationwide',
    province: 'All Provinces',
    organizer: 'Government of Nepal & Lumbini Development Trust',
    isOfficialHoliday: true,
    bsDate: '2083 Baisakh 29',
    description: 'Holy triple-anniversary of the birth, enlightenment, and nirvana of Lord Gautama Buddha at Lumbini. Also coincides with Kirat Ubhauli harvest blessings.',
    badgeColor: 'emerald',
    featured: true
  },
  {
    id: 'evt-9',
    title: 'Corporate Tax, VAT & Audit Filing Clinic 2083',
    nepaliTitle: 'कर, भ्याट तथा लेखापरीक्षण कार्यशाला २०८३',
    category: 'workshop',
    type: 'Legal & Accounting Masterclass',
    date: '2026-05-16',
    endDate: '2026-05-16',
    time: '11:00 AM - 04:00 PM',
    location: 'Hotel Himalaya, Kupondole Heights, Lalitpur',
    city: 'Lalitpur',
    province: 'Bagmati Province',
    organizer: 'Institute of Chartered Accountants of Nepal (ICAN) & Clicks Library',
    isOfficialHoliday: false,
    bsDate: '2083 Jestha 02',
    description: 'Executive crash course addressing Inland Revenue Department (IRD) computerized billing laws, TDS thresholds, fiscal year closing, and penalty exemptions for Nepali private enterprises.',
    ticketInfo: 'NPR 1,200 (Includes Handouts & Certificate)',
    badgeColor: 'amber',
    featured: false
  },
  {
    id: 'evt-10',
    title: 'Central Nepal Agri-Tech & Cold-Chain Expo',
    nepaliTitle: 'चितवन कृषि तथा डेरी नवप्रवर्तन मेला',
    category: 'expo',
    type: 'Agriculture & Dairy Trade Fair',
    date: '2026-05-22',
    endDate: '2026-05-24',
    time: '09:30 AM - 05:30 PM',
    location: 'Chitwan Expo Center, Bharatpur, Chitwan',
    city: 'Bharatpur',
    province: 'Bagmati Province',
    organizer: 'Chitwan Industry Association',
    isOfficialHoliday: false,
    bsDate: '2083 Jestha 08 - 10',
    description: 'Showcase of precision farming tools, solar-powered cold stores, poultry automation, and organic export packaging for the central economic belt.',
    ticketInfo: 'NPR 50 General / Free for Agro Cooperatives',
    badgeColor: 'blue',
    featured: false
  },
  {
    id: 'evt-11',
    title: 'Ganatantra Diwas (Republic Day)',
    nepaliTitle: 'गणतन्त्र दिवस',
    category: 'holiday',
    type: 'National Public Holiday',
    date: '2026-05-29',
    endDate: '2026-05-29',
    time: 'All Day',
    location: 'Army Pavilion Tundikhel, Kathmandu & Nationwide',
    city: 'Nationwide',
    province: 'All Provinces',
    organizer: 'Government of Nepal',
    isOfficialHoliday: true,
    bsDate: '2083 Jestha 15',
    description: 'National holiday celebrating the founding of the Federal Democratic Republic of Nepal in 2008 (2065 BS). Special military parade at Tundikhel.',
    badgeColor: 'emerald',
    featured: false
  },
  {
    id: 'evt-12',
    title: 'Eastern Nepal Trade & Logistics Conclave',
    nepaliTitle: 'विराटनगर सीमापार व्यापार तथा लजिस्टिक फोरम',
    category: 'conference',
    type: 'Cross-Border Commerce Forum',
    date: '2026-06-05',
    endDate: '2026-06-06',
    time: '10:00 AM - 04:30 PM',
    location: 'Hotel Harrison Palace, Biratnagar, Morang',
    city: 'Biratnagar',
    province: 'Koshi Province',
    organizer: 'Morang Merchants’ Association & FNCCI Koshi',
    isOfficialHoliday: false,
    bsDate: '2083 Jestha 22 - 23',
    description: 'Strategic conference bringing together eastern industrial manufacturers, customs clearing agents, dry port directors, and banking leaders to accelerate bilateral trade and freight transit.',
    ticketInfo: 'Delegate Pass NPR 2,000',
    badgeColor: 'indigo',
    featured: true
  }
];

export const CALENDAR_CATEGORIES = [
  { id: 'all', name: 'All Events', label: 'All Calendar Entries', count: 12 },
  { id: 'holiday', name: 'Public Holidays', label: 'Government & Bank Holidays', count: 5, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
  { id: 'expo', name: 'Trade Expos & Fairs', label: 'Exhibitions & B2B Fairs', count: 3, color: 'text-blue-700 bg-blue-50 border-blue-200' },
  { id: 'conference', name: 'Conferences & Summits', label: 'Industry & Business Summits', count: 2, color: 'text-purple-700 bg-purple-50 border-purple-200' },
  { id: 'networking', name: 'Networking & Meets', label: 'Founders & Investor Meets', count: 1, color: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
  { id: 'workshop', name: 'Workshops & Training', label: 'Executive Masterclasses', count: 1, color: 'text-amber-700 bg-amber-50 border-amber-200' },
];

export const NEPALI_MONTHS = [
  { bs: 'Baisakh', nepali: 'वैशाख', en: 'Apr - May' },
  { bs: 'Jestha', nepali: 'जेठ', en: 'May - Jun' },
  { bs: 'Ashadh', nepali: 'असार', en: 'Jun - Jul' },
  { bs: 'Shrawan', nepali: 'साउन', en: 'Jul - Aug' },
  { bs: 'Bhadra', nepali: 'भदौ', en: 'Aug - Sep' },
  { bs: 'Ashwin', nepali: 'असोज', en: 'Sep - Oct' },
  { bs: 'Kartik', nepali: 'कात्तिक', en: 'Oct - Nov' },
  { bs: 'Mangsir', nepali: 'मंसिर', en: 'Nov - Dec' },
  { bs: 'Poush', nepali: 'पुस', en: 'Dec - Jan' },
  { bs: 'Magh', nepali: 'माघ', en: 'Jan - Feb' },
  { bs: 'Falgun', nepali: 'फागुन', en: 'Feb - Mar' },
  { bs: 'Chaitra', nepali: 'चैत', en: 'Mar - Apr' },
];
