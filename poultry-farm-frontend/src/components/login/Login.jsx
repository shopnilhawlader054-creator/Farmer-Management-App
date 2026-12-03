import React, { useState } from 'react';
import {
  Leaf,
  UserPlus,
  TrendingUp,
  Users,
  Calculator,
  ShieldCheck,
  User,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  Crown,
  Briefcase,
  HardHat,
  Globe,
  CheckCircle2,
  X,
  Menu,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

/**
 * Role configurations aligned with the PoltFarm PRD (Owner, Manager, Staff, Farmer)
 */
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

/**
 * Custom Red & Green Rooster / Poultry Brand Emblem SVG
 */
function RoosterLogo({ className = 'w-11 h-11' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="PoltFarm Rooster Emblem"
    >
      {/* Outer Soft Ring */}
      <circle cx="32" cy="32" r="30" fill="#FFFFFF" stroke="#4D7C1F" strokeWidth="2.5" />
      {/* Rooster Red Comb */}
      <path
        d="M24 18C24 14.5 27 12.5 29.5 14.5C30.5 11.5 34.5 11.5 35.5 14.8C38 13.5 41 15.5 40 18.8C37.5 19.2 31 19.5 24 18Z"
        fill="#DC2626"
      />
      {/* Rooster Wattle (Red) */}
      <path
        d="M21 28.5C19 29.5 18.5 32.5 20.5 33.8C22.2 34.8 24 33 23.5 30.5"
        fill="#DC2626"
      />
      {/* Rooster Beak (Amber/Gold) */}
      <path d="M22.5 23.5L16.5 26L22.5 28V23.5Z" fill="#F59E0B" />
      {/* Rooster Head & Neck Silhouette (Deep Forest Green) */}
      <path
        d="M23 22C24.5 18.5 29 17.5 33.5 19C38.5 20.8 41 26 39.5 32.5C38.2 38 33.5 42.5 27.5 43.5C24.5 44 22 42 22 39.5C22 36.5 26 35.5 27 31.5C27.8 28.5 25.5 26.5 22.8 26.5C22.2 25 22.3 23.4 23 22Z"
        fill="#2F5914"
      />
      {/* Eye */}
      <circle cx="27.5" cy="22.8" r="1.5" fill="#FFFFFF" />
      {/* Botanical Leaf Accent at Base */}
      <path
        d="M31 45C36 45 43 41.5 46 35C40.5 35.5 34.5 38.5 31 45Z"
        fill="#65A30D"
      />
      <path
        d="M29 45.5C25 45 20 42.5 18 38C22.5 38.2 26.8 40.5 29 45.5Z"
        fill="#4D7C1F"
      />
    </svg>
  );
}

/**
 * Top Floating Pill Navigation Bar Component
 */
function Navbar({ activeNav, setActiveNav, onOpenCreateAccount }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navItems = ['Home', 'Features', 'About', 'Contact'];

  return (
    <header className="relative z-30 pt-4 px-4 sm:px-8 max-w-[1380px] mx-auto w-full">
      <nav className="rounded-full bg-[#f8faf6]/95 backdrop-blur-md shadow-[0_10px_30px_rgba(18,32,10,0.22)] border border-white/80 px-5 sm:px-7 py-2.5 flex items-center justify-between">
        {/* Left Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setActiveNav('Home');
          }}
          className="flex items-center gap-2.5 group"
        >
          <RoosterLogo className="w-10 h-10 sm:w-11 sm:h-11 transition-transform duration-300 group-hover:scale-105" />
          <div className="leading-tight">
            <span className="block text-xl sm:text-[22px] font-extrabold tracking-tight text-[#284712]">
              PoltFarm
            </span>
            <span className="block text-[11px] font-medium text-stone-500 -mt-0.5">
              Management System
            </span>
          </div>
        </a>

        {/* Center Navigation Links (Desktop) */}
        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeNav === item;
            return (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => setActiveNav(item)}
                  className={`relative py-1.5 text-[15px] font-semibold transition-colors ${
                    isActive
                      ? 'text-[#3b6618]'
                      : 'text-stone-700 hover:text-[#4d7c1f]'
                  }`}
                >
                  {item}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[3px] rounded-full bg-[#5a8f25]" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right Action Pill Button */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCreateAccount}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#528222] to-[#365c14] hover:from-[#46721b] hover:to-[#2b4b0f] text-white text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2.5 shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
          >
            <UserPlus className="w-4 h-4" />
            <span>Create Account</span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full text-stone-700 hover:bg-stone-200/70 transition"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 rounded-3xl bg-[#f8faf6]/95 backdrop-blur-md shadow-xl border border-white p-4">
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveNav(item);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 rounded-full text-sm font-semibold transition ${
                    activeNav === item
                      ? 'bg-[#e7f1de] text-[#2f5712]'
                      : 'text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

/**
 * Left Hero Content & 4 Glassmorphic Feature Cards Component
 */
function HeroSection({ activeNav }) {
  const featureCards = [
    {
      title: 'Business\nDashboard',
      icon: TrendingUp,
    },
    {
      title: 'Farmer\nManagement',
      icon: Users,
    },
    {
      title: 'Financial\nReports',
      icon: Calculator,
    },
    {
      title: 'Secure &\nReliable',
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="flex flex-col justify-between text-white py-2 lg:py-4">
      <div>
        {/* Translucent Olive Top Badge */}
        <div className="inline-flex items-center gap-2 rounded-full bg-[#4c7c1f]/85 backdrop-blur-md border border-lime-300/35 px-4 py-1.5 shadow-md mb-6">
          <span className="w-5 h-5 rounded-full bg-white/95 text-[#3e6b16] flex items-center justify-center">
            <Leaf className="w-3.5 h-3.5 fill-current" />
          </span>
          <span className="text-xs sm:text-sm font-semibold tracking-wide text-white">
            Smart Solution for Poultry Business
          </span>
        </div>

        {/* Stacked Headline with Vibrant Lime 'Smarter' + Hand-drawn Curved Underline */}
        <h1 className="text-4xl sm:text-5xl xl:text-[62px] font-extrabold leading-[1.08] tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]">
          <span className="block text-white">Manage Your</span>
          <span className="block text-white mt-1">Poultry Farm</span>
          <span className="relative inline-block text-[#8ce01d] mt-1">
            Smarter
            {/* Curved Hand-Drawn Style Lime Underline */}
            <svg
              viewBox="0 0 260 22"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-4 sm:h-5 -mt-1 text-[#8ce01d]"
              preserveAspectRatio="none"
            >
              <path
                d="M4 15C68 5 182 4 256 14"
                stroke="currentColor"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        {/* Subtext */}
        <p className="mt-5 text-base sm:text-lg text-white/95 font-medium max-w-md leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
          Track batches, manage farmers, handle transactions and grow your business with ease.
        </p>

        {/* Contextual Pill when user clicks Features/About/Contact in Navbar */}
        {activeNav !== 'Home' && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#1d2e11]/85 border border-lime-400/30 px-4 py-2 text-xs sm:text-sm text-lime-200 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-lime-400 shrink-0" />
            <span>
              {activeNav === 'Features' &&
                'Includes Multi-Batch Tracking, Central Farmer Ledger, Buyer Installments & Audit Logs.'}
              {activeNav === 'About' &&
                'PoltFarm v1.0 — Built for poultry dealers, feed shops, and contract farmers.'}
              {activeNav === 'Contact' &&
                'Need shop onboarding? Contact support@poltfarm.com or your regional manager.'}
            </span>
          </div>
        )}
      </div>

      {/* Bottom 4 Glassmorphic Feature Cards */}
      <div className="mt-10 lg:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5 max-w-xl">
        {featureCards.map((card) => {
          const IconComponent = card.icon;
          return (
            <div
              key={card.title}
              className="group rounded-2xl bg-[#223315]/75 hover:bg-[#2a3f1a]/85 backdrop-blur-md border border-white/15 hover:border-lime-300/40 p-4 flex flex-col items-center justify-center text-center shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-10 h-10 rounded-xl bg-lime-400/15 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
                <IconComponent className="w-6 h-6 text-[#9ae62e]" strokeWidth={2.2} />
              </div>
              <span className="text-xs sm:text-[13px] font-semibold text-white leading-snug whitespace-pre-line">
                {card.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Right Floating Login Form Card Component
 */
function LoginForm({ onLoginSuccess, onOpenForgot }) {
  const [selectedRole, setSelectedRole] = useState('owner');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [roleBanner, setRoleBanner] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Quick-select one of the 4 PRD roles and auto-fill realistic demo credentials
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
    <div className="w-full max-w-[440px] mx-auto lg:ml-auto lg:mr-0 rounded-[28px] bg-[#f9fbf7]/95 backdrop-blur-md shadow-[0_24px_60px_rgba(12,24,6,0.35)] border border-white p-7 sm:p-9 relative overflow-hidden">
      {/* Subtle Decorative Botanical Leaves in Top-Right Corner */}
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

      {/* Top Centered Circular Rooster Emblem */}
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

      {/* Role Demo Quick-Fill Banner (Appears when clicking Owner/Manager/Staff/Farmer) */}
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

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="mt-6 space-y-4 relative z-10">
        {/* Mobile Number / Email Input */}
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

        {/* Password Input with Show/Hide Toggle */}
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

        {/* Forgot Password Link */}
        <div className="flex justify-end pt-0.5">
          <button
            type="button"
            onClick={onOpenForgot}
            className="text-xs font-semibold text-[#3f6d19] hover:text-[#2a4b0f] hover:underline transition"
          >
            Forgot Password?
          </button>
        </div>

        {/* Validation Error */}
        {errorMsg && (
          <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-xs text-red-700 font-medium">
            {errorMsg}
          </div>
        )}

        {/* Primary Gradient Green Sign In Pill Button */}
        <button
          type="submit"
          className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#568c22] to-[#345e14] hover:from-[#4a7a1c] hover:to-[#294c0e] text-white font-bold text-base shadow-[0_10px_22px_rgba(52,94,20,0.35)] hover:shadow-[0_12px_26px_rgba(52,94,20,0.45)] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
        >
          <LogIn className="w-4 h-4" />
          <span>Sign In</span>
        </button>
      </form>

      {/* Divider: Or continue with */}
      <div className="mt-6 flex items-center gap-3">
        <div className="h-px bg-stone-200 flex-1" />
        <span className="text-xs font-medium text-stone-500">Or continue with</span>
        <div className="h-px bg-stone-200 flex-1" />
      </div>

      {/* 4 Role Quick-Select Tiles (Owner, Manager, Staff, Farmer) */}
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

      {/* Bottom Security Note */}
      <div className="mt-6 pt-4 border-t border-stone-200/80 flex items-center justify-center gap-2 text-xs text-stone-500 font-medium">
        <ShieldCheck className="w-4 h-4 text-stone-600" />
        <span>Your data is safe with us</span>
      </div>
    </div>
  );
}

/**
 * Bottom Dark Forest-Olive Footer Bar Component
 */
function Footer() {
  return (
    <footer className="relative z-20 mt-8">
      <div className="bg-[#223315]/95 backdrop-blur-md text-white px-6 md:px-10 py-3.5 rounded-t-2xl border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Left Brand Line */}
        <div className="flex items-center gap-2.5 text-xs sm:text-sm">
          <Leaf className="w-4 h-4 text-[#8ce01d] fill-current shrink-0" />
          <span className="font-bold tracking-tight">PoltFarm</span>
          <span className="text-white/40">|</span>
          <span className="text-white/85">Poultry Farm Management System</span>
        </div>

        {/* Right Copyright & Social Icons */}
        <div className="flex items-center gap-4">
          <span className="text-xs text-white/80">© 2026 PoltFarm. All rights reserved.</span>
          <div className="flex items-center gap-2">
            {/* Facebook Circular Icon */}
            <a
              href="#facebook"
              onClick={(e) => e.preventDefault()}
              aria-label="PoltFarm Facebook"
              className="w-7 h-7 rounded-full bg-white/15 hover:bg-[#568c22] flex items-center justify-center text-white transition"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4z" />
              </svg>
            </a>
            {/* YouTube Circular Icon */}
            <a
              href="#youtube"
              onClick={(e) => e.preventDefault()}
              aria-label="PoltFarm YouTube"
              className="w-7 h-7 rounded-full bg-white/15 hover:bg-[#568c22] flex items-center justify-center text-white transition"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
              </svg>
            </a>
            {/* Website Globe Circular Icon */}
            <a
              href="#website"
              onClick={(e) => e.preventDefault()}
              aria-label="PoltFarm Website"
              className="w-7 h-7 rounded-full bg-white/15 hover:bg-[#568c22] flex items-center justify-center text-white transition"
            >
              <Globe className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/**
 * Main Application Shell
 */
export default function App() {
  const [activeNav, setActiveNav] = useState('Home');
  const [authenticatedSession, setAuthenticatedSession] = useState(null);
  const [modalType, setModalType] = useState(null); // 'create' | 'forgot' | null

  return (
    <div className="min-h-screen flex flex-col justify-between relative overflow-x-hidden font-sans selection:bg-[#568c22] selection:text-white">
      {/* Full-Viewport Sunlit Poultry Farm & Green Pasture Background Scene */}
      <div className="fixed inset-0 -z-10 bg-[#16260c]">
        <img
          src="/poultry-bg.png"
          alt="Golden Hour Poultry Farm Landscape"
          className="w-full h-full object-cover object-center scale-[1.05]"
        />
        {/* Rich Natural Green-to-Dark Atmospheric Gradients for Crisp Typography Contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(22, 38, 12, 0.80) 0%, rgba(36, 62, 18, 0.56) 48%, rgba(28, 46, 15, 0.42) 100%)',
          }}
        />
        {/* Subtle Warm Sunburst Glow Top-Center */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 52% 22%, rgba(254, 240, 138, 0.26) 0%, transparent 52%)',
          }}
        />
      </div>

      {/* Top Floating Pill Navigation */}
      <Navbar
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        onOpenCreateAccount={() => setModalType('create')}
      />

      {/* Main Two-Column Hero & Login Container */}
      <main className="relative z-10 flex-1 flex items-center max-w-[1320px] w-full mx-auto px-4 sm:px-8 py-8 lg:py-10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Hero Section (7 cols on desktop) */}
          <div className="lg:col-span-7">
            <HeroSection activeNav={activeNav} />
          </div>

          {/* Right Login Card or Authenticated Role Preview (5 cols on desktop) */}
          <div className="lg:col-span-5">
            {!authenticatedSession ? (
              <LoginForm
                onLoginSuccess={(session) => setAuthenticatedSession(session)}
                onOpenForgot={() => setModalType('forgot')}
              />
            ) : (
              /* Authenticated Session Preview Card */
              <div className="w-full max-w-[440px] mx-auto lg:ml-auto lg:mr-0 rounded-[28px] bg-[#f9fbf7]/95 backdrop-blur-md shadow-2xl border border-white p-7 sm:p-9 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f3dc] text-[#2e5712] px-3.5 py-1 text-xs font-bold">
                    <CheckCircle2 className="w-4 h-4 text-[#4d7c1f]" />
                    Authenticated Session
                  </span>
                  <span className="text-xs font-semibold text-stone-400">PoltFarm v1.0</span>
                </div>

                <div>
                  <h2 className="text-2xl font-extrabold text-[#1f291c]">
                    Welcome, {authenticatedSession.role.fullTitle}
                  </h2>
                  <p className="text-xs text-stone-500 mt-1">
                    Signed in as <span className="font-semibold text-stone-700">{authenticatedSession.identifier}</span>
                  </p>
                </div>

                <div className="rounded-2xl bg-[#f1f5ec] border border-[#d7e5c8] p-4 space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#3d6819]">
                    Permitted Workspace Modules
                  </div>
                  <ul className="space-y-2">
                    {authenticatedSession.role.modules.map((mod) => (
                      <li
                        key={mod}
                        className="flex items-center gap-2 text-xs sm:text-sm font-medium text-stone-700"
                      >
                        <ArrowRight className="w-3.5 h-3.5 text-[#528222] shrink-0" />
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setAuthenticatedSession(null)}
                  className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#568c22] to-[#345e14] hover:from-[#4a7a1c] hover:to-[#294c0e] text-white font-bold text-sm shadow-md transition"
                >
                  Sign Out & Return to Login
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Bottom Dark Forest-Olive Footer Bar */}
      <Footer />

      {/* Clean Modal for 'Create Account' or 'Forgot Password?' */}
      {modalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-[28px] bg-[#f9fbf7] border border-white shadow-2xl p-6 sm:p-7">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <RoosterLogo className="w-9 h-9" />
                <h3 className="text-lg font-extrabold text-[#1f291c]">
                  {modalType === 'create'
                    ? 'Create PoltFarm Account'
                    : 'Password Reset Policy'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalType(null)}
                className="w-8 h-8 rounded-full bg-stone-200/70 hover:bg-stone-300/70 flex items-center justify-center text-stone-600 transition"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {modalType === 'create' ? (
              <div className="space-y-3 text-sm text-stone-600 leading-relaxed">
                <p>
                  Under <strong>PoltFarm Role & Audit Rules</strong>, new accounts are provisioned hierarchically:
                </p>
                <ul className="space-y-1.5 text-xs bg-[#f1f4ee] rounded-2xl p-3.5 border border-stone-200">
                  <li>
                    • <strong>Shop Owner (Admin):</strong> Creates Manager accounts.
                  </li>
                  <li>
                    • <strong>Manager:</strong> Creates Staff & Farmer (Khamari) profiles.
                  </li>
                  <li>
                    • <strong>Quick Demo:</strong> Click any role tile (<em>Owner, Manager, Staff, Farmer</em>) on the login card to test instantly.
                  </li>
                </ul>
              </div>
            ) : (
              <p className="text-sm text-stone-600 leading-relaxed">
                To maintain strict financial audit trails, please contact your{' '}
                <strong className="text-[#2e5712]">Shop Manager</strong> or{' '}
                <strong className="text-[#2e5712]">Shop Owner (Admin)</strong> to verify your mobile number and issue a temporary password reset.
              </p>
            )}

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setModalType(null)}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#568c22] to-[#345e14] text-white text-xs font-bold shadow-md hover:opacity-95 transition"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}