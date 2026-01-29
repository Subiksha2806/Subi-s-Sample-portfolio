
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-60"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-violet-100 rounded-full blur-3xl opacity-60"></div>
      
      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8 text-center md:text-left">
          <div className="space-y-4">
            <h2 className="text-indigo-600 font-semibold tracking-wider text-sm md:text-base uppercase">Hello, World!</h2>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight">
              I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Subiksha</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 font-light max-w-xl">
              Aspiring Developer | Designer | Tech Enthusiast
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a 
              href="#projects" 
              className="px-8 py-4 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition-all hover:shadow-lg hover:-translate-y-1 active:translate-y-0"
            >
              View Projects
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 bg-white text-indigo-600 border border-indigo-100 rounded-full font-semibold hover:bg-indigo-50 transition-all hover:shadow-sm"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-3xl bg-indigo-600 overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 float-animation">
               <img src="https://picsum.photos/seed/portrait/800/800" alt="Subiksha" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-white p-4 rounded-2xl shadow-xl -rotate-6 hidden md:block">
               <div className="w-full h-full bg-slate-50 rounded-lg border-2 border-dashed border-slate-200 flex items-center justify-center">
                  <span className="text-slate-400 text-xs text-center font-medium">Passion for<br/>Creation</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
