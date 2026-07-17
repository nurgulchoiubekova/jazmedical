import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ClipboardList, Activity, Monitor, HeartPulse, CheckCircle2, ArrowRight, X, Sparkles, Radio, Baby, Syringe } from 'lucide-react';
import { SERVICES } from '../data';
import { ServiceInfo } from '../types';

interface ServicesProps {
  onSelectServiceForBooking: (serviceId: string) => void;
}

export default function Services({ onSelectServiceForBooking }: ServicesProps) {
  const [activeService, setActiveService] = useState<ServiceInfo | null>(null);

  // Map string icon names to Lucide Icon components
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Heart':
        return <Heart className="w-6 h-6" />;
      case 'ClipboardList':
        return <ClipboardList className="w-6 h-6" />;
      case 'Activity':
        return <Activity className="w-6 h-6" />;
      case 'Monitor':
        return <Monitor className="w-6 h-6" />;
      case 'HeartPulse':
        return <HeartPulse className="w-6 h-6" />;
      case 'Radio':
        return <Radio className="w-6 h-6" />;
      case 'Baby':
        return <Baby className="w-6 h-6" />;
      case 'Syringe':
        return <Syringe className="w-6 h-6" />;
      default:
        return <Activity className="w-6 h-6" />;
    }
  };

  return (
    <section className="py-16 md:py-24 bg-brand-slate-light" id="services">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-teal text-xs font-extrabold uppercase tracking-[0.2em] px-3 py-1 bg-brand-teal/10 rounded-full">
            Наши направления
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-slate-900 mt-3 leading-tight">
            Специализированная медицинская помощь
          </h2>
          <p className="text-sm md:text-base text-slate-500 mt-4 leading-relaxed">
            Мы сосредоточены на ключевых терапевтических и диагностических направлениях, чтобы обеспечить глубокую экспертизу и наилучшие результаты лечения.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 hover:border-brand-teal/20 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col justify-between"
              id={`service-card-${service.id}`}
            >
              <div>
                {/* Icon Wrapper */}
                <div className="w-12 h-12 rounded-2xl bg-brand-teal/10 text-brand-teal flex items-center justify-center mb-6 group-hover:bg-brand-teal group-hover:text-white transition-all duration-300">
                  {getIcon(service.icon)}
                </div>

                {/* Service Title */}
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-teal transition-colors">
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className="text-sm text-slate-600 line-clamp-3 mb-6 leading-relaxed">
                  {service.shortDesc}
                </p>
              </div>

              {/* Card Footer Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-50 mt-auto">
                <button
                  onClick={() => setActiveService(service)}
                  className="text-xs font-bold text-slate-500 hover:text-brand-teal flex items-center gap-1.5 transition-colors cursor-pointer"
                  id={`btn-service-detail-${service.id}`}
                >
                  <span>Подробнее</span>
                  <ArrowRight size={14} />
                </button>

                <button
                  onClick={() => onSelectServiceForBooking(service.id)}
                  className="px-4 py-2 text-xs font-bold text-brand-teal bg-brand-teal/10 hover:bg-brand-teal hover:text-white rounded-xl transition-all cursor-pointer"
                  id={`btn-service-book-${service.id}`}
                >
                  Записаться
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed Modal/Overlay for Service Description */}
        <AnimatePresence>
          {activeService && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-100"
                id="service-details-modal"
              >
                {/* Header Image/Background Accent */}
                <div className="bg-gradient-to-r from-brand-teal to-brand-teal-dark p-6 text-white relative">
                  <button
                    onClick={() => setActiveService(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
                    id="modal-close-btn"
                  >
                    <X size={18} />
                  </button>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="p-3 bg-white/10 rounded-2xl">
                      {getIcon(activeService.icon)}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal-100">Медицинское направление</span>
                      <h3 className="text-2xl font-bold font-display">{activeService.title}</h3>
                    </div>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 md:p-8 space-y-6">
                  {/* Detailed Description */}
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">О направлении</h4>
                    <p className="text-sm md:text-base text-slate-700 leading-relaxed font-normal">
                      {activeService.fullDesc}
                    </p>
                  </div>

                  {/* Grid of Symptoms and Procedures */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Symptoms */}
                    <div className="p-4 rounded-2xl bg-rose-50/50 border border-brand-red/5">
                      <h4 className="text-sm font-bold text-rose-900 mb-3 flex items-center gap-1.5">
                        <Sparkles size={16} className="text-brand-red" />
                        Симптомы для обращения
                      </h4>
                      <ul className="space-y-2">
                        {activeService.symptoms.map((symptom, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-slate-700 leading-snug">
                            <span className="text-brand-red mt-0.5 shrink-0">•</span>
                            <span>{symptom}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Procedures */}
                    <div className="p-4 rounded-2xl bg-brand-teal-light border border-brand-teal/5">
                      <h4 className="text-sm font-bold text-brand-teal-dark mb-3 flex items-center gap-1.5">
                        <CheckCircle2 size={16} className="text-brand-teal" />
                        Процедуры и исследования
                      </h4>
                      <ul className="space-y-2">
                        {activeService.procedures.map((proc, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-slate-700 leading-snug">
                            <span className="text-brand-teal mt-0.5 shrink-0">✓</span>
                            <span>{proc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-left">
                      <div className="text-xs text-slate-400">
                        {activeService.id === 'ultrasound' || activeService.id === 'uzdg' || activeService.id === 'gynecology'
                          ? 'Стоимость исследований от'
                          : activeService.id === 'procedural'
                          ? 'Процедуры и манипуляции'
                          : 'Стоимость консультации'}
                      </div>
                      <div className="text-xl font-extrabold text-slate-900">
                        {activeService.id === 'ultrasound'
                          ? 'от 300 сом'
                          : activeService.id === 'uzdg'
                          ? 'от 800 сом'
                          : activeService.id === 'gynecology'
                          ? 'от 600 сом'
                          : activeService.id === 'procedural'
                          ? 'по назначению врача'
                          : '1200 сом'}
                      </div>
                    </div>

                    <div className="flex gap-3 w-full sm:w-auto">
                      <button
                        onClick={() => setActiveService(null)}
                        className="flex-1 sm:flex-none px-5 py-3 text-sm font-bold text-slate-600 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
                      >
                        Назад
                      </button>
                      <button
                        onClick={() => {
                          onSelectServiceForBooking(activeService.id);
                          setActiveService(null);
                        }}
                        className="flex-1 sm:flex-none px-6 py-3 text-sm font-bold text-white bg-brand-red hover:bg-brand-red-hover rounded-xl shadow-lg shadow-brand-red/10 transition-colors cursor-pointer"
                        id="modal-book-trigger"
                      >
                        Записаться к врачу
                      </button>
                    </div>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
