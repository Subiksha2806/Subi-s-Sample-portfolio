
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-2 text-center md:text-left">
            <div className="text-2xl font-bold text-slate-900 tracking-tight">S.</div>
            <p className="text-slate-400 text-sm">Building digital experiences with purpose.</p>
          </div>
          
          <div className="flex gap-8 text-sm font-medium text-slate-500">
             <a href="#about" className="hover:text-indigo-600 transition-colors">About</a>
             <a href="#skills" className="hover:text-indigo-600 transition-colors">Skills</a>
             <a href="#projects" className="hover:text-indigo-600 transition-colors">Projects</a>
             <a href="#contact" className="hover:text-indigo-600 transition-colors">Contact</a>
          </div>

          <div className="text-slate-400 text-xs text-center md:text-right">
             &copy; {new Date().getFullYear()} Subiksha. All rights reserved.
             <br/>
             <span className="opacity-70 mt-1 block">Handcrafted with React & Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
