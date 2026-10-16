export interface BlogPostPhoto {
  url: string;
  caption: string;
  photographer?: string;
  location?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  nepaliTitle?: string;
  categoryId: string; // matches CATEGORIES id (e.g. 'it-tech', 'hospitality', 'restaurants', 'healthcare', 'education', 'travel', 'retail')
  categoryName: string; // matches CATEGORIES name
  excerpt: string;
  content: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedAt: string; // YYYY-MM-DD
  readTime: string;
  coverPhoto: string;
  photos: BlogPostPhoto[];
  tags: string[];
  featured?: boolean;
  likes: number;
  views: number;
}

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    slug: 'inside-kathmandu-tech-ecosystem-2026',
    title: 'Inside Kathmandu’s Booming Tech Ecosystem: AI, Outsourcing & Global Reach',
    nepaliTitle: 'काठमाडौँको प्रविधि उद्योग: एआई, आउटसोर्सिङ र विश्वव्यापी पहुँच',
    categoryId: 'it-tech',
    categoryName: 'IT Companies',
    excerpt: 'From Kupondole tech corridors to Naxal innovation hubs, how Nepali software studios and fintech engineers are serving Fortune 500 enterprises.',
    content: `Nepal’s digital technology sector has crossed an inflection point. With over 150 registered software development companies, SaaS exporters, and artificial intelligence agencies across the Kathmandu Valley, IT export revenues have become one of Nepal’s fastest-growing foreign exchange earners.

### The Rise of Kupondole & Jhamsikhel Silicon Alley
Walking through Kupondole and Jhamsikhel, traditional residential lanes have transformed into agile engineering spaces. Companies specializing in cloud infrastructure, mobile engineering, and machine learning pipelines are employing thousands of graduates from Tribhuvan University (IOE Pulchowk) and Kathmandu University.

### Key Factors Fueling Growth:
- **Global Talent Parity:** Top-tier Nepali full-stack and DevOps engineers delivering world-class code at competitive international rates.
- **Fintech Innovation:** Platforms like Fonepay and eSewa handling millions of daily transactions, paving the way for digital payment infrastructure across the nation.
- **Remote Collaboration Infrastructure:** High-speed FTTH networks and co-working ecosystems like Workaround and Hub Nepal providing uninterrupted global operations.

As more global firms look toward South Asia for diversified engineering teams, Kathmandu stands out for its creative problem-solving and rapidly maturing startup ecosystem.`,
    author: {
      name: 'Aarav Shrestha',
      role: 'Tech & Enterprise Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    publishedAt: '2026-04-10',
    readTime: '6 min read',
    coverPhoto: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
        caption: 'Engineers collaborating inside a Kupondole technology hub with modern workstation setups.',
        photographer: 'Prashant Maharjan',
        location: 'Kupondole, Lalitpur'
      },
      {
        url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
        caption: 'Sprint planning and architecture review meeting at a Kathmandu digital agency.',
        photographer: 'Sunil Thapa',
        location: 'Naxal, Kathmandu'
      },
      {
        url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
        caption: 'Full-stack software developer debugging microservices architecture.',
        photographer: 'Bikash KC',
        location: 'Lalitpur, Nepal'
      },
      {
        url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
        caption: 'Women in Tech Nepal hackathon finalists presenting prototype applications.',
        photographer: 'Anjali Sharma',
        location: 'Babar Mahal Revisited'
      }
    ],
    tags: ['Tech & Digital', 'Software Houses', 'Kathmandu Startups', 'IT Outsourcing'],
    featured: true,
    likes: 348,
    views: 4120,
  },
  {
    id: 'post-2',
    slug: 'sustainable-hospitality-pokhara-boutique-hotels',
    title: 'The Sustainable Hospitality Revolution in Pokhara & Lakeside',
    nepaliTitle: 'पोखरा र लेकसाइडमा दिगो पर्यटन तथा बुटिक होटल क्रान्ति',
    categoryId: 'hospitality',
    categoryName: 'Hotels & Stays',
    excerpt: 'How lakeside eco-lodges, boutique resorts, and heritage Newari guesthouses are elevating Nepal’s luxury tourism standards.',
    content: `With the backdrop of the Annapurna mountain range reflected across Phewa Lake, Pokhara has quietly evolved from a backpacker haven into one of Asia’s premier destinations for experiential boutique hospitality.

### Zero-Single-Use Plastic & Solar Architecture
Newer properties along Lakeside, Sarangkot, and Begnas Lake are setting benchmarks for environmental stewardship. From rainwater harvesting and locally-sourced slate masonry to organic farm-to-table breakfast menus, modern resorts prioritize sustainability without compromising five-star luxury.

### Cultural Authenticity Meets Modern Comfort
Guests today seek immersive storytelling. Properties integrate handcrafted bamboo furnishings from Pokhara artisans, handwoven Dhaka textiles, and architectural nods to traditional Gurung stone cottages.

Whether taking in sunrise views over Machhapuchhre or winding down after the Annapurna Circuit trek, Pokhara’s hospitality operators are demonstrating how sustainable practices drive higher guest satisfaction and repeat bookings.`,
    author: {
      name: 'Sunita Gurung',
      role: 'Hospitality & Travel Writer',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    },
    publishedAt: '2026-04-08',
    readTime: '5 min read',
    coverPhoto: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
        caption: 'Panoramic view of luxury eco-resort overlooking the Phewa Lake shoreline.',
        photographer: 'Ramesh Adhikari',
        location: 'Lakeside, Pokhara'
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80',
        caption: 'Boutique bedroom suite crafted with natural Himalayan cedar and handwoven Dhaka quilts.',
        photographer: 'Rohan Shrestha',
        location: 'Sarangkot Ridge'
      },
      {
        url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
        caption: 'Open-air Ayurvedic wellness pavilion overlooking the Fishtail peak.',
        photographer: 'Pooja Pandey',
        location: 'Begnas Lake Resort'
      }
    ],
    tags: ['Hotels & Stays', 'Pokhara Tourism', 'Eco Resort', 'Luxury Travel'],
    featured: true,
    likes: 289,
    views: 3250,
  },
  {
    id: 'post-3',
    slug: 'culinary-renaissance-traditional-newari-to-modern-fusion',
    title: 'Kathmandu’s Culinary Renaissance: Traditional Newari Dining to Modern Cafés',
    nepaliTitle: 'काठमाडौँको खाना संस्कृति: मौलिक नेवारी स्वाददेखि आधुनिक क्याफेसम्म',
    categoryId: 'restaurants',
    categoryName: 'Restaurants',
    excerpt: 'An exploration of heritage bhattis in Patan, rooftop bistros in Jhamsikhel, and artisanal coffee roasters transforming Nepal’s dining scene.',
    content: `Food culture in Nepal has always been a reflection of deep community celebration and seasonal harvest. Today, Kathmandu and Lalitpur are experiencing a vibrant food renaissance where generational heritage recipes meet contemporary culinary craftsmanship.

### The Sacred Art of Samay Baji
In the historic courtyards of Patan and Bhaktapur, family-run Newari establishments continue to serve authentic Samay Baji—beaten rice (Baji), spiced buffalo choila, marinated black soybeans (bhatmas), ginger-garlic greens (chhoila), and slow-fermented aila. Food historians and international travelers alike recognize this as one of the world’s most balanced multi-element ceremonial platters.

### Artisanal Coffee: From Gulmi Highlands to Jhamsikhel Roasteries
Nepal’s shade-grown Arabica coffee from the organic slopes of Gulmi, Nuwakot, and Sindhupalchok has gained global specialty status. Specialty cafés across Jhamsikhel and Baluwatar are roasting beans in-house, highlighting single-origin flavor profiles with notes of citrus and dark chocolate.

From weekend brunch spots to late-night rooftop dining with live acoustic music, local restaurateurs are establishing Kathmandu as an internationally acclaimed food capital.`,
    author: {
      name: 'Binod Shakya',
      role: 'Food & Heritage Critic',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
    publishedAt: '2026-04-05',
    readTime: '4 min read',
    coverPhoto: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
        caption: 'Freshly roasted Nepali highland coffee and artisan brunch spread at a Patan café.',
        photographer: 'Deepak Tamang',
        location: 'Mangal Bazaar, Patan'
      },
      {
        url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
        caption: 'Signature spicy Choila and beaten rice served on traditional brass tapari.',
        photographer: 'Kavita Joshi',
        location: 'Patan Durbar Square'
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
        caption: 'Evening rooftop ambiance in Jhamsikhel with city lights of the valley.',
        photographer: 'Sujit Manandhar',
        location: 'Jhamsikhel, Lalitpur'
      }
    ],
    tags: ['Restaurants', 'Newari Food', 'Specialty Coffee', 'Kathmandu Cafes'],
    featured: false,
    likes: 412,
    views: 5120,
  },
  {
    id: 'post-4',
    slug: 'medical-excellence-nepal-super-speciality-healthcare',
    title: 'Super-Specialty Healthcare in Nepal: Tertiary Hospitals & Diagnostic Advances',
    nepaliTitle: 'नेपालमा विशिष्ट स्वास्थ्य सेवा: शिक्षण अस्पताल र अत्याधुनिक प्रविधि',
    categoryId: 'healthcare',
    categoryName: 'Hospitals & Clinics',
    excerpt: 'How institutions like TUTH, Manipal, Patan Hospital, and BPKIHS are elevating patient outcomes with modern diagnostic imaging and cardiology centers.',
    content: `Nepal’s healthcare landscape has witnessed critical upgrades in tertiary specialized care over the past decade. Where patients once needed to travel abroad for complex cardiac interventions, neurosurgery, and kidney transplants, leading medical centers across Bagmati, Gandaki, and Koshi provinces now provide world-class clinical care at a fraction of international costs.

### Tertiary Medical Hubs & Public Trust
Institutions like the Tribhuvan University Teaching Hospital (TUTH / IOM) in Maharajgunj and Patan Hospital have trained generations of physicians. With recent investments in digital cath labs, MRI spectroscopy, and laparoscopic surgical suites, treatment efficacy for trauma and chronic illnesses has significantly improved.

### Regional Decentralization
The presence of Manipal Teaching Hospital in Pokhara and B.P. Koirala Institute of Health Sciences (BPKIHS) in Dharan ensures that patients across Gandaki and eastern Nepal access advanced oncology, pediatrics, and trauma surgery without traveling to the capital.

Clicks Library’s verified healthcare directory enables families to instantly verify emergency phone lines, ICU availability, and department consultation schedules.`,
    author: {
      name: 'Dr. Saroj Karki',
      role: 'Public Health Analyst',
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=200&q=80',
    },
    publishedAt: '2026-04-03',
    readTime: '5 min read',
    coverPhoto: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
        caption: 'Modern emergency triage and trauma admission department at a major teaching hospital.',
        photographer: 'Nabin Thapa',
        location: 'Maharajgunj, Kathmandu'
      },
      {
        url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=80',
        caption: 'Specialist physicians reviewing clinical neuroimaging scans and patient records.',
        photographer: 'Nabin Thapa',
        location: 'Patan Hospital, Lagankhel'
      }
    ],
    tags: ['Hospitals & Clinics', 'Healthcare Nepal', 'Emergency Medical', 'Diagnostics'],
    featured: false,
    likes: 195,
    views: 2840,
  },
  {
    id: 'post-5',
    slug: 'nepal-higher-education-university-programs-future-skills',
    title: 'Future-Proofing Higher Education: Technical Degrees & AI Curriculums in Nepal',
    nepaliTitle: 'उच्च शिक्षामा नयाँ युग: प्राविधिक शिक्षा र एआई पाठ्यक्रम',
    categoryId: 'education',
    categoryName: 'Education',
    excerpt: 'Tribhuvan University, Kathmandu University, and Pokhara University introduce updated data science, robotics, and biotechnology degrees.',
    content: `As young Nepalis prepare for global career opportunities, universities and colleges are rapidly modernizing their academic programs. The transition from theoretical lecture formats to laboratory-centered problem solving is reshaping engineering, medicine, and business education.

### Engineering & Computing Leadership
Pulchowk Campus (IOE, TU) and Kathmandu University School of Engineering remain top destinations for the country's brightest students. Recent curriculum updates incorporate machine learning, renewable energy engineering, and cybersecurity to directly bridge industry demands.

### Practical Industry Linkages
Forward-thinking colleges are partnering directly with Kathmandu software enterprises and fintech organizations, providing students with structured summer internships and incubation grants before graduation.

For prospective students and parents, exploring verified college profiles with fee structures and accreditation details on Clicks Library makes academic decision-making transparent and reliable.`,
    author: {
      name: 'Pratima Gautam',
      role: 'Education Columnist',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    },
    publishedAt: '2026-03-28',
    readTime: '4 min read',
    coverPhoto: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
        caption: 'University students engaged in collaborative project research at an engineering campus.',
        photographer: 'Santosh Subedi',
        location: 'Dhulikhel, Kavre'
      },
      {
        url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80',
        caption: 'Biotechnology and advanced research laboratory setup for graduate scholars.',
        photographer: 'Santosh Subedi',
        location: 'Pulchowk Campus, Lalitpur'
      }
    ],
    tags: ['Education', 'Universities Nepal', 'Engineering Colleges', 'Higher Studies'],
    featured: false,
    likes: 230,
    views: 3100,
  },
  {
    id: 'post-6',
    slug: 'trekking-tourism-revival-sustainable-mountain-travel',
    title: 'The Great Himalayan Trails: Sustainable Trekking & Community Homestays',
    nepaliTitle: 'महान हिमालय पदयात्रा: दिगो पर्यटन तथा सामुदायिक होमस्टे',
    categoryId: 'travel',
    categoryName: 'Travel Agencies',
    excerpt: 'Beyond Everest and Annapurna: How licensed Nepali travel agencies and Sherpa-led expeditions are opening unexplored Himalayan circuits.',
    content: `Nepal’s majestic mountain trails have inspired travelers for generations. In 2026, the trekking industry has evolved to place indigenous mountain communities and environmental conservation at the heart of the expedition experience.

### Exploring Manaslu, Kanchenjunga & Upper Dolpo
While the classic Everest Base Camp and Annapurna Circuit remain iconic bucket-list journeys, discerning trekkers are venturing into restricted wilderness circuits. The Manaslu Circuit and Lower Dolpo offer pristine rhododendron valleys, centuries-old Buddhist gompas, and uncrowded alpine passes.

### Certified Guides & Safety Standards
Licensed Nepali agencies prioritize wilderness first aid certification, satellite communication equipment, and fair-wage porter policies. Furthermore, community homestays in places like Ghandruk, Sirubari, and Langtang ensure that tourism dollars directly empower local women’s cooperatives and rural schools.

Clicks Library connects trekkers with verified, Department of Tourism certified operators equipped to arrange permits, helicopter logistics, and tailored mountain itineraries.`,
    author: {
      name: 'Tenzing Sherpa',
      role: 'High Altitude Guide & Writer',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    },
    publishedAt: '2026-03-22',
    readTime: '6 min read',
    coverPhoto: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
        caption: 'Morning sun illuminating Himalayan peaks on the trail towards Manaslu pass.',
        photographer: 'Mingma Sherpa',
        location: 'Manaslu Circuit, Gorkha'
      },
      {
        url: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=1200&q=80',
        caption: 'Trekker ascending scenic alpine ridges with panoramic vistas of the high Himalayas.',
        photographer: 'Tenzing Sherpa',
        location: 'Khumbu Valley, Solukhumbu'
      },
      {
        url: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
        caption: 'Traditional stone prayer wheel and prayer flags fluttering at high pass.',
        photographer: 'Dorje Lama',
        location: 'Langtang Valley'
      }
    ],
    tags: ['Travel Agencies', 'Himalayan Trekking', 'Mountain Tourism', 'Adventure Travel'],
    featured: false,
    likes: 540,
    views: 6890,
  }
];
