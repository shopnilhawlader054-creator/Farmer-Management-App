import React, { useState } from 'react';
import { UserPlus, X, Menu } from 'lucide-react';

export function RoosterLogo({ className = 'w-11 h-11' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="PoltFarm Rooster Emblem"
    >
      <circle cx="32" cy="32" r="30" fill="#FFFFFF" stroke="#4D7C1F" strokeWidth="2.5" />
      <path
        d="M24 18C24 14.5 27 12.5 29.5 14.5C30.5 11.5 34.5 11.5 35.5 14.8C38 13.5 41 15.5 40 18.8C37.5 19.2 31 19.5 24 18Z"
        fill="#DC2626"
      />
      <path
        d="M21 28.5C19 29.5 18.5 32.5 20.5 33.8C22.2 34.8 24 33 23.5 30.5"
        fill="#DC2626"
      />
      <path d="M22.5 23.5L16.5 26L22.5 28V23.5Z" fill="#F59E0B" />
      <path
        d="M23 22C24.5 18.5 29 17.5 33.5 19C38.5 20.8 41 26 39.5 32.5C38.2 38 33.5 42.5 27.5 43.5C24.5 44 22 42 22 39.5C22 36.5 26 35.5 27 31.5C27.8 28.5 25.5 26.5 22.8 26.5C22.2 25 22.3 23.4 23 22Z"
        fill="#2F5914"
      />
      <circle cx="27.5" cy="22.8" r="1.5" fill="#FFFFFF" />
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

export default function Navbar({ activeNav, setActiveNav, onOpenCreateAccount }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navItems = ['Home', 'Features', 'About', 'Contact', 'Create Account'];

  return (
    <header className="relative z-30 pt-4 px-4 sm:px-8 max-w-[1380px] mx-auto w-full">
      <nav className="rounded-full bg-[#f8faf6]/95 backdrop-blur-md shadow-[0_10px_30px_rgba(18,32,10,0.22)] border border-white/80 px-5 sm:px-7 py-2.5 flex items-center justify-between">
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

        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeNav === item;
            return (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => {
                    if (item === 'Create Account') {
                      onOpenCreateAccount?.();
                    } else {
                      setActiveNav(item);
                    }
                  }}
                  className={`relative py-1.5 text-[15px] font-semibold transition-colors ${
                    isActive
                      ? 'text-[#3b6618]'
                      : 'text-stone-700 hover:text-[#4d7c1f]'
                  }`}
                >
                  {item}
                  {isActive && item !== 'Create Account' && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[3px] rounded-full bg-[#5a8f25]" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div  className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenCreateAccount?.()}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#528222] to-[#365c14] hover:from-[#46721b] hover:to-[#2b4b0f] text-white text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2.5 shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
          >
            <UserPlus className="w-4 h-4" />
            <span>Create Account</span>
          </button>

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

      {mobileMenuOpen && (
        <div className="md:hidden mt-2 rounded-3xl bg-[#f8faf6]/95 backdrop-blur-md shadow-xl border border-white p-4">
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => {
                    if (item === 'Create Account') {
                      onOpenCreateAccount?.();
                      setMobileMenuOpen(false);
                    } else {
                      setActiveNav(item);
                      setMobileMenuOpen(false);
                    }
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