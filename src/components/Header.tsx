import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageSquareCode, Menu, X, HeartPulse, Clock } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Услуги', href: '#services' },
    { name: 'О нас', href: '#about' },
    { name: 'Врачи', href: '#doctors' },
    { name: 'Прейскурант', href: '#pricing' },
    { name: 'Контакты', href: '#contacts' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Top micro-bar for emergency/hours */}
      <div className="bg-brand-teal text-white py-1.5 px-4 text-xs font-medium tracking-wide">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1 sm:gap-4">
          <div className="flex items-center gap-1.5">
            <Clock size={13} />
            <span>Режим работы: Пн-Пт 08:00 – 17:00, Сб 08:00 – 13:00 | <span className="font-extrabold text-amber-300">УЗИ до 19:00!</span></span>
          </div>
          <div className="flex items-center gap-3">
            <span>Адрес: Токтогула / Уметалиева (напротив 68-й школы)</span>
            <span className="hidden sm:inline">|</span>
            <a href="tel:+996700454018" className="hover:underline font-semibold flex items-center gap-1">
              <Phone size={11} /> +996 (700) 454-018
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-slate-100'
            : 'bg-white py-4 border-b border-slate-100'
        }`}
        id="app-header"
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="p-1 transition-all flex items-center justify-center shrink-0">
              <svg viewBox="0 0 200 200" className="w-10 h-10 select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Right Parent Head */}
                <circle cx="120" cy="52" r="10" fill="#df1f26" />
                {/* Left Parent Head */}
                <circle cx="72" cy="68" r="8" fill="#df1f26" />
                {/* Child Head */}
                <circle cx="100" cy="112" r="6" fill="#df1f26" />
                
                {/* Left Lobe */}
                <path d="M 72 82 C 52 82 38 100 38 124 C 38 152 70 168 100 176" 
                      stroke="#df1f26" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                {/* Child Cradling Body */}
                <path d="M 84 146 C 82 132 90 122 100 124 C 108 126 108 136 92 152" 
                      stroke="#df1f26" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                      
                {/* Right Lobe */}
                <path d="M 120 66 C 148 66 162 86 162 114 C 162 144 130 168 100 176" 
                      stroke="#df1f26" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg md:text-xl tracking-tight leading-none flex items-baseline select-none">
                <span className="text-[#00a2c7]">Жаз</span>
                <span className="text-[#00688f] ml-1">Медикал</span>
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400 mt-0.5">
                медицинский центр
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="text-sm font-medium text-slate-600 hover:text-brand-teal transition-colors relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-teal transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="tel:+996700454018"
              className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-brand-teal border border-slate-200 hover:border-brand-teal/30 rounded-xl transition-all flex items-center gap-2 bg-slate-50 hover:bg-brand-teal-light"
              id="header-btn-call"
            >
              <Phone size={14} className="text-brand-teal" />
              <span>Позвонить</span>
            </a>
            <a
              href="https://wa.me/996700454018"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-all flex items-center gap-2 shadow-sm shadow-teal-100"
              id="header-btn-whatsapp"
            >
              <MessageSquareCode size={14} />
              <span>WhatsApp Запись</span>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-brand-teal hover:bg-slate-50 rounded-xl transition-all"
            aria-label="Toggle menu"
            id="header-btn-mobile-menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[112px] sm:top-[116px] left-0 w-full bg-white z-40 border-b border-slate-200 shadow-xl lg:hidden max-h-[calc(100vh-120px)] overflow-y-auto"
            id="mobile-navigation-dropdown"
          >
            <div className="p-5 flex flex-col gap-5">
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className="text-base font-semibold text-slate-800 hover:text-brand-teal hover:bg-brand-teal-light p-2.5 rounded-xl transition-all"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>

              <div className="border-t border-slate-100 pt-5 flex flex-col gap-3">
                <a
                  href="tel:+996700454018"
                  className="w-full py-3 px-4 text-center font-bold text-slate-700 border border-slate-200 rounded-xl bg-slate-50 hover:bg-brand-teal-light flex items-center justify-center gap-2 transition-all text-sm"
                >
                  <Phone size={16} className="text-brand-teal" />
                  <span>Позвонить: +996 (700) 454-018</span>
                </a>
                <a
                  href="https://wa.me/996700454018"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 text-center font-bold text-white bg-teal-600 hover:bg-teal-700 rounded-xl flex items-center justify-center gap-2 shadow-md transition-all text-sm"
                >
                  <MessageSquareCode size={16} />
                  <span>Запись через WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
