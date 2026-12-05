import React from 'react';
import {
  TrendingUp,
  Users,
  Calculator,
  ShieldCheck,
  Leaf,
  Sparkles,
} from 'lucide-react';

export default function Herosection({ activeNav }) {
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
    <>
    <div className="flex flex-col justify-between text-white py-2 lg:py-4">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-[#4c7c1f]/85 backdrop-blur-md border border-lime-300/35 px-4 py-1.5 shadow-md mb-6">
          <span className="w-5 h-5 rounded-full bg-white/95 text-[#3e6b16] flex items-center justify-center">
            <Leaf className="w-3.5 h-3.5 fill-current" />
          </span>
          <span className="text-xs sm:text-sm font-semibold tracking-wide text-white">
            Smart Solution for Poultry Business
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl xl:text-[62px] font-extrabold leading-[1.08] tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]">
          <span className="block text-white">Manage Your</span>
          <span className="block text-white mt-1">Poultry Farm</span>
          <span className="relative inline-block text-[#8ce01d] mt-1">
            Smarter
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

        <p className="mt-5 text-base sm:text-lg text-white/95 font-medium max-w-md leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
          Track batches, manage farmers, handle transactions and grow your business with ease.
        </p>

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
    </>
  )
}
