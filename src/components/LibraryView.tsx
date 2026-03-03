import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  ChevronRight, 
  Volume2, 
  Wind, 
  Moon, 
  Zap, 
  Droplets, 
  Waves,
  Info,
  Layers,
  Plus
} from 'lucide-react';
import { FREQUENCIES, FrequencyNode, FrequencyVariation } from '../constants';
import { synth } from '../services/audioSynth';

interface LibraryViewProps {
  searchQuery: string;
}

export default function LibraryView({ searchQuery }: LibraryViewProps) {
  const [selectedFreq, setSelectedFreq] = useState<FrequencyNode | null>(null);
  const [activeVariation, setActiveVariation] = useState<FrequencyVariation | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const filteredFrequencies = useMemo(() => {
    if (!searchQuery) return FREQUENCIES;
    return FREQUENCIES.filter(f => 
      f.hz.toString().includes(searchQuery) || 
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.chakra.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handlePlay = (variation: FrequencyVariation, freq: FrequencyNode) => {
    if (activeVariation?.id === variation.id && isPlaying) {
      setIsPlaying(false);
      synth.stop();
    } else {
      setActiveVariation(variation);
      setSelectedFreq(freq);
      setIsPlaying(true);
      synth.play(freq.hz, variation.type);
    }
  };

  const togglePlayback = () => {
    if (isPlaying) {
      setIsPlaying(false);
      synth.stop();
    } else if (activeVariation && selectedFreq) {
      setIsPlaying(true);
      synth.play(selectedFreq.hz, activeVariation.type);
    }
  };

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      synth.stop();
    };
  }, []);

  return (
    <main className="relative z-10 grid grid-cols-12 gap-0 min-h-[calc(100vh-160px)]">
        {/* Sidebar: Frequency Nodes */}
        <aside className="col-span-3 border-r border-white/5 overflow-y-auto max-h-[calc(100vh-160px)] p-8">
          <div className="flex items-center gap-2 mb-8 text-white/30">
            <Layers className="w-4 h-4" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Core Nodes</span>
          </div>
          
          <div className="space-y-4">
            {filteredFrequencies.map((freq) => (
              <motion.button
                key={freq.hz}
                onClick={() => setSelectedFreq(freq)}
                className={`w-full text-left group transition-all duration-500 ${selectedFreq?.hz === freq.hz ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
              >
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-4">
                    <div 
                      className="w-1.5 h-1.5 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                      style={{ backgroundColor: freq.color, boxShadow: `0 0 12px ${freq.color}` }}
                    />
                    <div>
                      <div className="font-serif text-2xl">{freq.hz}Hz</div>
                      <div className="text-[10px] uppercase tracking-tighter opacity-60">{freq.chakra} Chakra</div>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform ${selectedFreq?.hz === freq.hz ? 'rotate-90' : ''}`} />
                </div>
              </motion.button>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-white/5">
            <button className="flex items-center gap-3 text-white/30 hover:text-white transition-colors group">
              <div className="w-8 h-8 rounded-full border border-dashed border-white/20 flex items-center justify-center group-hover:border-white/40">
                <Plus className="w-4 h-4" />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold">Add Layer</span>
            </button>
          </div>
        </aside>

        {/* Content Area: Variations & Details */}
        <section className="col-span-6 border-r border-white/5 p-12 overflow-y-auto max-h-[calc(100vh-160px)]">
          <AnimatePresence mode="wait">
            {selectedFreq ? (
              <motion.div
                key={selectedFreq.hz}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <header>
                  <div className="flex items-center gap-3 text-white/40 mb-2">
                    <span className="text-xs uppercase tracking-widest">{selectedFreq.chakra}</span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span className="text-xs uppercase tracking-widest">{selectedFreq.hz}Hz</span>
                  </div>
                  <h2 className="font-serif text-6xl italic font-light">{selectedFreq.name}</h2>
                  <p className="mt-6 text-white/60 leading-relaxed max-w-lg font-light">
                    {selectedFreq.description}
                  </p>
                </header>

                <div className="space-y-8">
                  <div className="flex items-center gap-2 text-white/30">
                    <Volume2 className="w-4 h-4" />
                    <span className="text-[10px] uppercase tracking-widest font-bold">Format Variations</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {selectedFreq.variations.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => handlePlay(v, selectedFreq)}
                        className={`group relative p-6 rounded-2xl border transition-all duration-500 text-left ${activeVariation?.id === v.id ? 'bg-white/10 border-white/20' : 'bg-white/[0.02] border-white/5 hover:bg-white/5 hover:border-white/10'}`}
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div className="p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors">
                            {v.type === 'quick' && <Zap className="w-4 h-4" />}
                            {v.type === 'deep' && <Wind className="w-4 h-4" />}
                            {v.type === 'sleep' && <Moon className="w-4 h-4" />}
                            {v.type === 'pure' && <Waves className="w-4 h-4" />}
                            {v.type === 'nature' && <Droplets className="w-4 h-4" />}
                          </div>
                          <span className="text-[10px] font-mono opacity-40">{v.duration}</span>
                        </div>
                        <h4 className="font-medium text-sm mb-1">{v.name}</h4>
                        <p className="text-[11px] text-white/40 line-clamp-1">{v.description}</p>
                        
                        {activeVariation?.id === v.id && isPlaying && (
                          <div className="absolute bottom-4 right-4 flex gap-0.5 items-end h-3">
                            {[1, 2, 3].map(i => (
                              <motion.div 
                                key={i}
                                animate={{ height: [4, 12, 6, 10, 4] }}
                                transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                                className="w-0.5 bg-white"
                              />
                            ))}
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-12 border-t border-white/5">
                  <div className="flex items-center gap-2 text-white/30 mb-6">
                    <Info className="w-4 h-4" />
                    <span className="text-[10px] uppercase tracking-widest font-bold">Expansion Layers</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 opacity-30 grayscale pointer-events-none">
                    <div className="p-4 border border-white/10 rounded-xl text-[10px] uppercase tracking-widest text-center">Nervous System</div>
                    <div className="p-4 border border-white/10 rounded-xl text-[10px] uppercase tracking-widest text-center">Manifestation</div>
                    <div className="p-4 border border-white/10 rounded-xl text-[10px] uppercase tracking-widest text-center">Binaural Beats</div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-20">
                <div className="w-24 h-24 rounded-full border border-dashed border-white/20 flex items-center justify-center mb-8">
                  <Wind className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-3xl italic">Select a frequency node</h3>
                <p className="text-xs uppercase tracking-[0.2em] mt-2">to begin the resonance cycle</p>
              </div>
            )}
          </AnimatePresence>
        </section>

        {/* Player / Immersive View */}
        <aside className="col-span-3 p-12 flex flex-col justify-between border-l border-white/5">
          <div className="space-y-12">
            <div className="text-center">
              <div className="relative inline-block">
                <motion.div 
                  animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="absolute inset-0 rounded-full blur-3xl"
                  style={{ backgroundColor: selectedFreq?.color || 'transparent' }}
                />
                <div className="relative w-48 h-48 rounded-full border border-white/10 flex items-center justify-center overflow-hidden glass">
                  <AnimatePresence mode="wait">
                    {isPlaying ? (
                      <motion.div
                        key="playing"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.2 }}
                        className="flex flex-col items-center"
                      >
                        <div className="font-serif text-4xl mb-1">{selectedFreq?.hz}</div>
                        <div className="text-[10px] uppercase tracking-widest opacity-40">Hz Active</div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.3 }}
                        className="text-[10px] uppercase tracking-[0.3em]"
                      >
                        Standby
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  {/* Visualizer Ring */}
                  {isPlaying && (
                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                      <motion.circle
                        cx="50%"
                        cy="50%"
                        r="48%"
                        fill="none"
                        stroke="white"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                        className="opacity-20"
                      />
                    </svg>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="text-center">
                <h3 className="font-medium text-lg">{activeVariation?.name || 'No Track Selected'}</h3>
                <p className="text-xs text-white/40 uppercase tracking-widest mt-1">
                  {selectedFreq ? `${selectedFreq.hz}Hz • ${selectedFreq.chakra}` : '---'}
                </p>
              </div>

              <div className="flex items-center justify-center gap-8 py-4">
                <button className="text-white/40 hover:text-white transition-colors">
                  <ChevronRight className="w-5 h-5 rotate-180" />
                </button>
                <button 
                  onClick={togglePlayback}
                  disabled={!activeVariation}
                  className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-20 disabled:hover:scale-100"
                >
                  {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
                </button>
                <button className="text-white/40 hover:text-white transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2">
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: isPlaying ? '45%' : '0%' }}
                    className="h-full bg-white"
                  />
                </div>
                <div className="flex justify-between text-[10px] font-mono opacity-40">
                  <span>06:42</span>
                  <span>{activeVariation?.duration || '--:--'}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl glass border border-white/10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] uppercase tracking-widest font-bold">System Health</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] opacity-40">
                <span>Active Nodes</span>
                <span>7 / 7</span>
              </div>
              <div className="flex justify-between text-[10px] opacity-40">
                <span>Content Pieces</span>
                <span>124</span>
              </div>
              <div className="flex justify-between text-[10px] opacity-40">
                <span>Sync Status</span>
                <span>Optimal</span>
              </div>
            </div>
          </div>
        </aside>
    </main>
  );
}
