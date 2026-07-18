import React from 'react';
import { ArrowDown } from 'lucide-react';

export default function PracticeLoop() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-cream">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="mb-20">
          <span className="text-xs font-semibold tracking-widest text-klein uppercase">02 / THE PRACTICE LOOP</span>
        </div>

        <div className="flex flex-col max-w-4xl mx-auto space-y-24">
          
          {/* STEP 01 */}
          <div className="relative pl-0 md:pl-12">
            <div className="hidden md:block absolute left-0 top-0 text-xs font-bold tracking-widest text-obsidian/30 uppercase" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
              STEP 01
            </div>
            
            <h3 className="text-3xl font-serif mb-8 text-obsidian">CHOOSE YOUR TARGET</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-cream border border-obsidian p-6 shadow-brutal">
              <div>
                <span className="block text-[10px] text-obsidian/60 mb-2 font-bold tracking-widest uppercase">ROLE</span>
                <span className="text-sm font-medium">Software Engineer</span>
              </div>
              <div>
                <span className="block text-[10px] text-obsidian/60 mb-2 font-bold tracking-widest uppercase">INTERVIEW TYPE</span>
                <span className="text-sm font-medium">Technical + Behavioral</span>
              </div>
              <div>
                <span className="block text-[10px] text-obsidian/60 mb-2 font-bold tracking-widest uppercase">EXPERIENCE</span>
                <span className="text-sm font-medium">Entry Level</span>
              </div>
            </div>
          </div>

          <div className="flex justify-center -my-12 relative z-10 text-obsidian/30">
            <ArrowDown size={32} strokeWidth={1} />
          </div>

          {/* STEP 02 */}
          <div className="relative pl-0 md:pl-12">
            <div className="hidden md:block absolute left-0 top-0 text-xs font-bold tracking-widest text-obsidian/30 uppercase" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
              STEP 02
            </div>
            
            <h3 className="text-3xl font-serif mb-8 text-obsidian">ENTER THE INTERVIEW</h3>
            <div className="bg-obsidian text-cream p-8 md:p-12 relative">
              <span className="block text-[10px] text-cream/50 mb-6 font-bold tracking-widest uppercase">QUESTION EXAMPLE</span>
              <p className="text-xl md:text-2xl font-serif mb-12 leading-relaxed">
                "Walk me through how you would design a URL shortening service."
              </p>
              <div className="flex justify-between items-center border-t border-cream/20 pt-6">
                <div className="flex gap-1 h-4 items-end">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-1 bg-klein h-full opacity-60"></div>
                  ))}
                </div>
                <span className="text-[10px] text-klein font-bold tracking-widest uppercase">FOLLOW-UP GENERATED</span>
              </div>
            </div>
          </div>

          <div className="flex justify-center -my-12 relative z-10 text-obsidian/30">
            <ArrowDown size={32} strokeWidth={1} />
          </div>

          {/* STEP 03 */}
          <div className="relative pl-0 md:pl-12">
            <div className="hidden md:block absolute left-0 top-0 text-xs font-bold tracking-widest text-obsidian/30 uppercase" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
              STEP 03
            </div>
            
            <h3 className="text-3xl font-serif mb-8 text-obsidian">SEE WHAT THE INTERVIEWER SEES</h3>
            <div className="border border-obsidian bg-cream p-8 md:p-12 shadow-brutal space-y-6">
              {[
                { label: 'Communication', score: 82 },
                { label: 'Structure', score: 74 },
                { label: 'Technical Depth', score: 68 },
                { label: 'Problem Solving', score: 86 }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col gap-2">
                  <div className="flex justify-between items-end">
                    <span className="text-sm font-medium tracking-wide uppercase">{item.label}</span>
                    <span className="text-sm font-serif">{item.score}</span>
                  </div>
                  <div className="w-full h-px bg-obsidian/10">
                    <div className="h-px bg-obsidian" style={{ width: `${item.score}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center -my-12 relative z-10 text-obsidian/30">
            <ArrowDown size={32} strokeWidth={1} />
          </div>

          {/* STEP 04 */}
          <div className="relative pl-0 md:pl-12">
            <div className="hidden md:block absolute left-0 top-0 text-xs font-bold tracking-widest text-obsidian/30 uppercase" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
              STEP 04
            </div>
            
            <h3 className="text-3xl font-serif mb-8 text-obsidian">KNOW WHAT TO FIX</h3>
            <div className="bg-cream border border-obsidian shadow-brutal p-8 md:p-12 flex flex-col md:flex-row gap-12">
              <div className="md:w-1/2">
                <span className="block text-[10px] text-obsidian/50 mb-4 font-bold tracking-widest uppercase">FEEDBACK EXAMPLE</span>
                <p className="text-lg font-serif italic leading-relaxed text-obsidian/90">
                  "Your problem decomposition is strong, but your answers often jump into implementation before clarifying constraints."
                </p>
              </div>
              <div className="md:w-1/2 border-t md:border-t-0 md:border-l border-obsidian/20 pt-8 md:pt-0 md:pl-12">
                <span className="block text-[10px] text-obsidian/50 mb-6 font-bold tracking-widest uppercase">NEXT PRACTICE FOCUS</span>
                <ul className="space-y-4">
                  <li className="text-sm font-medium flex items-center gap-3">
                    <div className="w-1 h-1 rounded-full bg-klein"></div>
                    Clarifying requirements
                  </li>
                  <li className="text-sm font-medium flex items-center gap-3">
                    <div className="w-1 h-1 rounded-full bg-klein"></div>
                    Trade-off communication
                  </li>
                  <li className="text-sm font-medium flex items-center gap-3">
                    <div className="w-1 h-1 rounded-full bg-klein"></div>
                    System constraints
                  </li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
