import React, { useState, useMemo } from 'react';
import { Search, Filter, HelpCircle, PhoneCall, Check, CreditCard } from 'lucide-react';
import { PRICING } from '../data';
import { PriceItem } from '../types';

interface PriceListProps {
  onSelectServiceForBooking: (serviceId: string) => void;
}

export default function PriceList({ onSelectServiceForBooking }: PriceListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все');

  const categories = useMemo(() => {
    const cats = new Set(PRICING.map(item => item.category));
    return ['Все', ...Array.from(cats)];
  }, []);

  const filteredPricing = useMemo(() => {
    return PRICING.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'Все' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleBookItem = (item: PriceItem) => {
    // Map item names or categories to appropriate service ID
    let serviceId = 'therapist';
    const name = item.name.toLowerCase();
    const category = item.category.toLowerCase();
    
    if (name.includes('кардиолог') || name.includes('сердц') || name.includes('эхког') || name.includes('холтер') || name.includes('смад') || name.includes('экг')) {
      serviceId = 'cardiologist';
    } else if (name.includes('гастроэнтеролог') || name.includes('желудок') || name.includes('жкт')) {
      serviceId = 'gastroenterologist';
    } else if (category.includes('гинеколог') || name.includes('беременн') || name.includes('фолликул') || name.includes('доплерометрия') || name.includes('малого таза')) {
      serviceId = 'gynecology';
    } else if (category.includes('сосуд') || name.includes('уздг') || name.includes('нейросонография')) {
      serviceId = 'uzdg';
    } else if (category.includes('узи') || name.includes('узи')) {
      serviceId = 'ultrasound';
    }
    onSelectServiceForBooking(serviceId);
  };

  return (
    <section className="py-16 md:py-24 bg-white" id="pricing">
      <div className="max-w-5xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-brand-teal text-xs font-extrabold uppercase tracking-[0.2em] px-3 py-1 bg-brand-teal/10 rounded-full">
            Прейскурант
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-slate-900 mt-3 leading-tight">
            Честные цены без скрытых доплат
          </h2>
          <p className="text-sm md:text-base text-slate-500 mt-4 leading-relaxed">
            Мы предлагаем доступную стоимость медицинских услуг европейского качества. Ознакомьтесь с ценами на консультации и исследования ниже.
          </p>
        </div>

        {/* Pricing Controls Grid */}
        <div className="bg-slate-50 rounded-3xl p-4 md:p-6 mb-8 border border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Поиск услуги (например: УЗИ, ЭКГ)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white rounded-xl border border-slate-200 focus:outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/10 transition-all text-slate-800 font-medium placeholder-slate-400"
              id="pricing-search-input"
            />
          </div>

          {/* Category Badges scroll container */}
          <div className="w-full md:w-auto overflow-x-auto flex gap-2 pb-1 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-brand-teal text-white shadow-sm shadow-brand-teal/20'
                    : 'bg-white text-slate-600 hover:text-slate-800 border border-slate-200/80 hover:border-slate-300'
                }`}
                id={`pricing-cat-${cat}`}
              >
                {cat === 'Все' ? 'Все услуги' : cat}
              </button>
            ))}
          </div>

        </div>

        {/* Pricing List Table Wrapper */}
        <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
          {filteredPricing.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {filteredPricing.map((item) => (
                <div
                  key={item.id}
                  className="p-4 md:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-brand-teal-light/20 transition-colors"
                  id={`pricing-row-${item.id}`}
                >
                  <div className="space-y-1 max-w-xl">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      {item.category}
                    </span>
                    <h3 className="text-sm md:text-base font-semibold text-slate-800 leading-snug">
                      {item.name}
                    </h3>
                    {item.duration && (
                      <span className="text-xs text-slate-400 font-medium block">
                        Длительность: {item.duration}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-50">
                    <div className="text-left sm:text-right shrink-0">
                      <span className="text-lg md:text-xl font-extrabold text-slate-900 font-display">
                        {item.price} сом
                      </span>
                    </div>

                    <button
                      onClick={() => handleBookItem(item)}
                      className="px-4 py-2 text-xs font-bold text-white bg-brand-teal hover:bg-brand-teal-dark rounded-xl transition-all shadow-sm cursor-pointer"
                      id={`pricing-btn-book-${item.id}`}
                    >
                      Запись
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500">
              <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="font-semibold text-slate-700">Ничего не найдено</p>
              <p className="text-sm text-slate-400 mt-1">Попробуйте изменить поисковый запрос</p>
            </div>
          )}
        </div>

        {/* Micro Pricing Alert Policy */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-500">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <CreditCard className="w-5 h-5 text-brand-teal shrink-0" />
            <span>Оплата производится после приема наличным расчетом или банковским переводом/Mbank.</span>
          </div>
          <a href="tel:+996700454018" className="font-bold text-brand-teal hover:underline shrink-0 flex items-center gap-1">
            <PhoneCall size={12} /> Уточнить стоимость услуг
          </a>
        </div>

      </div>
    </section>
  );
}
