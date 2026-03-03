import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FREQUENCIES } from '../constants';
import { generateFrequencyCombination } from '../services/geminiService';
import { Shuffle, Loader2, ArrowRight, Zap } from 'lucide-react';

export default function CombinationLabView() {
  const [selectedFreqs, setSelectedFreqs] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const toggleFreq = (hz: number) => {
    if (selectedFreqs.includes(hz)) {
      setSelectedFreqs(prev => prev.filter(f => f !== hz));
    } else {
      if (selectedFreqs.length < 3) {
        setSelectedFreqs(prev => [...prev, hz]);
      }
    }
  };

  const handleAnalyze = async () => {
    if (selectedFreqs.length < 2) return;
    setIsLoading(true);
    const data = await generateFrequencyCombination(selectedFreqs);
    setResult(data);
    setIsLoading(false);
  };

  return (
    <div className="flex h-[calc(100vh-160px)] overflow-hidden">
      {/* Left: Selection */}
      <div className="w-1/4 border-r border-white/5 p-8">
        <h3 className="text-xs uppercase tracking-widest font-bold text-white/40 mb-6">Select 2-3 Frequencies</h3>
        <div className="space-y-2">
          {FREQUENCIES.map(freq => (
            <button
              key={freq.hz}
              onClick={() => toggleFreq(freq.hz)}
              disabled={!selectedFreqs.includes(freq.hz) && selectedFreqs.length >= 3}
              className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${
                selectedFreqs.includes(freq.hz)
                  ? 'bg-white text-black border-white scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)]'
                  : 'bg-white/5 border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5'
              }`}
            >
              <span className="font-serif text-lg">{freq.hz}Hz</span>
              <div 
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: freq.color }}
              />
            </button>
          ))}
        </div>
        
        <div className="mt-8">
          <button
            onClick={handleAnalyze}
            disabled={selectedFreqs.length < 2 || isLoading}
            className="w-full py-4 bg-indigo-500 text-white rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[0_0_30px_rgba(99,102,241,0.3)]"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Shuffle className="w-5 h-5" />}
            Analyze Synergy
          </button>
        </div>
      </div>

      {/* Right: Output */}
      <div className="flex-1 p-12 overflow-y-auto bg-[#080808]">
        {result ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-4xl mx-auto space-y-12"
          >
            {/* Synergy Header */}
            <div className="text-center">
              <div className="flex items-center justify-center gap-4 mb-6">
                {selectedFreqs.map((hz, i) => (
                  <React.Fragment key={hz}>
                    <span className="font-serif text-4xl">{hz}Hz</span>
                    {i < selectedFreqs.length - 1 && <span className="text-white/20">+</span>}
                  </React.Fragment>
                ))}
              </div>
              <p className="text-xl font-light leading-relaxed text-white/80 max-w-2xl mx-auto">
                {result.synergyDescription}
              </p>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-2 gap-8">
              {/* Titles */}
              <div className="space-y-6">
                <h4 className="text-xs uppercase tracking-widest font-bold text-white/40 flex items-center gap-2">
                  <Zap className="w-4 h-4" /> Combined Titles
                </h4>
                <div className="space-y-3">
                  {result.titles?.map((title: string, i: number) => (
                    <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-lg text-sm hover:border-white/30 transition-colors">
                      {title}
                    </div>
                  ))}
                </div>
              </div>

              {/* Angles & Directions */}
              <div className="space-y-8">
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-white/40 mb-4">Niche Angles</h4>
                  <div className="space-y-2">
                    {result.nicheAngles?.map((angle: string, i: number) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-white/70">
                        <ArrowRight className="w-4 h-4 mt-0.5 text-indigo-500" />
                        {angle}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-white/40 mb-4">Naming Directions</h4>
                  <div className="space-y-2">
                    {result.namingDirections?.map((dir: string, i: number) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-white/70">
                        <ArrowRight className="w-4 h-4 mt-0.5 text-emerald-500" />
                        {dir}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-white/20">
            <Shuffle className="w-16 h-16 mb-6 opacity-20" />
            <h3 className="font-serif text-2xl italic mb-2">Combination Lab</h3>
            <p className="text-sm uppercase tracking-widest">Select frequencies to discover synergies</p>
          </div>
        )}
      </div>
    </div>
  );
}
