
import React, { useEffect, useState } from 'react';
import { X, Loader2 } from 'lucide-react';

interface VideoPlayerModalProps {
  url: string;
  onClose: () => void;
  title: string;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({ url, onClose, title }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const isYoutube = url.includes('youtube.com/embed');

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/95 backdrop-blur-md animate-in fade-in duration-300 cursor-pointer" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative glass w-full max-w-4xl rounded-[2rem] overflow-hidden shadow-[0_0_100px_rgba(79,70,229,0.3)] border border-white/10 animate-in zoom-in-95 fade-in duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/5 bg-slate-900/50">
          <div className="flex items-center gap-3 truncate">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            <h3 className="text-sm font-bold truncate text-slate-200">{title}</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* Video Player Container */}
        <div className="aspect-video bg-black/40 flex items-center justify-center relative">
          {!isLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
            </div>
          )}
          
          {isYoutube ? (
            <iframe
              src={url}
              className={`w-full h-full transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setIsLoaded(true)}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title="Video Preview"
            ></iframe>
          ) : (
            <video 
              src={url} 
              controls 
              autoPlay 
              onLoadedData={() => setIsLoaded(true)}
              className={`w-full h-full max-h-[70vh] transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
            >
              Your browser does not support the video tag.
            </video>
          )}
        </div>
        
        {/* Footer */}
        <div className="p-4 bg-white/[0.02] flex justify-center border-t border-white/5">
           <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-2">
             <span className="w-1 h-1 rounded-full bg-green-500"></span>
             Direct CDN Preview Active
           </p>
        </div>
      </div>
    </div>
  );
};
