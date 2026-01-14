
import React from 'react';
import { Copy, ClipboardCheck, DownloadCloud } from 'lucide-react';

export const HowToUse: React.FC = () => {
  return (
    <section className="py-24 bg-white/5 rounded-[4rem] mx-4 my-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8 tracking-tight">
              Simple 3-step <br />
              <span className="text-indigo-500">workflow.</span>
            </h2>
            <div className="space-y-12">
              <div className="flex gap-6">
                <div className="shrink-0 w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-xl shadow-lg shadow-indigo-600/20">1</div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Copy the link</h4>
                  <p className="text-slate-400 font-medium">Find the video you want on Instagram, TikTok, or YouTube and copy its shareable URL.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="shrink-0 w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-xl shadow-lg shadow-indigo-600/20">2</div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Paste and analyze</h4>
                  <p className="text-slate-400 font-medium">Paste the link into the SnapDown search bar. We'll automatically detect the platform for you.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="shrink-0 w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-xl shadow-lg shadow-indigo-600/20">3</div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Save your file</h4>
                  <p className="text-slate-400 font-medium">Choose your preferred quality (HD, 4K, or MP3) and click the download icon. That's it!</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-500/10 blur-[100px] rounded-full"></div>
            <div className="relative glass p-4 rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
               <div className="bg-slate-900 rounded-2xl overflow-hidden aspect-[4/3] flex flex-col p-8 items-center justify-center">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 flex items-center justify-center animate-bounce">
                      <Copy className="w-8 h-8 text-indigo-400" />
                    </div>
                    <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                    <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                    <div className="w-16 h-16 rounded-2xl bg-green-500/20 flex items-center justify-center animate-pulse">
                      <ClipboardCheck className="w-8 h-8 text-green-400" />
                    </div>
                    <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                    <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                    <div className="w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center animate-bounce [animation-delay:200ms]">
                      <DownloadCloud className="w-8 h-8 text-blue-400" />
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-slate-300 font-bold text-xl mb-2">Automation at its best.</p>
                    <p className="text-slate-500 text-sm max-w-xs">Our system uses neural processing to find the direct CDN link for faster downloads.</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
