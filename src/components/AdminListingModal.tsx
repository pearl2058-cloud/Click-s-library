import React, { useState, useEffect } from 'react';
import {
  X,
  Building2,
  MapPin,
  Phone,
  Mail,
  Globe,
  Star,
  CheckCircle2,
  Sparkles,
  DollarSign,
  Clock,
  Layers,
  FileText,
  Save,
  Trash2,
  AlertCircle
} from 'lucide-react';
import { BusinessListing } from '../types/directory';
import { CITIES, CATEGORIES } from '../data/mockData';

interface AdminListingModalProps {
  isOpen: boolean;
  onClose: () => void;
  listingToEdit: BusinessListing | null;
  onSave: (listing: Partial<BusinessListing>, isEditing: boolean) => void;
}

export const AdminListingModal: React.FC<AdminListingModalProps> = ({
  isOpen,
  onClose,
  listingToEdit,
  onSave,
}) => {
  const isEditing = Boolean(listingToEdit);

  // Form State
  const [name, setName] = useState('');
  const [nepaliName, setNepaliName] = useState('');
  const [tagline, setTagline] = useState('');
  const [category, setCategory] = useState('Hospitals & Clinics');
  const [subcategory, setSubcategory] = useState('');
  const [city, setCity] = useState('Biratnagar');
  const [area, setArea] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [mobile, setMobile] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [priceRange, setPriceRange] = useState<'रू' | 'रूरू' | 'रूरूरू' | 'रूरूरूरू'>('रूरू');
  const [description, setDescription] = useState('');
  const [servicesInput, setServicesInput] = useState('');
  const [amenitiesInput, setAmenitiesInput] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isVerified, setIsVerified] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);
  const [isOpen24Hours, setIsOpen24Hours] = useState(false);
  const [openingTime, setOpeningTime] = useState('09:00');
  const [closingTime, setClosingTime] = useState('19:00');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Helper to normalize category to id
  const getCategoryNormalizedId = (cat?: string): string => {
    if (!cat) return 'healthcare';
    const found = CATEGORIES.find(
      (c) => c.id.toLowerCase() === cat.toLowerCase() || c.name.toLowerCase() === cat.toLowerCase()
    );
    return found ? found.id : cat;
  };

  useEffect(() => {
    if (listingToEdit) {
      setName(listingToEdit.name || '');
      setNepaliName(listingToEdit.nepaliName || '');
      setTagline(listingToEdit.tagline || '');
      setCategory(getCategoryNormalizedId(listingToEdit.category));
      setSubcategory(listingToEdit.subcategory || '');
      setCity(listingToEdit.city || 'Biratnagar');
      setArea(listingToEdit.area || '');
      setAddress(listingToEdit.address || '');
      setPhone(listingToEdit.phone || listingToEdit.mobile || '');
      setMobile(listingToEdit.mobile || listingToEdit.phone || '');
      setWhatsapp(listingToEdit.whatsapp || listingToEdit.mobile || '');
      setEmail(listingToEdit.email || '');
      setWebsite(listingToEdit.website || '');
      setPriceRange((listingToEdit.priceRange as any) || 'रूरू');
      setDescription(listingToEdit.description || '');
      setServicesInput((listingToEdit.services || []).join(', '));
      setAmenitiesInput((listingToEdit.amenities || []).join(', '));
      setImageUrl(listingToEdit.images?.[0] || '');
      setIsVerified(Boolean(listingToEdit.isVerified));
      setIsFeatured(Boolean(listingToEdit.isFeatured));
      setIsOpen24Hours(Boolean(listingToEdit.openingHours?.isOpen24Hours));
      setOpeningTime(listingToEdit.openingHours?.open || '09:00');
      setClosingTime(listingToEdit.openingHours?.close || '19:00');
    } else {
      // Default new listing form values with ready-to-publish defaults
      setName('');
      setNepaliName('');
      setTagline('Verified Nepal Commercial Listing');
      setCategory('healthcare');
      setSubcategory('Hospitals & Clinics');
      setCity('Biratnagar');
      setArea('Traffic Chowk, Ward 3');
      setAddress('Main Hospital Road');
      setPhone('+977-21-523456');
      setMobile('+977-9801234567');
      setWhatsapp('+977-9801234567');
      setEmail('info@establishment.com.np');
      setWebsite('https://clickslibrary.np');
      setPriceRange('रूरू');
      setDescription('Verified establishment providing high-quality audited services across eastern Nepal.');
      setServicesInput('Consultation, Diagnostic Support, Emergency Services, Customer Care');
      setAmenitiesInput('Parking Available, High-Speed WiFi, 24/7 Power Backup, Wheelchair Friendly');
      setImageUrl('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop');
      setIsVerified(true);
      setIsFeatured(false);
      setIsOpen24Hours(false);
      setOpeningTime('09:00');
      setClosingTime('19:00');
    }
    setErrors({});
  }, [listingToEdit, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Business name is required.';
    if (!category.trim()) errs.category = 'Category is required.';
    if (!city.trim()) errs.city = 'City is required.';
    const contactNum = phone.trim() || mobile.trim() || whatsapp.trim();
    if (!contactNum) errs.phone = 'At least one contact phone or mobile number is required.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    const services = servicesInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const amenities = amenitiesInput
      .split(',')
      .map((a) => a.trim())
      .filter(Boolean);

    const primaryPhone = phone.trim() || mobile.trim() || whatsapp.trim() || '+977-9801234567';
    const primaryMobile = mobile.trim() || phone.trim() || whatsapp.trim() || primaryPhone;
    const primaryWhatsapp = whatsapp.trim() || primaryMobile;

    const catObj = CATEGORIES.find((c) => c.id === category);
    const resolvedSubcategory = subcategory.trim() || catObj?.name || 'Commercial Services';

    const payload: Partial<BusinessListing> = {
      id: listingToEdit?.id,
      name: name.trim(),
      nepaliName: nepaliName.trim() || undefined,
      tagline: tagline.trim() || 'Verified Nepal Business Listing',
      category: category,
      subcategory: resolvedSubcategory,
      city: city.trim(),
      area: area.trim() || city.trim(),
      address: address.trim() || area.trim() || city.trim(),
      phone: primaryPhone,
      mobile: primaryMobile,
      whatsapp: primaryWhatsapp,
      email: email.trim() || 'contact@business.com.np',
      website: website.trim() || 'https://clickslibrary.np',
      priceRange,
      description: description.trim() || 'Verified Nepal enterprise listed in Clicks Library.',
      services: services.length > 0 ? services : ['Verified Professional Services'],
      amenities: amenities.length > 0 ? amenities : ['Parking', 'Customer Support'],
      images: imageUrl.trim()
        ? [imageUrl.trim()]
        : ['https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop'],
      isVerified,
      isFeatured,
      openingHours: {
        open: isOpen24Hours ? '00:00' : openingTime,
        close: isOpen24Hours ? '23:59' : closingTime,
        days: 'Sunday - Friday',
        isOpen24Hours,
      },
    };

    onSave(payload, isEditing);
    onClose();
  };

  const availableCategories = CATEGORIES.filter((c) => c.id !== 'all');

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-100 overflow-hidden my-6">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-blue-50/80 via-white to-indigo-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#1e60f2] text-white flex items-center justify-center shadow-xs">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900 font-['Outfit']">
                {isEditing ? `Edit Business: ${listingToEdit?.name}` : 'Add New Verified Business Listing'}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                {isEditing ? 'Update directory information, contact, and placement flags.' : 'Publish a new audited business listing into Clicks Library.'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[75vh] overflow-y-auto scrollbar-thin">
          
          {/* Validation Alert */}
          {Object.keys(errors).length > 0 && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2.5 animate-in fade-in">
              <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
              <div>
                <span className="font-bold block">Incomplete Required Fields:</span>
                <span className="text-[11px] text-rose-600">
                  {Object.values(errors).join(' • ')}
                </span>
              </div>
            </div>
          )}

          {/* SECTION 1: IDENTITY */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1e60f2] flex items-center gap-2 mb-3 font-['Outfit']">
              <Building2 className="w-3.5 h-3.5" />
              <span>1. Business Identity</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Business Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                  }}
                  placeholder="e.g. Birat Medical College"
                  className={`w-full px-3.5 py-2.5 text-xs rounded-xl border ${
                    errors.name ? 'border-rose-500 bg-rose-50/30' : 'border-slate-200 focus:border-[#1e60f2]'
                  } focus:outline-hidden`}
                />
                {errors.name && <p className="text-[10px] text-rose-500 mt-1 font-bold">{errors.name}</p>}
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Nepali Name (ऐच्छिक)
                </label>
                <input
                  type="text"
                  value={nepaliName}
                  onChange={(e) => setNepaliName(e.target.value)}
                  placeholder="e.g. विराट मेडिकल कलेज"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Tagline / Catchphrase
                </label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="e.g. 24/7 Super-Specialty Healthcare & Trauma Care"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Category <span className="text-rose-500">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    const catObj = availableCategories.find((c) => c.id === e.target.value);
                    if (catObj && !subcategory) {
                      setSubcategory(catObj.name);
                    }
                  }}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden bg-white"
                >
                  {availableCategories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Sub-Category / Specialization
                </label>
                <input
                  type="text"
                  value={subcategory}
                  onChange={(e) => setSubcategory(e.target.value)}
                  placeholder="e.g. Multi-Specialty Hospital"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: LOCATION */}
          <div className="pt-2 border-t border-slate-100">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1e60f2] flex items-center gap-2 mb-3 font-['Outfit']">
              <MapPin className="w-3.5 h-3.5" />
              <span>2. Geographic Location</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  City <span className="text-rose-500">*</span>
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden bg-white"
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Area / Ward / Chowk
                </label>
                <input
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g. Traffic Chowk, Ward 3"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Street Address
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. Main Hospital Road"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* SECTION 3: CONTACT INFORMATION */}
          <div className="pt-2 border-t border-slate-100">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1e60f2] flex items-center gap-2 mb-3 font-['Outfit']">
              <Phone className="w-3.5 h-3.5" />
              <span>3. Contact Channels</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Contact Phone / Mobile <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                  }}
                  placeholder="e.g. +977-21-523456 or 9801234567"
                  className={`w-full px-3.5 py-2.5 text-xs rounded-xl border ${
                    errors.phone ? 'border-rose-500 bg-rose-50/30' : 'border-slate-200 focus:border-[#1e60f2]'
                  } focus:outline-hidden`}
                />
                {errors.phone && <p className="text-[10px] text-rose-500 mt-1 font-bold">{errors.phone}</p>}
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Mobile / WhatsApp
                </label>
                <input
                  type="text"
                  value={whatsapp}
                  onChange={(e) => {
                    setWhatsapp(e.target.value);
                    if (!phone && e.target.value) setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                  }}
                  placeholder="e.g. +977-9801234567"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Official Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. contact@business.com.np"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Website / Portfolio URL
                </label>
                <input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="e.g. https://business.com.np"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Price Category
                </label>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden bg-white"
                >
                  <option value="रू">रू (Budget / Free Entry)</option>
                  <option value="रूरू">रूरू (Moderate / Standard)</option>
                  <option value="रूरूरू">रूरूरू (Executive / Premium)</option>
                  <option value="रूरूरूरू">रूरूरूरू (Luxury / Specialized)</option>
                </select>
              </div>
            </div>
          </div>

          {/* SECTION 4: SERVICES, AMENITIES, TIMINGS & COVER */}
          <div className="pt-2 border-t border-slate-100">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1e60f2] flex items-center gap-2 mb-3 font-['Outfit']">
              <FileText className="w-3.5 h-3.5" />
              <span>4. Services, Hours & Cover Image</span>
            </h3>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Services Offered (comma-separated)
                </label>
                <input
                  type="text"
                  value={servicesInput}
                  onChange={(e) => setServicesInput(e.target.value)}
                  placeholder="e.g. OPD Clinic, ICU, Emergency 24/7, Pathology, Ultrasound"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Amenities & Facilities (comma-separated)
                </label>
                <input
                  type="text"
                  value={amenitiesInput}
                  onChange={(e) => setAmenitiesInput(e.target.value)}
                  placeholder="e.g. Free Parking, High-Speed WiFi, Generator Backup, Wheelchair Friendly"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Detailed Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detailed background, registrations, accreditations, and special offerings..."
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden resize-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Cover Photo Image URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="flex-1 px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
                  />
                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt="Preview"
                      className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                  )}
                </div>
              </div>

              {/* Timing Controls */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isOpen24Hours}
                    onChange={(e) => setIsOpen24Hours(e.target.checked)}
                    className="w-4 h-4 accent-[#1e60f2] rounded-md cursor-pointer"
                  />
                  <span className="text-xs font-bold text-slate-800">Open 24/7 (Emergency Service)</span>
                </label>

                {!isOpen24Hours && (
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                      <span>Open:</span>
                      <input
                        type="time"
                        value={openingTime}
                        onChange={(e) => setOpeningTime(e.target.value)}
                        className="px-2 py-1 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                      <span>Close:</span>
                      <input
                        type="time"
                        value={closingTime}
                        onChange={(e) => setClosingTime(e.target.value)}
                        className="px-2 py-1 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SECTION 5: GOVERNANCE & PRIVILEGES */}
          <div className="pt-2 border-t border-slate-100">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1e60f2] flex items-center gap-2 mb-3 font-['Outfit']">
              <Sparkles className="w-3.5 h-3.5" />
              <span>5. Placement & Verification Badges</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="p-3.5 rounded-2xl border border-slate-200 hover:border-emerald-400 bg-white cursor-pointer flex items-center gap-3 transition-colors">
                <input
                  type="checkbox"
                  checked={isVerified}
                  onChange={(e) => setIsVerified(e.target.checked)}
                  className="w-4 h-4 accent-emerald-600 rounded-md cursor-pointer"
                />
                <div>
                  <span className="text-xs font-bold text-slate-900 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified Badge</span>
                  </span>
                  <span className="text-[10px] text-slate-400 block">
                    PAN registration & operational permit audited.
                  </span>
                </div>
              </label>

              <label className="p-3.5 rounded-2xl border border-slate-200 hover:border-blue-400 bg-white cursor-pointer flex items-center gap-3 transition-colors">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="w-4 h-4 accent-[#1e60f2] rounded-md cursor-pointer"
                />
                <div>
                  <span className="text-xs font-bold text-slate-900 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Featured Homepage Boost</span>
                  </span>
                  <span className="text-[10px] text-slate-400 block">
                    Promote to top of category searches & hero carousel.
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* Footer Controls */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-2xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-2xl bg-[#1e60f2] hover:bg-blue-700 text-white font-extrabold text-xs transition-colors cursor-pointer shadow-sm flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>{isEditing ? 'Save Changes' : 'Publish Business Listing'}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
