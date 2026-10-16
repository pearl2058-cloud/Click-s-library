import React from 'react';
import { 
  ShieldAlert, 
  Phone, 
  X, 
  HeartPulse, 
  Flame, 
  Car, 
  MapPin, 
  AlertTriangle,
  Zap,
  HelpCircle
} from 'lucide-react';
import { EMERGENCY_CONTACTS } from '../data/mockData';

interface EmergencyServicesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyServicesModal: React.FC<EmergencyServicesModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
      <div 
        className="relative bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden border border-rose-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-red-600 via-rose-700 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white">
              <ShieldAlert className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg sm:text-xl font-['Outfit']">
                National Emergency & 24/7 Helplines in Nepal
              </h3>
              <p className="text-xs text-rose-100">
                Direct 1-tap phone dispatch for medical, rescue, security & disaster response
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Priority Quick Dial Bar */}
        <div className="p-4 bg-rose-50 border-b border-rose-100 grid grid-cols-3 gap-3">
          <a
            href="tel:100"
            className="p-3 rounded-2xl bg-white border border-rose-200 shadow-2xs hover:shadow-md transition-all flex flex-col items-center text-center group cursor-pointer"
          >
            <span className="text-2xl font-black text-rose-600 font-['Outfit']">100</span>
            <span className="text-xs font-bold text-slate-800">Nepal Police</span>
            <span className="text-[10px] text-slate-500">24/7 Emergency</span>
          </a>

          <a
            href="tel:102"
            className="p-3 rounded-2xl bg-white border border-rose-200 shadow-2xs hover:shadow-md transition-all flex flex-col items-center text-center group cursor-pointer"
          >
            <span className="text-2xl font-black text-rose-600 font-['Outfit']">102</span>
            <span className="text-xs font-bold text-slate-800">Ambulance (NAS)</span>
            <span className="text-[10px] text-slate-500">EMT Dispatch</span>
          </a>

          <a
            href="tel:101"
            className="p-3 rounded-2xl bg-white border border-rose-200 shadow-2xs hover:shadow-md transition-all flex flex-col items-center text-center group cursor-pointer"
          >
            <span className="text-2xl font-black text-rose-600 font-['Outfit']">101</span>
            <span className="text-xs font-bold text-slate-800">Fire Brigade</span>
            <span className="text-[10px] text-slate-500">Rescue Operations</span>
          </a>
        </div>

        {/* Full Directory list */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-3">
          <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2">
            Specialized Hospital, Blood Bank & Highway Hotlines
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {EMERGENCY_CONTACTS.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-2 hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-red-600 uppercase tracking-wider bg-red-100/60 px-2 py-0.5 rounded">
                      {item.category}
                    </span>
                    <span className="text-sm font-extrabold text-slate-900 font-mono">
                      {item.number}
                    </span>
                  </div>

                  <h5 className="font-extrabold text-sm text-slate-900 mt-1">
                    {item.service}
                  </h5>

                  <p className="text-xs text-slate-600 mt-0.5">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  <a
                    href={`tel:${item.number}`}
                    className="flex-1 py-1.5 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Dial {item.number}</span>
                  </a>

                  {item.alt && (
                    <a
                      href={`tel:${item.alt}`}
                      className="py-1.5 px-2.5 rounded-xl bg-white hover:bg-slate-200 border border-slate-300 text-slate-700 font-semibold text-xs"
                      title="Alternate landline"
                    >
                      Alt: {item.alt}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Important Emergency Advice for Nepal:</p>
              <p className="mt-0.5 text-amber-800">
                In case of mountain altitude sickness or trekking injuries in the Annapurna/Everest circuits, immediately inform Tourist Police (1144) or contact your embassy before authorizing private helicopter rescues.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 text-center">
          <p className="text-[11px] text-slate-500">
            Clicks Library Nepal Community Safety Node • Toll-Free Emergency Dispatch from NTC & Ncell
          </p>
        </div>
      </div>
    </div>
  );
};
