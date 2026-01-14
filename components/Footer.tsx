
import React from 'react';
import { Download, Twitter, Github, Instagram, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Download className="w-6 h-6 text-indigo-500" />
              <span className="text-xl font-bold tracking-tight">SnapDown<span className="text-indigo-500">Pro</span></span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">
              The world's most advanced social media downloader. Built for creators, marketers, and power users.
            </p>
            <div className="flex gap-4">
              <Twitter className="w-5 h-5 text-slate-500 hover:text-white cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 text-slate-500 hover:text-white cursor-pointer transition-colors" />
              <Youtube className="w-5 h-5 text-slate-500 hover:text-white cursor-pointer transition-colors" />
              <Github className="w-5 h-5 text-slate-500 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Tools</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition-colors">TikTok Downloader</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Instagram Reels</a></li>
              <li><a href="#" className="hover:text-white transition-colors">YouTube Shorts</a></li>
              <li><a href="#" className="hover:text-white transition-colors">X/Twitter Video</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition-colors">How it works</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Affiliate Program</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Docs</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs font-medium">
          <p>© 2024 SnapDown Pro. All rights reserved.</p>
          <p>This site is not affiliated with Instagram, TikTok, or YouTube.</p>
        </div>
      </div>
    </footer>
  );
};
