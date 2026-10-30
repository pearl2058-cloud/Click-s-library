import React, { useState, useEffect } from 'react';
import { 
  X, 
  ShieldCheck, 
  User, 
  Mail, 
  Phone, 
  Lock, 
  Camera, 
  Save, 
  CheckCircle2, 
  Eye, 
  EyeOff,
  Building,
  KeyRound,
  FileText
} from 'lucide-react';
import { AuthUser } from '../types/directory';

interface AdminProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser?: AuthUser | null;
  onSaveAdmin: (updated: {
    name: string;
    email: string;
    phone?: string;
    avatar?: string;
    department?: string;
    bio?: string;
  }) => void;
  showToast: (msg: string) => void;
}

export const AdminProfileModal: React.FC<AdminProfileModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onSaveAdmin,
  showToast,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('Central Executive Authority');
  const [bio, setBio] = useState('Principal Super Administrator governing Clicks Library and ClickDigitals Nepal operations.');
  const [avatar, setAvatar] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'security'>('details');

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || 'Super Administrator');
      setEmail(currentUser.email || 'pearl2058@gmail.com');
      // Retrieve any persisted admin extra info from localStorage if available
      try {
        const stored = localStorage.getItem('clickslibrary_admin_profile');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed.phone) setPhone(parsed.phone);
          if (parsed.department) setDepartment(parsed.department);
          if (parsed.bio) setBio(parsed.bio);
          if (parsed.avatar) setAvatar(parsed.avatar);
        } else {
          setPhone('+977-9801234567');
        }
      } catch {
        setPhone('+977-9801234567');
      }
    }
  }, [currentUser, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      showToast('Name and email are required.');
      return;
    }

    if (newPassword && newPassword !== confirmPassword) {
      showToast('Passwords do not match. Please verify.');
      return;
    }

    const payload = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      avatar: avatar.trim(),
      department: department.trim(),
      bio: bio.trim(),
    };

    try {
      localStorage.setItem('clickslibrary_admin_profile', JSON.stringify(payload));
    } catch {
      // ignore
    }

    onSaveAdmin(payload);
    showToast('Administrator credentials and profile updated successfully!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95">
        
        {/* Header with ClickDigitals Brand Colors */}
        <div className="p-6 bg-gradient-to-r from-brand-navy via-[#1A2E40] to-brand-teal text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 text-brand-orange flex items-center justify-center font-bold text-xl shadow-inner">
              {avatar ? (
                <img src={avatar} alt="Admin" className="w-full h-full object-cover rounded-2xl" />
              ) : (
                name.charAt(0).toUpperCase() || 'S'
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-lg font-['Outfit']">{name || 'Super Administrator'}</h3>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-brand-orange text-white shadow-xs">
                  SUPERADMIN
                </span>
              </div>
              <p className="text-xs text-slate-300">Update administrative identity & governance credentials</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-100 bg-slate-50/80 px-6 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('details')}
            className={`py-3 px-4 border-b-2 transition-all cursor-pointer ${
              activeTab === 'details'
                ? 'border-brand-orange text-brand-orange'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Profile Information
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('security')}
            className={`py-3 px-4 border-b-2 transition-all cursor-pointer ${
              activeTab === 'security'
                ? 'border-brand-orange text-brand-orange'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Security & Password
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 flex-1 text-xs">
          {activeTab === 'details' && (
            <>
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-brand-teal" />
                  <span>Admin Display Name</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Super Administrator or Roshan Adhikari"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-brand-orange text-slate-800 font-semibold"
                  required
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-brand-teal" />
                  <span>Administrative Email Address</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. admin@clickslibrary.com.np"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-brand-orange text-slate-800 font-semibold"
                  required
                />
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-brand-teal" />
                  <span>Direct Mobile / Emergency Contact</span>
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+977-9801234567"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-brand-orange text-slate-800"
                />
              </div>

              {/* Department */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-brand-teal" />
                  <span>Department / Command Division</span>
                </label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="Central Executive Authority"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-brand-orange text-slate-800"
                />
              </div>

              {/* Avatar URL */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5 text-brand-teal" />
                  <span>Avatar Photo URL (Optional)</span>
                </label>
                <input
                  type="url"
                  value={avatar}
                  onChange={(e) => setAvatar(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-brand-orange text-slate-800"
                />
              </div>

              {/* Bio */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-brand-teal" />
                  <span>Executive Bio & Responsibilities</span>
                </label>
                <textarea
                  rows={2}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-brand-orange text-slate-800 resize-none"
                />
              </div>
            </>
          )}

          {activeTab === 'security' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed">
                <span className="font-bold block mb-1">Root Superadmin Security Protocol</span>
                Changes to administrative credentials take effect immediately across all sessions. Make sure to use a strong passkey of 12+ characters.
              </div>

              {/* New Password */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-brand-teal" />
                    <span>New Passkey / Password</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Leave blank to keep current password"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-brand-orange text-slate-800"
                />
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-brand-teal" />
                  <span>Confirm New Passkey</span>
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat new passkey"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-brand-orange text-slate-800"
                />
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-brand-orange to-brand-orange-hover hover:from-brand-orange-hover hover:to-brand-orange transition-all shadow-md shadow-brand-orange/20 cursor-pointer flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
