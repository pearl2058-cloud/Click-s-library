import React, { useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Key,
  Users,
  CheckCircle2,
  XCircle,
  Save,
  RotateCcw,
  Sparkles,
  Building2,
  User,
  Star,
  DollarSign,
  Layers,
  Settings,
  HelpCircle,
  Plus
} from 'lucide-react';
import { UserRole, ALL_PERMISSIONS, ROLE_DEFAULT_PERMISSIONS, AdminUser } from './AdminUserModal';

interface RolePermissionMatrixProps {
  users: AdminUser[];
  onOpenAddUser: (initialRole?: UserRole) => void;
  onEditUser: (user: AdminUser) => void;
  showToast: (msg: string) => void;
}

export const RolePermissionMatrix: React.FC<RolePermissionMatrixProps> = ({
  users,
  onOpenAddUser,
  onEditUser,
  showToast,
}) => {
  // Configurable matrix state
  const [matrixState, setMatrixState] = useState<Record<UserRole, string[]>>({
    superadmin: [...ROLE_DEFAULT_PERMISSIONS.superadmin],
    admin: [...ROLE_DEFAULT_PERMISSIONS.admin],
    moderator: [...ROLE_DEFAULT_PERMISSIONS.moderator],
    business_owner: [...ROLE_DEFAULT_PERMISSIONS.business_owner],
    user: [...ROLE_DEFAULT_PERMISSIONS.user],
  });

  const [selectedRoleTab, setSelectedRoleTab] = useState<UserRole | 'all'>('all');

  const roleDefinitions: Array<{
    id: UserRole;
    name: string;
    icon: string;
    badgeColor: string;
    desc: string;
  }> = [
    {
      id: 'superadmin',
      name: 'Super Admin',
      icon: '👑',
      badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
      desc: 'Central platform authority. Unrestricted root access to database, revenue, roles & system config.',
    },
    {
      id: 'admin',
      name: 'Platform Admin',
      icon: '🛡️',
      badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
      desc: 'Directory operational authority. Manages listings, user accounts, analytics, billing, and CMS.',
    },
    {
      id: 'moderator',
      name: 'Content Moderator',
      icon: '⚖️',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
      desc: 'Quality assurance and trust team. Manages review approvals, scam detection, and dispute claims.',
    },
    {
      id: 'business_owner',
      name: 'Business Owner',
      icon: '🏢',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      desc: 'Verified enterprise representative. Manages own business profile, leads, inquiries, bookings, and replies.',
    },
    {
      id: 'user',
      name: 'Resident Explorer',
      icon: '👤',
      badgeColor: 'bg-slate-100 text-slate-800 border-slate-200',
      desc: 'Standard local community member. Discovers verified businesses, bookmarks places, writes reviews.',
    },
  ];

  const handleToggleMatrixCell = (roleId: UserRole, permissionId: string) => {
    if (roleId === 'superadmin') {
      showToast('Super Admin role must retain unrestricted permissions for platform security.');
      return;
    }

    setMatrixState((prev) => {
      const current = prev[roleId] || [];
      const updated = current.includes(permissionId)
        ? current.filter((p) => p !== permissionId)
        : [...current, permissionId];
      return { ...prev, [roleId]: updated };
    });
  };

  const handleResetDefaults = () => {
    setMatrixState({
      superadmin: [...ROLE_DEFAULT_PERMISSIONS.superadmin],
      admin: [...ROLE_DEFAULT_PERMISSIONS.admin],
      moderator: [...ROLE_DEFAULT_PERMISSIONS.moderator],
      business_owner: [...ROLE_DEFAULT_PERMISSIONS.business_owner],
      user: [...ROLE_DEFAULT_PERMISSIONS.user],
    });
    showToast('Role permissions restored to default governance policy.');
  };

  const handleSaveMatrix = () => {
    try {
      localStorage.setItem('clickslibrary_rbac_matrix', JSON.stringify(matrixState));
    } catch (e) {
      console.error(e);
    }
    showToast('Role-based permission matrix policy published successfully!');
  };

  const filteredUsers = users.filter((u) => {
    if (selectedRoleTab === 'all') return true;
    return u.role === selectedRoleTab;
  });

  return (
    <div className="space-y-6 animate-in fade-in">
      
      {/* Top Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-200">
            ENTERPRISE GOVERNANCE & ACCESS CONTROL
          </span>
          <h2 className="text-2xl sm:text-3xl font-black font-['Outfit'] mt-1 flex items-center gap-3">
            <Key className="w-7 h-7 text-amber-300" />
            <span>Role-Based Permission Management (RBAC)</span>
          </h2>
          <p className="text-xs text-blue-100 mt-1.5 max-w-2xl leading-relaxed">
            Configure access rules and capabilities across Super Admins, Directory Admins, Content Moderators, Verified Business Owners, and Resident Users nationwide.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start sm:self-auto">
          <button
            onClick={handleResetDefaults}
            className="px-4 py-2 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs backdrop-blur-md transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
          <button
            onClick={handleSaveMatrix}
            className="px-5 py-2 rounded-2xl bg-white text-blue-700 hover:bg-blue-50 font-extrabold text-xs transition-colors cursor-pointer shadow-sm flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Publish Matrix</span>
          </button>
        </div>
      </div>

      {/* 5 Core Role Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {roleDefinitions.map((r) => {
          const userCount = users.filter((u) => u.role === r.id).length;
          const permCount = (matrixState[r.id] || []).length;

          return (
            <div
              key={r.id}
              onClick={() => setSelectedRoleTab(r.id)}
              className={`p-4 rounded-3xl bg-white border transition-all cursor-pointer shadow-2xs hover:shadow-md flex flex-col justify-between space-y-3 ${
                selectedRoleTab === r.id ? 'border-[#1e60f2] ring-2 ring-blue-500/20' : 'border-slate-200/90'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{r.icon}</span>
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${r.badgeColor}`}>
                    {userCount} Users
                  </span>
                </div>
                <h3 className="font-extrabold text-sm text-slate-900 mt-2 font-['Outfit']">
                  {r.name}
                </h3>
                <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-snug">
                  {r.desc}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                <span className="font-bold text-blue-600">{permCount} Privileges</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenAddUser(r.id);
                  }}
                  className="p-1 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors cursor-pointer"
                  title={`Add user as ${r.name}`}
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* RBAC MATRIX TABLE */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 font-['Outfit'] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#1e60f2]" />
              <span>Interactive Role Permission Matrix</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Click any checkbox to grant or revoke specific abilities for that role across Clicks Library.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>Granted</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              <span>Restricted</span>
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                <th className="py-3 px-3 w-72">Platform Permission Capability</th>
                <th className="py-3 px-3 text-center">Super Admin</th>
                <th className="py-3 px-3 text-center">Admin</th>
                <th className="py-3 px-3 text-center">Moderator</th>
                <th className="py-3 px-3 text-center">Business Owner</th>
                <th className="py-3 px-3 text-center">Resident User</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ALL_PERMISSIONS.map((perm) => (
                <tr key={perm.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-3">
                    <span className="font-bold text-slate-900 block">{perm.label}</span>
                    <span className="text-[10px] font-mono text-slate-400 block">{perm.id} • {perm.category}</span>
                  </td>

                  {/* Super Admin */}
                  <td className="py-3 px-3 text-center">
                    <input
                      type="checkbox"
                      checked={true}
                      disabled
                      title="Super Admin has mandatory root access"
                      className="w-4 h-4 accent-[#1e60f2] rounded-md cursor-not-allowed opacity-80"
                    />
                  </td>

                  {/* Admin */}
                  <td className="py-3 px-3 text-center">
                    <input
                      type="checkbox"
                      checked={Boolean(matrixState.admin?.includes(perm.id))}
                      onChange={() => handleToggleMatrixCell('admin', perm.id)}
                      className="w-4 h-4 accent-[#1e60f2] rounded-md cursor-pointer"
                    />
                  </td>

                  {/* Moderator */}
                  <td className="py-3 px-3 text-center">
                    <input
                      type="checkbox"
                      checked={Boolean(matrixState.moderator?.includes(perm.id))}
                      onChange={() => handleToggleMatrixCell('moderator', perm.id)}
                      className="w-4 h-4 accent-[#1e60f2] rounded-md cursor-pointer"
                    />
                  </td>

                  {/* Business Owner */}
                  <td className="py-3 px-3 text-center">
                    <input
                      type="checkbox"
                      checked={Boolean(matrixState.business_owner?.includes(perm.id))}
                      onChange={() => handleToggleMatrixCell('business_owner', perm.id)}
                      className="w-4 h-4 accent-[#1e60f2] rounded-md cursor-pointer"
                    />
                  </td>

                  {/* Resident User */}
                  <td className="py-3 px-3 text-center">
                    <input
                      type="checkbox"
                      checked={Boolean(matrixState.user?.includes(perm.id))}
                      onChange={() => handleToggleMatrixCell('user', perm.id)}
                      className="w-4 h-4 accent-[#1e60f2] rounded-md cursor-pointer"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Users Assigned to Selected Role */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 font-['Outfit']">
              Users Assigned to Role: {selectedRoleTab === 'all' ? 'All Roles' : roleDefinitions.find((r) => r.id === selectedRoleTab)?.name}
            </h3>
            <span className="text-xs text-slate-400">
              {filteredUsers.length} platform accounts indexed.
            </span>
          </div>

          <button
            onClick={() => onOpenAddUser(selectedRoleTab === 'all' ? 'admin' : selectedRoleTab)}
            className="px-4 py-2 rounded-2xl bg-[#1e60f2] hover:bg-blue-700 text-white font-bold text-xs transition-colors cursor-pointer shadow-xs flex items-center gap-1.5 self-start sm:self-auto"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ Add User to this Role</span>
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredUsers.map((user) => (
            <div key={user.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-blue-100 text-[#1e60f2] flex items-center justify-center font-bold text-sm shrink-0">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{user.name}</span>
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                      user.role === 'superadmin' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                      user.role === 'admin' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                      user.role === 'moderator' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                      user.role === 'business_owner' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                      'bg-slate-50 text-slate-700 border-slate-200'
                    }`}>
                      {user.role.toUpperCase()}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      user.status === 'active' ? 'bg-emerald-50 text-emerald-700' :
                      user.status === 'suspended' ? 'bg-amber-50 text-amber-700' :
                      'bg-rose-50 text-rose-700'
                    }`}>
                      {user.status.toUpperCase()}
                    </span>
                  </div>
                  <span className="text-slate-400 block text-[11px] mt-0.5">
                    {user.email} • {user.phone} • {user.city}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                <button
                  onClick={() => onEditUser(user)}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
                >
                  Edit Profile & Privileges
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
