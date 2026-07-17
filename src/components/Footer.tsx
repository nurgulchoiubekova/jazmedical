import React from 'react';
import { MapPin, Phone, Clock, MessageSquareCode, HeartPulse, ChevronUp, Navigation, Star } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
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
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8" id="contacts">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Main Footer Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-slate-800">
          
          {/* Column 1: Branding & Intro */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#" onClick={(e) => { e.preventDefault(); handleScrollToTop(); }} className="flex items-center gap-2 group self-start">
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
                <span className="font-display font-bold text-xl tracking-tight leading-none flex items-baseline select-none">
                  <span className="text-[#00a2c7]">Жаз</span>
                  <span className="text-white ml-1">Медикал</span>
                </span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#00a2c7] mt-0.5">
                  медицинский центр
                </span>
              </div>
            </a>

            <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-normal">
              Современная клиника в центре Бишкека. Мы объединяем высокоточную функциональную диагностику (УЗИ, ЭКГ, Холтер, СМАД) и консультации опытных специалистов высшей категории для сохранения вашего здоровья.
            </p>

            {/* Micro rating */}
            <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-800/50 border border-slate-800 text-xs w-fit">
              <div className="flex text-amber-400">
                <Star size={12} fill="currentColor" />
                <Star size={12} fill="currentColor" />
                <Star size={12} fill="currentColor" />
                <Star size={12} fill="currentColor" />
                <Star size={12} fill="currentColor" />
              </div>
              <span className="text-white font-bold">4.9/5</span>
              <span className="text-slate-400">на основе отзывов</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Навигация</h4>
            <ul className="space-y-2.5 text-xs md:text-sm">
              <li>
                <a href="#services" onClick={(e) => handleScrollToSection(e, '#services')} className="hover:text-brand-teal transition-colors">
                  Направления
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleScrollToSection(e, '#about')} className="hover:text-brand-teal transition-colors">
                  Преимущества
                </a>
              </li>
              <li>
                <a href="#doctors" onClick={(e) => handleScrollToSection(e, '#doctors')} className="hover:text-brand-teal transition-colors">
                  Наши Врачи
                </a>
              </li>
              <li>
                <a href="#pricing" onClick={(e) => handleScrollToSection(e, '#pricing')} className="hover:text-brand-teal transition-colors">
                  Прейскурант цен
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact details explicitly requested */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Контакты</h4>
            <ul className="space-y-4 text-xs md:text-sm">
              
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-teal shrink-0 mt-0.5" />
                <div>
                  <span className="text-white block font-semibold text-xs uppercase text-slate-400">Адрес центра</span>
                  <p className="mt-1 leading-normal text-white font-medium">г. Бишкек, ул. Токтогула / Уметалиева</p>
                  <span className="text-[10px] text-slate-400 block mt-0.5">(напротив Школы-гимназии №68)</span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Clock size={18} className="text-brand-teal shrink-0 mt-0.5" />
                <div>
                  <span className="text-white block font-semibold text-xs uppercase text-slate-400">Режим работы</span>
                  <p className="mt-1">Пн – Пт: 08:00 – 17:00</p>
                  <p className="text-slate-300">Суббота: 08:00 – 13:00</p>
                  <p className="text-slate-500 mt-0.5">Воскресенье: выходной</p>
                  <p className="text-teal-400 text-xs font-bold mt-1">Кабинет УЗИ: Пн–Сб до 19:00ч!</p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Phone size={18} className="text-brand-teal shrink-0 mt-0.5" />
                <div>
                  <span className="text-white block font-semibold text-xs uppercase text-slate-400">Регистратура</span>
                  <a href="tel:+996700454018" className="hover:text-white hover:underline block font-bold text-white mt-1">
                    +996 (700) 454-018
                  </a>
                </div>
              </li>

            </ul>
          </div>

          {/* Column 4: Bishkek Google Map */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Карта проезда</h4>
            <div className="relative rounded-2xl bg-slate-950 border border-slate-800 p-1.5 overflow-hidden shadow-inner h-48">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1462.1337424699564!2d74.5802!3d42.8719!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x389ec81600000001%3A0x86134b29f9e71ec!2z0KjQutC-0LvQsC3Qs9C40LzQvdCw0LfQuNGPINC90L7QvNC10YAgNjg!5e0!3m2!1sru!2skg!4v1710000000000!5m2!1sru!2skg"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full rounded-xl"
                title="Google Map Jaz Medical"
              ></iframe>
            </div>
            
            {/* WhatsApp CTA Action */}
            <a
              href="https://wa.me/996700454018"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 font-bold text-xs text-white bg-teal-600 hover:bg-teal-700 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all"
              id="footer-btn-whatsapp"
            >
              <MessageSquareCode size={16} />
              <span>Написать на WhatsApp</span>
            </a>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-medium">
          <div>
            © {new Date().getFullYear()} ОсОО «Жаз Медикал». Все права защищены. Лицензия МЗ КР №4510.
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#services" onClick={(e) => handleScrollToSection(e, '#services')} className="hover:text-slate-300">Услуги</a>
            <a href="#doctors" onClick={(e) => handleScrollToSection(e, '#doctors')} className="hover:text-slate-300">Врачи</a>
            <a href="#pricing" onClick={(e) => handleScrollToSection(e, '#pricing')} className="hover:text-slate-300">Цены</a>
            
            <button
              onClick={handleScrollToTop}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
              title="Наверх"
            >
              <ChevronUp size={16} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
