
import React, { useState } from 'react';
import { Download, ExternalLink, Music, Video, Image as ImageIcon, CheckCircle2, Loader2, Info, MousePointerClick, AlertTriangle } from 'lucide-react';
import { MediaMetadata, Platform } from '../types';
import { VideoPlayerModal } from './VideoPlayerModal';

interface VideoResultCardProps {
  data: MediaMetadata;
}

export const VideoResultCard: React.FC<VideoResultCardProps> = ({ data }) => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [downloadingIdx, setDownloadingIdx] = useState<number | null>(null);
  const [showManualGuide, setShowManualGuide] = useState(false);

  const handleDownloadAction = async (url: string, index: number, quality: string, format: string) => {
    setDownloadingIdx(index);
    setShowManualGuide(false);
    
    // Create a descriptive, sanitized filename
    const cleanTitle = data.title.replace(/[^a-z0-9]/gi, '_').toLowerCase().substring(0, 40);
    const qualityTag = quality.replace(/[^a-z0-9]/gi, '').toLowerCase();
    const filename = `SnapDown_${data.platform}_${cleanTitle}_${qualityTag}.${format.toLowerCase()}`;

    try {
      // Simulation of secure extraction processing
      await new Promise(r => setTimeout(r, 1200));
      
      /**
       * Browser Capability & Platform Restriction Check
       * Most social media CDNs (YouTube, TikTok, Instagram) have strict CORS policies 
       * that prevent direct 'fetch' as a Blob from the client side.
       */
      const isRestrictedPlatform = [Platform.YOUTUBE, Platform.TIKTOK, Platform.INSTAGRAM].includes(data.platform);
      const isEmbedUrl = url.includes('youtube.com/embed') || url.includes('player.');

      if (isRestrictedPlatform || isEmbedUrl) {
        console.info(`[SnapDown] Proactive check: ${data.platform} restricted detected. Bypassing Blob attempt.`);
        
        // Directly trigger fallback for restricted sources
        const win = window.open(url, '_blank');
        if (win) {
          setShowManualGuide(true);
        } else {
          alert("Pop-up blocked! Please click the 'Allow' icon in your browser's address bar to finish the download.");
        }
        return;
      }

      /**
       * Attempt Direct Blob Download
       * This works if the source server supports CORS (e.g., standard public CDN links)
       */
      try {
        const response = await fetch(url, { 
          mode: 'cors',
          cache: 'no-cache'
        });
        
        if (response.ok) {
          const blob = await response.blob();
          const blobUrl = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = blobUrl;
          link.download = filename;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(blobUrl);
          return;
        }
      } catch (e) {
        console.warn("[SnapDown] Cross-Origin request blocked. Falling back to stream method.");
      }

      // Final Fallback: External Stream
      const fallbackWin = window.open(url, '_blank');
      if (fallbackWin) {
        setShowManualGuide(true);
      } else {
        alert("Action required: Please allow pop-ups for SnapDown Pro to save this video.");
      }
    } catch (err) {
      console.error("[SnapDown] Unexpected download error:", err);
    } finally {
      setDownloadingIdx(null);
    }
  };

  return (
    <>
      <div className="max-w-4xl mx-auto px-4 mt-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="glass rounded-3xl overflow-hidden grid md:grid-cols-5 border border-white/10 shadow-2xl relative">
          
          {/* Left Column: Media Thumbnail */}
          <div className="md:col-span-2 relative aspect-video md:aspect-auto group/thumb">
            <img 
              src={data.thumbnail} 
              alt={data.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover/thumb:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
              <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest border border-white/10 shadow-lg backdrop-blur-md ${
                data.platform === Platform.YOUTUBE ? 'bg-red-600/90' : 
                data.platform === Platform.TIKTOK ? 'bg-black/90' : 
                'bg-indigo-600/90'
              }`}>
                {data.platform}
              </span>
              <span className="text-white/90 text-[10px] font-bold bg-black/50 px-2 py-1 rounded-lg backdrop-blur-sm border border-white/5">
                {data.duration}
              </span>
            </div>
            
            <div 
              className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/thumb:opacity-100 transition-all duration-300 bg-black/40 backdrop-blur-[2px] cursor-pointer"
              onClick={() => setIsPreviewOpen(true)}
            >
              <div className="w-16 h-16 rounded-full bg-white text-slate-950 flex items-center justify-center scale-90 group-hover/thumb:scale-100 transition-transform shadow-2xl">
                <Video className="w-7 h-7 fill-current" />
              </div>
            </div>
          </div>

          {/* Right Column: Download Actions */}
          <div className="md:col-span-3 p-6 md:p-8 flex flex-col bg-slate-900/40">
            <div className="mb-6">
              <h3 className="text-xl font-bold mb-2 line-clamp-2 leading-tight text-white/95">
                {data.title}
              </h3>
              <div className="flex items-center gap-3 text-slate-500 text-sm">
                <span className="font-bold text-indigo-400 hover:text-indigo-300 transition-colors cursor-default">{data.author}</span>
                <span className="text-slate-800">•</span>
                <span className="flex items-center gap-1.5 text-green-500 font-bold text-[10px] uppercase tracking-wider">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  No Watermark
                </span>
              </div>
            </div>

            <div className="space-y-3 flex-1">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Video & Audio Links</p>
                <span className="text-[9px] font-bold text-slate-600 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-indigo-500" />
                  SSL ENCRYPTED
                </span>
              </div>
              
              {data.options.map((option, idx) => (
                <button 
                  key={idx}
                  onClick={() => handleDownloadAction(option.url, idx, option.quality, option.format)}
                  disabled={downloadingIdx !== null}
                  className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-indigo-500/50 transition-all group disabled:opacity-50 relative overflow-hidden"
                >
                  <div className="flex items-center gap-4 relative z-10">
                    <div className={`p-2.5 rounded-xl transition-all duration-300 ${
                      option.format === 'MP4' ? 'bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white' : 
                      'bg-amber-500/10 text-amber-400 group-hover:bg-amber-500 group-hover:text-white'
                    }`}>
                      {option.format === 'MP4' ? <Video className="w-5 h-5" /> : <Music className="w-5 h-5" />}
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-bold text-white/80 group-hover:text-white transition-colors">{option.quality}</div>
                      <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest group-hover:text-slate-300 transition-colors">
                        {option.format} • {option.size || 'Auto Size'}
                      </div>
                    </div>
                  </div>
                  <div className="relative z-10">
                    {downloadingIdx === idx ? (
                      <Loader2 className="w-5 h-5 animate-spin text-indigo-400" />
                    ) : (
                      <Download className="w-5 h-5 text-slate-600 group-hover:text-white group-hover:translate-y-0.5 transition-all" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Manual Instruction Guide */}
            {showManualGuide && (
              <div className="mt-5 p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl animate-in fade-in zoom-in-95">
                <div className="flex gap-4">
                  <div className="p-2 bg-indigo-500/20 rounded-lg shrink-0 h-fit">
                    <MousePointerClick className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-indigo-300 mb-1">Final Step Required</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Due to {data.platform} browser restrictions, you must save manually. 
                      In the new window: <strong className="text-white">Right-click</strong> the video and choose 
                      <strong className="text-white"> "Save Video As..."</strong>.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-white/5 flex gap-4">
              <button 
                onClick={() => setIsPreviewOpen(true)}
                className="flex-1 bg-white/5 hover:bg-white/10 text-white font-bold py-4 px-6 rounded-2xl transition-all flex items-center justify-center gap-2 border border-white/5 text-sm group"
              >
                <ExternalLink className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                Live Preview
              </button>
            </div>
          </div>
        </div>
      </div>

      {isPreviewOpen && (
        <VideoPlayerModal 
          url={data.previewUrl} 
          title={data.title} 
          onClose={() => setIsPreviewOpen(false)} 
        />
      )}
    </>
  );
};

// Internal icon for the header area
function ShieldCheck(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
