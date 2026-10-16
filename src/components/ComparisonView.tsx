import React, { useEffect, useState } from 'react';
import { 
  Scale, 
  Check, 
  X, 
  ArrowRight, 
  Star, 
  ShieldCheck, 
  Building2, 
  HelpCircle, 
  ChevronDown, 
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Award
} from 'lucide-react';
import { COMPETITORS } from '../data/comparisonsData';
import { ComparisonCompetitor } from '../types/directory';

interface ComparisonViewProps {
  currentSlug?: string;
  onNavigate: (view: string, slug?: string) => void;
  onOpenAddBusiness: () => void;
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({
  currentSlug,
  onNavigate,
  onOpenAddBusiness,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Find active competitor if slug is provided
  const activeCompetitor = currentSlug 
    ? COMPETITORS.find(c => c.slug === currentSlug) 
    : null;

  // Sync title, meta tags, and inject Schema.org JSON-LD dynamically
  useEffect(() => {
    let title = "Directory Comparisons & Alternatives in Nepal 2026 | Clicks Library";
    let metaDesc = "Compare Clicks Library against Yellow Nepal, Khojnu, BizBazar, Hamrobazaar, and others. Discover features, pricing in NPR, real-time operating hours, and the best directory.";

    if (activeCompetitor) {
      title = `Clicks Library vs ${activeCompetitor.name}: Features, Pricing & Which is Better in 2026`;
      metaDesc = `In-depth 2026 comparison between Clicks Library and ${activeCompetitor.name}. Compare live NPT hours, free listings, WhatsApp contact, verified universities, and verdict.`;
    }

    document.title = title;

    let metaTag = document.querySelector('meta[name="description"]');
    if (metaTag) {
      metaTag.setAttribute('content', metaDesc);
    }

    // Structured data JSON-LD (Product, FAQPage, BreadcrumbList)
    const scriptId = 'structured-data-comparison';
    let scriptTag = document.getElementById(scriptId) as HTMLScriptElement;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = scriptId;
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    if (activeCompetitor) {
      const schemaData = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Product',
            name: 'Clicks Library',
            description: "Nepal's premier verified business directory library.",
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: '4.9',
              reviewCount: '1240',
            },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'NPR',
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: window.location.origin,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Compare Directory Tools',
                item: `${window.location.origin}/compare`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: `${activeCompetitor.name} vs Clicks Library`,
                item: `${window.location.origin}/compare/${activeCompetitor.slug}`,
              },
            ],
          },
          {
            '@type': 'FAQPage',
            mainEntity: activeCompetitor.faqs.map(f => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: f.answer,
              },
            })),
          },
        ],
      };
      scriptTag.text = JSON.stringify(schemaData);
    } else {
      // Hub schema
      const hubSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: window.location.origin,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Compare Directory Platforms in Nepal',
            item: `${window.location.origin}/compare`,
          },
        ],
      };
      scriptTag.text = JSON.stringify(hubSchema);
    }

    return () => {
      // clean up schema on unmount or change
      const s = document.getElementById(scriptId);
      if (s) s.remove();
    };
  }, [activeCompetitor]);

  // RENDER COMPARISON HUB (IF NO SLUG SPECIFIED)
  if (!activeCompetitor) {
    return (
      <div className="min-h-screen bg-slate-950/40 py-10 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-6xl mx-auto space-y-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-400">
            <button onClick={() => onNavigate('home')} className="hover:text-cyan-400 cursor-pointer">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-cyan-400">Compare Directory Tools</span>
          </nav>

          {/* Hub Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-800/60 text-xs font-bold text-cyan-300">
              <Scale className="w-4 h-4 text-cyan-400" />
              <span>Independent 2026 Directory Research</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Best Nepal Business Directories & Yellow Pages in 2026
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              We tested, ranked, and compared Clicks Library against top local search portals, yellow pages, and aggregators. See honest benchmarks on verification, WhatsApp integration and mobile speed.
            </p>
          </div>

          {/* Competitor Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPETITORS.map((comp) => (
              <div
                key={comp.slug}
                className="bg-slate-900/80 hover:bg-slate-850/95 backdrop-blur-xl rounded-3xl border border-slate-800/80 hover:border-cyan-500/50 shadow-xl hover:shadow-cyan-950/30 transition-all duration-300 flex flex-col justify-between p-6 group text-white cursor-pointer"
                onClick={() => onNavigate('compare-item', comp.slug)}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-slate-800 text-white group-hover:bg-cyan-500/20 group-hover:text-cyan-300 font-extrabold text-lg flex items-center justify-center transition-colors font-['Outfit'] border border-slate-700/60">
                      {comp.logoText}
                    </div>
                    <div className="flex items-center gap-1 text-amber-400 text-xs font-bold bg-amber-950/70 border border-amber-800/60 px-2 py-1 rounded-lg">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{comp.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  <h2 className="font-extrabold text-xl text-white group-hover:text-cyan-400 transition-colors font-['Outfit']">
                    {comp.name}
                  </h2>

                  <p className="text-xs text-slate-400 font-medium">
                    HQ: {comp.headquarters} • Founded {comp.foundedYear}
                  </p>

                  <p className="text-sm text-slate-300 line-clamp-3 leading-relaxed">
                    {comp.verdictSummary}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">
                    Pricing: {comp.pricingModel.split('/')[0]}
                  </span>

                  <button
                    onClick={() => onNavigate('compare-item', comp.slug)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 group-hover:text-red-700 group-hover:translate-x-0.5 transition-all cursor-pointer"
                  >
                    <span>Read Full Comparison</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Conversion CTA */}
          <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white text-center space-y-6 shadow-2xl">
            <h2 className="text-2xl sm:text-4xl font-extrabold font-['Outfit']">
              Why 5,000+ Businesses Choose Clicks Library
            </h2>
            <p className="max-w-2xl mx-auto text-slate-300 text-sm sm:text-base leading-relaxed">
              Experience the modern difference: verified nationwide listings across all 7 provinces, 1-tap WhatsApp quotes, tariffs in NPR, and real-time NPT status.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={onOpenAddBusiness}
                className="px-6 py-3.5 rounded-xl font-bold text-sm bg-red-600 hover:bg-red-700 text-white shadow-lg transition-all cursor-pointer"
              >
                List Your Business for Free
              </button>
              <button
                onClick={() => onNavigate('home')}
                className="px-6 py-3.5 rounded-xl font-bold text-sm bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all cursor-pointer"
              >
                Explore Full Directory
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // RENDER INDIVIDUAL COMPETITOR COMPARISON PAGE
  return (
    <div className="min-h-screen bg-slate-950/40 py-8 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-400">
          <button onClick={() => onNavigate('home')} className="hover:text-cyan-400 cursor-pointer">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button onClick={() => onNavigate('compare-hub')} className="hover:text-cyan-400 cursor-pointer">
            Compare
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-cyan-400 truncate">{activeCompetitor.name}</span>
        </nav>

        {/* Page Header / H1 */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-800/60 text-cyan-300 text-xs font-bold">
            <Scale className="w-4 h-4 text-cyan-400" />
            <span>2026 Directory Head-to-Head</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Clicks Library vs {activeCompetitor.name}: Features, Pricing & Which is Better in 2026
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-4xl">
            {activeCompetitor.honestIntro}
          </p>
        </div>

        {/* Side-by-Side Winner Verdict Card */}
        <div className="bg-slate-900/80 backdrop-blur-xl rounded-3xl border border-slate-800/80 p-6 sm:p-8 shadow-xl space-y-6 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold border border-amber-400/30">
              <Award className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit']">
                The Quick Verdict
              </h2>
              <p className="text-xs text-slate-400">Independent analysis by Nepal directory researchers</p>
            </div>
          </div>

          <p className="text-slate-200 text-base leading-relaxed bg-slate-950/60 p-5 rounded-2xl border border-slate-800/80">
            {activeCompetitor.verdictSummary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-5 rounded-2xl bg-emerald-950/60 border border-emerald-800/60 space-y-2 text-emerald-200">
              <h3 className="font-extrabold text-sm text-emerald-300 flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Why Clicks Library Wins:</span>
              </h3>
              <ul className="text-xs text-emerald-200/90 space-y-1.5 pl-2">
                <li>• 1-tap WhatsApp business chat prefilled with question context</li>
                <li>• Real-time Nepal Standard Time (NPT) opening hours monitoring</li>
                <li>• Transparent pricing & tariff schedules exclusively in NPR (रू)</li>
                <li>• 24/7 national emergency switchboard (100, 102, 101, 1144, 1180)</li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-slate-850/80 border border-slate-700/80 space-y-2 text-slate-300">
              <h3 className="font-extrabold text-sm text-white flex items-center gap-1.5">
                <span>When {activeCompetitor.name} is Suitable:</span>
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Best suited for: <span className="font-bold text-white">{activeCompetitor.targetAudience}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Feature Comparison Matrix Table */}
        <div className="space-y-4">
          <h2 className="text-2xl font-extrabold text-white font-['Outfit']">
            Comprehensive Feature Matrix Comparison
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Side-by-side technical and operational capabilities evaluated in September 2026.
          </p>

          <div className="bg-slate-900/80 backdrop-blur-xl rounded-3xl border border-slate-800/80 overflow-hidden shadow-xl text-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-slate-950/90 text-white border-b border-slate-800">
                    <th className="p-4 sm:p-5 font-bold">Key Evaluation Criteria</th>
                    <th className="p-4 sm:p-5 font-bold">Clicks Library</th>
                    <th className="p-4 sm:p-5 font-bold">{activeCompetitor.name}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-xs sm:text-sm">
                  

                  {/* Row 2: WhatsApp Chat */}
                  <tr className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-white">
                      1-Tap WhatsApp Direct Vendor Messaging
                    </td>
                    <td className="p-4 sm:p-5 text-emerald-300 bg-emerald-950/40 font-medium">
                      <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>Yes, prefilled messages</span>
                      </div>
                      <span className="text-xs text-slate-400 block mt-0.5">Instant communication without saving numbers</span>
                    </td>
                    <td className="p-4 sm:p-5 text-slate-300">
                      <div className="flex items-center gap-1.5 font-semibold">
                        {activeCompetitor.features.directWhatsApp.has ? <Check className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-rose-400" />}
                        <span>{activeCompetitor.features.directWhatsApp.detail}</span>
                      </div>
                    </td>
                  </tr>

                  {/* Row 3: Free Listing */}
                  <tr className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-white">
                      Free Listing Creation & Claiming
                    </td>
                    <td className="p-4 sm:p-5 text-emerald-300 bg-emerald-950/40 font-medium">
                      <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>100% Free Forever</span>
                      </div>
                      <span className="text-xs text-slate-400 block mt-0.5">Instant setup with photo galleries</span>
                    </td>
                    <td className="p-4 sm:p-5 text-slate-300">
                      <div className="flex items-center gap-1.5 font-semibold">
                        <span>{activeCompetitor.features.freeListingOption.detail}</span>
                      </div>
                    </td>
                  </tr>

                  {/* Row 4: Pokhara University Coverage */}
                  <tr className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-white">
                      Pokhara University Colleges & Hostels
                    </td>
                    <td className="p-4 sm:p-5 text-emerald-300 bg-emerald-950/40 font-medium">
                      <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>Constituent & Affiliated Hub</span>
                      </div>
                      <span className="text-xs text-slate-400 block mt-0.5">PUSB, SOE, SHAS, NCIT, Apex & student hostels</span>
                    </td>
                    <td className="p-4 sm:p-5 text-slate-300">
                      <div className="flex items-center gap-1.5 font-semibold">
                        <span>{activeCompetitor.features.puUniversityCoverage.detail}</span>
                      </div>
                    </td>
                  </tr>

                  {/* Row 5: Emergency Switchboard */}
                  <tr className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-white">
                      National 24/7 Emergency Speed-Dial Board
                    </td>
                    <td className="p-4 sm:p-5 text-emerald-300 bg-emerald-950/40 font-medium">
                      <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>Dedicated 1-Tap Board</span>
                      </div>
                      <span className="text-xs text-slate-400 block mt-0.5">Police 100, Ambulance 102, Fire 101, Blood Banks</span>
                    </td>
                    <td className="p-4 sm:p-5 text-slate-300">
                      <div className="flex items-center gap-1.5 font-semibold">
                        {activeCompetitor.features.emergencyHotlineBoard.has ? <Check className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-rose-400" />}
                        <span>{activeCompetitor.features.emergencyHotlineBoard.detail}</span>
                      </div>
                    </td>
                  </tr>

                  {/* Row 6: Speed & Mobile UX */}
                  <tr className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-white">
                      Mobile Performance & Speed Score
                    </td>
                    <td className="p-4 sm:p-5 text-emerald-300 bg-emerald-950/40 font-medium">
                      <span className="font-extrabold text-emerald-300 text-sm">98/100 (Instant SPA)</span>
                      <span className="text-xs text-slate-400 block mt-0.5">Optimized for Nepal 4G mobile connections</span>
                    </td>
                    <td className="p-4 sm:p-5 text-slate-300">
                      <span className="font-bold text-white">{activeCompetitor.features.mobileResponsiveSpeed.score}</span>
                      <span className="text-xs text-slate-400 block mt-0.5">{activeCompetitor.features.mobileResponsiveSpeed.detail}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Pros & Cons Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Competitor Pros & Cons */}
          <div className="bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-slate-800/80 shadow-xl space-y-4 text-white">
            <h3 className="font-extrabold text-lg text-white font-['Outfit']">
              {activeCompetitor.name}: Pros & Cons
            </h3>

            <div className="space-y-2">
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Strengths:</h4>
              <ul className="space-y-1 text-xs text-slate-300">
                {activeCompetitor.pros.map((p, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-800">
              <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider">Weaknesses:</h4>
              <ul className="space-y-1 text-xs text-slate-300">
                {activeCompetitor.cons.map((c, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <X className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Clicks Library Highlights */}
          <div className="bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-slate-800/80 shadow-xl space-y-4 text-white">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              <h3 className="font-extrabold text-lg text-white font-['Outfit']">
                Why Users Prefer Clicks Library
              </h3>
            </div>

            <div className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <p>
                <strong className="text-white">Nationwide Verified Grounding:</strong> We specifically verify university accreditations (TU, PU, KU), Nepal Medical Council (NMC) approvals, and active WhatsApp telephone lines across all 7 provinces so citizens don't waste time on defunct listings.
              </p>
              <p>
                <strong className="text-white">Built for Nepal’s Lifestyle:</strong> Connect with business owners directly on WhatsApp or submit quick quote requests in Nepalese Rupees (रू / NPR).
              </p>
              <p>
                <strong className="text-white">Live Nepal Standard Time (NPT) Verification:</strong> Real-time operational schedules calculate dynamic open/closed status live so you never arrive at a closed hospital clinic, bank branch, or college administration desk.
              </p>
            </div>
          </div>
        </div>

        {/* Search Query FAQs Section */}
        <div className="bg-slate-900/80 backdrop-blur-xl rounded-3xl border border-slate-800/80 p-6 sm:p-8 shadow-xl space-y-4 text-white">
          <div className="flex items-center gap-2 mb-2">
            <HelpCircle className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit']">
              Frequently Asked Questions: {activeCompetitor.name} vs Clicks Library
            </h2>
          </div>

          <div className="space-y-3">
            {activeCompetitor.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="border border-slate-800/80 rounded-2xl overflow-hidden transition-colors bg-slate-950/60"
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-4 text-left font-bold text-sm text-white hover:bg-slate-800/60 transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform ${
                      openFaqIndex === idx ? 'rotate-180 text-cyan-400' : ''
                    }`}
                  />
                </button>
                {openFaqIndex === idx && (
                  <div className="p-4 pt-0 text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/80">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Explore Other Comparisons Grid */}
        <div className="space-y-4 pt-4">
          <h3 className="font-extrabold text-lg text-white font-['Outfit']">
            Explore Other Nepal Directory Comparisons
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {COMPETITORS.filter(c => c.slug !== activeCompetitor.slug).map(c => (
              <button
                key={c.slug}
                onClick={() => onNavigate('compare-item', c.slug)}
                className="p-3 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800/80 hover:border-cyan-500/50 text-left transition-all cursor-pointer group shadow-md text-white"
              >
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">vs</span>
                <span className="text-xs font-bold text-slate-200 group-hover:text-cyan-400 transition-colors line-clamp-1">
                  {c.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Sticky-Style Conversion Call To Action */}
        <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-800/80 rounded-3xl p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-2xl font-extrabold font-['Outfit'] text-white">
              Ready to experience Nepal's best directory?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Search 5,000+ verified businesses or list your institution for free to start getting leads today.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('home')}
              className="px-5 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-md transition-all cursor-pointer"
            >
              Browse Directory
            </button>
            <button
              onClick={onOpenAddBusiness}
              className="px-5 py-2.5 rounded-xl font-bold text-xs bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors cursor-pointer"
            >
              + List Business
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
