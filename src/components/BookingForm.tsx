import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, User, Phone, CheckCircle, Trash2, ShieldCheck, FileCheck2, AlertCircle } from 'lucide-react';
import { DOCTORS, SERVICES } from '../data';
import { Doctor, ServiceInfo, Booking } from '../types';

interface BookingFormProps {
  preselectedDoctorId: string;
  preselectedServiceId: string;
  resetSelections: () => void;
}

export default function BookingForm({
  preselectedDoctorId,
  preselectedServiceId,
  resetSelections
}: BookingFormProps) {
  // State variables for form inputs
  const [selectedDocId, setSelectedDocId] = useState(preselectedDoctorId || DOCTORS[0].id);
  const [selectedServiceId, setSelectedServiceId] = useState(preselectedServiceId || SERVICES[0].id);
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [recentBooking, setRecentBooking] = useState<Booking | null>(null);
  const [allBookings, setAllBookings] = useState<Booking[]>([]);

  // Validation states
  const [errors, setErrors] = useState<{ name?: string; phone?: string; time?: string }>({});

  // Sync state if parent preselects value
  useEffect(() => {
    if (preselectedDoctorId) {
      setSelectedDocId(preselectedDoctorId);
      // Auto-assign matching service if applicable
      if (preselectedDoctorId === 'dr-ryskulova' || preselectedDoctorId === 'dr-nurmamatova') {
        setSelectedServiceId('cardiologist');
      } else if (preselectedDoctorId === 'dr-bektemirova') {
        setSelectedServiceId('gastroenterologist');
      } else if (preselectedDoctorId === 'dr-raimkulov') {
        setSelectedServiceId('ultrasound');
      }
    }
  }, [preselectedDoctorId]);

  useEffect(() => {
    if (preselectedServiceId) {
      setSelectedServiceId(preselectedServiceId);
      // Auto-assign matching doctor
      if (preselectedServiceId === 'cardiologist' || preselectedServiceId === 'holter') {
        setSelectedDocId('dr-ryskulova');
      } else if (preselectedServiceId === 'gastroenterologist' || preselectedServiceId === 'therapist') {
        setSelectedDocId('dr-bektemirova');
      } else if (preselectedServiceId === 'ultrasound' || preselectedServiceId === 'uzdg' || preselectedServiceId === 'gynecology') {
        setSelectedDocId('dr-raimkulov');
      }
    }
  }, [preselectedServiceId]);

  // Load bookings from LocalStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('jaz_medical_bookings');
      if (stored) {
        setAllBookings(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error loading bookings:', e);
    }
  }, []);

  // Compute available dates dynamically (next 7 working days, skip Sunday)
  const availableDates = React.useMemo(() => {
    const dates: { dayName: string; dateStr: string; fullLabel: string }[] = [];
    const weekdays = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
    const months = [
      'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
      'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
    ];

    let current = new Date();
    // Start tracking from tomorrow to give realistic appointment schedules
    current.setDate(current.getDate() + 1);

    while (dates.length < 7) {
      const dayIndex = current.getDay();
      if (dayIndex !== 0) { // Skip Sunday
        const dayName = weekdays[dayIndex];
        const dateNum = current.getDate();
        const monthName = months[current.getMonth()];
        const fullLabel = `${dayName}, ${dateNum} ${monthName}`;
        const dateStr = current.toISOString().split('T')[0];
        
        dates.push({
          dayName,
          dateStr,
          fullLabel
        });
      }
      current.setDate(current.getDate() + 1);
    }
    return dates;
  }, []);

  // Get active doctor details
  const activeDoctor = React.useMemo(() => {
    return DOCTORS.find(d => d.id === selectedDocId) || DOCTORS[0];
  }, [selectedDocId]);

  // Handle slot list according to active doctor and day type (e.g. Saturday has shorter hours)
  const computedTimeSlots = React.useMemo(() => {
    const selectedDateObj = availableDates[selectedDateIndex];
    if (!selectedDateObj) return activeDoctor.availableHours;
    
    // Saturday hours are usually half-day
    if (selectedDateObj.dayName === 'Сб') {
      return activeDoctor.availableHours.filter(h => {
        const hourNum = parseInt(h.split(':')[0]);
        return hourNum < 14; // Until 14:00 on Saturdays
      });
    }
    return activeDoctor.availableHours;
  }, [activeDoctor, selectedDateIndex, availableDates]);

  // Change handlers
  const handleDoctorChange = (docId: string) => {
    setSelectedDocId(docId);
    setSelectedTimeSlot('');
    setErrors(prev => ({ ...prev, time: undefined }));
    // Auto sync service
    if (docId === 'dr-ryskulova' || docId === 'dr-nurmamatova') {
      setSelectedServiceId('cardiologist');
    } else if (docId === 'dr-bektemirova') {
      setSelectedServiceId('gastroenterologist');
    } else if (docId === 'dr-raimkulov') {
      setSelectedServiceId('ultrasound');
    }
  };

  const handleServiceChange = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    // Auto sync doctor
    if (serviceId === 'cardiologist' || serviceId === 'holter') {
      setSelectedDocId('dr-ryskulova');
    } else if (serviceId === 'gastroenterologist' || serviceId === 'therapist') {
      setSelectedDocId('dr-bektemirova');
    } else if (serviceId === 'ultrasound' || serviceId === 'uzdg' || serviceId === 'gynecology') {
      setSelectedDocId('dr-raimkulov');
    }
  };

  const validateForm = () => {
    const tempErrors: typeof errors = {};
    if (!patientName.trim()) {
      tempErrors.name = 'Пожалуйста, введите ваше имя';
    } else if (patientName.trim().length < 3) {
      tempErrors.name = 'Имя должно содержать минимум 3 символа';
    }

    if (!patientPhone.trim()) {
      tempErrors.phone = 'Пожалуйста, введите ваш номер телефона';
    } else {
      // Very basic length validation for KG phone numbers
      const digits = patientPhone.replace(/\D/g, '');
      if (digits.length < 9) {
        tempErrors.phone = 'Некорректный формат телефона (минимум 9 цифр)';
      }
    }

    if (!selectedTimeSlot) {
      tempErrors.time = 'Пожалуйста, выберите время приема';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const chosenDoc = activeDoctor;
    const chosenService = SERVICES.find(s => s.id === selectedServiceId) || SERVICES[0];
    const chosenDate = availableDates[selectedDateIndex];

    const newBooking: Booking = {
      id: 'bk-' + Math.random().toString(36).substr(2, 9),
      patientName: patientName.trim(),
      patientPhone: patientPhone.trim(),
      doctorId: chosenDoc.id,
      doctorName: chosenDoc.name,
      serviceId: chosenService.id,
      serviceName: chosenService.title,
      date: chosenDate.fullLabel,
      time: selectedTimeSlot,
      status: 'confirmed',
      createdAt: new Date().toLocaleDateString('ru-RU')
    };

    // Save state
    const updated = [newBooking, ...allBookings];
    setAllBookings(updated);
    localStorage.setItem('jaz_medical_bookings', JSON.stringify(updated));

    setRecentBooking(newBooking);
    setIsSubmitSuccess(true);
    resetForm();
  };

  const resetForm = () => {
    setPatientName('');
    setPatientPhone('');
    setSelectedTimeSlot('');
    setErrors({});
  };

  const handleCancelBooking = (id: string) => {
    const updated = allBookings.map(b => b.id === id ? { ...b, status: 'cancelled' as const } : b);
    setAllBookings(updated);
    localStorage.setItem('jaz_medical_bookings', JSON.stringify(updated));
    if (recentBooking?.id === id) {
      setRecentBooking(prev => prev ? { ...prev, status: 'cancelled' } : null);
    }
  };

  const handleRemoveFromHistory = (id: string) => {
    const updated = allBookings.filter(b => b.id !== id);
    setAllBookings(updated);
    localStorage.setItem('jaz_medical_bookings', JSON.stringify(updated));
    if (recentBooking?.id === id) {
      setRecentBooking(null);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-brand-slate-light" id="booking-section">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-teal text-xs font-extrabold uppercase tracking-[0.2em] px-3 py-1 bg-brand-teal/10 rounded-full">
            Онлайн-Запись
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-slate-900 mt-3 leading-tight">
            Запись на прием в два клика
          </h2>
          <p className="text-sm md:text-base text-slate-500 mt-4 leading-relaxed">
            Выберите специалиста, подходящее направление, дату и удобное время. Мы зафиксируем слот и перезвоним для подтверждения.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Booking Form Column */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-brand-teal"></div>

              {isSubmitSuccess ? (
                /* Success Screen */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center space-y-6"
                >
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle className="w-10 h-10 animate-bounce" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold text-slate-900">Запись успешно создана!</h3>
                    <p className="text-sm text-slate-500 max-w-md mx-auto">
                      Вы записались в медицинский центр «ЖАЗ МЕДИКАЛ». Информация сохранена в вашей истории посещений ниже.
                    </p>
                  </div>

                  {recentBooking && (
                    <div className="max-w-md mx-auto p-5 rounded-2xl bg-slate-50 border border-slate-100 text-left space-y-3.5 shadow-sm">
                      <div className="flex justify-between items-center pb-2 border-b border-slate-200/60">
                        <span className="text-[10px] font-bold text-brand-teal uppercase tracking-wider">Талон подтверждения</span>
                        <span className="text-[10px] font-mono text-slate-400 font-bold">№ {recentBooking.id.toUpperCase()}</span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-y-3 text-xs md:text-sm">
                        <div>
                          <span className="text-slate-400 block text-[10px] font-bold uppercase">Врач</span>
                          <span className="font-bold text-slate-800">{recentBooking.doctorName}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[10px] font-bold uppercase">Услуга / Направление</span>
                          <span className="font-bold text-slate-800">{recentBooking.serviceName}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[10px] font-bold uppercase">Дата</span>
                          <span className="font-bold text-slate-800">{recentBooking.date}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[10px] font-bold uppercase">Время приема</span>
                          <span className="font-bold text-brand-teal flex items-center gap-1">
                            <Clock size={14} /> {recentBooking.time}
                          </span>
                        </div>
                      </div>

                      <div className="bg-amber-50 border border-amber-100 p-2.5 rounded-xl text-[11px] text-amber-800 leading-normal flex items-start gap-1.5">
                        <AlertCircle size={14} className="shrink-0 mt-0.5" />
                        <span>Администратор свяжется с вами по номеру <strong className="font-bold">{recentBooking.patientPhone}</strong> за час до приема для подтверждения.</span>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-center gap-3 pt-4">
                    <button
                      onClick={() => {
                        setIsSubmitSuccess(false);
                        resetSelections();
                      }}
                      className="px-6 py-3 font-bold text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all cursor-pointer"
                    >
                      Записать другого пациента
                    </button>
                    <a
                      href="https://wa.me/996700454018"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 font-bold text-sm text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-all flex items-center gap-2 shadow-sm"
                    >
                      Написать в WhatsApp
                    </a>
                  </div>
                </motion.div>
              ) : (
                /* Interactive Form Screen */
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Step 1: Select Specialty / Service */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-1">
                      <FileCheck2 size={14} className="text-brand-teal" />
                      <span>1. Направление / Услуга</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {SERVICES.map(srv => (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => handleServiceChange(srv.id)}
                          className={`p-3 rounded-xl border text-xs font-semibold transition-all text-left flex flex-col justify-between h-18 cursor-pointer ${
                            selectedServiceId === srv.id
                              ? 'bg-brand-teal-light text-brand-teal border-brand-teal ring-2 ring-brand-teal/10 shadow-sm'
                              : 'bg-white text-slate-700 hover:text-slate-900 border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <span className="block truncate">{srv.title}</span>
                          <span className="text-[9px] text-slate-400 block font-normal">Жаз Медикал</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Step 2: Select Doctor */}
                  <div className="space-y-3 pt-2">
                    <label className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-1">
                      <User size={14} className="text-brand-teal" />
                      <span>2. Специалист (Принимающий врач)</span>
                    </label>
                    <div className="space-y-2">
                      {DOCTORS.map(doc => {
                        const isSelected = selectedDocId === doc.id;
                        return (
                          <button
                            key={doc.id}
                            type="button"
                            onClick={() => handleDoctorChange(doc.id)}
                            className={`w-full p-3.5 rounded-xl border text-left flex items-center gap-3.5 transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-brand-teal-light text-brand-teal border-brand-teal ring-2 ring-brand-teal/10 shadow-sm'
                                : 'bg-white text-slate-700 hover:text-slate-900 border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <div className="w-10 h-10 rounded-lg bg-slate-100 border border-white flex-shrink-0 flex items-center justify-center font-bold text-xs">
                              {doc.name.charAt(0)}
                            </div>
                            <div className="flex-grow min-w-0">
                              <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                                {doc.name}
                              </div>
                              <div className="text-[10px] text-slate-400 font-medium">
                                {doc.specialty} • Опыт {doc.experience} лет
                              </div>
                            </div>
                            <div className={`w-4 h-4 rounded-full border shrink-0 flex items-center justify-center ${
                              isSelected ? 'border-brand-teal bg-brand-teal' : 'border-slate-300 bg-white'
                            }`}>
                              {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white"></div>}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 3: Date Selector */}
                  <div className="space-y-3 pt-2">
                    <label className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-1">
                      <Calendar size={14} className="text-brand-teal" />
                      <span>3. Дата посещения</span>
                    </label>
                    {/* Horizontal scroll on mobile */}
                    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                      {availableDates.map((dateObj, idx) => {
                        const isSelected = selectedDateIndex === idx;
                        return (
                          <button
                            key={dateObj.dateStr}
                            type="button"
                            onClick={() => {
                              setSelectedDateIndex(idx);
                              setSelectedTimeSlot('');
                              setErrors(prev => ({ ...prev, time: undefined }));
                            }}
                            className={`p-3 rounded-xl border text-center flex flex-col items-center justify-center min-w-24 shrink-0 transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-brand-teal text-white border-brand-teal shadow-md shadow-brand-teal/15'
                                : 'bg-white text-slate-700 hover:text-slate-900 border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <span className="text-[10px] uppercase font-bold tracking-wider block opacity-75">
                              {dateObj.dayName}
                            </span>
                            <span className="text-sm font-extrabold block mt-0.5">
                              {dateObj.fullLabel.split(', ')[1]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 4: Time Slot Chips */}
                  <div className="space-y-3 pt-2">
                    <label className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-1">
                      <Clock size={14} className="text-brand-teal" />
                      <span>4. Свободное время приема</span>
                    </label>
                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                      {computedTimeSlots.map(time => {
                        const isSelected = selectedTimeSlot === time;
                        return (
                          <button
                            key={time}
                            type="button"
                            onClick={() => {
                              setSelectedTimeSlot(time);
                              setErrors(prev => ({ ...prev, time: undefined }));
                            }}
                            className={`py-2 px-1 text-center rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-brand-teal text-white border-brand-teal shadow-sm'
                                : 'bg-white text-slate-600 hover:text-slate-800 border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                    {errors.time && (
                      <p className="text-xs font-semibold text-brand-red flex items-center gap-1 mt-1">
                        <AlertCircle size={12} /> {errors.time}
                      </p>
                    )}
                  </div>

                  {/* Step 5: Contact Details */}
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <label className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-1">
                      <User size={14} className="text-brand-teal" />
                      <span>5. Контактные данные пациента</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Name Field */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-600">ФИО Пациента *</label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                          <input
                            type="text"
                            required
                            placeholder="Иванов Александр"
                            value={patientName}
                            onChange={(e) => {
                              setPatientName(e.target.value);
                              setErrors(prev => ({ ...prev, name: undefined }));
                            }}
                            className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/10 transition-all font-medium text-slate-800"
                            id="booking-name-input"
                          />
                        </div>
                        {errors.name && <p className="text-xs font-semibold text-brand-red">{errors.name}</p>}
                      </div>

                      {/* Phone Field */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-600">Номер телефона *</label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                          <input
                            type="tel"
                            required
                            placeholder="+996 (700) 454-018"
                            value={patientPhone}
                            onChange={(e) => {
                              setPatientPhone(e.target.value);
                              setErrors(prev => ({ ...prev, phone: undefined }));
                            }}
                            className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/10 transition-all font-medium text-slate-800"
                            id="booking-phone-input"
                          />
                        </div>
                        {errors.phone && <p className="text-xs font-semibold text-brand-red">{errors.phone}</p>}
                      </div>

                    </div>
                  </div>

                  {/* Submission and Privacy warning */}
                  <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <p className="text-[11px] text-slate-400 text-center sm:text-left leading-normal max-w-sm">
                      Нажимая кнопку, вы подтверждаете согласие на обработку персональных данных в соответствии с регламентом КР о врачебной тайне.
                    </p>
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-8 py-3.5 text-sm font-bold text-white bg-brand-red hover:bg-brand-red-hover rounded-xl shadow-md transition-all cursor-pointer text-center"
                      id="booking-submit-btn"
                    >
                      Подтвердить запись
                    </button>
                  </div>

                </form>
              )}
            </div>
          </div>

          {/* Booking History Sidebar Column (High Converting Feature) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Guarantee badge */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
              <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                <ShieldCheck className="text-brand-teal" size={18} />
                Гарантии центра
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5 text-xs text-slate-600 leading-normal">
                  <span className="p-0.5 bg-emerald-100 text-emerald-600 rounded mt-0.5">✓</span>
                  <span><strong>Прием без задержек.</strong> Мы бережем ваше личное время.</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-slate-600 leading-normal">
                  <span className="p-0.5 bg-emerald-100 text-emerald-600 rounded mt-0.5">✓</span>
                  <span><strong>Стерильная чистота.</strong> Регулярная кварцевая дезинфекция.</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-slate-600 leading-normal">
                  <span className="p-0.5 bg-emerald-100 text-emerald-600 rounded mt-0.5">✓</span>
                  <span><strong>Опытный совет.</strong> Дополнительный разбор результатов исследований.</span>
                </li>
              </ul>
            </div>

            {/* My Active Bookings Panel */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
              <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                <Clock className="text-brand-teal" size={18} />
                Ваши записи ({allBookings.length})
              </h4>
              
              {allBookings.length > 0 ? (
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                  {allBookings.map((b) => (
                    <div
                      key={b.id}
                      className={`p-3.5 rounded-2xl text-xs space-y-2 border transition-all relative ${
                        b.status === 'cancelled'
                          ? 'bg-slate-50 border-slate-200/60 opacity-60'
                          : 'bg-brand-teal-light/40 border-brand-teal/10'
                      }`}
                      id={`booking-card-history-${b.id}`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-extrabold text-slate-800">{b.doctorName}</p>
                          <p className="text-[10px] text-slate-400 font-medium">{b.serviceName}</p>
                        </div>
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                          b.status === 'cancelled'
                            ? 'bg-slate-200 text-slate-500'
                            : 'bg-emerald-100 text-emerald-700'
                        }`}>
                          {b.status === 'cancelled' ? 'Отменено' : 'Ожидает'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center text-[11px] font-semibold text-slate-500">
                        <span>{b.date} в {b.time}</span>
                        {b.status !== 'cancelled' ? (
                          <button
                            onClick={() => handleCancelBooking(b.id)}
                            className="text-brand-red hover:underline font-bold transition-all cursor-pointer flex items-center gap-1"
                            title="Отменить запись"
                          >
                            Отменить
                          </button>
                        ) : (
                          <button
                            onClick={() => handleRemoveFromHistory(b.id)}
                            className="text-slate-400 hover:text-slate-600 transition-all cursor-pointer flex items-center gap-1"
                            title="Удалить из истории"
                          >
                            <Trash2 size={12} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 text-slate-400">
                  <AlertCircle size={28} className="mx-auto text-slate-300 mb-2" />
                  <p className="text-xs font-semibold">У вас пока нет активных записей</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Ваши подтвержденные талоны появятся здесь после оформления.</p>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
