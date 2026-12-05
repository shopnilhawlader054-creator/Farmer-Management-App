import React, { useState } from 'react';
import Navbar, { RoosterLogo } from '../navbar/LoginNavbar';
import LoginFooter from './LoginFooter';
import Herosection from './Herosection';
import LoginForm from './LoginForm';
import ShopOwnerRegister from '../register/ShopOwnerRegister';
import {
  Leaf,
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
  CheckCircle2,
  X,
  ArrowRight,
  Sparkles,
} from 'lucide-react';


// function HeroSection({ activeNav }) {


//   return (
    
//   );
// }

// function LoginForm({ onLoginSuccess, onOpenForgot }) {
  

//   return (
    
//   );
// }


export default function App() {
  const [activeNav, setActiveNav] = useState('Home');
  const [authenticatedSession, setAuthenticatedSession] = useState(null);
  const [modalType, setModalType] = useState(null);

  return (
    <div className="min-h-screen flex flex-col justify-between relative overflow-x-hidden font-sans selection:bg-[#568c22] selection:text-white">
      <div className="fixed inset-0 -z-10 bg-[#16260c]">
        <img
          src="/poultry-bg.png"
          alt="Golden Hour Poultry Farm Landscape"
          className="w-full h-full object-cover object-center scale-[1.05]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(22, 38, 12, 0.80) 0%, rgba(36, 62, 18, 0.56) 48%, rgba(28, 46, 15, 0.42) 100%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 52% 22%, rgba(254, 240, 138, 0.26) 0%, transparent 52%)',
          }}
        />
      </div>

      <Navbar
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        onOpenCreateAccount={() => setModalType('create')}
      />
      <main className=" relative z-10 flex-1 flex items-center max-w-[1320px] w-full mx-auto px-4 sm:px-8 py-8 lg:py-10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <Herosection activeNav={activeNav} />
          </div>

          <div className="lg:col-span-5">
            {!authenticatedSession ? (
              // <LoginForm
              //   onLoginSuccess={(session) => setAuthenticatedSession(session)}
              //   onOpenForgot={() => setModalType('forgot')}
              // />
              <ShopOwnerRegister/>
            ) : (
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

    <LoginFooter/>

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