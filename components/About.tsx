
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 relative">
              About Me
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-indigo-600 -mb-2"></span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Hello! I'm Subiksha, a passionate creative mind exploring the intersection of development and design. My journey began with a simple curiosity about how things work on the web, which quickly evolved into a deep-seated love for building digital experiences.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              I thrive on learning new technologies and pushing the boundaries of what's possible. Whether it's crafting clean code or designing intuitive user interfaces, I approach every project with curiosity and a commitment to excellence.
            </p>
            <div className="flex gap-10 py-4">
               <div>
                  <h4 className="text-2xl font-bold text-indigo-600">2+</h4>
                  <p className="text-sm text-slate-500 uppercase tracking-wide">Years Learning</p>
               </div>
               <div>
                  <h4 className="text-2xl font-bold text-indigo-600">10+</h4>
                  <p className="text-sm text-slate-500 uppercase tracking-wide">Projects Built</p>
               </div>
               <div>
                  <h4 className="text-2xl font-bold text-indigo-600">100%</h4>
                  <p className="text-sm text-slate-500 uppercase tracking-wide">Dedication</p>
               </div>
            </div>
          </div>
          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
             <h3 className="text-xl font-semibold mb-6 text-slate-800">My Philosophy</h3>
             <ul className="space-y-4">
                {[
                  "Continuous growth through daily learning.",
                  "Combining aesthetics with high functionality.",
                  "Empowering others through accessible tech.",
                  "Staying curious and embracing challenges."
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-1 flex-shrink-0 w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xs">✓</span>
                    <span className="text-slate-600">{item}</span>
                  </li>
                ))}
             </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
