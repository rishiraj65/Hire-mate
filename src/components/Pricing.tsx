import React from 'react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-cream border-t border-obsidian/10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="mb-12">
          <span className="text-xs font-semibold tracking-widest text-klein uppercase">06 / START PRACTICING</span>
        </div>
        
        <div className="mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-obsidian leading-[1.1] text-balance mb-4">
            Practice first.<br />
            Pay when the value is clear.
          </h2>
          <p className="text-[10px] uppercase tracking-widest text-obsidian/40 font-bold">
            PRICING SHOWN IS PROPOSED AND SUBJECT TO VALIDATION
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-obsidian shadow-brutal">
          
          {/* FREE TIER */}
          <div className="flex flex-col border-r border-b border-obsidian p-8 md:p-12 bg-cream hover:bg-obsidian/5 transition-colors">
            <div className="mb-12">
              <h3 className="text-sm font-bold tracking-widest text-obsidian uppercase mb-6">FREE</h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-serif text-obsidian">₹0</span>
              </div>
              <p className="text-sm text-obsidian/60 italic font-serif">For getting started.</p>
            </div>
            
            <ul className="space-y-4 mb-12 flex-grow">
              <li className="text-sm font-medium flex items-center gap-3 border-b border-obsidian/10 pb-3">
                <span className="text-klein text-lg leading-none">+</span> Limited mock interviews
              </li>
              <li className="text-sm font-medium flex items-center gap-3 border-b border-obsidian/10 pb-3">
                <span className="text-klein text-lg leading-none">+</span> Basic feedback
              </li>
              <li className="text-sm font-medium flex items-center gap-3 border-b border-obsidian/10 pb-3">
                <span className="text-klein text-lg leading-none">+</span> Selected roles
              </li>
            </ul>

            <button className="w-full py-4 text-sm font-bold tracking-wide text-obsidian border border-obsidian hover:bg-obsidian hover:text-cream transition-colors uppercase">
              START FREE
            </button>
          </div>

          {/* PRO TIER */}
          <div className="flex flex-col border-r border-b border-obsidian p-8 md:p-12 bg-obsidian text-cream relative">
            <div className="absolute top-0 right-0 bg-klein text-cream text-[10px] font-bold tracking-widest uppercase px-3 py-1">
              RECOMMENDED
            </div>
            <div className="mb-12">
              <h3 className="text-sm font-bold tracking-widest text-cream uppercase mb-6">PRO</h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-serif text-cream">₹399</span>
                <span className="text-sm text-cream/50">/month</span>
              </div>
              <p className="text-sm text-cream/60 italic font-serif">For serious preparation.</p>
            </div>
            
            <ul className="space-y-4 mb-12 flex-grow">
              <li className="text-sm font-medium flex items-center gap-3 border-b border-cream/10 pb-3">
                <span className="text-klein text-lg leading-none">+</span> More mock interviews
              </li>
              <li className="text-sm font-medium flex items-center gap-3 border-b border-cream/10 pb-3">
                <span className="text-klein text-lg leading-none">+</span> Role-specific practice
              </li>
              <li className="text-sm font-medium flex items-center gap-3 border-b border-cream/10 pb-3">
                <span className="text-klein text-lg leading-none">+</span> Detailed feedback
              </li>
              <li className="text-sm font-medium flex items-center gap-3 border-b border-cream/10 pb-3">
                <span className="text-klein text-lg leading-none">+</span> Progress tracking
              </li>
            </ul>

            <button className="w-full py-4 text-sm font-bold tracking-wide text-cream bg-klein border border-klein hover:bg-cream hover:text-klein transition-colors uppercase">
              GO PRO
            </button>
          </div>

          {/* PREMIUM TIER */}
          <div className="flex flex-col border-r border-b border-obsidian p-8 md:p-12 bg-cream hover:bg-obsidian/5 transition-colors">
            <div className="mb-12">
              <h3 className="text-sm font-bold tracking-widest text-obsidian uppercase mb-6">PREMIUM</h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-serif text-obsidian">₹699</span>
                <span className="text-sm text-obsidian/50">/month</span>
              </div>
              <p className="text-sm text-obsidian/60 italic font-serif">For ultimate readiness.</p>
            </div>
            
            <ul className="space-y-4 mb-12 flex-grow">
              <li className="text-sm font-medium flex items-center gap-3 border-b border-obsidian/10 pb-3">
                <span className="text-klein text-lg leading-none">+</span> Everything in Pro
              </li>
              <li className="text-sm font-medium flex items-center gap-3 border-b border-obsidian/10 pb-3">
                <span className="text-klein text-lg leading-none">+</span> Advanced benchmarking
              </li>
              <li className="text-sm font-medium flex items-center gap-3 border-b border-obsidian/10 pb-3">
                <span className="text-klein text-lg leading-none">+</span> Personalized improvement plan
              </li>
              <li className="text-sm font-medium flex items-center gap-3 border-b border-obsidian/10 pb-3">
                <span className="text-klein text-lg leading-none">+</span> Deeper performance insights
              </li>
            </ul>

            <button className="w-full py-4 text-sm font-bold tracking-wide text-obsidian border border-obsidian hover:bg-obsidian hover:text-cream transition-colors uppercase">
              GET PREMIUM
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
