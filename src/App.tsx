/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';
import LibraryView from './components/LibraryView';
import ArchitectureView from './components/ArchitectureView';
import TitleLabView from './components/TitleLabView';
import CombinationLabView from './components/CombinationLabView';
import ExpansionView from './components/ExpansionView';

type Tab = 'library' | 'architecture' | 'title-lab' | 'combination-lab' | 'visual-lab';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('library');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-white/20">
      {/* Navigation / Header */}
      <header className="relative z-10 px-8 py-12 flex justify-between items-end border-b border-white/5">
        <div onClick={() => setActiveTab('library')} className="cursor-pointer">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl font-light tracking-tight"
          >
            Delta Breath
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.2 }}
            className="text-xs uppercase tracking-[0.3em] mt-2 font-medium"
          >
            Frequency Ecosystem v2.0
          </motion.p>
        </div>

        <div className="flex items-center gap-8">
          {activeTab === 'library' && (
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-white/60 transition-colors" />
              <input 
                type="text" 
                placeholder="Search Frequencies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-6 text-sm focus:outline-none focus:border-white/30 transition-all w-64"
              />
            </div>
          )}
          <nav className="flex gap-6 text-xs uppercase tracking-widest font-semibold text-white/40">
            <button 
              onClick={() => setActiveTab('title-lab')}
              className={`hover:text-white transition-colors ${activeTab === 'title-lab' ? 'text-white' : ''}`}
            >
              Title Lab
            </button>
            <button 
              onClick={() => setActiveTab('combination-lab')}
              className={`hover:text-white transition-colors ${activeTab === 'combination-lab' ? 'text-white' : ''}`}
            >
              Combination Lab
            </button>
            <button 
              onClick={() => setActiveTab('visual-lab')}
              className={`hover:text-white transition-colors ${activeTab === 'visual-lab' ? 'text-white' : ''}`}
            >
              Visual Lab
            </button>
            <button 
              onClick={() => setActiveTab('architecture')}
              className={`hover:text-white transition-colors ${activeTab === 'architecture' ? 'text-white' : ''}`}
            >
              Architecture
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="relative z-10">
        {activeTab === 'library' && <LibraryView searchQuery={searchQuery} />}
        {activeTab === 'architecture' && <ArchitectureView />}
        {activeTab === 'title-lab' && <TitleLabView />}
        {activeTab === 'combination-lab' && <CombinationLabView />}
        {activeTab === 'visual-lab' && <ExpansionView />}
      </div>

      {/* Footer */}
      <footer className="px-8 py-6 border-t border-white/5 flex justify-between items-center text-[10px] uppercase tracking-[0.2em] text-white/20">
        <div>© 2026 Delta Breath Ecosystem</div>
        <div className="flex gap-8">
          <span>Scalable Architecture</span>
          <span>Hierarchical Content</span>
          <span>AI Assisted Generation</span>
        </div>
      </footer>
    </div>
  );
}
