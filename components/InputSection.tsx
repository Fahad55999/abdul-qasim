
import React, { useState, useEffect } from 'react';
import { Link as LinkIcon, ArrowRight, Loader2, XCircle, Sparkles } from 'lucide-react';
import { detectPlatform } from '../services/downloaderService';
import { Platform } from '../types';

interface InputSectionProps {
  onDownload: (url: string) => void;
  isLoading: boolean;
}

export const InputSection: React.FC<InputSectionProps> = ({ onDownload, isLoading }) => {
  const [inputValue, setInputValue] = useState('');
  const [platform, setPlatform] = useState<Platform>(Platform.UNKNOWN);

  useEffect(() => {
    if (inputValue.trim()) {
      setPlatform(detectPlatform(inputValue));
    } else {
      setPlatform(Platform.UNKNOWN);
    }
  }, [inputValue]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      onDownload(inputValue);
    }
  };

  const handleTrySample = () => {
    const samples = [
      'https://www.instagram.com/p/reels/123',
      'https://www.tiktok.com/@user/video/456',
      'https://youtube.com/shorts/789'
    ];
    const randomSample = samples[Math.floor(Math.random() * samples.length)];
    setInputValue(randomSample);
    onDownload(randomSample);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 relative">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute inset-0 bg-indigo-500/10 blur-[100px] group-focus-within:bg-indigo-500/30 transition-all duration-700 -z-10 rounded-full"></div>
        
        <div className="glass p-2 rounded-2xl flex flex-col md:flex-row gap-2 transition-all duration-300 focus-within:ring-2 ring-indigo-500/50 shadow-2xl">
          <div className="relative flex-1 flex items-center px-4">
            <LinkIcon className={`w-5 h-5 mr-3 shrink-0 transition-colors ${platform !== Platform.UNKNOWN ? 'text-indigo-400' : 'text-slate-500'}`} />
            <input
              type="text"
              placeholder="Paste social media link here..."
              className="w-full bg-transparent border-none focus:outline-none focus:ring-0 text-white placeholder-slate-500 py-3 md:py-4 font-medium"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isLoading}
            />
            {inputValue && !isLoading && (
              <button 
                type="button" 
                onClick={() => setInputValue('')}
                className="p-1 hover:bg-white/10 rounded-full transition-colors text-slate-500 hover:text-white"
              >
                <XCircle className="w-5 h-5" />
              </button>
            )}
          </div>
          
          <button
            type="submit"
            disabled={!inputValue || isLoading}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-600/20 active:scale-95 whitespace-nowrap"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing
              </>
            ) : (
              <>
                Download
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </form>

      <div className="mt-4 flex flex-col items-center gap-4">
        <div className="flex flex-wrap justify-center gap-3">
          {Object.values(Platform).filter(p => p !== Platform.UNKNOWN).map((p) => (
            <div 
              key={p}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold border transition-all duration-500 ${
                platform === p 
                  ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-300 scale-105 shadow-lg shadow-indigo-500/10' 
                  : 'bg-transparent border-white/5 text-slate-600 opacity-60'
              }`}
            >
              <div className={`w-1.5 h-1.5 rounded-full ${platform === p ? 'bg-indigo-400 animate-pulse' : 'bg-slate-700'}`}></div>
              {p.toUpperCase()}
            </div>
          ))}
        </div>
        
        {!inputValue && !isLoading && (
          <button 
            onClick={handleTrySample}
            className="text-xs text-slate-500 hover:text-indigo-400 flex items-center gap-1 transition-colors font-medium"
          >
            <Sparkles className="w-3 h-3" />
            Don't have a link? Try a sample
          </button>
        )}
      </div>
    </div>
  );
};
