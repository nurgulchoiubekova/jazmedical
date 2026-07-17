import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Phone, Activity, Award, ShieldCheck, Heart, UserCheck } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  const handleScrollToServices = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.querySelector('#services');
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
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-brand-teal-light/20 to-slate-50 py-12 md:py-20 lg:py-24" id="home">
      {/* Abstract medical graphic backgrounds in CSS */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-teal/5 rounded-full blur-3xl -z-10 -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-teal/5 rounded-full blur-3xl -z-10 -ml-20 -mb-20"></div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Context Content */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left">
            
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-teal/10 text-brand-teal text-xs font-semibold self-center lg:self-start border border-brand-teal/20"
            >
              <ShieldCheck size={14} className="animate-pulse" />
              <span>Лицензированный медицинский центр в г. Бишкек</span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight tracking-tight"
            >
              Медицинский центр <br />
              <span className="relative inline-block select-none py-1">
                <span className="text-[#00a2c7] drop-shadow-sm">Жаз</span>
                <span className="text-[#00688f] ml-2 drop-shadow-sm">Медикал</span>
              </span> <br />
              <span className="text-slate-700 block text-2xl md:text-3xl lg:text-4xl font-bold mt-2">в г. Бишкек</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base md:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed"
            >
              Профессиональная забота о вашем здоровье. Квалифицированные врачи высшей категории, современное диагностическое оборудование экспертного класса и индивидуальный бережный подход.
            </motion.p>

            {/* Live indicator block */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 max-w-md mx-auto lg:mx-0 flex items-center gap-3.5"
            >
              <span className="relative flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
              </span>
              <div className="text-left text-xs sm:text-sm text-emerald-800 font-medium">
                <span className="font-bold">Ведется запись пациентов:</span> Свободные места на сегодня доступны! Прием по записи без очередей.
              </div>
            </motion.div>

            {/* Main CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-2"
            >
              {/* Pulsing CTA Primary Book Button */}
              <button
                onClick={onBookClick}
                className="w-full sm:w-auto px-8 py-4 text-base font-bold text-white bg-brand-red hover:bg-brand-red-hover rounded-xl shadow-lg shadow-brand-red/30 hover:shadow-brand-red/40 transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 animate-cta-pulse"
                id="hero-btn-book"
              >
                Записаться на прием
              </button>

              {/* Secondary Services Button */}
              <button
                onClick={handleScrollToServices}
                className="w-full sm:w-auto px-8 py-4 text-base font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                id="hero-btn-services"
              >
                <span>Наши направления</span>
                <Activity size={18} className="text-brand-teal" />
              </button>
            </motion.div>

            {/* Core Badges on Mobile/Desktop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-3 md:gap-4 mt-6 pt-6 border-t border-slate-200/60 text-left"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                <div className="p-1.5 rounded-lg bg-brand-teal/10 text-brand-teal shrink-0">
                  <Award size={16} />
                </div>
                <div>
                  <div className="text-sm md:text-base font-extrabold text-slate-900 leading-tight">18+ лет</div>
                  <div className="text-[10px] md:text-xs text-slate-500">Врачебный стаж</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                <div className="p-1.5 rounded-lg bg-brand-teal/10 text-brand-teal shrink-0">
                  <UserCheck size={16} />
                </div>
                <div>
                  <div className="text-sm md:text-base font-extrabold text-slate-900 leading-tight">Высшая</div>
                  <div className="text-[10px] md:text-xs text-slate-500">Категория врачей</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                <div className="p-1.5 rounded-lg bg-brand-teal/10 text-brand-teal shrink-0">
                  <Heart size={16} />
                </div>
                <div>
                  <div className="text-sm md:text-base font-extrabold text-slate-900 leading-tight">10 000+</div>
                  <div className="text-[10px] md:text-xs text-slate-500">Пациентов доверились</div>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Visual Showcase */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Elegant Background Grid Box */}
            <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10 rounded-3xl"></div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-sm sm:max-w-md p-6 sm:p-8 bg-white/75 backdrop-blur-xl border border-slate-100 rounded-3xl shadow-xl hover:shadow-2xl transition-all"
            >
              {/* Abstract Heart Rate Visualization */}
              <div className="absolute -top-3 -right-3 bg-brand-teal text-white p-3 rounded-2xl shadow-lg flex items-center justify-center animate-bounce">
                <Activity size={24} />
              </div>

              {/* Title inside visual card */}
              <div className="mb-6">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal">Диагностика экспертного класса</span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">Жаз Медикал Бишкек</h3>
              </div>

              {/* Beautiful interactive schedule display */}
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-brand-teal-light/50 border border-brand-teal/10 hover:border-brand-teal/20 transition-all">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-semibold text-slate-500 uppercase">УЗИ & ЭХОКГ</span>
                    <span className="text-xs font-bold text-brand-teal bg-brand-teal/10 px-2 py-0.5 rounded-full">Аппарат экспертного класса</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-800">Высокоточная диагностика сердца, сосудов, щитовидной железы, органов брюшной полости.</p>
                </div>

                <div className="p-4 rounded-2xl bg-rose-50/50 border border-brand-red/10 hover:border-brand-red/20 transition-all">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-semibold text-slate-500 uppercase">Кардиология</span>
                    <span className="text-xs font-bold text-brand-red bg-rose-100 px-2 py-0.5 rounded-full">Холтер & СМАД</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-800">Суточное мониторирование ритма сердца и АД для своевременного подбора терапии.</p>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50/40 border border-amber-500/10 hover:border-amber-500/20 transition-all">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-semibold text-slate-500 uppercase">Терапевт & Гастроэнтеролог</span>
                    <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">Лечение ЖКТ</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-800">Лечение гастритов, язв, рефлюкса и системное ведение здоровья.</p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-500/10 hover:border-emerald-500/20 transition-all">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-semibold text-emerald-600 uppercase">Кабинет УЗИ до 19:00</span>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full animate-pulse">Удобно</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-800">Для вашего удобства кабинет УЗИ работает до 19:00ч! Запись по тел: 0 700 45 40 18</p>
                </div>
              </div>

              {/* Mini CTA Footer inside Card */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-xs font-bold text-slate-600">Клиника работает</span>
                </div>
                <a href="tel:+996700454018" className="text-xs font-bold text-brand-teal hover:underline flex items-center gap-1">
                  Срочная консультация →
                </a>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
