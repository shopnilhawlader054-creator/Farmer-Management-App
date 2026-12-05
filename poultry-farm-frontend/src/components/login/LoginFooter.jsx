import React from 'react'
import {
  Leaf,
  Globe,
} from 'lucide-react';
export default function LoginFooter() {
  return (
    <>
        <footer className="relative z-20 mt-8">
          <div className="bg-[#223315]/95 backdrop-blur-md text-white px-6 md:px-10 py-3.5 rounded-t-2xl border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm">
              <Leaf className="w-4 h-4 text-[#8ce01d] fill-current shrink-0" />
              <span className="font-bold tracking-tight">PoltFarm</span>
              <span className="text-white/40">|</span>
              <span className="text-white/85">Poultry Farm Management System</span>
            </div>
    
            <div className="flex items-center gap-4">
              <span className="text-xs text-white/80">© 2026 PoltFarm. All rights reserved.</span>
              <div className="flex items-center gap-2">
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
    </>
  )
}
