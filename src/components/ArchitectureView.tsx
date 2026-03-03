import React from 'react';
import { motion } from 'motion/react';
import { FREQUENCIES } from '../constants';

export default function ArchitectureView() {
  return (
    <div className="p-12 min-h-[calc(100vh-160px)] overflow-x-auto">
      <header className="mb-16 text-center">
        <h2 className="font-serif text-4xl italic font-light mb-4">System Architecture</h2>
        <p className="text-white/60">
          The hierarchical structure of the Delta Breath ecosystem.
        </p>
      </header>

      <div className="flex justify-center min-w-[1000px]">
        <div className="relative">
          {/* Root Node */}
          <div className="flex justify-center mb-24">
             <div className="px-8 py-4 bg-white text-black rounded-full font-serif text-xl z-10 relative">
               Delta Breath Ecosystem
             </div>
             {/* Vertical Line from Root */}
             <div className="absolute top-12 left-1/2 w-px h-24 bg-gradient-to-b from-white to-white/20 -translate-x-1/2" />
          </div>

          {/* Level 1: Frequencies */}
          <div className="flex gap-8 items-start relative">
            {/* Horizontal Connector */}
            <div className="absolute top-[-48px] left-[50px] right-[50px] h-px bg-white/20" />

            {FREQUENCIES.map((freq, i) => (
              <div key={freq.hz} className="flex flex-col items-center relative group w-32">
                {/* Vertical Connector to Parent */}
                <div className="absolute top-[-48px] w-px h-12 bg-white/20" />
                
                {/* Node */}
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 rounded-full border border-white/20 bg-[#050505] flex items-center justify-center z-10 mb-8 transition-colors group-hover:border-white"
                  style={{ boxShadow: `0 0 20px ${freq.color}20` }}
                >
                  <span className="font-serif font-bold">{freq.hz}</span>
                </motion.div>

                {/* Level 2: Variations */}
                <div className="space-y-4 relative">
                   {/* Vertical Line Down */}
                   <div className="absolute top-[-32px] left-1/2 w-px h-[calc(100%+10px)] bg-white/10 -translate-x-1/2" />
                   
                   {freq.variations.map((v, idx) => (
                     <div key={idx} className="relative z-10 bg-[#050505] px-2 py-1 border border-white/5 rounded text-[10px] text-white/40 uppercase tracking-widest text-center w-full hover:text-white hover:border-white/30 transition-colors cursor-default">
                       {v.type}
                     </div>
                   ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
