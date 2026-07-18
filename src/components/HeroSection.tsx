import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
        
        {/* Left Content */}
        <div className="lg:col-span-6 flex flex-col items-start z-10">
          <div className="inline-block px-3 py-1 mb-8 border border-obsidian/20">
            <span className="text-[10px] sm:text-xs font-semibold tracking-[0.15em] uppercase text-obsidian">
              AI-Powered Interview Preparation
            </span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[80px] leading-[1.1] font-serif text-obsidian mb-8 text-balance">
            Know exactly<br/>where you stand<br/>before the <em className="italic">interview.</em>
          </h1>
          
          <p className="text-lg md:text-xl text-obsidian/80 max-w-md mb-10 text-balance leading-relaxed">
            Practice realistic interviews, get role-specific AI feedback, and know exactly what to improve before the real interview.
          </p>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 w-full sm:w-auto">
            <button className="group relative inline-flex items-center justify-center px-8 py-4 text-sm font-medium tracking-wide text-cream bg-klein rounded-sm border border-klein hover:bg-cream hover:text-klein transition-colors duration-200 w-full sm:w-auto">
              START YOUR FREE MOCK INTERVIEW
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a href="#how-it-works" className="text-sm font-medium tracking-wide text-obsidian border-b border-obsidian pb-0.5 hover:text-klein hover:border-klein transition-colors">
              SEE HOW IT WORKS
            </a>
          </div>
        </div>

        {/* Right Content - Abstract Interface */}
        <div className="lg:col-span-6 relative z-10 w-full max-w-2xl mx-auto lg:mr-0">
          {/* Overlapping labels */}
          <div className="absolute -top-3 -left-3 md:-top-4 md:-left-8 z-20 bg-cream px-3 py-1 border border-obsidian shadow-brutal">
            <span className="text-[10px] font-bold tracking-widest uppercase">LIVE SIMULATION</span>
          </div>
          <div className="absolute -bottom-3 -right-3 md:-bottom-4 md:-right-4 z-20 bg-obsidian px-3 py-1 text-cream">
            <span className="text-[10px] font-bold tracking-widest uppercase">ROLE / SOFTWARE ENGINEER</span>
          </div>

          <div className="bg-cream border border-obsidian p-6 md:p-10 shadow-brutal relative">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-obsidian/10">
              <span className="text-xs font-semibold tracking-widest text-obsidian/60 uppercase">INTERVIEW 03</span>
              <div className="flex items-center gap-2 text-klein">
                <div className="w-2 h-2 rounded-full bg-klein animate-pulse"></div>
                <span className="text-xs font-semibold tracking-widest uppercase">01:42</span>
              </div>
            </div>

            <div className="mb-12">
              <p className="text-2xl md:text-3xl font-serif text-obsidian leading-snug">
                "Tell me about a time you had to make a technical decision with incomplete information."
              </p>
            </div>

            <div className="flex items-center justify-between mt-auto pt-6">
              <div className="flex items-center gap-4">
                <span className="text-xs font-medium tracking-widest text-obsidian/40 uppercase">LISTENING</span>
                {/* CSS Waveform */}
                <div className="flex items-end gap-1 h-6">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div 
                      key={i} 
                      className="w-1 bg-klein/60 animate-pulse"
                      style={{ 
                        height: `${Math.random() * 100}%`,
                        animationDelay: `${i * 0.1}s`,
                        animationDuration: '0.8s'
                      }}
                    ></div>
                  ))}
                </div>
              </div>
              
              <span className="text-xs font-bold tracking-widest text-klein uppercase">FOLLOW-UP READY</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
