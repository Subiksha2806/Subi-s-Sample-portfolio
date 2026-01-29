
import React from 'react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Featured Work</h2>
            <p className="text-slate-600 max-w-xl text-lg">A selection of my recent creations where I combine code with design.</p>
          </div>
          <a href="#" className="text-indigo-600 font-semibold hover:underline inline-flex items-center gap-1 group">
            View all on GitHub
            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div key={project.id} className="group bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-2">
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                   <div className="flex gap-2">
                      {project.tech.map(t => (
                        <span key={t} className="px-2 py-1 bg-white/20 backdrop-blur-md border border-white/30 text-white text-[10px] rounded uppercase tracking-widest">{t}</span>
                      ))}
                   </div>
                </div>
              </div>
              
              <div className="p-8 space-y-4">
                <h3 className="text-xl font-bold text-slate-800">{project.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">
                  {project.description}
                </p>
                
                <div className="pt-4 flex items-center justify-between border-t border-slate-200">
                  <a href={project.liveUrl} className="text-sm font-bold text-indigo-600 hover:text-indigo-700">Live Demo</a>
                  <a href={project.githubUrl} className="p-2 bg-slate-200 rounded-full hover:bg-slate-300 transition-colors">
                    <svg className="w-5 h-5 text-slate-700" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.34-3.369-1.34-.454-1.154-1.11-1.461-1.11-1.461-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12c0-5.523-4.477-10-10-10z" clipRule="evenodd" /></svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
