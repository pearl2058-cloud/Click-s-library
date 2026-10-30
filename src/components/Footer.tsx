import React from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldAlert, 
  Scale, 
  CheckCircle2, 
  ExternalLink,
  Network,
  Clock,
  Coins,
  ShieldCheck,
  Compass,
  ArrowRight,
  Calendar,
  BookOpen
} from 'lucide-react';
import { COMPETITORS } from '../data/comparisonsData';
import { NewsletterSignup } from './NewsletterSignup';

interface FooterProps {
  onNavigate: (view: string, param?: string) => void;
  onOpenEmergency: () => void;
  onOpenAddBusiness: () => void;
  currentUserEmail?: string;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenEmergency,
  onOpenAddBusiness,
  currentUserEmail,
}) => {
  return (
    <footer className="bg-slate-950/80 backdrop-blur-xl text-slate-300 pt-16 pb-12 border-t border-slate-800/80 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Newsletter Signup Component for Monthly Updates */}
        <NewsletterSignup defaultEmail={currentUserEmail} />

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Brand & Identity */}
          <div className="lg:col-span-2 space-y-4">
            <div 
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              {/* ClickDigitals logo badge */}
              <div className="w-11 h-11 rounded-2xl bg-white p-1 flex items-center justify-center shadow-md shadow-brand-orange/20 group-hover:scale-105 transition-transform shrink-0 border border-slate-700/60">
                <img 
                  src="/assets/aistudio/image_384131dd.png" 
                  alt="ClickDigitals Logo" 
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <span className="font-extrabold text-2xl tracking-tight text-white font-['Outfit']">
                  Clicks<span className="text-brand-orange">Library</span>
                </span>
                <span className="text-slate-600 mx-2">|</span>
                <span className="text-xs font-bold text-brand-teal-light uppercase tracking-wider bg-brand-teal/15 px-2 py-0.5 rounded border border-brand-teal/30">
                  by ClickDigitals
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Nepal's premier smart business & services library. Discover verified universities, tertiary hospitals, technology firms, mountain lodges, and 24/7 emergency response across all 7 provinces of Nepal.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300 font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>UGC / NMC Verified</span>
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-amber-300 font-semibold flex items-center gap-1.5">
                <Coins className="w-3.5 h-3.5 text-amber-400" />
                <span>All Tariffs in NPR (रू)</span>
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-brand-teal-light font-semibold flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-brand-teal-light" />
                <span>Real-Time NPT Status</span>
              </span>
            </div>
          </div>

          {/* Column 2: Compare Competitors (SEO Links) */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white font-['Outfit'] tracking-wider uppercase flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-brand-orange" />
              <span>Comparisons</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button 
                  onClick={() => onNavigate('compare-hub')}
                  className="font-bold text-brand-orange hover:text-brand-orange-light transition-colors cursor-pointer"
                >
                  Comparison Hub (/compare)
                </button>
              </li>
              {COMPETITORS.slice(0, 5).map((comp) => (
                <li key={comp.slug}>
                  <button 
                    onClick={() => onNavigate('compare-item', comp.slug)}
                    className="hover:text-white transition-colors cursor-pointer text-left line-clamp-1"
                  >
                    vs {comp.name.split('(')[0]}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Emergency Ticker Strip */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-300 flex-wrap">
            <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 animate-pulse" />
            <span className="font-bold text-white">Nepal National Dispatch:</span>
            <span>Police: 100 • Ambulance (NAS): 102 • Fire: 101 • Tourist Police: 1144 • NEA Breakdown: 1180</span>
          </div>

          <button
            onClick={onOpenEmergency}
            className="px-3.5 py-1.5 rounded-lg bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-xs shrink-0 cursor-pointer shadow-md shadow-brand-orange/20 transition-colors"
          >
            Emergency Board
          </button>
        </div>

        {/* Legal Disclaimer */}
        <div className="pt-6 border-t border-slate-800/80 text-center space-y-3">
          <p className="text-[11px] text-slate-400 max-w-3xl mx-auto leading-relaxed">
            <strong>Disclaimer:</strong> Clicks Library is an independent, verified business and services directory for the whole of Nepal. All profiles, institutional data, operating hours, and AI-guided recommendations are published for informational, educational, and commercial convenience only. Clicks Library is not a provider of licensed medical, legal, or professional financial advice. Users must confirm official university admissions, hospital emergency protocols, and price quotations directly with authorized organizations. All tariffs and fees are presented in Nepalese Rupees (NPR / रू).
          </p>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Clicks Library (Nepal Smart Directory Hub). All rights reserved. Serving Kathmandu, Pokhara, Lalitpur, Chitwan, Biratnagar, Butwal, Dharan, Nepalgunj, Birgunj, Janakpur, Dhangadhi, and all 7 provinces.
          </p>
        </div>
      </div>
    </footer>
  );
};
