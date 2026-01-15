
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-40 pb-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <span className="text-blue-600 font-black text-xs tracking-[0.4em] uppercase mb-4 block">Connect</span>
              <h1 className="text-5xl md:text-6xl font-black mb-8 leading-none tracking-tighter">Secure Your <br /><span className="text-blue-600 italic serif font-normal">Legacy.</span></h1>
              <p className="text-xl text-slate-500 font-medium mb-12">Connect with a senior partner to discuss institutional-grade wealth strategies and personal financial growth.</p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-6 p-6 bg-slate-50 rounded-[32px] border border-slate-100">
                  <div className="text-2xl">📧</div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Email Command</p>
                    <p className="text-lg font-black text-slate-900">office@harvestfinance.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6 p-6 bg-slate-50 rounded-[32px] border border-slate-100">
                  <div className="text-2xl">📞</div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Direct Line</p>
                    <p className="text-lg font-black text-slate-900">+1 (800) 555-GROW</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6 p-6 bg-slate-50 rounded-[32px] border border-slate-100">
                  <div className="text-2xl">📍</div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Global Headquarters</p>
                    <p className="text-lg font-black text-slate-900">100 Financial Plaza, San Francisco</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-10 md:p-14 rounded-[56px] shadow-sm border border-slate-100">
              {submitted ? (
                <div className="text-center py-20 animate-in fade-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-8 shadow-inner">✓</div>
                  <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tighter">Inquiry Logged</h3>
                  <p className="text-slate-500 font-medium">An executive advisor will reach out to you within one business day.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Full Identity</label>
                    <input 
                      type="text" 
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      className="w-full px-8 py-4 bg-white border-2 border-transparent rounded-2xl focus:border-blue-600 outline-none transition-all font-bold text-slate-800" 
                      placeholder="Your Name" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Professional Email</label>
                    <input 
                      type="email" 
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      className="w-full px-8 py-4 bg-white border-2 border-transparent rounded-2xl focus:border-blue-600 outline-none transition-all font-bold text-slate-800" 
                      placeholder="email@example.com" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Consultation Type</label>
                    <select className="w-full px-8 py-4 bg-white border-2 border-transparent rounded-2xl focus:border-blue-600 outline-none transition-all font-bold text-slate-800 appearance-none">
                      <option>Portfolio Management</option>
                      <option>Institutional Strategy</option>
                      <option>Corporate Finance</option>
                      <option>Private Advisory</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Brief Message</label>
                    <textarea 
                      rows={4} 
                      value={formState.message}
                      onChange={(e) => setFormState({...formState, message: e.target.value})}
                      className="w-full px-8 py-4 bg-white border-2 border-transparent rounded-2xl focus:border-blue-600 outline-none transition-all font-bold text-slate-800" 
                      placeholder="How can we assist your growth?"
                    ></textarea>
                  </div>
                  <button className="w-full py-5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl shadow-xl hover:shadow-blue-200 transition-all transform hover:-translate-y-1">
                    SUBMIT INQUIRY
                  </button>
                  <p className="text-center text-[10px] font-bold text-slate-400 mt-6 tracking-wide">SECURE SSL ENCRYPTED TRANSMISSION</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="mt-32 w-full h-[500px] bg-slate-900 overflow-hidden relative grayscale">
         <img src="https://images.unsplash.com/photo-1449156001935-d2863fb72690?auto=format&fit=crop&q=80&w=1600" alt="Map Location" className="w-full h-full object-cover opacity-30" />
         <div className="absolute inset-0 bg-blue-950/20"></div>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-3xl shadow-[0_0_50px_rgba(59,130,246,0.6)] animate-pulse">📍</div>
         </div>
         <div className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-10 py-5 rounded-full shadow-2xl border border-white">
            <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest">SF FINANCIAL DISTRICT OFFICE</p>
         </div>
      </div>
    </div>
  );
};

export default Contact;
