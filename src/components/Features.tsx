import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Sparkles, Clock, Check, Award, HeartPulse, HeartHandshake } from 'lucide-react';

export default function Features() {
  const benefits = [
    {
      id: 1,
      title: 'Опытные специалисты высокой квалификации',
      desc: 'Наши доктора — это сертифицированные специалисты высшей и первой категорий с клиническим стажем до 18 лет. Они постоянно проходят обучение и владеют передовыми методами диагностики и лечения.',
      icon: Award,
      color: 'bg-emerald-500',
      badge: 'Высшая категория'
    },
    {
      id: 2,
      title: 'Оборудование экспертного класса',
      desc: 'Мы проводим исследования на современных цифровых УЗИ сканерах и функциональных компьютерных кардиостанциях Холтер/СМАД последнего поколения. Это гарантирует максимальную достоверность результатов.',
      icon: HeartPulse,
      color: 'bg-teal-500',
      badge: '100% точность'
    },
    {
      id: 3,
      title: 'Комфортный прием и доступные цены',
      desc: 'Забудьте о душных больничных коридорах и утомительных очередях. У нас строгий прием по предварительной записи в уютном центре, доброжелательный персонал и абсолютно прозрачные, демократичные цены.',
      icon: Clock,
      color: 'bg-indigo-500',
      badge: '0% очередей'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-brand-slate-light" id="about">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-teal text-xs font-extrabold uppercase tracking-[0.2em] px-3 py-1 bg-brand-teal/10 rounded-full">
            Наши преимущества
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-slate-900 mt-3 leading-tight">
            Почему пациенты доверяют «Жаз Медикал»?
          </h2>
          <p className="text-sm md:text-base text-slate-500 mt-4 leading-relaxed">
            Мы объединили лучшие медицинские стандарты, заботливое отношение к пациенту и доступность, чтобы вы могли уверенно заботиться о самом ценном — здоровье.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => {
            const IconComp = benefit.icon;
            return (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 hover:border-brand-teal/10 shadow-sm hover:shadow-xl transition-all relative flex flex-col justify-between overflow-hidden"
              >
                {/* Visual Accent bubble */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-teal/5 rounded-bl-full -z-10"></div>

                <div>
                  {/* Top Badge */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-brand-teal/10 text-brand-teal flex items-center justify-center">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                      {benefit.badge}
                    </span>
                  </div>

                  {/* Benefit Title */}
                  <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-4 flex items-start gap-2 leading-snug">
                    <span className="p-1 rounded-full bg-emerald-100 text-emerald-600 mt-1 shrink-0">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span>{benefit.title}</span>
                  </h3>

                  {/* Benefit Description */}
                  <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-normal">
                    {benefit.desc}
                  </p>
                </div>

                {/* Micro-Interaction Highlight */}
                <div className="mt-6 pt-4 border-t border-slate-50 flex items-center gap-1.5 text-xs font-bold text-brand-teal">
                  <HeartHandshake size={14} />
                  <span>Ваша безопасность — наш приоритет</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Fast Interactive Metrics Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-8 md:p-12 mt-16 shadow-xl border border-slate-800"
          id="about-metrics-strip"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
            
            <div className="pt-4 md:pt-0">
              <div className="font-display text-3xl md:text-4xl font-extrabold text-brand-teal">0 мин</div>
              <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Ожидания в очереди</div>
            </div>

            <div className="pt-4 md:pt-0">
              <div className="font-display text-3xl md:text-4xl font-extrabold text-brand-teal">100%</div>
              <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Конфиденциальность</div>
            </div>

            <div className="pt-4 md:pt-0">
              <div className="font-display text-3xl md:text-4xl font-extrabold text-brand-teal">99.8%</div>
              <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Достоверность УЗИ</div>
            </div>

            <div className="pt-4 md:pt-0">
              <div className="font-display text-3xl md:text-4xl font-extrabold text-brand-teal">4.9 / 5</div>
              <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Оценка пациентов</div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
