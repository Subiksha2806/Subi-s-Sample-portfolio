
import React from 'react';
import { EXPERIENCE } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">My Journey</h2>
          <p className="text-slate-600 text-lg italic">"A thousand miles begins with a single step."</p>
        </div>

        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
          {EXPERIENCE.map((item, index) => (
            <div key={item.id} className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group`}>
              {/* Dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                <div className={`w-3 h-3 rounded-full ${item.type === 'education' ? 'bg-indigo-600' : 'bg-violet-600'}`}></div>
              </div>

              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between space-x-2 mb-2">
                  <div className="font-bold text-slate-800">{item.role}</div>
                  <time className="font-mono text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full whitespace-nowrap">{item.period}</time>
                </div>
                <div className="text-sm font-semibold text-slate-400 mb-3">{item.company}</div>
                <div className="text-slate-500 text-sm leading-relaxed">{item.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
