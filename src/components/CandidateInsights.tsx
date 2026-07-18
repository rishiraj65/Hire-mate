import React from 'react';

export default function CandidateInsights() {
  return (
    <section className="py-24 md:py-32 border-t border-obsidian/10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="mb-24 flex justify-between items-end border-b border-obsidian pb-4">
          <span className="text-xs font-semibold tracking-widest text-obsidian/50 uppercase">
            COMMON CANDIDATE PAIN POINTS
          </span>
          <span className="text-[10px] font-bold tracking-widest text-obsidian uppercase hidden sm:block">
            RESEARCH INSIGHTS
          </span>
        </div>

        <div className="flex flex-col gap-24 md:gap-40">
          
          {/* Quote 1 */}
          <div className="max-w-4xl">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-obsidian leading-[1.2] text-balance">
              "I don't need 500 more interview questions. <br />
              <span className="italic text-klein">I need to know why my answers aren't working.</span>"
            </h2>
          </div>

          {/* Quote 2 */}
          <div className="max-w-3xl self-end text-right">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-obsidian leading-[1.2] text-balance">
              "I want feedback <span className="italic text-klein">immediately</span> — not three weeks after a rejection."
            </h2>
          </div>

          {/* Quote 3 */}
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-obsidian leading-[1.2] text-balance">
              "Tell me what to improve <span className="italic text-klein">before</span> the interview,<br />
              not after I lose the opportunity."
            </h2>
          </div>

        </div>
      </div>
    </section>
  );
}
