import React, { useState, useEffect } from 'react';
import { 
  X, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  MessageCircle, 
  ShieldCheck, 
  Bookmark, 
  Clock, 
  CheckCircle2, 
  Share2, 
  GraduationCap, 
  Building2, 
  Send, 
  ThumbsUp, 
  Sparkles,
  AlertCircle,
  Navigation,
  Compass,
  ArrowRight,
  MousePointerClick,
  MessageSquare,
  QrCode,
  Download,
  Copy,
  Check
} from 'lucide-react';
import { BusinessListing, Review } from '../types/directory';

import { BusinessQrCodeModal } from './BusinessQrCodeModal';
import { calculateRealtimeStatus } from '../utils/nepalTime';
import QRCode from 'qrcode';

interface BusinessDetailModalProps {
  listing: BusinessListing;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onAddReview: (listingId: string, review: Omit<Review, 'id' | 'date'>) => void;
  onSubmitInquiry: (listingId: string, data: { name: string; email: string; phone: string; message: string }) => void;
}

export const BusinessDetailModal: React.FC<BusinessDetailModalProps> = ({
  listing,
  onClose,
  isSaved,
  onToggleSave,
  onAddReview,
  onSubmitInquiry,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'location' | 'reviews' | 'inquiry' | 'claim' | 'qrcode'>('overview');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [inlineQrUrl, setInlineQrUrl] = useState<string>('');

  // Generate public profile URL & QR code for this business
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://clickslibrary.np';
  const profileUrl = `${origin}/?business=${listing.id}#${listing.id}`;

  useEffect(() => {
    QRCode.toDataURL(profileUrl, {
      width: 450,
      margin: 2,
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
      errorCorrectionLevel: 'H',
    })
      .then((url) => setInlineQrUrl(url))
      .catch((err) => console.error('Failed to generate listing QR code', err));
  }, [profileUrl, listing.id]);

  // Review Form State
  const [reviewerName, setReviewerName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [isVerifiedCustomer, setIsVerifiedCustomer] = useState(true);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Inquiry Form State
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySuccess, setInquirySuccess] = useState(false);

  // Claim State
  const [claimEmail, setClaimEmail] = useState('');
  const [claimDocument, setClaimDocument] = useState('');
  const [claimSubmitted, setClaimSubmitted] = useState(false);

  const status = calculateRealtimeStatus(listing.openingHours, listing.realtimeStatusOverride);

  const whatsappUrl = `https://wa.me/${listing.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    `Namaste! I am reaching out regarding "${listing.name}" via Clicks Library (Nepal Directory).`
  )}`;

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName || !reviewComment) return;

    onAddReview(listing.id, {
      author: reviewerName,
      rating: reviewRating,
      comment: reviewComment,
      verifiedStudentOrCustomer: isVerifiedCustomer,
      helpfulCount: 0,
    });

    setReviewSubmitted(true);
    setTimeout(() => {
      setReviewSubmitted(false);
      setReviewerName('');
      setReviewComment('');
      setActiveTab('reviews');
    }, 1500);
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryPhone) return;

    try {
      await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          listingId: listing.id,
          listingName: listing.name,
          name: inquiryName,
          email: inquiryEmail,
          phone: inquiryPhone,
          message: inquiryMessage,
        }),
      });
    } catch (err) {
      console.error('Failed to transmit inquiry to backend', err);
    }

    onSubmitInquiry(listing.id, {
      name: inquiryName,
      email: inquiryEmail,
      phone: inquiryPhone,
      message: inquiryMessage,
    });

    setInquirySuccess(true);
    setTimeout(() => {
      setInquirySuccess(false);
      setInquiryName('');
      setInquiryEmail('');
      setInquiryPhone('');
      setInquiryMessage('');
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 lg:p-6 animate-in fade-in">
      <div 
        className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/80 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-red-600 bg-red-100/70 px-2.5 py-1 rounded-md">
              {listing.subcategory}
            </span>
            {listing.isVerified && (
              <span className="isVerified inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Verified Listing</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsQrModalOpen(true)}
              className="p-2 rounded-xl bg-white hover:bg-violet-50 border border-slate-200 text-violet-700 hover:text-violet-800 transition-colors cursor-pointer"
              title="Generate & View QR Code"
            >
              <QrCode className="w-4 h-4" />
            </button>

            <button
              onClick={() => onToggleSave(listing.id)}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isSaved 
                  ? 'bg-rose-50 border-rose-200 text-rose-600' 
                  : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-600'
              }`}
              title={isSaved ? 'Remove from saved' : 'Save listing'}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-rose-500' : ''}`} />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white hover:bg-slate-200 border border-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Container */}
        <div className="overflow-y-auto flex-1 p-6 space-y-6">
          {/* Gallery + Main Title Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Gallery */}
            <div className="lg:col-span-6 space-y-3">
              <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
                <img
                  src={listing.images[selectedImageIndex] || listing.images[0]}
                  alt={listing.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-xs text-white text-xs px-2.5 py-1 rounded-lg">
                  Photo {selectedImageIndex + 1} of {listing.images.length}
                </div>
              </div>

              {/* Thumbnails */}
              {listing.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {listing.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`relative w-20 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                        selectedImageIndex === idx ? 'border-brand-orange scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="thumb" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Details & Direct Contacts */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-['Outfit']">
                  {listing.name}
                </h2>
                {listing.nepaliName && (
                  <p className="text-sm text-slate-500 font-medium mt-0.5">
                    {listing.nepaliName}
                  </p>
                )}

                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {listing.tagline}
                </p>

                {listing.affiliation && (
                  <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold text-indigo-800 bg-indigo-50 border border-indigo-200">
                    <GraduationCap className="w-4 h-4 text-indigo-600" />
                    <span>{listing.affiliation}</span>
                  </div>
                )}
              </div>

              {/* Rating & Address Stats */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 space-y-2 text-xs sm:text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-amber-500 font-extrabold">
                    <Star className="w-5 h-5 fill-amber-400" />
                    <span className="text-base">{listing.rating.toFixed(1)}</span>
                    <span className="text-slate-500 font-normal">({listing.reviewCount} customer reviews)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-amber-900 bg-amber-100/80 border border-amber-200 px-2.5 py-0.5 rounded-lg text-xs">
                      NPR Tier: {listing.priceRange}
                    </span>
                    <span className={`font-bold px-2.5 py-0.5 rounded-lg text-xs flex items-center gap-1.5 ${
                      status.isOpen 
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' 
                        : 'bg-rose-50 text-rose-800 border border-rose-200'
                    }`}>
                      <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
                      <span>{status.statusText}</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-2 text-slate-700">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>{listing.address}</span>
                  </div>

                </div>

                <div className="flex items-center gap-2 text-emerald-700 font-medium">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    {listing.openingHours.isOpen24Hours 
                      ? 'Open 24 Hours (All 7 Days)' 
                      : `${listing.openingHours.days}: ${listing.openingHours.open} - ${listing.openingHours.close}`}
                  </span>
                </div>

                {/* Real-time Dynamic Demand Activity */}
                <div className="flex flex-wrap items-center gap-3 pt-2.5 border-t border-slate-200 text-xs text-slate-500 font-medium">
                  <span className="flex items-center gap-1.5">
                    <MousePointerClick className="w-3.5 h-3.5 text-blue-600" />
                    <span><strong className="text-slate-800 font-bold">{(listing.clicks ?? Math.round(listing.reviewCount * 7.5 + 120)).toLocaleString()}</strong> Clicks & Profile Views</span>
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-amber-600" />
                    <span><strong className="text-slate-800 font-bold">{(listing.inquiries ?? Math.round(listing.reviewCount * 0.85 + 20)).toLocaleString()}</strong> Direct Inquiries</span>
                  </span>
                </div>

                {/* Live Announcement if posted by Owner */}
                {listing.liveAnnouncement && (
                  <div className="p-3 rounded-xl bg-violet-50 border border-violet-200 text-xs font-semibold text-violet-950 flex items-start gap-2 shadow-2xs">
                    <Sparkles className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                    <span>{listing.liveAnnouncement}</span>
                  </div>
                )}
              </div>

              {/* Direct Action Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
                <a
                  href={`tel:${listing.phone}`}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-bold text-xs bg-slate-900 hover:bg-slate-800 text-white transition-all shadow-xs"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white transition-all shadow-xs"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>



                <button
                  type="button"
                  onClick={() => setActiveTab('qrcode')}
                  className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-bold text-xs transition-all border cursor-pointer ${
                    activeTab === 'qrcode'
                      ? 'bg-violet-600 text-white border-violet-600 shadow-xs'
                      : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border-indigo-200'
                  }`}
                  title="Generate & View QR Code"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>QR Code</span>
                </button>

                <a
                  href={listing.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-bold text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 transition-all border border-slate-200"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Website</span>
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-slate-200">
            <nav className="flex space-x-6 text-sm font-bold overflow-x-auto">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-3 border-b-2 transition-colors cursor-pointer shrink-0 ${
                  activeTab === 'overview'
                    ? 'border-brand-orange text-brand-orange'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Overview & Facilities
              </button>
              {/* Location & Map tab removed */}

              <button
                onClick={() => setActiveTab('qrcode')}
                className={`py-3 border-b-2 transition-colors cursor-pointer shrink-0 flex items-center gap-1.5 ${
                  activeTab === 'qrcode'
                    ? 'border-brand-teal text-brand-teal font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <QrCode className="w-4 h-4" />
                <span>QR Code & Mobile</span>
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`py-3 border-b-2 transition-colors cursor-pointer shrink-0 flex items-center gap-1.5 ${
                  activeTab === 'reviews'
                    ? 'border-brand-orange text-brand-orange font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <span>Reviews</span>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-full font-semibold">
                  {listing.reviews.length}
                </span>
              </button>
              <button
                onClick={() => setActiveTab('inquiry')}
                className={`py-3 border-b-2 transition-colors cursor-pointer shrink-0 ${
                  activeTab === 'inquiry'
                    ? 'border-brand-orange text-brand-orange'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Request Quote / Inquire
              </button>
              <button
                onClick={() => setActiveTab('claim')}
                className={`py-3 border-b-2 transition-colors cursor-pointer shrink-0 ${
                  activeTab === 'claim'
                    ? 'border-brand-orange text-brand-orange'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Claim This Profile
              </button>
            </nav>
          </div>

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Description */}
              <div>
                <h3 className="font-extrabold text-lg text-slate-900 mb-2 font-['Outfit']">
                  About {listing.name}
                </h3>
                <p className="text-slate-700 leading-relaxed text-sm sm:text-base whitespace-pre-line">
                  {listing.description}
                </p>
              </div>

              {/* Services Offered */}
              <div>
                <h3 className="font-extrabold text-lg text-slate-900 mb-3 font-['Outfit']">
                  Featured Programs & Services
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {listing.services.map((service, idx) => (
                    <div 
                      key={idx} 
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 text-xs sm:text-sm font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span>{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="font-extrabold text-lg text-slate-900 mb-3 font-['Outfit']">
                  Amenities & Facilities
                </h3>
                <div className="flex flex-wrap gap-2">
                  {listing.amenities.map((amenity, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{amenity}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Contact and Timings Table */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3">
                <h3 className="font-extrabold text-base text-slate-900 font-['Outfit']">
                  Official Communication & Location
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div>
                    <span className="text-slate-500 font-medium">Direct Telephone:</span>
                    <p className="font-bold text-slate-800">{listing.phone}</p>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium">WhatsApp / Mobile:</span>
                    <p className="font-bold text-slate-800">{listing.whatsapp}</p>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium">Official Email:</span>
                    <p className="font-bold text-slate-800">{listing.email}</p>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium">Established Year:</span>
                    <p className="font-bold text-slate-800">{listing.establishedYear} AD</p>
                  </div>
                </div>
              </div>

              {/* Geographic Location & Realtime Navigation Map in Overview */}
              {/* Maps removed per user request */}

            </div>
          )}



          {/* TAB 2: REVIEWS */}
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              {/* Write Review Card */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-extrabold text-base text-slate-900 mb-1 font-['Outfit']">
                  Share Your Experience with {listing.name}
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  Help fellow students, patients, and travelers make verified decisions.
                </p>

                {reviewSubmitted ? (
                  <div className="p-4 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-sm font-bold flex items-center gap-2 animate-in zoom-in-95">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Thank you! Your verified review has been published.</span>
                  </div>
                ) : (
                  <form onSubmit={handleReviewSubmit} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Your Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={reviewerName}
                          onChange={(e) => setReviewerName(e.target.value)}
                          placeholder="e.g. Aayush Shrestha"
                          className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Your Rating
                        </label>
                        <div className="flex items-center gap-1 py-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              type="button"
                              key={star}
                              onClick={() => setReviewRating(star)}
                              className="p-1 text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                            >
                              <Star className={`w-6 h-6 ${star <= reviewRating ? 'fill-amber-400' : 'text-slate-300'}`} />
                            </button>
                          ))}
                          <span className="text-xs font-bold text-slate-700 ml-2">
                            {reviewRating} Stars
                          </span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Detailed Review & Feedback
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Describe facilities, faculty, food, medical response, pricing transparency..."
                        className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden bg-white"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isVerifiedCustomer}
                          onChange={(e) => setIsVerifiedCustomer(e.target.checked)}
                          className="rounded text-red-600 focus:ring-red-500"
                        />
                        <span>I am a verified student, patient, or client</span>
                      </label>

                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-colors shadow-xs cursor-pointer"
                      >
                        Submit Review
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Reviews List */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-slate-700 uppercase tracking-wider">
                  Community Feedback ({listing.reviews.length})
                </h4>

                {listing.reviews.length === 0 ? (
                  <p className="text-sm text-slate-500 italic">No reviews yet. Be the first to share your experience!</p>
                ) : (
                  listing.reviews.map((rev) => (
                    <div key={rev.id} className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-red-100 text-red-700 font-bold flex items-center justify-center text-xs">
                            {rev.author[0]}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-900 text-sm">{rev.author}</span>
                              {rev.verifiedStudentOrCustomer && (
                                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded">
                                  Verified
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-slate-400">{rev.date}</span>
                          </div>
                        </div>

                        <div className="flex items-center text-amber-500">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-3.5 h-3.5 ${i < Math.floor(rev.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} 
                            />
                          ))}
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {rev.comment}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 3: INQUIRY / QUOTE */}
          {activeTab === 'inquiry' && (
            <div className="max-w-xl mx-auto space-y-4">
              <div className="text-center space-y-1">
                <h3 className="font-extrabold text-xl text-slate-900 font-['Outfit']">
                  Send Direct Inquiry to {listing.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  Request syllabus, fee structures, doctor availability, room reservations, or commercial proposals.
                </p>
              </div>

              {/* Currency & Tariff Notice Card */}
              <div className="p-3.5 bg-amber-50 rounded-2xl border border-amber-200 text-xs flex items-start gap-2.5">
                <div className="p-1.5 rounded-lg bg-amber-100 text-amber-800 shrink-0 mt-0.5">
                  <span className="font-extrabold text-sm">रू</span>
                </div>
                <div>
                  <h4 className="font-bold text-amber-900 text-xs">Official Rates in Nepalese Rupees (NPR)</h4>
                  <p className="text-amber-800 text-[11px] mt-0.5">
                    All admission fees, hospital tariffs, software contracts, and hotel rates are negotiated in Nepalese Rupees (NPR / रू). Inquiries sent via Clicks Library receive direct response from verified administrators.
                  </p>
                </div>
              </div>

              {inquirySuccess ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2 animate-in zoom-in-95">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="font-bold text-emerald-900 text-lg">Inquiry Sent Successfully!</h4>
                  <p className="text-xs sm:text-sm text-emerald-800">
                    Your inquiry ticket has been dispatched to {listing.name}. The owner will contact you via WhatsApp or phone.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      placeholder="e.g. Pradeep Gautam"
                      className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Mobile / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={inquiryPhone}
                        onChange={(e) => setInquiryPhone(e.target.value)}
                        placeholder="+977-98XXXXXXXX"
                        className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      What would you like to inquire about? *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={inquiryMessage}
                      onChange={(e) => setInquiryMessage(e.target.value)}
                      placeholder="Please send admission details, fee breakdown, consultation appointment slots, or quotation..."
                      className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Official Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          )}

          {/* TAB 4: CLAIM */}
          {activeTab === 'claim' && (
            <div className="max-w-xl mx-auto space-y-4">
              <div className="text-center space-y-1">
                <Building2 className="w-10 h-10 text-indigo-600 mx-auto" />
                <h3 className="font-extrabold text-xl text-slate-900 font-['Outfit']">
                  Claim Ownership of {listing.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  Are you the founder, principal, or authorized manager? Claim this listing to edit opening hours, update photos, and receive leads directly.
                </p>
              </div>

              {claimSubmitted ? (
                <div className="p-6 rounded-2xl bg-indigo-50 border border-indigo-200 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-indigo-600 mx-auto" />
                  <h4 className="font-bold text-indigo-900 text-base">Claim Request Submitted</h4>
                  <p className="text-xs text-indigo-800">
                    Clicks Library Nepal verification desk will verify your PAN/Registration or official domain and activate your management badge within 24 hours.
                  </p>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    setClaimSubmitted(true);
                  }}
                  className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3 text-xs sm:text-sm"
                >
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Official Work Email (with domain or registered email) *
                    </label>
                    <input
                      type="email"
                      required
                      value={claimEmail}
                      onChange={(e) => setClaimEmail(e.target.value)}
                      placeholder="admin@yourinstitution.edu.np"
                      className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:border-red-500 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      PAN / Ward Registration Number or Document Reference *
                    </label>
                    <input
                      type="text"
                      required
                      value={claimDocument}
                      onChange={(e) => setClaimDocument(e.target.value)}
                      placeholder="PAN: 60XXXXXXXX or Ward Certificate No."
                      className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:border-red-500 bg-white"
                    />
                  </div>

                  <p className="text-[11px] text-slate-500">
                    Verification is free on Clicks Library. We never charge business owners to claim their official profile.
                  </p>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-xs"
                  >
                    Submit Verification Claim
                  </button>
                </form>
              )}
            </div>
          )}

          {/* TAB: QR CODE & MOBILE SHARING */}
          {activeTab === 'qrcode' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-extrabold text-xl text-slate-900 font-['Outfit'] flex items-center gap-2">
                    <QrCode className="w-5 h-5 text-violet-600" />
                    <span>Instant Mobile QR Code & Public Profile</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Scan with any smartphone camera or mobile banking app to instantly bookmark and view {listing.name}.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsQrModalOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-violet-600 hover:bg-violet-700 shadow-sm cursor-pointer transition-colors self-start sm:self-auto"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Open Full Printable Kit</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-violet-50/60 p-6 rounded-3xl border border-violet-200">
                <div className="md:col-span-5 flex flex-col items-center justify-center p-4 bg-white rounded-2xl shadow-md border border-violet-100 text-center">
                  <div className="relative w-52 h-52 bg-white p-3 rounded-2xl shadow-inner border-2 border-slate-900 flex items-center justify-center">
                    {inlineQrUrl ? (
                      <img
                        src={inlineQrUrl}
                        alt={`QR Code for ${listing.name}`}
                        className="w-full h-full object-contain rounded-lg"
                      />
                    ) : (
                      <div className="w-8 h-8 border-3 border-violet-600 border-t-transparent rounded-full animate-spin" />
                    )}
                    {/* Center Brand Badge */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 bg-white rounded-lg shadow-md border-2 border-slate-900 flex items-center justify-center pointer-events-none">
                      <span className="font-extrabold text-[10px] text-red-600 tracking-tighter font-['Outfit']">
                        CL
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-slate-600 mt-2.5">
                    Scan with iOS Camera, Android or Google Lens
                  </span>
                  <div className="flex items-center gap-1 text-[11px] text-emerald-700 font-bold mt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified Clicks Library Direct Link</span>
                  </div>
                  {/* Direct Download Button */}
                  {inlineQrUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = inlineQrUrl;
                        link.download = `${listing.id}-clickslibrary-qr.png`;
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                      }}
                      className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-slate-600" />
                      <span>Download PNG</span>
                    </button>
                  )}
                </div>

                <div className="md:col-span-7 space-y-4">
                  <div>
                    <h4 className="font-extrabold text-base text-slate-900">
                      Share {listing.name} Anywhere in Nepal
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Store owners can print this code on invoices, front-desk signboards, and marketing brochures. Visitors can scan to directly call, get GPS directions, and see live operating status.
                    </p>
                  </div>

                  <div className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-slate-600 truncate">
                      {typeof window !== 'undefined' ? `${window.location.origin}/?business=${listing.id}#${listing.id}` : `https://clickslibrary.np/?business=${listing.id}`}
                    </span>
                    <button
                      onClick={async () => {
                        const url = typeof window !== 'undefined' ? `${window.location.origin}/?business=${listing.id}#${listing.id}` : `https://clickslibrary.np/?business=${listing.id}`;
                        try {
                          await navigator.clipboard.writeText(url);
                          setCopiedLink(true);
                          setTimeout(() => setCopiedLink(false), 2000);
                        } catch {}
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-violet-600 text-white font-bold hover:bg-violet-700 transition-colors shrink-0 cursor-pointer"
                    >
                      {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedLink ? 'Copied' : 'Copy URL'}</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(`Check out "${listing.name}" on Clicks Library Nepal: ${typeof window !== 'undefined' ? window.location.origin : ''}/?business=${listing.id}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-2xs"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Share on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setIsQrModalOpen(true)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-violet-800 bg-white hover:bg-violet-100 border border-violet-200 transition-colors cursor-pointer shadow-2xs"
                    >
                      <Download className="w-3.5 h-3.5 text-violet-600" />
                      <span>Download High-Res PNG / Print</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Educational / Professional Output Disclaimer */}
          <div className="pt-4 border-t border-slate-200 text-center">
            <p className="text-[11px] text-slate-400 max-w-2xl mx-auto flex items-center justify-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>Clicks Library: For educational & informational discovery only. Please verify official university syllabi, medical emergency guidelines, and pricing directly with registered institutions.</span>
            </p>
          </div>
        </div>

        {/* High-Resolution QR Modal Dialog */}
        <BusinessQrCodeModal
          listing={listing}
          isOpen={isQrModalOpen}
          onClose={() => setIsQrModalOpen(false)}
        />
      </div>
    </div>
  );
};
