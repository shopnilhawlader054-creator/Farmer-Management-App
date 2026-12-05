import React from 'react'
import { useState } from 'react';
import { RoosterLogo } from '../navbar/LoginNavbar'; // আপনার প্রজেক্টের সঠিক পাথ অনুযায়ী
import {
  Users,
  ShieldCheck,
  User,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  Crown,
  Briefcase,
  HardHat,
  X,

} from 'lucide-react';
const ROLE_PROFILES = {
  owner: {
    id: 'owner',
    label: 'Owner',
    fullTitle: 'Shop Owner (Admin)',
    demoIdentifier: 'owner@poltfarm.com',
    demoPassword: '••••••••',
    actualPassword: 'owner2026',
    bgClass: 'bg-[#fdf3e1]',
    borderActive: 'ring-2 ring-amber-500 border-amber-400',
    iconColor: 'text-amber-600',
    textColor: 'text-amber-700',
    description:
      'Full control over shop operations, Manager accounts, Shop Cash/Bank, overall P&L reports, and audit approvals.',
    modules: [
      'Manager & Staff Account Control',
      'Shop Cash/Bank & Business P&L',
      'All Farmer Ledgers & Batch Analytics',
      'Reversal / Adjustment & Full Audit Log',
    ],
  },
  manager: {
    id: 'manager',
    label: 'Manager',
    fullTitle: 'Farm Manager',
    demoIdentifier: '01812-445566',
    demoPassword: '••••••••',
    actualPassword: 'manager2026',
    bgClass: 'bg-[#e8f1fc]',
    borderActive: 'ring-2 ring-blue-500 border-blue-400',
    iconColor: 'text-blue-600',
    textColor: 'text-blue-700',
    description:
      'Creates Staff & Farmer profiles, opens Chicken Batches, and manages daily ledger & delivery entries.',
    modules: [
      'Farmer & Staff Profile Management',
      'Chicken Batch Creation & Stock Tracking',
      'Bird Delivery (Shop Settlement & Buyer Sale)',
      'Farmer & Buyer Due Ledgers',
    ],
  },
  staff: {
    id: 'staff',
    label: 'Staff',
    fullTitle: 'Operations Staff',
    demoIdentifier: '01913-778899',
    demoPassword: '••••••••',
    actualPassword: 'staff2026',
    bgClass: 'bg-[#f2ebfc]',
    borderActive: 'ring-2 ring-purple-500 border-purple-400',
    iconColor: 'text-purple-600',
    textColor: 'text-purple-700',
    description:
      'Records daily feed, medicine, mortality, and permitted transactions with full creator audit trail.',
    modules: [
      'Daily Feed & Medicine Entry',
      'Mortality & Live Bird Count Updates',
      'Permitted Delivery & Receipt Recording',
      'Restricted from Deleting Financial Records',
    ],
  },
  farmer: {
    id: 'farmer',
    label: 'Farmer',
    fullTitle: 'Farmer (Khamari)',
    demoIdentifier: 'FRM-2026-014',
    demoPassword: '••••••••',
    actualPassword: 'farmer2026',
    bgClass: 'bg-[#eaf5e6]',
    borderActive: 'ring-2 ring-emerald-600 border-emerald-500',
    iconColor: 'text-emerald-700',
    textColor: 'text-emerald-800',
    description:
      'Dedicated personal portal to inspect active/closed batches, deliveries, payments, and net Pawna/Dena balance.',
    modules: [
      'Personal Batch Performance & Mortality',
      'Date-Ordered Farmer Ledger (Debit/Credit)',
      'Real-Time Pawna (Receivable) / Dena Status',
      'Strict Privacy — Isolated to Own Farmer ID',
    ],
  },
};

