import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-32 md:py-48 bg-klein text-cream relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center">
        
        <h2 className="text-5xl md:text-7xl lg:text-[100px] leading-[1] font-serif mb-12 text-balance">
          Your next interview<br />
          shouldn't be your<br />
          <em className="italic text-cream/80">first real practice.</em>
        </h2>
        
        <p className="text-xl md:text-2xl font-medium text-cream/90 max-w-2xl mb-16 text-balance">
          Practice. Get evaluated. Improve. Walk in knowing where you stand.
        </p>
        
        <button className="group relative inline-flex items-center justify-center px-10 py-5 text-sm font-bold tracking-widest uppercase text-obsidian bg-cream border border-cream hover:bg-obsidian hover:text-cream transition-colors duration-200">
          START YOUR FIRST MOCK
          <ArrowRight className="ml-3 w-5 h-5 transition-transform group-hover:translate-x-1" />
        </button>

      </div>
    </section>
  );
}
