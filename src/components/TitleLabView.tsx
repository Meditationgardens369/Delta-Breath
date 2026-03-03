import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FREQUENCIES } from '../constants';
import { INTENT_CATEGORIES, FORMAT_OPTIONS } from '../data/intents';
import { generateBulkTitles } from '../services/geminiService';
import { Sparkles, Copy, Loader2, Download, Settings, CheckCircle } from 'lucide-react';

export default function TitleLabView() {
  const [selectedFreqs, setSelectedFreqs] = useState<number[]>([]);
  const [selectedIntents, setSelectedIntents] = useState<string[]>([]);
  const [selectedFormat, setSelectedFormat] = useState(FORMAT_OPTIONS[0]);
  const [count, setCount] = useState(10);
  const [options, setOptions] = useState({
    includeFreq: true,
    includeChakra: true,
    includeEmotion: true,
    includeDuration: true
  });
  const [isLoading, setIsLoading] = useState(false);
  const [generatedTitles, setGeneratedTitles] = useState<string[]>([]);

  const toggleFreq = (hz: number) => {
    setSelectedFreqs(prev => 
      prev.includes(hz) ? prev.filter(f => f !== hz) : [...prev, hz]
    );
  };

  const toggleIntent = (intent: string) => {
    setSelectedIntents(prev => 
      prev.includes(intent) ? prev.filter(i => i !== intent) : [...prev, intent]
    );
  };

  const handleGenerate = async () => {
    if (selectedFreqs.length === 0 || selectedIntents.length === 0) return;
    
    setIsLoading(true);
    const result = await generateBulkTitles(
      selectedFreqs,
      selectedIntents,
      selectedFormat,
      count,
      options
    );
    setGeneratedTitles(result.titles || []);
    setIsLoading(false);
  };

  const exportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," + generatedTitles.join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "delta_breath_titles.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex h-[calc(100vh-160px)] overflow-hidden">
      {/* 1. Left: Frequency & Format Selection */}
      <div className="w-1/4 border-r border-white/5 p-8 overflow-y-auto">
        <h3 className="text-xs uppercase tracking-widest font-bold text-white/40 mb-6">1. Core Signal</h3>
        
        <div className="space-y-6">
          <div>
            <label className="text-[10px] uppercase tracking-widest text-white/30 mb-3 block">Frequencies</label>
            <div className="space-y-2">
              {FREQUENCIES.map(freq => (
                <button
                  key={freq.hz}
                  onClick={() => toggleFreq(freq.hz)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg border text-sm transition-all ${
                    selectedFreqs.includes(freq.hz)
                      ? 'bg-white text-black border-white'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <span>{freq.hz}Hz</span>
                  <span className={`text-[10px] uppercase ${selectedFreqs.includes(freq.hz) ? 'opacity-60' : 'opacity-30'}`}>
                    {freq.chakra}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-widest text-white/30 mb-3 block">Format</label>
            <select 
              value={selectedFormat}
              onChange={(e) => setSelectedFormat(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-white/30"
            >
              {FORMAT_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 2. Middle: Intent & Configuration */}
      <div className="w-1/3 border-r border-white/5 p-8 overflow-y-auto">
        <h3 className="text-xs uppercase tracking-widest font-bold text-white/40 mb-6">2. Intent & Logic</h3>
        
        <div className="space-y-8">
          {/* Intents Accordion-ish */}
          {Object.entries(INTENT_CATEGORIES).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-[10px] uppercase tracking-widest text-emerald-500/80 mb-3">{category}</h4>
              <div className="flex flex-wrap gap-2">
                {items.map(intent => (
                  <button
                    key={intent}
                    onClick={() => toggleIntent(intent)}
                    className={`px-3 py-1.5 rounded-full text-[11px] border transition-all ${
                      selectedIntents.includes(intent)
                        ? 'bg-emerald-500 text-black border-emerald-500 font-medium'
                        : 'bg-transparent border-white/10 text-white/60 hover:border-white/30'
                    }`}
                  >
                    {intent}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Configuration */}
          <div className="pt-8 border-t border-white/5">
            <h4 className="text-[10px] uppercase tracking-widest text-white/30 mb-4 flex items-center gap-2">
              <Settings className="w-3 h-3" /> Generator Config
            </h4>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/60">Output Count</span>
                <div className="flex bg-white/5 rounded-lg p-1">
                  {[10, 20, 50].map(val => (
                    <button
                      key={val}
                      onClick={() => setCount(val)}
                      className={`px-3 py-1 rounded text-xs transition-colors ${
                        count === val ? 'bg-white/20 text-white' : 'text-white/40 hover:text-white'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {Object.entries(options).map(([key, val]) => (
                  <button
                    key={key}
                    onClick={() => setOptions(prev => ({ ...prev, [key]: !val }))}
                    className={`flex items-center gap-2 text-xs p-2 rounded border transition-all ${
                      val ? 'bg-white/10 border-white/30 text-white' : 'border-transparent text-white/30 hover:bg-white/5'
                    }`}
                  >
                    <div className={`w-3 h-3 rounded-full border ${val ? 'bg-emerald-500 border-emerald-500' : 'border-white/30'}`} />
                    {key.replace('include', '')}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Right: Output */}
      <div className="flex-1 p-8 bg-[#080808] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xs uppercase tracking-widest font-bold text-white/40">3. Generated Output</h3>
          {generatedTitles.length > 0 && (
            <div className="flex gap-2">
              <button onClick={exportCSV} className="p-2 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors" title="Export CSV">
                <Download className="w-4 h-4" />
              </button>
              <button 
                onClick={() => navigator.clipboard.writeText(generatedTitles.join('\n'))}
                className="p-2 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors" 
                title="Copy All"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {generatedTitles.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-white/20">
            <button
              onClick={handleGenerate}
              disabled={selectedFreqs.length === 0 || selectedIntents.length === 0 || isLoading}
              className="group relative px-8 py-4 bg-white text-black rounded-xl font-medium flex items-center gap-3 hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
              <span>Generate Titles</span>
              <div className="absolute inset-0 rounded-xl bg-white blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
            </button>
            <p className="mt-4 text-xs uppercase tracking-widest opacity-50">
              Select Frequencies & Intents to Begin
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {generatedTitles.map((title, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02 }}
                className="p-3 bg-white/5 border border-white/5 rounded-lg text-sm text-white/80 hover:bg-white/10 hover:border-white/20 transition-colors cursor-pointer flex justify-between group"
                onClick={() => navigator.clipboard.writeText(title)}
              >
                {title}
                <Copy className="w-3 h-3 opacity-0 group-hover:opacity-50" />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
