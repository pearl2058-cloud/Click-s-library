import React, { useState } from 'react';
import { 
  X, 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  CheckCircle2, 
  Plus, 
  ArrowRight, 
  ArrowLeft,
  Upload,
  Image as ImageIcon
} from 'lucide-react';
import { BusinessListing } from '../types/directory';
import { CATEGORIES, CITIES } from '../data/mockData';
import { CITY_COORDINATES } from '../utils/geoUtils';

interface AddBusinessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddListing: (newListing: BusinessListing) => void;
}

export const AddBusinessModal: React.FC<AddBusinessModalProps> = ({
  isOpen,
  onClose,
  onAddListing,
}) => {
  const [step, setStep] = useState(1);

  // Form State
  const [name, setName] = useState('');
  const [nepaliName, setNepaliName] = useState('');
  const [tagline, setTagline] = useState('');
  const [category, setCategory] = useState('education');
  const [subcategory, setSubcategory] = useState('Colleges & Campus');
  const [affiliation, setAffiliation] = useState('Affiliated to Pokhara University');

  // Step 2
  const [city, setCity] = useState('Pokhara');
  const [district, setDistrict] = useState('Kaski');
  const [area, setArea] = useState('Lakeside / Central');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('+977-');
  const [whatsapp, setWhatsapp] = useState('+977-');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('https://');

  // Step 3
  const [priceRange, setPriceRange] = useState<'रू' | 'रूरू' | 'रूरूरू' | 'रूरूरूरू' | string>('रूरू');
  const [openTime, setOpenTime] = useState('08:00 AM');
  const [closeTime, setCloseTime] = useState('06:00 PM');
  const [days, setDays] = useState('Sunday - Friday');
  const [isOpen24Hours, setIsOpen24Hours] = useState(false);
  const [establishedYear, setEstablishedYear] = useState(2015);
  const [amenitiesInput, setAmenitiesInput] = useState('High-Speed WiFi, Parking Available, Card / Fonepay Accepted');

  // Step 4
  const [description, setDescription] = useState('');
  const [servicesInput, setServicesInput] = useState('Consultation, Official Registration, Support');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80');

  const presetImages = [
    { label: 'Campus / College', url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Hospital / Clinic', url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Tech Office / Lab', url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Resort / Hotel', url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Cafe / Dining', url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80' },
  ];

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newListing: BusinessListing = {
      id: `listing-${Date.now()}`,
      name,
      nepaliName: nepaliName || undefined,
      tagline,
      category,
      subcategory,
      city,
      district,
      area,
      address,
      phone,
      mobile: whatsapp,
      whatsapp,
      email,
      website,
      rating: 5.0,
      reviewCount: 1,
      isVerified: true,
      isFeatured: true,
      priceRange,
      openingHours: {
        open: openTime,
        close: closeTime,
        days,
        isOpen24Hours,
      },
      amenities: amenitiesInput.split(',').map(s => s.trim()).filter(Boolean),
      description,
      services: servicesInput.split(',').map(s => s.trim()).filter(Boolean),
      establishedYear: Number(establishedYear) || 2024,
      images: [imageUrl],
      reviews: [
        {
          id: `rev-${Date.now()}`,
          author: 'Listing Founder',
          rating: 5,
          date: new Date().toISOString().split('T')[0],
          comment: 'Welcome to our verified profile on Clicks Library! Reach out via WhatsApp or call for any inquiries.',
          verifiedStudentOrCustomer: true,
        }
      ],
      affiliation: affiliation || undefined,
      claimed: true,
      latitude: (CITY_COORDINATES[city] || CITY_COORDINATES['Pokhara']).lat + (Math.random() - 0.5) * 0.015,
      longitude: (CITY_COORDINATES[city] || CITY_COORDINATES['Pokhara']).lng + (Math.random() - 0.5) * 0.015,
    };

    onAddListing(newListing);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
      <div 
        className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-red-500" />
            <div>
              <h3 className="font-extrabold text-base sm:text-lg font-['Outfit']">
                List Your Business on Clicks Library
              </h3>
              <p className="text-xs text-slate-400">
                100% Free • Verified badge upon review • Nationwide Nepal coverage
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex justify-between items-center text-xs">
          <div className={`font-bold flex items-center gap-1.5 ${step >= 1 ? 'text-red-600' : 'text-slate-400'}`}>
            <span className="w-5 h-5 rounded-full bg-red-100 text-red-700 flex items-center justify-center text-[10px]">1</span>
            <span>Basic Info</span>
          </div>
          <div className="w-8 h-0.5 bg-slate-200" />
          <div className={`font-bold flex items-center gap-1.5 ${step >= 2 ? 'text-red-600' : 'text-slate-400'}`}>
            <span className="w-5 h-5 rounded-full bg-red-100 text-red-700 flex items-center justify-center text-[10px]">2</span>
            <span>Location & Contact</span>
          </div>
          <div className="w-8 h-0.5 bg-slate-200" />
          <div className={`font-bold flex items-center gap-1.5 ${step >= 3 ? 'text-red-600' : 'text-slate-400'}`}>
            <span className="w-5 h-5 rounded-full bg-red-100 text-red-700 flex items-center justify-center text-[10px]">3</span>
            <span>Operations</span>
          </div>
          <div className="w-8 h-0.5 bg-slate-200" />
          <div className={`font-bold flex items-center gap-1.5 ${step >= 4 ? 'text-red-600' : 'text-slate-400'}`}>
            <span className="w-5 h-5 rounded-full bg-red-100 text-red-700 flex items-center justify-center text-[10px]">4</span>
            <span>Description</span>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto max-h-[70vh]">
          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Business / College / Institution Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Gandaki College of Engineering and Science"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nepali Name (नेपाली नाम)
                </label>
                <input
                  type="text"
                  value={nepaliName}
                  onChange={(e) => setNepaliName(e.target.value)}
                  placeholder="e.g. गण्डकी कलेज अफ इन्जिनियरिङ"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Industry Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden bg-white"
                  >
                    {CATEGORIES.filter(c => c.id !== 'all').map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Subcategory / Specialization *
                  </label>
                  <input
                    type="text"
                    required
                    value={subcategory}
                    onChange={(e) => setSubcategory(e.target.value)}
                    placeholder="e.g. Engineering & IT College"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tagline / Core Promise *
                </label>
                <input
                  type="text"
                  required
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="e.g. Pioneer in Software Engineering & Community Research"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Affiliation / Regulatory Recognition (Optional)
                </label>
                <input
                  type="text"
                  value={affiliation}
                  onChange={(e) => setAffiliation(e.target.value)}
                  placeholder="e.g. Constituent School of Pokhara University / Recognized by Nepal Medical Council"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden"
                />
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    City / Town *
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden bg-white"
                  >
                    {CITIES.filter(c => c !== 'All Cities').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    District
                  </label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="e.g. Kaski, Kathmandu, Lalitpur"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Area / Neighborhood *
                </label>
                <input
                  type="text"
                  required
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g. Lamachaur / Lakeside / Thamel"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Street Address *
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. Lamachaur-16, Pokhara, Gandaki Province"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Official Landline / Phone *
                  </label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+977-61-XXXXXX"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    WhatsApp Number (for 1-tap chat) *
                  </label>
                  <input
                    type="text"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+977-98XXXXXXXX"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="contact@business.edu.np"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Official Website
                  </label>
                  <input
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Price Tier
                  </label>
                  <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500 bg-white font-medium"
                  >
                    <option value="रू">रू (Budget / Under रू 1,000)</option>
                    <option value="रूरू">रूरू (Moderate / रू 1,000 - 5,000)</option>
                    <option value="रूरूरू">रूरूरू (Premium / रू 5,000 - 15,000)</option>
                    <option value="रूरूरूरू">रूरूरूरू (Luxury / Academic / रू 15,000+)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Year Established
                  </label>
                  <input
                    type="number"
                    value={establishedYear}
                    onChange={(e) => setEstablishedYear(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isOpen24Hours}
                    onChange={(e) => setIsOpen24Hours(e.target.checked)}
                    className="rounded text-red-600 focus:ring-red-500"
                  />
                  <span>Open 24 Hours (e.g. Emergency hospital, trauma care, resort)</span>
                </label>

                {!isOpen24Hours && (
                  <div className="grid grid-cols-3 gap-2 pt-1 text-xs">
                    <div>
                      <span className="text-slate-500 font-semibold block mb-1">Opening</span>
                      <input
                        type="text"
                        value={openTime}
                        onChange={(e) => setOpenTime(e.target.value)}
                        className="w-full px-2 py-1.5 rounded-lg border border-slate-200"
                      />
                    </div>
                    <div>
                      <span className="text-slate-500 font-semibold block mb-1">Closing</span>
                      <input
                        type="text"
                        value={closeTime}
                        onChange={(e) => setCloseTime(e.target.value)}
                        className="w-full px-2 py-1.5 rounded-lg border border-slate-200"
                      />
                    </div>
                    <div>
                      <span className="text-slate-500 font-semibold block mb-1">Working Days</span>
                      <input
                        type="text"
                        value={days}
                        onChange={(e) => setDays(e.target.value)}
                        className="w-full px-2 py-1.5 rounded-lg border border-slate-200"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Amenities & Facilities (comma separated)
                </label>
                <input
                  type="text"
                  value={amenitiesInput}
                  onChange={(e) => setAmenitiesInput(e.target.value)}
                  placeholder="WiFi, Parking, AC, Fonepay, Library, Canteen"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500"
                />
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Description & Story *
                </label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide comprehensive details on history, faculty, degrees, medical technologies, or dining specialties..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Key Services & Programs (comma separated) *
                </label>
                <input
                  type="text"
                  required
                  value={servicesInput}
                  onChange={(e) => setServicesInput(e.target.value)}
                  placeholder="BBA Degree, 24/7 ICU, Organic Roast, Mobile App Dev"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Cover Photo URL *
                </label>
                <input
                  type="url"
                  required
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-red-500"
                />
                
                <div className="pt-2">
                  <span className="text-xs text-slate-500 block mb-1">Or choose a high-res sample:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {presetImages.map((p, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setImageUrl(p.url)}
                        className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 cursor-pointer"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
          ) : <div />}

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              disabled={step === 1 && !name}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-700 shadow-xs transition-colors cursor-pointer disabled:opacity-50"
            >
              <span>Next Step</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinalSubmit}
              disabled={!name || !address || !description}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-md transition-colors cursor-pointer disabled:opacity-50"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Publish Listing for Free</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
