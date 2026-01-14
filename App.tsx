
import React, { useState, useCallback } from 'react';
import { AppState } from './types';
import { fetchMediaInfo } from './services/downloaderService';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InputSection } from './components/InputSection';
import { VideoResultCard } from './components/VideoResultCard';
import { Features } from './components/Features';
import { HowToUse } from './components/HowToUse';
import { Footer } from './components/Footer';
import { AlertCircle, RefreshCw, CheckCircle, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    url: '',
    isLoading: false,
    error: null,
    result: null,
  });
  const [progressMsg, setProgressMsg] = useState<string>('');

  const handleDownload = useCallback(async (url: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null, result: null, url }));
    setProgressMsg('Initializing extraction...');
    
    try {
      const data = await fetchMediaInfo(url, (msg) => setProgressMsg(msg));
      setState(prev => ({
        ...prev,
        isLoading: false,
        result: data,
        error: null
      }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: err.message || 'Link not working. The video might be private or deleted.',
        result: null
      }));
    }
  }, []);

  const resetSearch = () => {
    setState({
      url: '',
      isLoading: false,
      error: null,
      result: null
    });
    setProgressMsg('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-slate-950 text-white">
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[600px] gradient-bg pointer-events-none -z-10"></div>
      
      <Header />

      <main className="relative z-10">
        {!state.result ? (
          <>
            <Hero />
            <InputSection onDownload={handleDownload} isLoading={state.isLoading} />
            
            {state.isLoading && (
              <div className="max-w-xl mx-auto mt-12 px-4 animate-in fade-in slide-in-from-top-4">
                <div className="glass p-6 rounded-3xl border border-indigo-500/30 text-center">
                  <div className="flex justify-center mb-4">
                    <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
                  </div>
                  <p className="text-indigo-400 font-bold mb-2 animate-pulse">{progressMsg}</p>
                  <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 animate-[loading_2s_ease-in-out_infinite]"></div>
                  </div>
                  <style>{`
                    @keyframes loading {
                      0% { width: 0%; transform: translateX(-100%); }
                      50% { width: 30%; }
                      100% { width: 100%; transform: translateX(100%); }
                    }
                  `}</style>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="pt-32 pb-8 text-center px-4 animate-in fade-in duration-500">
             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold uppercase tracking-widest mb-4">
                <CheckCircle className="w-3 h-3" />
                Extraction Complete
              </div>
              <h2 className="text-3xl font-extrabold mb-2 tracking-tight">Your video is ready!</h2>
              <p className="text-slate-500 text-sm font-medium mb-8">Click the download button for the desired quality.</p>
              
              <button 
                onClick={resetSearch}
                className="flex items-center gap-2 mx-auto px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white transition-all text-xs font-bold"
              >
                <RefreshCw className="w-3 h-3" />
                Analyze Another Link
              </button>
          </div>
        )}

        {/* Error Message */}
        {state.error && (
          <div className="max-w-xl mx-auto mt-8 px-4 animate-in fade-in zoom-in duration-300">
            <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 flex flex-col items-center gap-4 text-center">
              <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <h4 className="font-bold text-red-400 mb-1">Download Failed</h4>
                <p className="text-sm text-red-400/80 font-medium">{state.error}</p>
              </div>
              <button 
                onClick={() => setState(p => ({...p, error: null}))}
                className="text-xs font-bold text-slate-500 hover:text-white underline underline-offset-4"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* Result Card */}
        {state.result && <VideoResultCard data={state.result} />}

        <div className={state.result || state.isLoading ? 'opacity-20 pointer-events-none grayscale transition-all duration-1000' : 'transition-all duration-1000'}>
          <Features />
          <HowToUse />
        </div>

        <section className="py-24 max-w-5xl mx-auto px-4 text-center">
          <div className="glass p-12 md:p-20 rounded-[3rem] border border-white/10 relative overflow-hidden group">
            <div className="absolute inset-0 bg-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight relative z-10">Free & Fast <br /> Video Downloader</h2>
            <p className="text-slate-400 text-lg md:text-xl mb-10 max-w-xl mx-auto font-medium relative z-10">
              No registration, no payments. Just paste the link and save your video in seconds.
            </p>
            <button 
               onClick={() => state.result ? resetSearch() : window.scrollTo({ top: 0, behavior: 'smooth' })}
               className="bg-indigo-600 text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-indigo-500 transition-all shadow-2xl shadow-indigo-600/20 active:scale-95 relative z-10"
            >
              {state.result ? 'Download Another' : 'Start Saving Videos'}
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
