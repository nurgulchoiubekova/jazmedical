import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShieldCheck, GraduationCap, ChevronRight, Stethoscope, Award, CalendarClock, HeartHandshake } from 'lucide-react';
import { DOCTORS } from '../data';
import { Doctor } from '../types';

interface DoctorsProps {
  onSelectDoctorForBooking: (doctorId: string) => void;
}

// Custom Bespoke SVG Avatars to guarantee beautiful medical styling without broken external image links
const DoctorAvatar = ({ seed, className }: { seed: string; className?: string }) => {
  if (seed === 'dr-ryskulova') {
    // Sairagul Toktobekovna Ryskulova (blonde/brown hair, glasses, white coat over violet shirt)
    return (
      <svg viewBox="0 0 200 200" className={`w-full h-full ${className}`} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g-ryskulova" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        </defs>
        <rect width="200" height="200" rx="40" fill="url(#g-ryskulova)" />
        {/* Face */}
        <circle cx="100" cy="95" r="35" fill="#ffd8a8" />
        {/* Hair - Short, elegant caramel/light-brown volume hairstyle */}
        <path d="M60 90 C58 45, 142 45, 140 90 C140 102, 134 112, 134 112 C124 74, 76 74, 66 112" fill="#d97706" />
        <path d="M65 95 C65 52, 135 52, 135 95" fill="#b45309" />
        {/* Eyes */}
        <circle cx="90" cy="95" r="3" fill="#1e293b" />
        <circle cx="110" cy="95" r="3" fill="#1e293b" />
        {/* Eyeglasses - neat oval dark brown/gold frames */}
        <rect x="79" y="89" width="20" height="12" rx="4" fill="none" stroke="#78350f" strokeWidth="2" />
        <rect x="101" y="89" width="20" height="12" rx="4" fill="none" stroke="#78350f" strokeWidth="2" />
        <line x1="99" y1="95" x2="101" y2="95" stroke="#78350f" strokeWidth="2" />
        {/* Smile */}
        <path d="M94 109 Q100 114 106 109" fill="none" stroke="#be185d" strokeWidth="2.5" strokeLinecap="round" />
        {/* Blush */}
        <circle cx="82" cy="102" r="4" fill="#fda4af" opacity="0.6" />
        <circle cx="118" cy="102" r="4" fill="#fda4af" opacity="0.6" />
        {/* Doctor coat */}
        <path d="M60 150 C60 130, 70 125, 100 125 C130 125, 140 130, 140 150 L150 200 L50 200 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        {/* Purple shirt underneath */}
        <path d="M90 125 L110 125 L100 144 Z" fill="#7c3aed" />
        {/* Lapels */}
        <path d="M78 125 L100 155 L100 200 L55 200" fill="none" stroke="#94a3b8" strokeWidth="2" />
        <path d="M122 125 L100 155 L100 200 L145 200" fill="none" stroke="#94a3b8" strokeWidth="2" />
        {/* Stethoscope */}
        <path d="M84 125 C84 155, 116 155, 116 125" fill="none" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
        <circle cx="100" cy="166" r="7" fill="#0d9488" stroke="#ffffff" strokeWidth="1.5" />
      </svg>
    );
  } else if (seed === 'dr-nurmamatova') {
    // Nuria Kuttugalievna Nurmamatova (long black hair, blue scrub with cute print/shapes)
    return (
      <svg viewBox="0 0 200 200" className={`w-full h-full ${className}`} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g-nurmamatova" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
        </defs>
        <rect width="200" height="200" rx="40" fill="url(#g-nurmamatova)" />
        {/* Face */}
        <circle cx="100" cy="95" r="35" fill="#fdd1b5" />
        {/* Hair - Long elegant black hair framing shoulders */}
        <path d="M60 82 C60 40, 140 40, 140 82 C140 115, 135 140, 135 140 C125 75, 75 75, 65 140" fill="#1e293b" />
        <path d="M65 92 C65 50, 135 50, 135 92" fill="#0f172a" />
        {/* Eyes */}
        <circle cx="90" cy="95" r="3.5" fill="#0f172a" />
        <circle cx="110" cy="95" r="3.5" fill="#0f172a" />
        {/* Smile */}
        <path d="M93 108 Q100 114 107 108" fill="none" stroke="#db2777" strokeWidth="2.5" strokeLinecap="round" />
        {/* Blush */}
        <circle cx="83" cy="102" r="4" fill="#fbcfe8" opacity="0.7" />
        <circle cx="117" cy="102" r="4" fill="#fbcfe8" opacity="0.7" />
        {/* Blue scrub with pattern */}
        <path d="M60 150 C60 130, 70 125, 100 125 C130 125, 140 130, 140 150 L150 200 L50 200 Z" fill="#0284c7" stroke="#025a87" strokeWidth="1" />
        <path d="M86 125 L114 125 L100 142 Z" fill="#0369a1" />
        {/* White/light blue fish/dolphin-like print patterns on scrub */}
        <path d="M68 155 Q73 152 70 160 Q65 158 68 155" fill="#bae6fd" opacity="0.8" />
        <path d="M125 158 Q130 155 127 163 Q122 161 125 158" fill="#bae6fd" opacity="0.8" />
        <path d="M82 175 Q87 172 84 180 Q79 178 82 175" fill="#bae6fd" opacity="0.8" />
        <path d="M115 178 Q120 175 117 183 Q112 181 115 178" fill="#bae6fd" opacity="0.8" />
        <path d="M98 162 Q103 159 100 167 Q95 165 98 162" fill="#bae6fd" opacity="0.8" />
      </svg>
    );
  } else if (seed === 'dr-raimkulov') {
    // Nursultan Nurridinovich Raimkulov (male, beard/goatee, dark maroon scrub)
    return (
      <svg viewBox="0 0 200 200" className={`w-full h-full ${className}`} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g-raimkulov" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ccfbf1" />
            <stop offset="100%" stopColor="#99f6e4" />
          </linearGradient>
        </defs>
        <rect width="200" height="200" rx="40" fill="url(#g-raimkulov)" />
        {/* Face */}
        <circle cx="100" cy="95" r="35" fill="#fed7aa" />
        {/* Hair - short black cropped hair */}
        <path d="M65 82 C65 48, 135 48, 135 82 L138 72 L128 62 L100 58 L72 62 Z" fill="#1e293b" />
        {/* Eyes */}
        <circle cx="90" cy="95" r="3.5" fill="#0f172a" />
        <circle cx="110" cy="95" r="3.5" fill="#0f172a" />
        {/* Beard and Mustache */}
        <path d="M83 115 Q100 125 117 115 Q120 102 118 96 L112 100 Q100 104 88 100 L82 96 Q80 102 83 115" fill="#334155" />
        <path d="M88 100 Q100 95 112 100 Q100 104 88 100" fill="#1e293b" /> {/* Mustache */}
        {/* Smile */}
        <path d="M94 108 Q100 113 106 108" fill="none" stroke="#f43f5e" strokeWidth="2" strokeLinecap="round" />
        {/* Dark maroon/burgundy scrub */}
        <path d="M60 150 C60 130, 70 125, 100 125 C130 125, 140 130, 140 150 L150 200 L50 200 Z" fill="#5c0632" stroke="#4c0528" strokeWidth="1" />
        <path d="M85 125 L115 125 L100 145 Z" fill="#4c0528" />
        {/* Under-shirt visible at neck */}
        <path d="M91 125 L109 125 L100 135 Z" fill="#991b1b" />
      </svg>
    );
  } else {
    // Begimai Talantbekovna Bektemirova (dark hair tied back, violet/purple scrub)
    return (
      <svg viewBox="0 0 200 200" className={`w-full h-full ${className}`} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g-bektemirova" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5f3ff" />
            <stop offset="100%" stopColor="#ddd6fe" />
          </linearGradient>
        </defs>
        <rect width="200" height="200" rx="40" fill="url(#g-bektemirova)" />
        {/* Face */}
        <circle cx="100" cy="95" r="35" fill="#ffd8a8" />
        {/* Hair - Dark hair neatly tied back with parting */}
        <path d="M62 90 C62 45, 138 45, 138 90 C138 100, 134 110, 134 110 C126 75, 74 75, 66 110" fill="#1e1b4b" />
        <path d="M68 93 C68 50, 132 50, 132 93" fill="#0f0e26" />
        {/* Eyes */}
        <circle cx="90" cy="95" r="3.5" fill="#0f172a" />
        <circle cx="110" cy="95" r="3.5" fill="#0f172a" />
        {/* Smile */}
        <path d="M94 108 Q100 114 106 108" fill="none" stroke="#db2777" strokeWidth="2.5" strokeLinecap="round" />
        {/* Blush */}
        <circle cx="83" cy="102" r="4" fill="#fbcfe8" opacity="0.6" />
        <circle cx="117" cy="102" r="4" fill="#fbcfe8" opacity="0.6" />
        {/* Purple/lavender scrub */}
        <path d="M60 150 C60 130, 70 125, 100 125 C130 125, 140 130, 140 150 L150 200 L50 200 Z" fill="#6d28d9" stroke="#5b21b6" strokeWidth="1" />
        <path d="M87 125 L113 125 L100 144 Z" fill="#5b21b6" />
      </svg>
    );
  }
};

