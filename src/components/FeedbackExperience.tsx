import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function FeedbackExperience() {
  return (
    <section id="feedback" className="py-24 md:py-32 bg-cream">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="mb-20">
          <span className="text-xs font-semibold tracking-widest text-klein uppercase">04 / AFTER THE INTERVIEW</span>
        </div>

        <div className="border border-obsidian shadow-brutal bg-cream overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Left Side */}
            <div className="p-8 md:p-16 lg:border-r border-obsidian/20 flex flex-col justify-between">
              <div>
                <span className="block text-[10px] text-obsidian/50 mb-12 font-bold tracking-widest uppercase">YOUR INTERVIEW READINESS</span>
                
                <div className="flex items-baseline gap-4 mb-8">
                  <span className="text-8xl md:text-9xl font-serif text-obsidian">78</span>
                  <span className="text-3xl font-serif text-obsidian/40">/ 100</span>
                </div>
                
                <h3 className="text-3xl font-serif text-obsidian mb-4 leading-tight">
                  Strong foundation.<br />
                  <span className="italic text-obsidian/70">Two areas are holding you back.</span>
                </h3>
              </div>
            </div>

            {/* Right Side */}
            <div className="p-8 md:p-16 flex flex-col justify-between border-t lg:border-t-0 border-obsidian/20 bg-[#F8F6F2]">
              <div className="mb-16">
                <h4 className="text-xs font-bold tracking-widest text-obsidian uppercase mb-8 pb-4 border-b border-obsidian/10">WHAT WORKED</h4>
                <ul className="space-y-4">
                  <li className="text-sm font-medium flex items-start gap-3">
                    <span className="text-klein mt-0.5">+</span>
                    Clear problem decomposition
                  </li>
                  <li className="text-sm font-medium flex items-start gap-3">
                    <span className="text-klein mt-0.5">+</span>
                    Strong examples
                  </li>
                  <li className="text-sm font-medium flex items-start gap-3">
                    <span className="text-klein mt-0.5">+</span>
                    Concise communication
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold tracking-widest text-obsidian uppercase mb-8 pb-4 border-b border-obsidian/10">WHAT TO IMPROVE</h4>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <span className="text-xs font-bold text-obsidian/30 mt-0.5">01</span>
                    <p className="text-sm font-medium">Clarify assumptions before answering.</p>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-xs font-bold text-obsidian/30 mt-0.5">02</span>
                    <p className="text-sm font-medium">Explain trade-offs explicitly.</p>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-xs font-bold text-obsidian/30 mt-0.5">03</span>
                    <p className="text-sm font-medium">Structure behavioral answers more consistently.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Action */}
          <div className="border-t border-obsidian/20 bg-obsidian text-cream p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <span className="block text-[10px] text-cream/50 mb-2 font-bold tracking-widest uppercase">NEXT SESSION</span>
              <span className="text-lg font-serif">Practice: Technical Decision Making</span>
            </div>
            
            <button className="group inline-flex items-center text-sm font-medium tracking-wide uppercase hover:text-klein transition-colors">
              PRACTICE THIS SKILL 
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
