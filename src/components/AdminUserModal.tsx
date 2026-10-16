import React, { useState, useEffect } from 'react';
import {
  X,
  User,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  ShieldAlert,
  Building2,
  Key,
  Save,
  CheckCircle2,
  Sparkles,
  Lock,
  Layers,
  Award
} from 'lucide-react';
import { CITIES } from '../data/mockData';

export type UserRole = 'superadmin' | 'admin' | 'moderator' | 'business_owner' | 'user';
export type UserStatus = 'active' | 'suspended' | 'banned';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  role: UserRole;
  status: UserStatus;
  joinedDate: string;
  businessesOwned?: string[];
  permissions: string[];
  lastLogin?: string;
  activityCount?: number;
}

export const ALL_PERMISSIONS = [
  { id: 'listings:create', label: 'Create & Publish Listings', category: 'Listings' },
  { id: 'listings:update', label: 'Edit & Update Listings', category: 'Listings' },
  { id: 'listings:delete', label: 'Delete Listings Permanently', category: 'Listings' },
  { id: 'listings:verify', label: 'Audit PAN & Verify Badges', category: 'Listings' },
  { id: 'users:create', label: 'Create New User Accounts', category: 'Users' },
  { id: 'users:update', label: 'Edit User Info & Change Roles', category: 'Users' },
  { id: 'users:suspend_ban', label: 'Suspend or Ban Users', category: 'Users' },
  { id: 'users:delete', label: 'Delete User Accounts', category: 'Users' },
  { id: 'users:roles', label: 'Manage Platform Role Matrix', category: 'Users' },
  { id: 'reviews:moderate', label: 'Approve & Reject Reviews', category: 'Reviews' },
  { id: 'reviews:delete', label: 'Delete Spam & Defamatory Reviews', category: 'Reviews' },
  { id: 'revenue:view', label: 'Access NPR Revenue Analytics', category: 'Revenue' },
  { id: 'revenue:manage_plans', label: 'Configure Plans & Pricing', category: 'Revenue' },
  { id: 'system:settings', label: 'Homepage Builder & Global Settings', category: 'System' },
  { id: 'system:audit', label: 'Audit Security & Access Logs', category: 'System' },
];

export const ROLE_DEFAULT_PERMISSIONS: Record<UserRole, string[]> = {
  superadmin: ALL_PERMISSIONS.map((p) => p.id),
  admin: [
    'listings:create',
    'listings:update',
    'listings:delete',
    'listings:verify',
    'users:create',
    'users:update',
    'users:suspend_ban',
    'reviews:moderate',
    'revenue:view',
    'system:settings',
    'system:audit',
  ],
  moderator: [
    'listings:verify',
    'reviews:moderate',
    'reviews:delete',
  ],
  business_owner: [
    'listings:create',
    'listings:update',
  ],
  user: [],
};

interface AdminUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  userToEdit: AdminUser | null;
  initialRole?: UserRole;
  onSave: (user: AdminUser, isEditing: boolean) => void;
}

