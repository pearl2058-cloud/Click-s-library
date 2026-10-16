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
              {/* Circular blue badge with 3 vertical bars logo matching Header */}
              <div className="w-10 h-10 rounded-full bg-[#1e60f2] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform shrink-0">
                <svg 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  className="w-5 h-5 text-white" 
                  stroke="currentColor" 
                  strokeWidth="2.6" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <line x1="7" y1="5" x2="7" y2="19" />
                  <line x1="12" y1="4" x2="12" y2="20" />
                  <line x1="17" y1="6" x2="19" y2="19" />
                </svg>
              </div>

              <div>
                <span className="font-extrabold text-2xl tracking-tight text-white font-['Outfit']">
                  Clicks<span className="text-[#1e60f2]">Library</span>
                </span>
                <span className="text-slate-600 mx-2">|</span>
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider bg-blue-950/60 px-2 py-0.5 rounded border border-blue-800/50">
                  Nepal Directory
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
              <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-blue-300 font-semibold flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                <span>Real-Time NPT Status</span>
              </span>
            </div>
          </div>

          {/* Column 2: Compare Competitors (SEO Links) */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white font-['Outfit'] tracking-wider uppercase flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-[#1e60f2]" />
              <span>Comparisons</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button 
                  onClick={() => onNavigate('compare-hub')}
                  className="font-bold text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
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

          {/* Column 4: Portals & Helplines */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white font-['Outfit'] tracking-wider uppercase">
              Portals & Directory
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onNavigate('calendar')}
                  className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-semibold transition-colors cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Nepal Business & Events Calendar</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('blog')}
                  className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-semibold transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Nepal Business Blog & Photo Essays</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('fluid')}
                  className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-semibold transition-colors cursor-pointer"
                >
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span>Interactive Fluid Simulation (WebGPU)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('admin-dashboard')}
                  className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-bold transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin Control Center</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenEmergency}
                  className="inline-flex items-center gap-1.5 text-rose-400 hover:text-rose-300 font-medium transition-colors cursor-pointer"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>National Helplines (100/102)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenAddBusiness}
                  className="hover:text-white transition-colors cursor-pointer font-semibold text-emerald-400"
                >
                  + Add Free Business Listing
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('sitemap')}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
                >
                  <Network className="w-3.5 h-3.5 text-slate-500" />
                  <span>HTML Sitemap & SEO Index</span>
                </button>
              </li>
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
            className="px-3.5 py-1.5 rounded-lg bg-[#1e60f2] hover:bg-blue-700 text-white font-bold text-xs shrink-0 cursor-pointer shadow-sm transition-colors"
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