export default function Doctors({ onSelectDoctorForBooking }: DoctorsProps) {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  return (
    <section className="py-16 md:py-24 bg-white" id="doctors">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-teal text-xs font-extrabold uppercase tracking-[0.2em] px-3 py-1 bg-brand-teal/10 rounded-full">
            Наши специалисты
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-slate-900 mt-3 leading-tight">
            Врачи, которым доверяют
          </h2>
          <p className="text-sm md:text-base text-slate-500 mt-4 leading-relaxed">
            Команда квалифицированных медиков с многолетним клиническим опытом. Мы регулярно повышаем свои компетенции, чтобы предлагать вам медицинские решения высшего уровня качества.
          </p>
        </div>

        {/* Doctors Layout Set */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DOCTORS.map((doctor) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-slate-50 rounded-3xl border border-slate-100 hover:border-brand-teal/10 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between overflow-hidden"
              id={`doctor-card-${doctor.id}`}
            >
              {/* Doctor Avatar Header with SVG */}
              <div className="p-6 pb-0 flex justify-center items-center relative group">
                <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden shadow-sm border-2 border-white bg-white group-hover:scale-102 transition-all">
                  <DoctorAvatar seed={doctor.avatarSeed} />
                </div>
                
                {/* Years of Experience Badge */}
                <div className="absolute bottom-2 right-1/2 translate-x-1/2 bg-slate-900 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-md">
                  <Award size={13} className="text-brand-teal" />
                  <span>Стаж {doctor.experience} лет</span>
                </div>
              </div>

              {/* Text Card Details */}
              <div className="p-6 md:p-8 flex flex-col flex-grow text-center md:text-left">
                <div className="mb-4">
                  <h3 className="text-lg md:text-xl font-bold text-slate-900 leading-tight">
                    {doctor.name}
                  </h3>
                  <div className="text-brand-teal text-xs md:text-sm font-semibold mt-1.5 flex items-center justify-center md:justify-start gap-1">
                    <Stethoscope size={14} />
                    <span>{doctor.specialty}</span>
                  </div>
                  <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-1">
                    {doctor.category}
                  </div>
                </div>

                {/* Brief bio or education preview snippet */}
                <p className="text-xs text-slate-500 line-clamp-3 mb-6 leading-relaxed">
                  {doctor.education}
                </p>

                {/* Footer Buttons for details and fast booking */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200/60 mt-auto">
                  <button
                    onClick={() => setSelectedDoctor(doctor)}
                    className="py-2.5 px-3 text-xs font-bold text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1"
                    id={`btn-doctor-info-${doctor.id}`}
                  >
                    <span>О враче</span>
                    <ChevronRight size={14} />
                  </button>
                  <button
                    onClick={() => onSelectDoctorForBooking(doctor.id)}
                    className="py-2.5 px-3 text-xs font-bold text-white bg-brand-red hover:bg-brand-red-hover rounded-xl shadow-sm transition-all cursor-pointer"
                    id={`btn-doctor-book-${doctor.id}`}
                  >
                    Записаться
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed Info Modal */}
        <AnimatePresence>
          {selectedDoctor && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl max-w-xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-100"
                id="doctor-detail-modal"
              >
                {/* Modal header with bio */}
                <div className="p-6 md:p-8 bg-slate-50 border-b border-slate-100 flex flex-col sm:flex-row items-center gap-6 relative">
                  <button
                    onClick={() => setSelectedDoctor(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-slate-200/50 hover:bg-slate-200 text-slate-500 hover:text-slate-700 transition-all cursor-pointer"
                  >
                    <ChevronRight className="rotate-90 w-4 h-4" />
                  </button>

                  <div className="w-32 h-32 rounded-2xl bg-white p-2 shrink-0 border border-slate-200">
                    <DoctorAvatar seed={selectedDoctor.avatarSeed} />
                  </div>

                  <div className="text-center sm:text-left">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal px-2 py-0.5 rounded-full bg-brand-teal/10">
                      Стаж {selectedDoctor.experience} лет
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold text-slate-900 mt-2 leading-tight">
                      {selectedDoctor.name}
                    </h3>
                    <p className="text-sm font-semibold text-brand-teal mt-1">{selectedDoctor.specialty}</p>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">{selectedDoctor.category}</p>
                  </div>
                </div>

                {/* Doctor credentials lists */}
                <div className="p-6 md:p-8 space-y-6">
                  {/* Education details */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                      <GraduationCap size={16} className="text-brand-teal" />
                      Образование и квалификация
                    </h4>
                    <p className="text-xs md:text-sm text-slate-600 leading-relaxed pl-6">
                      {selectedDoctor.education}
                    </p>
                  </div>

                  {/* Doctor Skills list */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                      <Stethoscope size={16} className="text-brand-teal" />
                      Специализация и навыки
                    </h4>
                    <ul className="space-y-2 pl-6">
                      {selectedDoctor.skills.map((skill, index) => (
                        <li key={index} className="flex items-start gap-2 text-xs md:text-sm text-slate-700">
                          <span className="text-brand-teal font-extrabold shrink-0">✓</span>
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Doctor Scheduling block */}
                  <div className="p-4 rounded-2xl bg-brand-teal-light border border-brand-teal/10 flex items-center gap-4">
                    <CalendarClock className="text-brand-teal w-8 h-8 shrink-0" />
                    <div>
                      <h5 className="text-xs font-bold uppercase text-slate-500 tracking-wider">Доступные дни приема</h5>
                      <p className="text-xs md:text-sm font-semibold text-slate-800 mt-0.5">
                        {selectedDoctor.availableDays.join(', ')} — с 09:00 до 16:30
                      </p>
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="pt-6 border-t border-slate-100 flex gap-3">
                    <button
                      onClick={() => setSelectedDoctor(null)}
                      className="flex-1 py-3 px-4 text-center font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer text-sm"
                    >
                      Закрыть
                    </button>
                    <button
                      onClick={() => {
                        onSelectDoctorForBooking(selectedDoctor.id);
                        setSelectedDoctor(null);
                      }}
                      className="flex-1 py-3 px-4 text-center font-bold text-white bg-brand-red hover:bg-brand-red-hover rounded-xl shadow-lg shadow-brand-red/10 transition-all cursor-pointer text-sm"
                      id="modal-doc-book"
                    >
                      Записаться на прием
                    </button>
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
