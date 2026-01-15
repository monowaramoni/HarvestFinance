
import React, { useState } from 'react';
import { getFinancialAdvice } from '../services/geminiService';

const Insights: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetAiInsight = async () => {
    if (!topic) return;
    setLoading(true);
    const result = await getFinancialAdvice(topic);
    setAiInsight(result);
    setLoading(false);
  };

  return (
    <div className="pt-40 pb-32 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-24">
          <span className="text-blue-600 font-black text-xs tracking-[0.3em] uppercase mb-4 block">Market Intelligence</span>
          <h1 className="text-6xl font-black text-slate-900 mb-8 tracking-tighter">The Harvest <span className="text-blue-600 italic serif font-normal underline decoration-blue-200">Perspective.</span></h1>
          <p className="text-xl text-slate-500 font-medium">Daily analysis and AI-driven foresight to keep your portfolio ahead of the curve.</p>
        </div>

        {/* AI Insight Tool */}
        <div className="max-w-4xl mx-auto bg-white rounded-[56px] shadow-2xl p-8 md:p-16 mb-32 border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full -mr-16 -mt-16"></div>
          <div className="flex items-center space-x-4 mb-10">
            <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white text-xl font-black">H</div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Advisor Pro AI</h2>
              <p className="text-blue-600 text-xs font-bold uppercase tracking-widest">Powered by Gemini Large Model</p>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 mb-10">
            <input 
              type="text" 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Query any financial trend (e.g., Yield Curve, Tech IPOs)..."
              className="flex-grow px-8 py-5 bg-slate-50 border-2 border-transparent rounded-2xl focus:border-blue-600 focus:bg-white outline-none transition-all font-bold text-slate-800"
            />
            <button 
              onClick={handleGetAiInsight}
              disabled={loading}
              className="px-12 py-5 bg-slate-900 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:bg-blue-600 transition-all shadow-xl disabled:opacity-50"
            >
              {loading ? 'ANALYZING...' : 'GENERATE INSIGHT'}
            </button>
          </div>

          {aiInsight ? (
            <div className="bg-blue-50/50 p-10 rounded-[32px] border border-blue-100 animate-in fade-in slide-in-from-bottom-6 duration-700">
              <div className="flex items-center space-x-2 mb-6">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                <h3 className="text-blue-900 font-black uppercase text-[10px] tracking-[0.3em]">Institutional Grade Analysis</h3>
              </div>
              <div className="text-slate-700 leading-relaxed font-medium whitespace-pre-wrap text-lg">
                {aiInsight}
              </div>
            </div>
          ) : (
             <div className="text-center py-12 border-2 border-dashed border-slate-100 rounded-[32px]">
                <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Input a topic to receive a custom briefing</p>
             </div>
          )}
        </div>

        {/* Featured Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {[
            { title: 'The Quantum Shift in Algorithmic Trading', category: 'Tech', date: 'Oct 28, 2024', img: 'https://images.unsplash.com/photo-1611974717482-99955d9d7e3c?auto=format&fit=crop&q=80&w=600' },
            { title: 'Decentralized Finance: A Risk or Reward?', category: 'Strategy', date: 'Oct 25, 2024', img: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&q=80&w=600' },
            { title: 'Monetary Policy and the 2025 Outlook', category: 'Macro', date: 'Oct 22, 2024', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600' }
          ].map((post, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative h-80 rounded-[48px] overflow-hidden mb-8 shadow-lg">
                <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute top-6 left-6 px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-black text-slate-900 uppercase tracking-widest border border-white">
                  {post.category}
                </div>
              </div>
              <div className="px-4">
                <p className="text-blue-600 text-[10px] font-black uppercase tracking-widest mb-3">{post.date}</p>
                <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-blue-600 transition-colors leading-tight">{post.title}</h3>
                <div className="w-12 h-1 bg-slate-100 group-hover:w-full group-hover:bg-blue-600 transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Insights;
