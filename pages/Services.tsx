
import React from 'react';

const serviceList = [
  {
    title: 'Asset Management',
    desc: 'Disciplined, research-driven approaches to building portfolios that stand the test of time.',
    icon: '📊'
  },
  {
    title: 'Tax Optimization',
    desc: 'Strategic tax planning to minimize liabilities and maximize your net returns.',
    icon: '🧾'
  },
  {
    title: 'Estate Planning',
    desc: 'Protecting your legacy and ensuring a smooth transition of wealth to future generations.',
    icon: '📜'
  },
  {
    title: 'Corporate Finance',
    desc: 'Empowering businesses with capital solutions, M&A advisory, and growth funding.',
    icon: '🏢'
  },
  {
    title: 'Risk Management',
    desc: 'Identifying and mitigating potential financial threats to your stability and peace of mind.',
    icon: '🛡️'
  },
  {
    title: 'Private Equity',
    desc: 'Access to exclusive, high-growth alternative investment opportunities.',
    icon: '💎'
  }
];

const Services: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-blue-600 font-black text-xs tracking-[0.4em] uppercase mb-4 block">Our Expertise</span>
          <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tighter">Precision <span className="text-blue-600 italic serif font-normal">Expertise.</span></h1>
          <p className="text-xl text-slate-500 font-medium">Tailored financial frameworks designed for individuals, families, and institutions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {serviceList.map((service, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[40px] shadow-sm hover:shadow-2xl transition-all duration-500 group border border-slate-100">
              <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-black mb-4 text-slate-900 tracking-tight">{service.title}</h3>
              <p className="text-slate-500 leading-relaxed mb-8 font-medium">{service.desc}</p>
              <button className="px-6 py-2 border border-slate-200 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
                Learn More
              </button>
            </div>
          ))}
        </div>

        {/* Deep Dive Section */}
        <div className="mt-32 bg-white rounded-[60px] p-8 md:p-20 shadow-xl overflow-hidden relative border border-slate-50">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-8 leading-none tracking-tighter">A Multi-Season <br /><span className="text-blue-600 italic serif font-normal">Philosophy.</span></h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-black">✓</div>
                  <p className="text-slate-600 font-bold">Sustainable growth through fundamental market analysis.</p>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-black">✓</div>
                  <p className="text-slate-600 font-bold">Risk mitigation protocols built into every transaction.</p>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-black">✓</div>
                  <p className="text-slate-600 font-bold">Transparency and ethics as the cornerstone of our operations.</p>
                </div>
              </div>
              <button className="mt-12 px-10 py-4 bg-slate-900 text-white font-black text-xs uppercase tracking-widest rounded-full hover:bg-blue-600 transition-all shadow-xl">
                Read Our Full Process
              </button>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1454165833767-0220e19bb436?auto=format&fit=crop&q=80&w=800" alt="Process" className="rounded-3xl shadow-2xl relative z-10" />
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-blue-600 rounded-3xl -z-0"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
