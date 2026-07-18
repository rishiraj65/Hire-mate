import React from 'react';

export default function BenchmarkSection() {
  return (
    <section className="py-24 md:py-32 bg-obsidian text-cream">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="mb-12">
          <span className="text-xs font-semibold tracking-widest text-klein bg-cream px-3 py-1 uppercase">
            05 / KNOW WHERE YOU STAND
          </span>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-24">
          <div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.1] text-balance mb-8">
              "78th percentile<br />
              is more useful than<br />
              'good answer.'"
            </h2>
            <p className="text-lg md:text-xl text-cream/70 leading-relaxed max-w-lg">
              Generic feedback tells you what sounded good. Benchmarking helps you understand how your performance compares against the standard you're preparing for.
            </p>
          </div>
          
          <div className="flex flex-col justify-center">
            <div className="border border-cream/20 p-8">
              <span className="block text-[10px] text-cream/40 mb-8 font-bold tracking-widest uppercase">DEMO BENCHMARK</span>
              
              <div className="flex justify-between items-end border-b border-cream/20 pb-4 mb-8">
                <span className="text-sm font-bold tracking-widest uppercase text-cream/70">YOU</span>
                <span className="text-4xl font-serif text-cream">78</span>
              </div>
              
              <div className="flex justify-between items-end border-b border-cream/20 pb-4 mb-12">
                <span className="text-sm font-bold tracking-widest uppercase text-klein">TARGET READINESS</span>
                <span className="text-4xl font-serif text-klein">85</span>
              </div>

              <div className="space-y-6">
                {[
                  { label: 'Communication', status: 'Strong' },
                  { label: 'Technical Depth', status: 'Developing' },
                  { label: 'Problem Solving', status: 'Strong' },
                  { label: 'Answer Structure', status: 'Improving' },
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm">
                    <span className="font-medium tracking-wide">{item.label}</span>
                    <span className="font-serif italic text-cream/70">{item.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
