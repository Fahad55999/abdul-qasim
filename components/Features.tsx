
import React from 'react';
import { Zap, ShieldCheck, Monitor, Infinity as InfinityIcon, Smartphone, Cloud } from 'lucide-react';

const featureList = [
  {
    icon: <Zap className="w-6 h-6 text-yellow-400" />,
    title: "Instant Processing",
    desc: "Our high-speed servers process your video links in milliseconds."
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-green-400" />,
    title: "No Watermarks",
    desc: "Download TikTok and Reels completely free of app logos."
  },
  {
    icon: <Monitor className="w-6 h-6 text-blue-400" />,
    title: "4K & HD Quality",
    desc: "Always get the highest resolution available from the source."
  },
  {
    icon: <InfinityIcon className="w-6 h-6 text-purple-400" />,
    title: "Unlimited Downloads",
    desc: "No daily limits or hidden restrictions on your downloads."
  },
  {
    icon: <Smartphone className="w-6 h-6 text-pink-400" />,
    title: "Mobile Ready",
    desc: "Works perfectly on iOS, Android, and Desktop browsers."
  },
  {
    icon: <Cloud className="w-6 h-6 text-indigo-400" />,
    title: "Direct Links",
    desc: "Clean download links without annoying ads or redirects."
  }
];

export const Features: React.FC = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why choose SnapDown Pro?</h2>
        <p className="text-slate-400 max-w-xl mx-auto font-medium">
          Professional grade tools shouldn't be complicated. Experience the web's most refined downloader.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featureList.map((f, i) => (
          <div key={i} className="glass p-8 rounded-3xl border border-white/5 hover:border-indigo-500/30 transition-all group">
            <div className="mb-4 bg-white/5 w-12 h-12 flex items-center justify-center rounded-2xl group-hover:scale-110 transition-transform">
              {f.icon}
            </div>
            <h3 className="text-xl font-bold mb-2">{f.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
