
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate API call
    setTimeout(() => {
      setStatus('sent');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="space-y-4">
               <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Let's Connect</h2>
               <p className="text-slate-600 text-lg max-w-md">
                 Have a project in mind or just want to say hi? I'm always open to new opportunities and collaborations.
               </p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                 </div>
                 <div>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Email Me</p>
                    <p className="text-slate-800 font-medium">subiksha@portfolio.dev</p>
                 </div>
              </div>
              
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-violet-50 rounded-xl flex items-center justify-center text-violet-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                 </div>
                 <div>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Based In</p>
                    <p className="text-slate-800 font-medium">Tamil Nadu, India</p>
                 </div>
              </div>
            </div>

            <div className="pt-8 flex gap-4">
               {['LinkedIn', 'GitHub', 'Instagram'].map(social => (
                 <a 
                   key={social} 
                   href="#" 
                   className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-slate-600 hover:text-indigo-600 hover:border-indigo-100 hover:shadow-sm transition-all"
                 >
                    <span className="text-xs font-bold uppercase tracking-tighter">{social}</span>
                 </a>
               ))}
            </div>
          </div>

          <div className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-100">
             <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Full Name</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Email Address</label>
                      <input 
                        type="email" 
                        required
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all"
                        placeholder="hello@example.com"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                      />
                   </div>
                </div>
                <div className="space-y-2">
                   <label className="text-sm font-semibold text-slate-700">Message</label>
                   <textarea 
                     rows={5}
                     required
                     className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all resize-none"
                     placeholder="Tell me about your project..."
                     value={formData.message}
                     onChange={e => setFormData({...formData, message: e.target.value})}
                   />
                </div>
                <button 
                  type="submit"
                  disabled={status !== 'idle'}
                  className={`w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                    status === 'sent' ? 'bg-green-500 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200'
                  }`}
                >
                  {status === 'idle' && 'Send Message'}
                  {status === 'sending' && (
                    <>
                       <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                       Sending...
                    </>
                  )}
                  {status === 'sent' && 'Message Sent!'}
                </button>
             </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
