import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FREQUENCIES } from '../constants';
import { generateThumbnailPrompt, generateThumbnailImage } from '../services/geminiService';
import { Image as ImageIcon, Sparkles, Loader2, Download } from 'lucide-react';

export default function ExpansionView() {
  const [selectedHz, setSelectedHz] = useState<number | null>(null);
  const [mood, setMood] = useState('Ethereal');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [generatedPrompt, setGeneratedPrompt] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!selectedHz) return;
    
    setIsGenerating(true);
    setGeneratedImage(null);
    setGeneratedPrompt(null);

    const freq = FREQUENCIES.find(f => f.hz === selectedHz);
    if (freq) {
      // 1. Generate Prompt
      const prompt = await generateThumbnailPrompt(freq.hz, freq.chakra, mood);
      setGeneratedPrompt(prompt);

      // 2. Generate Image
      const imageBase64 = await generateThumbnailImage(prompt);
      setGeneratedImage(imageBase64);
    }
    setIsGenerating(false);
  };

  return (
    <div className="p-12 max-w-7xl mx-auto min-h-[calc(100vh-160px)]">
      <header className="mb-12">
        <h2 className="font-serif text-4xl italic font-light mb-4">Visual Expansion</h2>
        <p className="text-white/60 max-w-2xl">
          Create unique, avant-garde thumbnails that break the mold. 
          The "Anti-Cliché" engine avoids standard meditation tropes (lotuses, silhouettes) in favor of abstract, textural, and architectural concepts.
        </p>
      </header>

      <div className="grid grid-cols-12 gap-12">
        {/* Controls */}
        <div className="col-span-4 space-y-8">
          <div className="space-y-4">
            <label className="text-xs uppercase tracking-widest font-bold text-white/40">Target Frequency</label>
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
            <label className="text-xs uppercase tracking-widest font-bold text-white/40">Visual Mood</label>
            <select 
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-white/30"
            >
              <option value="Abstract & Glitch">Abstract & Glitch</option>
              <option value="Macro Texture">Macro Texture</option>
              <option value="Architectural Light">Architectural Light</option>
              <option value="Fluid Dynamics">Fluid Dynamics</option>
              <option value="Cymatic Geometry">Cymatic Geometry</option>
              <option value="Deep Sea Bioluminescence">Deep Sea Bioluminescence</option>
            </select>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!selectedHz || isGenerating}
            className="w-full py-4 bg-white text-black rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <ImageIcon className="w-5 h-5" />}
            Generate Visual
          </button>
        </div>

        {/* Preview */}
        <div className="col-span-8">
          <div className="aspect-video bg-black rounded-2xl border border-white/10 overflow-hidden relative group">
            {generatedImage ? (
              <>
                <img 
                  src={generatedImage} 
                  alt="Generated Thumbnail" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <a 
                    href={generatedImage} 
                    download={`thumbnail-${selectedHz}.png`}
                    className="px-6 py-3 bg-white text-black rounded-full font-medium flex items-center gap-2 hover:scale-105 transition-transform"
                  >
                    <Download className="w-4 h-4" />
                    Download Asset
                  </a>
                </div>
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-white/20">
                {isGenerating ? (
                  <div className="text-center space-y-4">
                    <Loader2 className="w-12 h-12 animate-spin mx-auto" />
                    <p className="text-sm uppercase tracking-widest">Dreaming...</p>
                  </div>
                ) : (
                  <>
                    <ImageIcon className="w-16 h-16 mb-4 opacity-50" />
                    <p className="text-sm uppercase tracking-widest">Visual Preview</p>
                  </>
                )}
              </div>
            )}
          </div>

          {generatedPrompt && (
            <div className="mt-8 space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-white/40 flex items-center gap-2">
                <Sparkles className="w-3 h-3" /> AI Prompt Used
              </label>
              <div className="p-4 bg-white/5 border border-white/10 rounded-xl text-xs text-white/60 font-mono leading-relaxed">
                {generatedPrompt}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