export const AdminUserModal: React.FC<AdminUserModalProps> = ({
  isOpen,
  onClose,
  userToEdit,
  initialRole = 'user',
  onSave,
}) => {
  const isEditing = Boolean(userToEdit);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Biratnagar');
  const [role, setRole] = useState<UserRole>('user');
  const [status, setStatus] = useState<UserStatus>('active');
  const [businessName, setBusinessName] = useState('');
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (userToEdit) {
      setName(userToEdit.name || '');
      setEmail(userToEdit.email || '');
      setPhone(userToEdit.phone || '');
      setCity(userToEdit.city || 'Biratnagar');
      setRole(userToEdit.role || 'user');
      setStatus(userToEdit.status || 'active');
      setBusinessName((userToEdit.businessesOwned || []).join(', '));
      setSelectedPermissions(userToEdit.permissions || ROLE_DEFAULT_PERMISSIONS[userToEdit.role] || []);
    } else {
      setName('');
      setEmail('');
      setPhone('+977 9801234567');
      setCity('Biratnagar');
      const startRole = initialRole || 'business_owner';
      setRole(startRole);
      setStatus('active');
      setBusinessName('');
      setSelectedPermissions(ROLE_DEFAULT_PERMISSIONS[startRole] || []);
    }
    setErrors({});
  }, [userToEdit, isOpen, initialRole]);

  // When role changes in creation mode, automatically adapt default permissions
  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    if (!isEditing || selectedPermissions.length === 0) {
      setSelectedPermissions(ROLE_DEFAULT_PERMISSIONS[newRole] || []);
    }
  };

  const togglePermission = (permId: string) => {
    setSelectedPermissions((prev) =>
      prev.includes(permId) ? prev.filter((p) => p !== permId) : [...prev, permId]
    );
  };

  if (!isOpen) return null;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Full name is required.';
    if (!email.trim()) errs.email = 'Email address is required.';
    if (email.trim() && !email.includes('@')) errs.email = 'Please provide a valid email address.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const businesses = businessName
      .split(',')
      .map((b) => b.trim())
      .filter(Boolean);

    const payload: AdminUser = {
      id: userToEdit?.id || `usr-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim() || '+977 9801234567',
      city: city.trim() || 'Biratnagar',
      role,
      status,
      joinedDate: userToEdit?.joinedDate || 'Just now',
      businessesOwned: businesses,
      permissions: selectedPermissions,
      lastLogin: userToEdit?.lastLogin || 'Never',
      activityCount: userToEdit?.activityCount || 1,
    };

    onSave(payload, isEditing);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-100 overflow-hidden my-6">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-blue-50/80 via-white to-purple-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#1e60f2] text-white flex items-center justify-center shadow-xs">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900 font-['Outfit']">
                {isEditing ? `Edit User: ${userToEdit?.name}` : 'Create New Platform User'}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Assign account roles, status, and granular ecosystem permissions.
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
              <div className="w-2 h-2 rounded-full bg-rose-600 animate-ping" />
              <div>
                <span className="font-bold block">Please complete all required fields:</span>
                <span className="text-[11px] text-rose-600">{Object.values(errors).join(' • ')}</span>
              </div>
            </div>
          )}

          {/* Basic User Information */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1e60f2] flex items-center gap-2 font-['Outfit']">
              <User className="w-3.5 h-3.5" />
              <span>1. User Identity & Contact</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                  }}
                  placeholder="e.g. Alex Shrestha"
                  className={`w-full px-3.5 py-2.5 text-xs rounded-xl border ${
                    errors.name ? 'border-rose-500 bg-rose-50/30' : 'border-slate-200 focus:border-[#1e60f2]'
                  } focus:outline-hidden`}
                />
                {errors.name && <p className="text-[10px] text-rose-500 mt-1 font-bold">{errors.name}</p>}
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. alex@clickslibrary.np"
                  className={`w-full px-3.5 py-2.5 text-xs rounded-xl border ${
                    errors.email ? 'border-rose-500 bg-rose-50/30' : 'border-slate-200 focus:border-[#1e60f2]'
                  } focus:outline-hidden`}
                />
                {errors.email && <p className="text-[10px] text-rose-500 mt-1 font-bold">{errors.email}</p>}
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +977 9801234567"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  City Location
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
            </div>
          </div>

          {/* Role & Status Settings */}
          <div className="pt-2 border-t border-slate-100 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1e60f2] flex items-center gap-2 font-['Outfit']">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>2. Role & Account Standing</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Role Assignment <span className="text-rose-500">*</span>
                </label>
                <select
                  value={role}
                  onChange={(e) => handleRoleChange(e.target.value as UserRole)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden bg-white font-semibold text-slate-800"
                >
                  <option value="superadmin">👑 Super Admin (Full Root Command)</option>
                  <option value="admin">🛡️ Platform Admin (Directory Operations)</option>
                  <option value="moderator">⚖️ Content Moderator (Reviews & Auditing)</option>
                  <option value="business_owner">🏢 Verified Business Owner</option>
                  <option value="user">👤 Resident Explorer (Standard Member)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Account Standing
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as UserStatus)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden bg-white font-semibold text-slate-800"
                >
                  <option value="active">🟢 Active (Normal Standing)</option>
                  <option value="suspended">🟡 Suspended (Temporarily Disabled)</option>
                  <option value="banned">🔴 Banned (Restricted & Blocked)</option>
                </select>
              </div>

              {role === 'business_owner' && (
                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Managed Business Entity Name(s)
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Birat Medical College, Click Digitals"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-[#1e60f2] focus:outline-hidden"
                  />
                  <p className="text-[10px] text-slate-400 mt-1">
                    Associate one or more business listings to this owner profile.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Granular Permission Toggles */}
          <div className="pt-2 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1e60f2] flex items-center gap-2 font-['Outfit']">
                <Key className="w-3.5 h-3.5" />
                <span>3. Granular Permission Overrides ({selectedPermissions.length})</span>
              </h3>
              <div className="flex items-center gap-2 text-[10px]">
                <button
                  type="button"
                  onClick={() => setSelectedPermissions(ALL_PERMISSIONS.map((p) => p.id))}
                  className="text-blue-600 font-bold hover:underline cursor-pointer"
                >
                  Select All
                </button>
                <span>•</span>
                <button
                  type="button"
                  onClick={() => setSelectedPermissions([])}
                  className="text-slate-500 font-bold hover:underline cursor-pointer"
                >
                  Clear
                </button>
                <span>•</span>
                <button
                  type="button"
                  onClick={() => setSelectedPermissions(ROLE_DEFAULT_PERMISSIONS[role])}
                  className="text-purple-600 font-bold hover:underline cursor-pointer"
                >
                  Reset to Role Defaults
                </button>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 max-h-48 overflow-y-auto divide-y divide-slate-100 scrollbar-thin">
              {ALL_PERMISSIONS.map((perm) => (
                <label
                  key={perm.id}
                  className="py-2 flex items-center justify-between cursor-pointer hover:bg-slate-100/60 px-2 rounded-lg transition-colors select-none"
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={selectedPermissions.includes(perm.id)}
                      onChange={() => togglePermission(perm.id)}
                      className="w-4 h-4 accent-[#1e60f2] rounded-md cursor-pointer"
                    />
                    <span className="text-xs font-semibold text-slate-800">{perm.label}</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 font-medium">
                    {perm.id}
                  </span>
                </label>
              ))}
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
              <span>{isEditing ? 'Save User Updates' : 'Create Account'}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
