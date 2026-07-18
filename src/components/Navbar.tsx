import React from 'react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-cream/90 backdrop-blur-sm border-b border-obsidian/10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        {/* LEFT: Logo */}
        <div className="flex-shrink-0">
          <a href="#" className="font-serif text-2xl font-bold tracking-tight text-obsidian">
            HireMate
          </a>
        </div>

        {/* CENTER: Navigation Links */}
        <div className="hidden md:flex items-center gap-12">
          <a href="#how-it-works" className="text-sm font-medium hover:text-klein transition-colors">How It Works</a>
          <a href="#practice" className="text-sm font-medium hover:text-klein transition-colors">Practice</a>
          <a href="#feedback" className="text-sm font-medium hover:text-klein transition-colors">Feedback</a>
          <a href="#pricing" className="text-sm font-medium hover:text-klein transition-colors">Pricing</a>
        </div>

        {/* RIGHT: CTA */}
        <div className="hidden md:block">
          <a href="#start" className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium tracking-wide text-cream bg-obsidian rounded-sm border border-obsidian hover:bg-cream hover:text-obsidian transition-colors duration-200">
            Start Free
          </a>
        </div>

        {/* MOBILE MENU ICON */}
        <div className="md:hidden flex items-center">
          <button className="p-2 text-obsidian">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
