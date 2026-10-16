import { ComparisonCompetitor } from '../types/directory';

export const COMPETITORS: ComparisonCompetitor[] = [
  {
    slug: 'hamrobazaar-directory',
    name: 'Hamrobazaar Local Directory (hamrobazaar.com)',
    tagline: "Nepal's Classifieds Giant & Local Services Section",
    logoText: 'HB',
    headquarters: 'Kathmandu, Nepal',
    foundedYear: 2006,
    pricingModel: 'Free Basic Ads / Featured Boosts from रू 1,200 (NPR)',
    rating: 4.2,
    reviewCount: 980,
    verdictSummary: 'Hamrobazaar is the undisputed king of peer-to-peer second-hand classifieds in Nepal. However, for discovering verified institutions, university colleges, accredited hospitals, emergency hotlines, and instant WhatsApp business chats, Clicks Library provides a dedicated, professional, and AI-powered experience.',
    honestIntro: 'Hamrobazaar (hamrobazaar.com) is Nepal’s most popular digital classifieds portal for buying and selling second-hand electronics, vehicles, and real estate. While it has an informal "services" section, it functions as a marketplace for transient individual classifieds rather than a verified permanent directory of hospitals, universities, enterprises, and emergency services across all 7 provinces.',
    pros: [
      'Massive domestic traffic and brand awareness throughout Nepal',
      'Great for buying used motorcycles, electronics, and peer-to-peer deals',
      'Free classified postings for general users',
    ],
    cons: [
      'Listings expire or get buried quickly under thousands of casual ad posts',
      'No structured verification of college accreditations (TU, PU, KU, NMC)',
      'No AI-driven conversational local recommendations or natural language query',
      'Lacks direct 1-tap WhatsApp business inquiry with pre-filled context',
      'No dedicated 24/7 national emergency switchboard',
    ],
    targetAudience: 'Individuals buying/selling second-hand goods, casual local gig posters',
    features: {
      aiSearch: { has: false, detail: 'Traditional keyword search on ad headlines' },
      directWhatsApp: { has: false, detail: 'Basic text phone numbers; manual dialing needed' },
      freeListingOption: { has: true, detail: 'Free classified post for limited duration' },
      puUniversityCoverage: { has: false, detail: 'Informal student classifieds only; no verified academic directory' },
      emergencyHotlineBoard: { has: false, detail: 'No integrated emergency dispatch board' },
      mobileResponsiveSpeed: { score: '74/100', detail: 'Clean app; mobile web has multiple banner adverts' },
      verifiedBadgeCheck: { has: false, detail: 'Unverified user accounts mixed with business sellers' },
      mapIntegration: { has: false, detail: 'City and area text names only' },
      quoteInquirySystem: { has: false, detail: 'Public comments or private user inbox' },
    },
    faqs: [
      {
        question: 'What is the main difference between Hamrobazaar and Clicks Library?',
        answer: 'Hamrobazaar is a classifieds marketplace designed for transient buying and selling of used items. Clicks Library is an authoritative, verified institutional business and services directory featuring live opening hours (NPT), GPS map pin navigation, university affiliations, emergency dispatch, and Gemini AI search.'
      },
      {
        question: 'Can I list my business on Clicks Library for free?',
        answer: 'Yes! Any registered business, college, clinic, or service in Nepal can be submitted and claimed on Clicks Library for free (NPR 0) with official verification badges upon review.'
      },
      {
        question: 'Which is better for finding higher education institutions in Nepal?',
        answer: 'Clicks Library is purpose-built for students and families, providing constituent and affiliated university college directories (TU, PU, KU, PAHS, BPKIHS), verified fee tiers in NPR, and student reviews.'
      }
    ]
  },
  {
    slug: 'yellow-nepal',
    name: 'Yellow Nepal (yellownepal.com)',
    tagline: 'Traditional Commercial Yellow Pages & Print Directory for Nepal',
    logoText: 'YN',
    headquarters: 'Kathmandu, Nepal',
    foundedYear: 2011,
    pricingModel: 'Free Basic / Premium Banner Ads from रू 4,500/yr (NPR)',
    rating: 3.8,
    reviewCount: 310,
    verdictSummary: 'Yellow Nepal is one of the earliest digital yellow pages in the country, but its search engine feels dated and bloated with unverified listings. Clicks Library offers a modern responsive UI, AI natural language understanding, real community reviews, and active emergency service access.',
    honestIntro: 'Yellow Nepal pioneered online yellow pages in Kathmandu over a decade ago. It retains a large catalog of B2B manufacturers and corporate contacts. However, for modern consumers looking for instant phone calls, verified hours, student hostels, colleges, or interactive quotes, it feels severely outdated.',
    pros: [
      'Extensive database of historical Kathmandu trading firms & B2B wholesalers',
      'Established brand name among older corporate business owners',
      'Categories for export and industrial equipment'
    ],
    cons: [
      'Dated user interface with intrusive banner ads',
      'Many outdated phone numbers from the landline era that no longer connect',
      'No AI assistant for natural language recommendations',
      'Poor focus on Pokhara, Chitwan, and eastern/western regional institutions'
    ],
    targetAudience: 'B2B traders, government suppliers, Kathmandu industrial importers',
    features: {
      aiSearch: { has: false, detail: 'Exact keyword match only' },
      directWhatsApp: { has: false, detail: 'Phone numbers displayed as plain text' },
      freeListingOption: { has: true, detail: 'Basic listing is free; premium listings get top banner' },
      puUniversityCoverage: { has: false, detail: 'Minimal academic institution depth' },
      emergencyHotlineBoard: { has: false, detail: 'No dedicated 1-click emergency board' },
      mobileResponsiveSpeed: { score: '54/100', detail: 'Heavy desktop layout rendered on mobile' },
      verifiedBadgeCheck: { has: false, detail: 'No verification status differentiation' },
      mapIntegration: { has: false, detail: 'Text addresses only' },
      quoteInquirySystem: { has: false, detail: 'Static contact form' },
    },
    faqs: [
      {
        question: 'Is Yellow Nepal still active in 2026?',
        answer: 'Yellow Nepal still runs online, but many of its listings have not been updated since the 2010s. Clicks Library features active, verified listings with real-time open/closed indicators and updated mobile numbers.'
      },
      {
        question: 'How does Yellow Nepal compare to Clicks Library for pricing?',
        answer: 'Both platforms offer free basic business submissions. However, Clicks Library provides rich features like photo galleries, direct WhatsApp contact buttons, and verified badges without locking basic functionality behind expensive monthly agency contracts.'
      }
    ]
  },
  {
    slug: 'khojnu',
    name: 'Khojnu Nepal (khojnu.com)',
    tagline: 'Nepal Local Search Engine & Commercial Web Directory',
    logoText: 'KH',
    headquarters: 'Lalitpur, Nepal',
    foundedYear: 2016,
    pricingModel: 'Free Search / Sponsored Ads from रू 2,000/mo (NPR)',
    rating: 4.0,
    reviewCount: 280,
    verdictSummary: 'Khojnu provides a clean local search portal for general Nepali websites and businesses. Clicks Library surpasses it in structured details: actionable WhatsApp CTAs, educational affiliation badges, hospital trauma status, and live Nepal Standard Time operating hours.',
    honestIntro: 'Khojnu (meaning "to search" in Nepali) was created to give Nepal an indigenous local search platform. It indexes websites, news, and business entries. While it has an admirable clean search approach, its directory entries lack rich interactive details like verified amenity badges, direct WhatsApp quotation flows, or emergency speed-dials.',
    pros: [
      'Simple, lightweight interface without excessive advertisements',
      'Indexes personal blogs and local news portals alongside companies',
      'Fast initial page load speed'
    ],
    cons: [
      'Directory profiles are sparse with minimal detail on amenities or pricing',
      'No conversational AI to ask complex questions like "find 24/7 pediatric clinic near Patan"',
      'Lacks comprehensive college and hospital review ecosystem',
      'No direct WhatsApp chat integration for instant vendor messaging'
    ],
    targetAudience: 'Nepali web surfers, local software searchers, general business lookups',
    features: {
      aiSearch: { has: false, detail: 'Standard indexed keyword search' },
      directWhatsApp: { has: false, detail: 'Must copy/paste telephone numbers manually' },
      freeListingOption: { has: true, detail: 'Simple URL submit tool' },
      puUniversityCoverage: { has: false, detail: 'Generic web links without constituent school breakdown' },
      emergencyHotlineBoard: { has: false, detail: 'Basic text article with police/fire numbers' },
      mobileResponsiveSpeed: { score: '78/100', detail: 'Good lightweight speed but plain layout' },
      verifiedBadgeCheck: { has: false, detail: 'Unverified links' },
      mapIntegration: { has: false, detail: 'External Google search link only' },
      quoteInquirySystem: { has: false, detail: 'No in-app quotation mechanism' },
    },
    faqs: [
      {
        question: 'Is Khojnu a good alternative to Google in Nepal?',
        answer: 'Khojnu is useful for exploring local Nepali websites, but for finding verified service providers, phone numbers, and emergency care, Clicks Library offers much richer, verified, and actionable business profiles.'
      },
      {
        question: 'Can I get quotes directly through Khojnu?',
        answer: 'No, Khojnu simply provides external links or phone numbers. Clicks Library includes an in-app quote & inquiry generator plus direct WhatsApp messaging.'
      }
    ]
  },
  {
    slug: 'bizbazar',
    name: 'BizBazar Directory (bizbazar.com.np)',
    tagline: 'Nepal E-Commerce Platform & Merchant Business Directory',
    logoText: 'BB',
    headquarters: 'Kathmandu, Nepal',
    foundedYear: 2021,
    pricingModel: 'Merchant Commission / Subscription from रू 5,000/yr (NPR)',
    rating: 3.9,
    reviewCount: 195,
    verdictSummary: 'BizBazar is primarily an e-commerce shopping platform with a merchant vendor directory. Clicks Library is purpose-built as a comprehensive local discovery directory spanning colleges, healthcare, hotels, emergency hubs, and IT consultancies across all of Nepal.',
    honestIntro: 'BizBazar emerged as a prominent e-commerce marketplace in Nepal for consumer goods and retail products. It features a list of retail merchants who sell on their platform. However, it is not designed to help users find hospitals, universities, software firms, trekking agencies, or 24/7 emergency services.',
    pros: [
      'Direct online product purchasing for retail consumer items',
      'Integration with domestic delivery couriers across 77 districts',
      'Clear eSewa and Khalti checkout for goods'
    ],
    cons: [
      'Does not cater to service businesses, schools, hospitals, or consultancies',
      'No offline business discovery or physical store visitation guidance',
      'No AI assistant for tailored service recommendations',
      'Commercial storefront focus rather than unbiased local directory'
    ],
    targetAudience: 'Online retail shoppers and consumer product sellers in Nepal',
    features: {
      aiSearch: { has: false, detail: 'Product catalog search only' },
      directWhatsApp: { has: false, detail: 'Customer support ticket system' },
      freeListingOption: { has: false, detail: 'Merchant commission per sale' },
      puUniversityCoverage: { has: false, detail: 'Not applicable (e-commerce only)' },
      emergencyHotlineBoard: { has: false, detail: 'None' },
      mobileResponsiveSpeed: { score: '69/100', detail: 'Heavier e-commerce asset load' },
      verifiedBadgeCheck: { has: true, detail: 'Verified merchant KYC for sellers' },
      mapIntegration: { has: false, detail: 'Shipping address input only' },
      quoteInquirySystem: { has: false, detail: 'Shopping cart checkout only' },
    },
    faqs: [
      {
        question: 'Should I use BizBazar or Clicks Library?',
        answer: 'If you want to buy a physical consumer product online (like clothing or electronics) for home delivery, BizBazar is an e-commerce platform. If you need to find a trusted college, hospital, IT company, hotel, cafe, or emergency contact in Nepal, Clicks Library is the dedicated service.'
      }
    ]
  },
  {
    slug: 'askmenepal',
    name: 'AskMeNepal (askmenepal.com)',
    tagline: 'Service Marketplace & Job Placement Portal in Nepal',
    logoText: 'AM',
    headquarters: 'Kathmandu, Nepal',
    foundedYear: 2019,
    pricingModel: 'Lead Fee / Service Commission in NPR',
    rating: 4.2,
    reviewCount: 240,
    verdictSummary: 'AskMeNepal focuses on on-demand home service repairs (plumbing, electricians) and job listings. Clicks Library provides broader coverage of major institutions, constituent university colleges, healthcare centers, IT agencies, and smart AI matching.',
    honestIntro: 'AskMeNepal is great for hiring an on-demand plumber or checking specific vocational job listings in Kathmandu. However, when users need comprehensive institutional directories (universities, tertiary hospitals, lakeside resorts, IT consultancies, NEA EV charging stations), Clicks Library offers superior depth.',
    pros: [
      'Focused dispatch for handyman and home appliance repair tasks',
      'Job board integration for blue-collar and vocational work',
      'User rating system for dispatched technicians'
    ],
    cons: [
      'Geographically restricted largely to Kathmandu ring road',
      'Very limited coverage of Pokhara, Chitwan, and eastern Nepal institutions',
      'Cannot search or compare universities, colleges, or IT consultancies',
      'No real-time NPT opening/closing status or emergency hotline board'
    ],
    targetAudience: 'Homeowners needing on-demand repair technicians in Kathmandu Valley',
    features: {
      aiSearch: { has: false, detail: 'Category drilldown for home services' },
      directWhatsApp: { has: false, detail: 'Requires booking via centralized dispatch agent' },
      freeListingOption: { has: false, detail: 'Takes commission on technician job earnings' },
      puUniversityCoverage: { has: false, detail: 'No educational institution directory' },
      emergencyHotlineBoard: { has: false, detail: 'No emergency medical or security hub' },
      mobileResponsiveSpeed: { score: '72/100', detail: 'Decent mobile web experience' },
      verifiedBadgeCheck: { has: true, detail: 'Technician identity check' },
      mapIntegration: { has: true, detail: 'Service area radii' },
      quoteInquirySystem: { has: true, detail: 'Service ticket booking' },
    },
    faqs: [
      {
        question: 'Can I find colleges and hospitals on AskMeNepal?',
        answer: 'No, AskMeNepal is primarily an on-demand home maintenance service (electricians, cleaners) and job board. For comprehensive directories of colleges, hospitals, tech firms, and hotels, use Clicks Library.'
      }
    ]
  },
  {
    slug: 'nepalyp',
    name: 'NepalYP (nepalyp.com)',
    tagline: 'Automated Web Directory & Yellow Pages Database',
    logoText: 'NYP',
    headquarters: 'Kathmandu, Nepal',
    foundedYear: 2014,
    pricingModel: 'Free Basic / Ad Sense',
    rating: 3.7,
    reviewCount: 350,
    verdictSummary: 'NepalYP hosts a massive quantity of scraped business names, but lacks verification, active photos, and direct engagement tools. Clicks Library prioritizes high quality, verified listings with real WhatsApp links, verified reviews, and AI assistance.',
    honestIntro: 'NepalYP operates on an automated crawler directory model common in the 2010s. While it has thousands of entries, a large proportion contain disconnected landline phone numbers, obsolete fax contacts, or closed businesses. Clicks Library solves this quality problem with active verification badges.',
    pros: [
      'Huge volume of indexed company names across all provinces',
      'Open public submission forms without login barrier'
    ],
    cons: [
      'High rate of dead telephone numbers and defunct business listings',
      'Filled with third-party display banner ads and popups',
      'Zero AI features or natural language understanding',
      'No verified student reviews or photo galleries'
    ],
    targetAudience: 'Web crawlers, SEO aggregators, basic address lookups',
    features: {
      aiSearch: { has: false, detail: 'None' },
      directWhatsApp: { has: false, detail: 'None' },
      freeListingOption: { has: true, detail: 'Open unmoderated submission' },
      puUniversityCoverage: { has: false, detail: 'Scraped outdated college names' },
      emergencyHotlineBoard: { has: false, detail: 'None' },
      mobileResponsiveSpeed: { score: '58/100', detail: 'Slowed down by heavy programmatic ad scripts' },
      verifiedBadgeCheck: { has: false, detail: 'No moderation badges' },
      mapIntegration: { has: false, detail: 'None' },
      quoteInquirySystem: { has: false, detail: 'None' },
    },
    faqs: [
      {
        question: 'Why are many phone numbers on NepalYP not working?',
        answer: 'NepalYP largely scrapes historical government registries without ongoing human or automated verification. Clicks Library tests contact channels and empowers business owners to claim and maintain their listings.'
      }
    ]
  },
  {
    slug: 'google-maps-nepal',
    name: 'Google Maps & Local Search Nepal',
    tagline: 'Global Mapping Service & Crowd-Sourced Business Pins',
    logoText: 'GM',
    headquarters: 'Global / Regional',
    foundedYear: 2005,
    pricingModel: 'Free / Google Ads Local Campaigns in NPR',
    rating: 4.6,
    reviewCount: 15000,
    verdictSummary: 'Google Maps is undeniably the global giant for GPS navigation. However, in Nepal it frequently lacks local regulatory affiliations (such as Tribhuvan University vs Kathmandu University vs Pokhara University accreditation, NMC recognition), WhatsApp instant quote flows, emergency hotline boards, and local educational syllabi.',
    honestIntro: 'Google Maps is the standard tool for turn-by-turn navigation across Kathmandu and Pokhara. However, Google Maps is not an intentional directory for Nepal: it does not group constituent vs affiliated university schools, does not provide local emergency red cross numbers, and lacks direct WhatsApp chat buttons which is how 95% of business is conducted in Nepal.',
    pros: [
      'Unmatched satellite imagery and turn-by-turn road navigation in Nepal',
      'Huge volume of user photos and international tourist reviews',
      'Live traffic congestion monitoring in Kathmandu'
    ],
    cons: [
      'No understanding of Nepal educational structures (TU, PU, KU affiliations and fee structures in NPR)',
      'Lacks direct 1-tap WhatsApp business chatting pre-populated with inquiry data',
      'Emergency numbers for blood banks, tourist police, and NEA are not consolidated into a 1-tap board',
      'Fake reviews and spam competitor pins frequently plague popular spots in Nepal'
    ],
    targetAudience: 'Global travelers, general motorists, everyday commuters',
    features: {
      aiSearch: { has: true, detail: 'Google Gemini Search integration' },
      directWhatsApp: { has: false, detail: 'Standard dialer launch only; no prefilled WhatsApp inquiry' },
      freeListingOption: { has: true, detail: 'Google Business Profile' },
      puUniversityCoverage: { has: false, detail: 'Treated as generic school pins without academic details' },
      emergencyHotlineBoard: { has: false, detail: 'No dedicated national emergency switchboard' },
      mobileResponsiveSpeed: { score: '92/100', detail: 'Native app is fast; mobile web is heavy' },
      verifiedBadgeCheck: { has: true, detail: 'Postcard or video verification' },
      mapIntegration: { has: true, detail: 'Market leader in GIS mapping' },
      quoteInquirySystem: { has: false, detail: 'Limited to Google Business Chat where enabled' },
    },
    faqs: [
      {
        question: 'Why use Clicks Library if I already have Google Maps?',
        answer: 'Google Maps is built for navigation, while Clicks Library is built for contextual discovery in Nepal. We provide curated academic directories, constituent school rankings, 1-tap WhatsApp messaging (Nepal’s preferred communication method), and verified emergency boards.'
      },
      {
        question: 'Can I use both together?',
        answer: 'Absolutely! Every listing on Clicks Library includes direct coordinate navigation and addresses so you can navigate with ease.'
      }
    ]
  }
];
