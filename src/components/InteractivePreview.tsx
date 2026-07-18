import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { roles } from '../data/mockData';

export default function InteractivePreview() {
  const [activeRoleId, setActiveRoleId] = useState(roles[0].id);
  const activeRole = roles.find(r => r.id === activeRoleId) || roles[0];

  return (
    <section id="practice" className="py-24 md:py-32 border-t border-obsidian/10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="mb-12">
          <span className="text-xs font-semibold tracking-widest text-klein uppercase">03 / TRY THE EXPERIENCE</span>
        </div>
        
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-obsidian leading-[1.1] mb-16 text-balance">
          Different roles.<br />
          Different interviews.<br />
          Different standards.
        </h2>

        {/* Filters */}
        <div className="flex flex-wrap gap-x-8 gap-y-4 mb-16 border-b border-obsidian/20 pb-4">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => setActiveRoleId(role.id)}
              className={`text-sm font-bold tracking-widest uppercase transition-colors relative pb-4 -mb-[17px] ${
                activeRoleId === role.id ? 'text-obsidian' : 'text-obsidian/40 hover:text-obsidian/70'
              }`}
            >
              {role.name}
              {activeRoleId === role.id && (
                <motion.div 
                  layoutId="activeTabIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-obsidian"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="min-h-[400px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRoleId}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24"
            >
              {/* Question */}
              <div className="lg:col-span-7">
                <span className="block text-[10px] text-obsidian/50 mb-6 font-bold tracking-widest uppercase">QUESTION</span>
                <p className="text-2xl md:text-4xl font-serif text-obsidian leading-snug mb-12">
                  "{activeRole.question}"
                </p>

                <span className="block text-[10px] text-obsidian/50 mb-6 font-bold tracking-widest uppercase">EVALUATION RUBRICS</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6">
                  {activeRole.rubrics.map((rubric, idx) => (
                    <div key={idx} className="border-t border-obsidian/10 pt-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium tracking-wide uppercase">{rubric.name}</span>
                        <span className="text-xs font-serif text-klein">{rubric.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Feedback Summary */}
              <div className="lg:col-span-5 bg-cream border border-obsidian p-8 shadow-brutal flex flex-col h-full justify-between">
                <div>
                  <span className="block text-[10px] text-obsidian/50 mb-6 font-bold tracking-widest uppercase">INSTANT FEEDBACK</span>
                  <div className="space-y-6 mb-12">
                    {activeRole.feedback.map((f, idx) => (
                      <p key={idx} className="text-sm font-medium text-obsidian/90 leading-relaxed border-l-2 border-klein pl-4">
                        {f}
                      </p>
                    ))}
                  </div>
                </div>
                
                <div className="mt-auto border-t border-obsidian/20 pt-6 flex justify-between items-end">
                   <div>
                     <span className="block text-[10px] text-obsidian/50 mb-1 font-bold tracking-widest uppercase">TARGET</span>
                     <span className="text-2xl font-serif text-obsidian">{activeRole.target}</span>
                   </div>
                   <div className="text-right">
                     <span className="block text-[10px] text-obsidian/50 mb-1 font-bold tracking-widest uppercase">YOUR SCORE</span>
                     <span className="text-4xl font-serif text-klein">{activeRole.benchmark}</span>
                   </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
