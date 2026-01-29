
import React from 'react';
import { SKILLS, TOOLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Technical Arsenal</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">My primary tools and technologies that I use to bring ideas to life.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Progress Bars */}
          <div className="space-y-8">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
              Core Skills
            </h3>
            <div className="space-y-6">
              {SKILLS.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="font-medium text-slate-700">{skill.name}</span>
                    <span className="text-sm text-slate-400 font-mono">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-indigo-600 rounded-full transition-all duration-1000 ease-out" 
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tools Grid */}
          <div className="space-y-8">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
               <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" /></svg>
               Everyday Tools
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {TOOLS.map((tool) => (
                <div 
                  key={tool} 
                  className="p-6 bg-white border border-slate-100 rounded-2xl flex flex-col items-center justify-center gap-3 hover:shadow-md hover:-translate-y-1 transition-all group"
                >
                  <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <span className="text-xs font-bold uppercase">{tool.charAt(0)}</span>
                  </div>
                  <span className="text-sm font-semibold text-slate-700">{tool}</span>
                </div>
              ))}
            </div>
            
            <div className="p-6 bg-indigo-600 rounded-2xl text-white mt-12">
               <p className="text-sm opacity-90 leading-relaxed italic">
                 "Technology is best when it brings people together and solves real problems. I'm constantly adding more strings to my bow."
               </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
