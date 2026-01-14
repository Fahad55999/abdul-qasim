
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="pt-32 pb-16 text-center px-4">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-6">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
        </span>
        V3.0 Now Live
      </div>
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 tracking-tight">
        Download high-quality videos <br />
        <span className="gradient-text">from any platform.</span>
      </h1>
      <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-8 font-medium">
        The fastest way to save TikTok, Instagram, YouTube, and X videos 
        without watermarks in stunning 4K resolution.
      </p>
    </div>
  );
};
