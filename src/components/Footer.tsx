import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-cream pt-24 md:pt-32 pb-8 border-t border-obsidian/10 flex flex-col min-h-screen justify-between relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-24 mb-24 z-10">
        
        <div>
          <h4 className="text-[10px] font-bold tracking-widest text-obsidian/40 uppercase mb-8">PRODUCT</h4>
          <ul className="space-y-4">
            <li><a href="#" className="text-sm font-medium hover:text-klein transition-colors">Mock Interviews</a></li>
            <li><a href="#" className="text-sm font-medium hover:text-klein transition-colors">Feedback</a></li>
            <li><a href="#" className="text-sm font-medium hover:text-klein transition-colors">Benchmarking</a></li>
            <li><a href="#" className="text-sm font-medium hover:text-klein transition-colors">Pricing</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-[10px] font-bold tracking-widest text-obsidian/40 uppercase mb-8">RESOURCES</h4>
          <ul className="space-y-4">
            <li><a href="#" className="text-sm font-medium hover:text-klein transition-colors">Interview Guides</a></li>
            <li><a href="#" className="text-sm font-medium hover:text-klein transition-colors">Career Resources</a></li>
            <li><a href="#" className="text-sm font-medium hover:text-klein transition-colors">FAQ</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-[10px] font-bold tracking-widest text-obsidian/40 uppercase mb-8">COMPANY</h4>
          <ul className="space-y-4">
            <li><a href="#" className="text-sm font-medium hover:text-klein transition-colors">About</a></li>
            <li><a href="#" className="text-sm font-medium hover:text-klein transition-colors">Contact</a></li>
            <li><a href="#" className="text-sm font-medium hover:text-klein transition-colors">Privacy</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-[10px] font-bold tracking-widest text-obsidian/40 uppercase mb-8">SOCIAL</h4>
          <ul className="space-y-4">
            <li><a href="#" className="text-sm font-medium hover:text-klein transition-colors">LinkedIn</a></li>
            <li><a href="#" className="text-sm font-medium hover:text-klein transition-colors">Instagram</a></li>
            <li><a href="#" className="text-sm font-medium hover:text-klein transition-colors">X</a></li>
          </ul>
        </div>

      </div>

      <div className="mt-auto relative z-10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-end pb-8">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-bold tracking-widest uppercase text-obsidian/40">© 2026 HIREMATE</span>
            <span className="text-[10px] font-bold tracking-widest uppercase text-obsidian/40">AI-POWERED INTERVIEW PREPARATION</span>
          </div>
        </div>

        {/* MASSIVE EDGE-TO-EDGE TYPOGRAPHY */}
        <div className="w-full overflow-hidden flex items-end justify-center px-4">
          <span 
            className="font-serif font-bold text-obsidian leading-[0.75] tracking-tighter"
            style={{ fontSize: 'clamp(80px, 20vw, 300px)' }}
          >
            HIREMATE
          </span>
        </div>
      </div>
    </footer>
  );
}