export default function LoginForm({ onLoginSuccess, onOpenForgot }) {
    const [selectedRole, setSelectedRole] = useState('owner');
      const [identifier, setIdentifier] = useState('');
      const [password, setPassword] = useState('');
      const [showPassword, setShowPassword] = useState(false);
      const [roleBanner, setRoleBanner] = useState(null);
      const [errorMsg, setErrorMsg] = useState('');
    
      const handleSelectRole = (roleKey) => {
        const profile = ROLE_PROFILES[roleKey];
        setSelectedRole(roleKey);
        setIdentifier(profile.demoIdentifier);
        setPassword(profile.actualPassword);
        setErrorMsg('');
        setRoleBanner(profile);
      };
    
      const handleSubmit = (e) => {
        e.preventDefault();
        if (!identifier.trim() || password.trim().length < 4) {
          setErrorMsg('Please enter a valid mobile number / email and password.');
          return;
        }
        setErrorMsg('');
        onLoginSuccess({
          role: ROLE_PROFILES[selectedRole],
          identifier: identifier.trim(),
        });
      };
    
      const roleTiles = [
        { key: 'owner', icon: Crown },
        { key: 'manager', icon: Briefcase },
        { key: 'staff', icon: Users },
        { key: 'farmer', icon: HardHat },
      ];
  return (
    <>
    <div className="w-full max-w-[440px] mx-auto lg:ml-auto lg:mr-0 rounded-[28px] bg-[#f9fbf7]/95 backdrop-blur-md shadow-[0_24px_60px_rgba(12,24,6,0.35)] border border-white p-7 sm:p-9 relative overflow-hidden">
      <svg
        viewBox="0 0 160 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -top-3 -right-3 w-36 h-32 pointer-events-none opacity-35"
      >
        <path
          d="M145 10C115 15 95 38 92 65C118 62 140 40 145 10Z"
          fill="#7cb342"
        />
        <path
          d="M155 48C130 52 114 70 112 92C134 90 150 72 155 48Z"
          fill="#9ccc65"
        />
        <path
          d="M110 2C88 12 76 34 78 56C98 48 110 26 110 2Z"
          fill="#558b2f"
        />
      </svg>

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="p-1 rounded-full bg-white shadow-md border border-lime-600/25 mb-3">
          <RoosterLogo className="w-16 h-16" />
        </div>

        <h2 className="text-2xl sm:text-[28px] font-extrabold text-[#1f291c] tracking-tight">
          Welcome Back!
        </h2>
        <p className="text-sm text-stone-500 font-medium mt-1">
          Sign in to your account
        </p>
      </div>

      {roleBanner && (
        <div className="mt-4 rounded-2xl bg-[#eef6e6] border border-[#cde0ba] px-3.5 py-2.5 text-xs text-[#2b4d12] flex items-start justify-between gap-2">
          <div>
            <span className="font-bold block">{roleBanner.fullTitle} Demo Ready</span>
            <span className="text-[11px] text-[#436826] leading-snug block mt-0.5">
              {roleBanner.description}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setRoleBanner(null)}
            className="text-stone-400 hover:text-stone-700 p-0.5"
            aria-label="Dismiss role banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
      <form onSubmit={handleSubmit} className="mt-6 space-y-4 relative z-10">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-stone-500 pointer-events-none">
            <User className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="Mobile Number / Email"
            aria-label="Mobile Number or Email"
            className="w-full pl-11 pr-4 py-3.5 rounded-full bg-[#f1f4ee] border border-stone-200/90 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:bg-white focus:border-[#528222] focus:ring-2 focus:ring-[#528222]/20 transition"
          />
        </div>

        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-stone-500 pointer-events-none">
            <Lock className="w-4 h-4" />
          </span>
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            aria-label="Password"
            className="w-full pl-11 pr-11 py-3.5 rounded-full bg-[#f1f4ee] border border-stone-200/90 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:bg-white focus:border-[#528222] focus:ring-2 focus:ring-[#528222]/20 transition"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-stone-500 hover:text-[#3b6618] transition"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        <div className="flex justify-end pt-0.5">
          <button
            type="button"
            onClick={onOpenForgot}
            className="text-xs font-semibold text-[#3f6d19] hover:text-[#2a4b0f] hover:underline transition"
          >
            Forgot Password?
          </button>
        </div>

        {errorMsg && (
          <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-xs text-red-700 font-medium">
            {errorMsg}
          </div>
        )}

        <button
          type="submit"
          className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#568c22] to-[#345e14] hover:from-[#4a7a1c] hover:to-[#294c0e] text-white font-bold text-base shadow-[0_10px_22px_rgba(52,94,20,0.35)] hover:shadow-[0_12px_26px_rgba(52,94,20,0.45)] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
        >
          <LogIn className="w-4 h-4" />
          <span>Sign In</span>
        </button>
      </form>
      <div className="mt-6 flex items-center gap-3">
        <div className="h-px bg-stone-200 flex-1" />
        <span className="text-xs font-medium text-stone-500">Or continue with</span>
        <div className="h-px bg-stone-200 flex-1" />
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2.5">
        {roleTiles.map(({ key, icon: RoleIcon }) => {
          const role = ROLE_PROFILES[key];
          const isSelected = selectedRole === key && roleBanner !== null;
          return (
            <button
              key={key}
              type="button"
              onClick={() => handleSelectRole(key)}
              title={`Quick-fill ${role.fullTitle} demo`}
              className={`rounded-2xl ${role.bgClass} py-3 px-2 flex flex-col items-center justify-center gap-1.5 border border-black/5 transition-all hover:-translate-y-0.5 hover:shadow-sm ${
                isSelected ? role.borderActive : ''
              }`}
            >
              <RoleIcon className={`w-5 h-5 ${role.iconColor}`} strokeWidth={2.2} />
              <span className={`text-xs font-bold ${role.textColor}`}>{role.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-stone-200/80 flex items-center justify-center gap-2 text-xs text-stone-500 font-medium">
        <ShieldCheck className="w-4 h-4 text-stone-600" />
        <span>Your data is safe with us</span>
      </div>
    </div>
    </>
  )
}
