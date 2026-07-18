import React from 'react';

export default function WhyHireMate() {
  const features = [
    {
      num: '01',
      title: 'REALISTIC INTERVIEWS',
      desc: 'Questions adapt through follow-ups instead of behaving like a static quiz.'
    },
    {
      num: '02',
      title: 'ROLE-SPECIFIC EVALUATION',
      desc: 'A Software Engineer and Product Manager should not be judged using the same rubric.'
    },
    {
      num: '03',
      title: 'ACTIONABLE FEEDBACK',
      desc: 'Understand exactly what worked, what didn\'t, and what to practice next.'
    },
    {
      num: '04',
      title: 'PROGRESS YOU CAN SEE',
      desc: 'Track recurring weaknesses and improvement across sessions.'
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-cream">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          <div className="lg:sticky lg:top-32 self-start">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif text-obsidian leading-[1.1] text-balance">
              Not another<br />
              <span className="italic text-obsidian/60">question bank.</span>
            </h2>
          </div>
          
          <div className="flex flex-col gap-16 md:gap-24 pt-8 lg:pt-32">
            {features.map((feature, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col md:flex-row gap-6 md:gap-12 ${idx % 2 !== 0 ? 'md:ml-12 lg:ml-24' : ''}`}
              >
                <span className="text-sm font-bold text-obsidian/30 tracking-widest">{feature.num}</span>
                <div>
                  <h3 className="text-xl font-bold tracking-wide uppercase text-obsidian mb-4">{feature.title}</h3>
                  <p className="text-lg md:text-xl font-serif text-obsidian/80 leading-relaxed max-w-md">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
