
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center pt-24 overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-slate-50 -skew-x-12 transform translate-x-32 hidden lg:block"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-3xl">
              <div className="inline-flex items-center space-x-2 py-2 px-4 bg-blue-50 text-blue-700 rounded-full text-[10px] font-black tracking-[0.2em] uppercase mb-8 border border-blue-100">
                <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
                <span>Elite Financial Management</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-black leading-[0.95] mb-8 text-slate-900 tracking-tighter">
                Precision in <br />
                <span className="text-blue-600 italic serif font-normal">Prosperity.</span>
              </h1>
              <p className="text-xl text-slate-500 mb-12 leading-relaxed max-w-xl font-medium">
                Harvest Finance empowers individuals and institutions with sophisticated capital management, rooted in data-driven strategies and decades of market mastery.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                <Link to="/contact" className="px-12 py-5 bg-gradient-to-br from-blue-600 to-blue-800 text-white font-black text-sm uppercase tracking-widest rounded-full shadow-[0_20px_50px_rgba(59,130,246,0.3)] hover:shadow-blue-400/50 transition-all transform hover:-translate-y-1 text-center">
                  Consult an Advisor
                </Link>
                <Link to="/services" className="px-12 py-5 border-2 border-slate-100 text-slate-800 font-black text-sm uppercase tracking-widest rounded-full hover:bg-slate-50 hover:border-slate-200 transition-all text-center">
                  View Expertise
                </Link>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-600 rounded-3xl opacity-10 blur-3xl"></div>
              <div className="relative z-10 p-4 bg-white rounded-[40px] shadow-2xl border border-slate-50">
                <img src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?auto=format&fit=crop&q=80&w=800" alt="Finance Corporate" className="w-full h-[550px] object-cover rounded-[32px]" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-slate-900 rounded-full flex items-center justify-center border-[12px] border-white shadow-2xl">
                <div className="text-center">
                  <p className="text-4xl font-black text-white">25+</p>
                  <p className="text-[10px] font-bold text-blue-400 tracking-[0.2em] uppercase">Years Expert</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="bg-slate-900 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-between items-center opacity-40 grayscale gap-8">
            <span className="text-white text-2xl font-black tracking-tighter">FORTUNE 500</span>
            <span className="text-white text-2xl font-black tracking-tighter">GLOBAL ASSET</span>
            <span className="text-white text-2xl font-black tracking-tighter">CAPITAL ONE</span>
            <span className="text-white text-2xl font-black tracking-tighter">VANGUARD</span>
            <span className="text-white text-2xl font-black tracking-tighter">GOLDMAN</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-blue-600 font-black text-xs tracking-[0.3em] uppercase mb-4 block">Our Core Pillars</span>
              <h2 className="text-5xl font-black text-slate-900 leading-tight tracking-tight">Designed for Perpetual Growth.</h2>
            </div>
            <p className="text-slate-500 max-w-sm font-medium mb-2">We utilize proprietary algorithms and human intuition to outperform volatile markets.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: 'Global Portfolio', desc: 'Diversified assets across 40+ international markets for maximum resilience.', icon: '🌐' },
              { title: 'Risk Intelligence', desc: 'Real-time AI monitoring to identify and neutralize market threats instantly.', icon: '📈' },
              { title: 'Bespoke Advisory', desc: 'One-on-one consulting tailored to your specific family or corporate needs.', icon: '👥' }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-12 rounded-[48px] shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 group hover:-translate-y-2">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-black mb-4 text-slate-900">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-slate-900 rounded-[64px] p-12 md:p-24 relative overflow-hidden text-center md:text-left">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 -skew-x-12 transform translate-x-20"></div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-none tracking-tighter">Your Legacy <br /><span className="text-blue-500 italic serif font-normal">Starts Now.</span></h2>
                <p className="text-slate-400 text-xl font-medium mb-12 max-w-lg">Connect with a senior partner today to map out your 10-year wealth strategy.</p>
                <Link to="/contact" className="inline-block px-12 py-5 bg-blue-600 text-white font-black text-sm uppercase tracking-widest rounded-full shadow-2xl hover:bg-blue-500 transition-all transform hover:scale-105">
                  Begin Consultation
                </Link>
              </div>
              <div className="hidden lg:grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="h-40 bg-slate-800 rounded-3xl p-6">
                    <p className="text-3xl font-black text-white mb-1">98%</p>
                    <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">Retention Rate</p>
                  </div>
                  <div className="h-56 bg-blue-600 rounded-3xl p-6 flex flex-col justify-end">
                    <p className="text-white font-bold leading-tight">"The most transparent firm I've ever worked with."</p>
                    <p className="text-blue-200 text-xs mt-4">— S. Johnson, CEO</p>
                  </div>
                </div>
                <div className="pt-12 space-y-4">
                  <div className="h-56 bg-slate-700 rounded-3xl p-6 flex flex-col justify-end">
                    <p className="text-white font-bold leading-tight">Advanced tax-loss harvesting implemented for all clients.</p>
                  </div>
                  <div className="h-40 bg-slate-800 rounded-3xl p-6">
                    <p className="text-3xl font-black text-white mb-1">$12B</p>
                    <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">Assets Managed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
