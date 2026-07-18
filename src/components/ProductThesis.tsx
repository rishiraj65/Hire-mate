import React from 'react';

export default function ProductThesis() {
  return (
    <section className="py-24 md:py-32 border-t border-obsidian/10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="mb-12">
          <span className="text-xs font-semibold tracking-widest text-klein uppercase">01 / THE PROBLEM</span>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-7">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-obsidian leading-[1.1] text-balance">
              Practice isn't the problem.<br />
              <span className="text-obsidian/50 italic">Knowing if you're actually ready is.</span>
            </h2>
          </div>
          
          <div className="lg:col-span-5 flex flex-col justify-end">
            <p className="text-lg text-obsidian/80 mb-12">
              Candidates already have access to questions, videos, ChatGPT, articles, and preparation material. What they lack is a reliable feedback loop.
            </p>
          </div>
        </div>

        <div className="mt-16 md:mt-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4 border-t border-b border-obsidian py-8">
            <div className="flex flex-col border-b sm:border-b-0 sm:border-r border-obsidian/20 pb-8 sm:pb-0 sm:pr-4">
              <span className="text-xs text-obsidian/40 mb-4 font-medium tracking-widest uppercase">STEP 01</span>
              <span className="text-2xl md:text-3xl font-serif text-obsidian tracking-wide">PRACTICE</span>
            </div>
            <div className="flex flex-col border-b sm:border-b-0 lg:border-r border-obsidian/20 pb-8 sm:pb-0 sm:pr-4">
              <span className="text-xs text-obsidian/40 mb-4 font-medium tracking-widest uppercase">STEP 02</span>
              <span className="text-2xl md:text-3xl font-serif text-obsidian tracking-wide">EVALUATION</span>
            </div>
            <div className="flex flex-col border-b sm:border-b-0 sm:border-r border-obsidian/20 pb-8 sm:pb-0 sm:pr-4">
              <span className="text-xs text-obsidian/40 mb-4 font-medium tracking-widest uppercase">STEP 03</span>
              <span className="text-2xl md:text-3xl font-serif text-obsidian tracking-wide text-klein">BENCHMARK</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-obsidian/40 mb-4 font-medium tracking-widest uppercase">STEP 04</span>
              <span className="text-2xl md:text-3xl font-serif text-obsidian tracking-wide">IMPROVEMENT</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
