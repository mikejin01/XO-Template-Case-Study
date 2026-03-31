import React from 'react';
import { Facebook, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white text-slate-600 py-16 px-6 md:px-12">
      <div className="container mx-auto max-w-5xl flex flex-col md:flex-row justify-between items-start gap-12">
        
        <div className="grid grid-cols-2 gap-12 md:gap-24">
          <div className="flex flex-col gap-4 text-sm font-medium">
            <a href="#" className="hover:text-brand-blue transition-colors">My stories</a>
            <a href="#" className="hover:text-brand-blue transition-colors">About us</a>
            <a href="#" className="hover:text-brand-blue transition-colors">Pricing</a>
            <a href="#" className="hover:text-brand-blue transition-colors">Contact us</a>
          </div>
          <div className="flex flex-col gap-4 text-sm font-medium">
            <a href="#" className="hover:text-brand-blue transition-colors">Privacy & Policy</a>
            <a href="#" className="hover:text-brand-blue transition-colors">Terms and conditions</a>
            <a href="#" className="hover:text-brand-blue transition-colors">FAQ</a>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-brand-blue hover:text-white transition-all">
            <Facebook className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-brand-blue hover:text-white transition-all">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-brand-blue hover:text-white transition-all">
            <Instagram className="w-5 h-5" />
          </a>
        </div>
        
      </div>
    </footer>
  );
}
