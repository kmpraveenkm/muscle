/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { Landing } from "./components/Landing";
import { UploadDialog } from "./components/UploadDialog";
import { IdealProfile } from "./components/IdealProfile";
import { motion } from "motion/react";
import { Target } from "lucide-react";

export default function App() {
  const [isUploadOpen, setIsUploadOpen] = React.useState(false);

  return (
    <div className="bg-zinc-950 min-h-screen font-sans selection:bg-orange-500 selection:text-white">
      <Landing onStart={() => setIsUploadOpen(true)} />
      
      <section className="max-w-7xl mx-auto px-8 py-32 border-t border-zinc-900">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-4">
              <Target size={14} />
              Reference Models
            </div>
            <h2 className="text-5xl md:text-7xl font-display uppercase italic text-white tracking-tighter">
              Ideal <span className="text-orange-500">Profiles</span>
            </h2>
          </div>
          <p className="text-zinc-400 max-w-md text-lg leading-relaxed">
            Compare your results against industry-standard physique archetypes. Use these benchmarks to set realistic and aesthetic goals.
          </p>
        </div>
        
        <IdealProfile />
      </section>

      <footer className="border-t border-zinc-900 py-12 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-zinc-800 rounded flex items-center justify-center">
              <span className="text-orange-500 font-black">M</span>
            </div>
            <span className="font-bold text-zinc-500 uppercase tracking-widest text-sm">MuscleScan AI © 2026</span>
          </div>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-zinc-600">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">API Documentation</a>
          </div>
        </div>
      </footer>

      <UploadDialog 
        isOpen={isUploadOpen} 
        onClose={() => setIsUploadOpen(false)} 
      />
    </div>
  );
}
