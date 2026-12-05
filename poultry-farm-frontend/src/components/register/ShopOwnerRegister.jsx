
import React, { useState } from 'react';
import { RoosterLogo } from '../navbar/LoginNavbar';
import {
  User,
  Phone,
  Mail,
  Store,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  ShieldCheck,
  Crown,
} from 'lucide-react';
export default function ShopOwnerRegister({ onRegisterSuccess, onLogin }) {
  const [formData, setFormData] = useState({
    name: '',
    number: '',
    email: '',
    shopName: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.number.trim() ||
      !formData.email.trim() ||
      !formData.shopName.trim() ||
      !formData.password
    ) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    if (formData.password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrorMsg('Password and Confirm Password do not match.');
      return;
    }

    setErrorMsg('');
    onRegisterSuccess?.({
      name: formData.name.trim(),
      number: formData.number.trim(),
      email: formData.email.trim(),
      shopName: formData.shopName.trim(),
    });
  };
  return (
    <div className="w-full max-w-[460px] lg:max-w-[600px] mx-auto lg:ml-auto lg:mr-0 rounded-[28px] bg-[#f9fbf7]/95 backdrop-blur-md shadow-[0_24px_60px_rgba(12,24,6,0.35)] border border-white p-7 sm:p-8 relative overflow-hidden">
      {/* Decorative Leaves */}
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

      {/* Header */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="p-1 rounded-full bg-white shadow-md border border-lime-600/25 mb-2.5">
          <RoosterLogo className="w-14 h-14" />
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#fdf3e1] border border-amber-300/70 px-3 py-0.5 text-[11px] font-bold text-amber-700 mb-1.5">
          <Crown className="w-3.5 h-3.5 text-amber-600" />
          <span>Shop Owner Registration</span>
        </div>

        <h2 className="text-2xl sm:text-[26px] font-extrabold text-[#1f291c] tracking-tight">
          Create Owner Account
        </h2>
        <p className="text-xs sm:text-sm text-stone-500 font-medium mt-0.5">
          Set up your poultry shop & admin portal
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mt-5 space-y-3.5 relative z-10">
        {/* Row 1: Full Name + Mobile Number */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-stone-500 pointer-events-none">
              <User className="w-4 h-4" />
            </span>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Owner Full Name"
              aria-label="Owner Full Name"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#f1f4ee] border border-stone-200/90 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:bg-white focus:border-[#528222] focus:ring-2 focus:ring-[#528222]/20 transition"
            />
          </div>

          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-stone-500 pointer-events-none">
              <Phone className="w-4 h-4" />
            </span>
            <input
              type="tel"
              name="number"
              value={formData.number}
              onChange={handleChange}
              placeholder="Mobile Number (01812-445566)"
              aria-label="Mobile Number"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#f1f4ee] border border-stone-200/90 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:bg-white focus:border-[#528222] focus:ring-2 focus:ring-[#528222]/20 transition"
            />
          </div>
        </div>

        {/* Row 2: Email + Shop Name */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-stone-500 pointer-events-none">
              <Mail className="w-4 h-4" />
            </span>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              aria-label="Email Address"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#f1f4ee] border border-stone-200/90 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:bg-white focus:border-[#528222] focus:ring-2 focus:ring-[#528222]/20 transition"
            />
          </div>

          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-stone-500 pointer-events-none">
              <Store className="w-4 h-4" />
            </span>
            <input
              type="text"
              name="shopName"
              value={formData.shopName}
              onChange={handleChange}
              placeholder="Poultry Shop / Farm Name"
              aria-label="Shop Name"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#f1f4ee] border border-stone-200/90 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:bg-white focus:border-[#528222] focus:ring-2 focus:ring-[#528222]/20 transition"
            />
          </div>
        </div>

        {/* Row 3: Password + Confirm Password */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-stone-500 pointer-events-none">
              <Lock className="w-4 h-4" />
            </span>
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password (min. 6 chars)"
              aria-label="Password"
              className="w-full pl-11 pr-11 py-3 rounded-full bg-[#f1f4ee] border border-stone-200/90 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:bg-white focus:border-[#528222] focus:ring-2 focus:ring-[#528222]/20 transition"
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

          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-stone-500 pointer-events-none">
              <Lock className="w-4 h-4" />
            </span>
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              aria-label="Confirm Password"
              className="w-full pl-11 pr-11 py-3 rounded-full bg-[#f1f4ee] border border-stone-200/90 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:bg-white focus:border-[#528222] focus:ring-2 focus:ring-[#528222]/20 transition"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-stone-500 hover:text-[#3b6618] transition"
              aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
            >
              {showConfirmPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-xs text-red-700 font-medium">
            {errorMsg}
          </div>
        )}

        <button
          type="submit"
          className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#568c22] to-[#345e14] hover:from-[#4a7a1c] hover:to-[#294c0e] text-white font-bold text-base shadow-[0_10px_22px_rgba(52,94,20,0.35)] hover:shadow-[0_12px_26px_rgba(52,94,20,0.45)] active:scale-[0.99] transition-all flex items-center justify-center gap-2 mt-1"
        >
          <UserPlus className="w-4 h-4" />
          <span>Create Owner Account</span>
        </button>
      </form>

      {/* Switch to Login */}
      <div className="mt-5 text-center text-xs text-stone-600 font-medium">
        Already have an account?{' '}
        <button
          type="button"
          onClick={onLogin}
          className="font-bold text-[#3f6d19] hover:text-[#2a4b0f] hover:underline transition"
        >
          Sign In
        </button>
      </div>

      {/* Footer Note */}
      <div className="mt-4 pt-3.5 border-t border-stone-200/80 flex items-center justify-center gap-2 text-xs text-stone-500 font-medium">
        <ShieldCheck className="w-4 h-4 text-stone-600" />
        <span>Your shop data is encrypted & secure</span>
      </div>
    </div>
  )
}
