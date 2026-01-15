
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NavItem } from '../types';

const LogoIcon: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 5L89 27.5V72.5L50 95L11 72.5V27.5L50 5Z" stroke="#334155" strokeWidth="6" strokeLinejoin="round" />
    <rect x="25" y="60" width="8" height="15" fill="#3b82f6" />
    <rect x="42" y="50" width="8" height="25" fill="#3b82f6" />
    <rect x="59" y="40" width="8" height="35" fill="#3b82f6" />
    <path d="M10 55L50 35L90 15" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
    <path d="M85 15H90V20" stroke="#334155" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Insights', path: '/insights' },
  { label: 'Contact', path: '/contact' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-4' : 'bg-white py-6 border-b border-slate-50'}`}>
      <nav className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-3 group">
          <LogoIcon className="w-10 h-10 transform group-hover:scale-110 transition-transform duration-300" />
          <div className="flex flex-col leading-none">
            <span className="text-xl font-black tracking-tighter text-slate-900">HARVEST</span>
            <span className="text-blue-600 text-[10px] font-black tracking-[0.3em] mt-0.5">FINANCE</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-xs font-black uppercase tracking-widest transition-all hover:text-blue-600 ${location.pathname === item.path ? 'text-blue-600' : 'text-slate-500'}`}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/contact" className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg hover:shadow-blue-200 transition-all transform hover:-translate-y-1">
            Consult Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-800" onClick={() => setIsOpen(!isOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path></svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 py-6 shadow-2xl">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`block px-8 py-4 text-sm font-black uppercase tracking-wider ${location.pathname === item.path ? 'text-blue-600 bg-blue-50/50' : 'text-slate-600 hover:bg-slate-50'}`}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-5">
            <div className="flex items-center space-x-3 mb-8">
              <LogoIcon className="w-10 h-10" />
              <div className="flex flex-col leading-none">
                <span className="text-xl font-black tracking-tighter text-white">HARVEST</span>
                <span className="text-blue-500 text-[10px] font-black tracking-[0.3em] mt-0.5">FINANCE</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed mb-8 max-w-sm text-lg">
              Cultivating legacy through precision wealth management and institutional-grade financial intelligence.
            </p>
            <div className="flex space-x-4">
              {['FB', 'TW', 'LI', 'IG'].map(social => (
                <a key={social} href="#" className="w-10 h-10 border border-slate-800 rounded-full flex items-center justify-center text-[10px] font-black hover:bg-blue-600 transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
          <div className="md:col-span-3">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-blue-500 mb-8">Company</h4>
            <ul className="space-y-4 text-slate-400 font-bold text-xs">
              <li><Link to="/about" className="hover:text-white transition-colors">ABOUT US</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">OUR SERVICES</Link></li>
              <li><Link to="/insights" className="hover:text-white transition-colors">INSIGHTS</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">CONTACT</Link></li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-blue-500 mb-8">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-6">Receive exclusive market insights directly to your inbox.</p>
            <div className="flex bg-slate-900 rounded-2xl p-2 border border-slate-800">
              <input type="email" placeholder="ENTER EMAIL" className="bg-transparent border-none px-4 py-3 w-full focus:ring-0 text-xs font-bold outline-none" />
              <button className="bg-blue-600 px-8 py-3 rounded-xl hover:bg-blue-700 transition-colors text-[10px] font-black">JOIN</button>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-900 pt-10 text-center text-slate-500 text-[10px] font-black tracking-widest uppercase">
          <p>© {new Date().getFullYear()} HARVEST FINANCE GROUP LLC. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};
