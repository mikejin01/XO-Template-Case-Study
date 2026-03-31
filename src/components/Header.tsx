import React from 'react';
import { Wand2 } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white text-slate-900 py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-2 cursor-pointer">
        <div className="bg-brand-blue text-white p-1.5 rounded-lg">
          <Wand2 className="w-5 h-5" />
        </div>
        <span className="font-bold text-xl tracking-tight text-brand-blue">X.O. Continental</span>
      </div>
      
      <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
        <a href="#" className="hover:text-brand-blue transition-colors">My stories</a>
        <a href="#" className="hover:text-brand-blue transition-colors">About us</a>
        <a href="#" className="hover:text-brand-blue transition-colors">Pricing</a>
        <a href="#" className="hover:text-brand-blue transition-colors">Contact us</a>
      </nav>
      
      <div className="flex items-center gap-6">
        <a href="#" className="text-sm font-medium text-slate-700 hover:text-brand-blue hidden sm:block transition-colors">
          Sign In
        </a>
        <a href="#" className="text-sm font-medium border-2 border-slate-900 text-slate-900 px-6 py-2 rounded-full hover:bg-slate-900 hover:text-white transition-all">
          Sign Up
        </a>
      </div>
    </header>
  );
}
