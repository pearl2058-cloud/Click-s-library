import React, { useEffect, useState, useRef } from 'react';
import QRCode from 'qrcode';
import { 
  X, 
  Download, 
  Copy, 
  Check, 
  Share2, 
  ExternalLink, 
  Smartphone, 
  ShieldCheck, 
  Printer, 
  MessageCircle,
  Sparkles,
  QrCode
} from 'lucide-react';
import { BusinessListing } from '../types/directory';

interface BusinessQrCodeModalProps {
  listing: BusinessListing;
  isOpen: boolean;
  onClose: () => void;
}

export const BusinessQrCodeModal: React.FC<BusinessQrCodeModalProps> = ({
  listing,
  isOpen,
  onClose,
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'scan' | 'print'>('scan');
  const printRef = useRef<HTMLDivElement>(null);

  // Generate public profile URL for this business
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://clickslibrary.np';
  const profileUrl = `${origin}/?business=${listing.id}#${listing.id}`;

  useEffect(() => {
    if (!isOpen) return;

    // Generate high resolution QR code with dark slate dots and clean padding
    QRCode.toDataURL(profileUrl, {
      width: 400,
      margin: 2,
      color: {
        dark: '#0f172a', // slate-900
        light: '#ffffff',
      },
      errorCorrectionLevel: 'H',
    })
      .then((url) => {
        setQrDataUrl(url);
      })
      .catch((err) => {
        console.error('Failed to generate QR code', err);
      });
  }, [isOpen, profileUrl]);

  if (!isOpen) return null;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `${listing.id}-clickslibrary-qr.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  const shareText = `Namaste! Explore "${listing.name}" on Clicks Library (Nepal's Verified Directory): ${profileUrl}`;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
      <div 
        className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/80">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center border border-red-200">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 font-['Outfit']">
                Mobile QR Code & Smart Share
              </h3>
              <p className="text-xs text-slate-500">
                Scan with any phone camera to open public profile
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-200/80 hover:bg-slate-300 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 overflow-y-auto max-h-[80vh]">
          {/* QR Code Presentation Card */}
          <div 
            ref={printRef}
            className="relative bg-gradient-to-b from-slate-50 to-white rounded-2xl p-6 border border-slate-200 text-center shadow-xs flex flex-col items-center"
          >
            {/* Business Badge */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Verified Directory Profile • Nepal</span>
            </div>

            <h4 className="text-lg font-extrabold text-slate-900 font-['Outfit'] line-clamp-1">
              {listing.name}
            </h4>
            {listing.nepaliName && (
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                {listing.nepaliName}
              </p>
            )}
            <p className="text-xs text-slate-400 mt-1">
              {listing.city} • {listing.subcategory}
            </p>

            {/* The QR Code Container */}
            <div className="relative my-4 p-3 bg-white rounded-2xl border-2 border-slate-900 shadow-md inline-block">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt={`QR code for ${listing.name}`}
                  className="w-52 h-52 sm:w-60 sm:h-60 rounded-xl"
                />
              ) : (
                <div className="w-52 h-52 sm:w-60 sm:h-60 flex items-center justify-center bg-slate-50 rounded-xl">
                  <div className="w-8 h-8 border-3 border-red-600 border-t-transparent rounded-full animate-spin" />
                </div>
              )}

              {/* Center Logo Emblem */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 bg-white rounded-xl shadow-md border-2 border-slate-900 flex items-center justify-center">
                <span className="font-extrabold text-xs text-red-600 tracking-tighter font-['Outfit']">
                  CL
                </span>
              </div>
            </div>

            {/* Direct Scanning Instructions */}
            <div className="flex items-center justify-center gap-2 text-xs text-slate-600 font-medium">
              <Smartphone className="w-4 h-4 text-slate-500" />
              <span>Open default Camera on iOS / Android to scan</span>
            </div>
          </div>

          {/* Share & Copy Link Section */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Direct Profile URL
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={profileUrl}
                className="flex-1 bg-slate-50 text-slate-700 text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden font-mono truncate"
              />
              <button
                onClick={handleCopyLink}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs ${
                  copied 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* Action Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
            {/* Download QR PNG */}
            <button
              onClick={handleDownloadQr}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 transition-colors border border-slate-200 cursor-pointer"
            >
              <Download className="w-4 h-4 text-slate-600" />
              <span>Download PNG</span>
            </button>

            {/* Share via WhatsApp */}
            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors border border-emerald-200"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Send WhatsApp</span>
            </a>

            {/* Print QR Stand */}
            <button
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100 transition-colors border border-red-200 cursor-pointer"
            >
              <Printer className="w-4 h-4 text-red-600" />
              <span>Print Poster</span>
            </button>
          </div>

          {/* Quick Tip */}
          <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 text-[11px] text-amber-900 leading-relaxed flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Tip for Business Owners:</strong> You can print this QR code for your reception desk, restaurant tables, or clinic entrance so visitors can access verified emergency info, phone numbers, and services in one tap.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
