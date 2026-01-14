import React from 'react';

export default function Footer() {
  return (
    <footer className="py-24 px-8 border-t border-zinc-100 bg-white">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16">
        <div className="max-w-xs">
          <h2 className="text-2xl font-medium tracking-tighter mb-6 italic text-orange-600">MANDHOJ.</h2>
          <p className="text-[11px] text-zinc-600 leading-relaxed uppercase tracking-widest font-medium">
            A minimalist culinary index. Designed for clarity, curated for quality. © 2026 Archive.
          </p>
        </div>
        
        <div className="flex gap-20">
          <div className="flex flex-col gap-3">
            <span className="text-[9px] text-zinc-400 uppercase tracking-[0.4em] mb-3 font-bold">Connection</span>
            <a href="#" className="text-[10px] text-zinc-500 font-medium uppercase tracking-widest hover:text-orange-600 transition-all">Instagram</a>
            <a href="#" className="text-[10px] text-zinc-500 font-medium uppercase tracking-widest hover:text-orange-600 transition-all">Pinterest</a>
          </div>
          
          <div className="flex flex-col gap-3">
            <span className="text-[9px] text-zinc-400 uppercase tracking-[0.4em] mb-3 font-bold">Information</span>
            <a href="#" className="text-[10px] text-zinc-500 font-medium uppercase tracking-widest hover:text-orange-600 transition-all">Privacy</a>
            <a href="#" className="text-[10px] text-zinc-500 font-medium uppercase tracking-widest hover:text-orange-600 transition-all">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}