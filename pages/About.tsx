
import React from 'react';

const team = [
  { 
    name: 'Alexander Sterling', 
    role: 'Chief Executive Officer', 
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=600',
    bio: 'Former senior advisor at Goldman Sachs with 25+ years in global markets.'
  },
  { 
    name: 'Dr. Sarah Chen', 
    role: 'Head of Quantitative Research', 
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
    bio: 'PhD in Mathematical Finance from MIT. Pioneer in risk management algorithms.'
  },
  { 
    name: 'Michael Vance', 
    role: 'Managing Partner, Markets', 
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600',
    bio: 'Expert in emerging market debt and sustainable investment frameworks.'
  }
];

const About: React.FC = () => {
  return (
    <div className="pt-24 pb-32">
      {/* Brand Vision */}
      <section className="container mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1">
            <span className="text-blue-600 font-black text-xs tracking-[0.4em] uppercase mb-6 block">Our Legacy</span>
            <h1 className="text-6xl font-black mb-8 leading-[0.9] tracking-tighter text-slate-900">Rooted in <br /><span className="text-blue-600 italic serif font-normal">Integrity.</span></h1>
            <div className="space-y-6 text-slate-500 text-lg font-medium leading-relaxed max-w-xl">
              <p>
                Founded in 1998, Harvest Finance was built on the belief that financial growth should be as natural and sustainable as the land itself. We don't just manage assets; we cultivate long-term stability for generations.
              </p>
              <p>
                By blending traditional fiduciary responsibility with modern technological precision, we provide our clients with a distinct advantage in an increasingly complex global economy.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-3xl font-black text-slate-900">$12B+</h4>
                <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Managed Capital</p>
              </div>
              <div>
                <h4 className="text-3xl font-black text-slate-900">42</h4>
                <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Global Partners</p>
              </div>
            </div>
          </div>
          <div className="relative order-1 lg:order-2">
            <div className="aspect-[4/5] bg-slate-100 rounded-[64px] overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800" alt="Harvest Tower" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-12 -left-12 bg-white p-10 rounded-[40px] shadow-2xl hidden md:block border border-slate-50 max-w-xs">
              <p className="text-slate-900 font-black text-xl leading-tight mb-2">"True wealth is the ability to fully experience life."</p>
              <p className="text-blue-600 text-xs font-bold uppercase tracking-widest">— The Harvest Philosophy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-slate-50 py-32">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">The Stewards of Success.</h2>
            <p className="text-slate-500 font-medium">Meet the world-class experts behind our strategic vision.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member, i) => (
              <div key={i} className="group">
                <div className="relative h-[450px] rounded-[48px] overflow-hidden shadow-lg mb-8 bg-slate-200">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                    <p className="text-white text-sm font-medium leading-relaxed">{member.bio}</p>
                  </div>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 text-xs font-black uppercase tracking-widest">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-slate-900 rounded-[80px] p-12 md:p-24 overflow-hidden relative">
            <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-blue-600/20 blur-[120px] rounded-full"></div>
            <div className="max-w-3xl relative z-10">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-[1.1] tracking-tighter">Beyond the Numbers.</h2>
              <p className="text-slate-400 text-xl font-medium leading-relaxed mb-12">
                We believe that finance is a force for good. Through our Harvest Foundation, we commit 5% of annual profits to environmental conservation and educational empowerment in underserved communities.
              </p>
              <button className="px-10 py-4 bg-white text-slate-900 font-black text-xs uppercase tracking-widest rounded-full hover:bg-blue-600 hover:text-white transition-all">
                Our CSR Report
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
