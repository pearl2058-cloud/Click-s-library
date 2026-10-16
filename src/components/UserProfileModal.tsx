import React, { useState, useRef } from 'react';
import { 
  X, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Camera, 
  Upload, 
  Trash2, 
  CheckCircle2, 
  Save, 
  ShieldCheck, 
  Sparkles, 
  Building2, 
  Briefcase, 
  FileText, 
  AlertCircle,
  RotateCcw,
  Bell
} from 'lucide-react';

export interface UserProfileData {
  name: string;
  username: string;
  email: string;
  phone: string;
  avatar: string; // Base64 data URL or external URL
  avatarType: 'photo' | 'initials' | 'preset';
  presetAvatarId?: string;
  city: string;
  province: string;
  address: string;
  bio: string;
  profession: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  emailNotifications: boolean;
  smsNotifications: boolean;
  offersNotifications: boolean;
  joinedDate: string;
  reputationScore: number;
}

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfileData;
  onSave: (updatedProfile: UserProfileData) => void;
}

// Preset Nepali and professional avatar options for quick selection
const AVATAR_PRESETS = [
  { id: 'nepali-gentleman', label: 'Dhaka Topi Portrait', emoji: '🧔‍♂️', bg: 'bg-amber-100 text-amber-800 border-amber-300' },
  { id: 'nepali-lady', label: 'Cultural Portrait', emoji: '👩', bg: 'bg-rose-100 text-rose-800 border-rose-300' },
  { id: 'tech-dev', label: 'Tech Specialist', emoji: '👨‍💻', bg: 'bg-blue-100 text-blue-800 border-blue-300' },
  { id: 'explorer', label: 'Local Explorer', emoji: '🧭', bg: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  { id: 'doctor', label: 'Health Guide', emoji: '🩺', bg: 'bg-cyan-100 text-cyan-800 border-cyan-300' },
  { id: 'creative', label: 'Creative Designer', emoji: '🎨', bg: 'bg-purple-100 text-purple-800 border-purple-300' },
];

const NEPAL_PROVINCES = [
  'Koshi Province',
  'Madhesh Province',
  'Bagmati Province',
  'Gandaki Province',
  'Lumbini Province',
  'Karnali Province',
  'Sudurpashchim Province',
];

const NEPAL_POPULAR_CITIES = [
  'Biratnagar',
  'Kathmandu',
  'Pokhara',
  'Lalitpur',
  'Bhaktapur',
  'Dharan',
  'Itahari',
  'Butwal',
  'Bhairahawa',
  'Chitwan (Bharatpur)',
  'Birgunj',
  'Janakpur',
  'Nepalgunj',
  'Dhangadhi',
  'Hetauda',
];

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSave,
}) => {
  const [formData, setFormData] = useState<UserProfileData>({ ...profile });
  const [activeTab, setActiveTab] = useState<'general' | 'avatar' | 'contact' | 'preferences'>('general');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [avatarPreviewError, setAvatarPreviewError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Handle local image file upload (converts to Base64)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setAvatarPreviewError(null);

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setAvatarPreviewError('Please choose a valid image file (PNG, JPG, WebP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setAvatarPreviewError('File size must be under 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setFormData((prev) => ({
        ...prev,
        avatar: result,
        avatarType: 'photo',
        presetAvatarId: undefined,
      }));
    };
    reader.onerror = () => {
      setAvatarPreviewError('Error reading image file. Please try another image.');
    };
    reader.readAsDataURL(file);
  };

  const handleSelectPreset = (presetId: string) => {
    setFormData((prev) => ({
      ...prev,
      avatarType: 'preset',
      presetAvatarId: presetId,
      avatar: '',
    }));
  };

  const handleRemovePhoto = () => {
    setFormData((prev) => ({
      ...prev,
      avatar: '',
      avatarType: 'initials',
      presetAvatarId: undefined,
    }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('Please enter your full name.');
      return;
    }

    setIsSaving(true);

    setTimeout(() => {
      onSave(formData);
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => {
        setSaveSuccess(false);
        onClose();
      }, 900);
    }, 450);
  };

  // Render current avatar badge preview
  const renderAvatarPreview = () => {
    if (formData.avatarType === 'photo' && formData.avatar) {
      return (
        <img
          src={formData.avatar}
          alt={formData.name}
          className="w-24 h-24 rounded-3xl object-cover border-4 border-white shadow-md"
        />
      );
    }

    if (formData.avatarType === 'preset' && formData.presetAvatarId) {
      const preset = AVATAR_PRESETS.find((p) => p.id === formData.presetAvatarId) || AVATAR_PRESETS[0];
      return (
        <div className={`w-24 h-24 rounded-3xl flex items-center justify-center text-4xl border-4 border-white shadow-md ${preset.bg}`}>
          {preset.emoji}
        </div>
      );
    }

    // Default Initials Avatar
    const initial = formData.name ? formData.name.charAt(0).toUpperCase() : 'A';
    return (
      <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-blue-700 text-white font-black text-3xl flex items-center justify-center border-4 border-white shadow-md">
        {initial}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-in fade-in overflow-y-auto">
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 font-['Outfit']">
                Edit User Details & Profile
              </h2>
              <p className="text-xs text-slate-500">
                Update your identity, profile picture, location, and account details
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-100 px-6 gap-2 pt-2 bg-slate-50/40 shrink-0 overflow-x-auto">
          {[
            { id: 'general', label: 'Identity & Bio', icon: User },
            { id: 'avatar', label: 'Profile Picture', icon: Camera },
            { id: 'contact', label: 'Contact & Location', icon: MapPin },
            { id: 'preferences', label: 'Preferences & Safety', icon: Bell },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id as any)}
              className={`flex items-center gap-2 px-3.5 py-2.5 border-b-2 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === t.id
                  ? 'border-blue-600 text-blue-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <t.icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {saveSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-3 animate-in fade-in">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Profile details saved successfully! Updating directory experience...</span>
            </div>
          )}

          {/* TAB 1: GENERAL IDENTITY & BIO */}
          {activeTab === 'general' && (
            <div className="space-y-4">
              {/* Quick Profile Summary Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 flex items-center gap-4">
                {renderAvatarPreview()}
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{formData.name || 'Alex Shrestha'}</h3>
                  <p className="text-xs text-blue-700 font-semibold">{formData.profession || 'Resident Member'}</p>
                  <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-red-500" />
                    <span>{formData.city}, {formData.province}</span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Shrestha"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">This name appears on reviews, inquiries, and greeting banner.</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Username / Handle
                  </label>
                  <div className="relative">
                    <span className="text-slate-400 font-bold text-xs absolute left-3.5 top-1/2 -translate-y-1/2">@</span>
                    <input
                      type="text"
                      value={formData.username}
                      onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                      placeholder="alex_shrestha"
                      className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">Used for public mentions and reputation recognition.</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Profession / Community Role
                </label>
                <div className="relative">
                  <Briefcase className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={formData.profession}
                    onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                    placeholder="e.g. Software Engineer / Local Explorer"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Bio / About Yourself
                </label>
                <textarea
                  rows={3}
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Share a short intro about your background or local recommendations..."
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 leading-relaxed"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>Helps verified business owners understand your inquiries</span>
                  <span>{formData.bio.length}/300</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PROFILE PICTURE / AVATAR */}
          {activeTab === 'avatar' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-center gap-6 p-5 rounded-3xl bg-slate-50 border border-slate-200/80">
                <div className="relative shrink-0">
                  {renderAvatarPreview()}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute -bottom-1 -right-1 p-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-md cursor-pointer transition-transform hover:scale-105"
                    title="Upload new image"
                  >
                    <Camera className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2 text-center sm:text-left flex-1">
                  <h4 className="font-extrabold text-sm text-slate-900">Custom Profile Photo</h4>
                  <p className="text-xs text-slate-500">
                    Upload a high resolution photo of yourself (PNG, JPG, or WebP). Maximum file size 5MB.
                  </p>

                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload New Image</span>
                    </button>

                    {(formData.avatar || formData.avatarType !== 'initials') && (
                      <button
                        type="button"
                        onClick={handleRemovePhoto}
                        className="px-3.5 py-2 rounded-xl bg-slate-200 hover:bg-red-50 hover:text-red-600 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove Photo</span>
                      </button>
                    )}
                  </div>

                  {avatarPreviewError && (
                    <p className="text-xs font-semibold text-red-600 flex items-center gap-1 pt-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{avatarPreviewError}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Or Select Nepali & Professional Avatar Presets */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Or Choose An Illustrated Nepali Avatar</span>
                  </label>
                  <span className="text-[10px] text-slate-400">Instant 1-tap select</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {AVATAR_PRESETS.map((preset) => {
                    const isSelected = formData.avatarType === 'preset' && formData.presetAvatarId === preset.id;
                    return (
                      <div
                        key={preset.id}
                        onClick={() => handleSelectPreset(preset.id)}
                        className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-3 ${
                          isSelected
                            ? 'border-blue-600 bg-blue-50/50 shadow-sm'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0 ${preset.bg}`}>
                          {preset.emoji}
                        </div>
                        <div className="min-w-0">
                          <span className="text-xs font-bold text-slate-900 block truncate">
                            {preset.label}
                          </span>
                          <span className="text-[10px] text-slate-400 block">
                            {isSelected ? '✓ Selected' : 'Choose'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Reset to clean initials */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="text-xs font-semibold text-slate-600 hover:text-blue-600 flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Use clean colored initials badge instead ({formData.name ? formData.name.charAt(0).toUpperCase() : 'A'})</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: CONTACT & LOCATION IN NEPAL */}
          {activeTab === 'contact' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="pearl2058@gmail.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">Used for quote delivery and response notifications.</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Mobile Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+977 9801234567"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">For direct WhatsApp and telephone callback confirmations.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Province
                  </label>
                  <select
                    value={formData.province}
                    onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {NEPAL_PROVINCES.map((prov) => (
                      <option key={prov} value={prov}>
                        {prov}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    City / Municipality
                  </label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {NEPAL_POPULAR_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Street Address / Area Chowk
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="e.g. Main Road, Traffic Chowk, Ward 3"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: PREFERENCES & EMERGENCY SAFETY */}
          {activeTab === 'preferences' && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 space-y-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-rose-700" />
                  <h4 className="font-bold text-xs sm:text-sm text-rose-900">
                    Nepal 24/7 Emergency Dispatch Profile
                  </h4>
                </div>
                <p className="text-xs text-rose-800 leading-relaxed">
                  In case you use the 24/7 Helpline button for blood donors, hospital triage, or ambulance booking, your designated contact can receive SMS dispatch alerts.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-[11px] font-bold text-rose-900 mb-1">
                      Emergency Contact Person
                    </label>
                    <input
                      type="text"
                      value={formData.emergencyContactName}
                      onChange={(e) => setFormData({ ...formData, emergencyContactName: e.target.value })}
                      placeholder="e.g. Bikash Shrestha (Brother)"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-rose-200 text-xs font-semibold text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-rose-900 mb-1">
                      Emergency Contact Phone
                    </label>
                    <input
                      type="tel"
                      value={formData.emergencyContactPhone}
                      onChange={(e) => setFormData({ ...formData, emergencyContactPhone: e.target.value })}
                      placeholder="+977 9842012345"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-rose-200 text-xs font-semibold text-slate-800"
                    />
                  </div>
                </div>
              </div>

              {/* Notification Toggles */}
              <div className="space-y-3">
                <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wider">
                  Notification Channels
                </h4>

                <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
                  <label className="flex items-center justify-between p-3.5 bg-white hover:bg-slate-50 cursor-pointer">
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">Inquiry & Quote Responses</span>
                      <span className="text-[11px] text-slate-500 block">Get notified when a business replies to your inquiries</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={formData.emailNotifications}
                      onChange={(e) => setFormData({ ...formData, emailNotifications: e.target.checked })}
                      className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3.5 bg-white hover:bg-slate-50 cursor-pointer">
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">Review & Helpful Vote Alerts</span>
                      <span className="text-[11px] text-slate-500 block">Alerts when someone finds your review helpful</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={formData.smsNotifications}
                      onChange={(e) => setFormData({ ...formData, smsNotifications: e.target.checked })}
                      className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3.5 bg-white hover:bg-slate-50 cursor-pointer">
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">Exclusive Festive Deals & Dashain Offers</span>
                      <span className="text-[11px] text-slate-500 block">Receive verified discounts and vouchers from local stores</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={formData.offersNotifications}
                      onChange={(e) => setFormData({ ...formData, offersNotifications: e.target.checked })}
                      className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Footer Controls */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSaving}
              className="px-6 py-2.5 rounded-xl bg-[#1e60f2] hover:bg-blue-700 text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-xs transition-all cursor-pointer active:scale-98 disabled:opacity-70"
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Saving Changes...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Profile Details</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
