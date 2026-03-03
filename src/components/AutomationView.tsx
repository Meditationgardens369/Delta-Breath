import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FREQUENCIES } from '../constants';
import { generateYouTubeTitles } from '../services/geminiService';
import { Sparkles, Copy, Check, Loader2 } from 'lucide-react';

export default function AutomationView() {
  const [selectedHz, setSelectedHz] = useState<number | null>(null);
  const [intent, setIntent] = useState('Deep Healing');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<{titles: string[], tags: string} | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleGenerate = async () => {
    if (!selectedHz) return;
    
    setIsLoading(true);
    const freq = FREQUENCIES.find(f => f.hz === selectedHz);
    if (freq) {
      const data = await generateYouTubeTitles(freq.hz, freq.chakra, intent);
      setResults(data);
    }
    setIsLoading(false);
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="p-12 max-w-7xl mx-auto min-h-[calc(100vh-160px)]">
      <header className="mb-12">
        <h2 className="font-serif text-4xl italic font-light mb-4">Content Automation</h2>
        <p className="text-white/60 max-w-2xl">
          Generate viral, SEO-optimized titles and tags for your frequency content using AI.
          Select a frequency node and define your intent to begin.
        </p>
      </header>

      <div className="grid grid-cols-12 gap-12">
        {/* Controls */}
        <div className="col-span-4 space-y-8">
          <div className="space-y-4">
            <label className="text-xs uppercase tracking-widest font-bold text-white/40">Select Frequency Node</label>
            <div className="grid grid-cols-2 gap-2">
              {FREQUENCIES.map(freq => (
                <button
                  key={freq.hz}
                  onClick={() => setSelectedHz(freq.hz)}
                  className={`p-3 rounded-lg border text-sm transition-all ${
                    selectedHz === freq.hz 
                      ? 'bg-white text-black border-white' 
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  {freq.hz}Hz <span className="opacity-50 text-xs ml-1">{freq.chakra}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-xs uppercase tracking-widest font-bold text-white/40">Content Intent</label>
            <select 
              value={intent}
              onChange={(e) => setIntent(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-white/30"
            >
              <option value="Deep Healing">Deep Healing</option>
              <option value="Quick Stress Relief">Quick Stress Relief</option>
              <option value="Sleep Induction">Sleep Induction</option>
              <option value="Focus & Study">Focus & Study</option>
              <option value="Spiritual Awakening">Spiritual Awakening</option>
            </select>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!selectedHz || isLoading}
            className="w-full py-4 bg-white text-black rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            Generate Metadata
          </button>
        </div>

        {/* Results */}
        <div className="col-span-8">
          {results ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <label className="text-xs uppercase tracking-widest font-bold text-white/40">Generated Titles</label>
                <div className="space-y-3">
                  {results.titles.map((title, idx) => (
                    <div key={idx} className="group relative p-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between hover:border-white/30 transition-colors">
                      <span className="font-medium">{title}</span>
                      <button 
                        onClick={() => copyToClipboard(title, idx)}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                      >
                        {copiedIndex === idx ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4 opacity-50 group-hover:opacity-100" />}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs uppercase tracking-widest font-bold text-white/40">Recommended Tags</label>
                <div className="p-6 bg-white/5 border border-white/10 rounded-xl font-mono text-sm text-white/70 leading-relaxed">
                  {results.tags}
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-white/20 border-2 border-dashed border-white/5 rounded-2xl">
              <Sparkles className="w-12 h-12 mb-4" />
              <p className="text-sm uppercase tracking-widest">AI Ready to Generate</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
