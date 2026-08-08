import React from 'react';
import { CheckCircle2, ArrowRight, Truck, Home, Wrench, ShieldAlert } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

import debrisImg from '../assets/images/debris_removal_1786216456767.jpg';
import furnitureImg from '../assets/images/furniture_clearance_1786216470238.jpg';
import scrapImg from '../assets/images/metal_scrap_1786216484322.jpg';

interface ServicesSectionProps {
  lang: Language;
  onOpenContact: () => void;
  onOpenQuote: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  onOpenContact,
  onOpenQuote,
}) => {
  const t = translations[lang];

  const cards = [
    {
      id: 'card1',
      title: t.card1Title,
      img: debrisImg,
      alt: 'Retirada de escombros y sacos de obra en Madrid',
      bullets: t.card1Bullets,
      desc: t.card1Desc,
      icon: Wrench,
      badge: 'ESCOMBROS Y REFORMAS',
    },
    {
      id: 'card2',
      title: t.card2Title,
      img: furnitureImg,
      alt: 'Vaciado de pisos y muebles antiguos en Madrid',
      bullets: t.card2Bullets,
      desc: t.card2Desc,
      icon: Home,
      badge: 'VACIADOS Y MUEBLES',
    },
    {
      id: 'card3',
      title: t.card3Title,
      img: scrapImg,
      alt: 'Servicio de chatarrero y portes en Madrid',
      bullets: t.card3Bullets,
      desc: t.card3Desc,
      icon: Truck,
      badge: 'CHATARRA Y PORTES',
    },
  ];

  return (
    <section id="servicios" className="py-16 md:py-24 bg-[#F8F9FA] dark:bg-[#161D1A] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 bg-[#1E5128]/10 dark:bg-emerald-950 text-[#1E5128] dark:text-emerald-400 font-extrabold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            <Truck className="w-4 h-4 text-[#FF6B00]" />
            <span>SOLUCIONES INTEGRALES EN MADRID</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#212529] dark:text-white font-header tracking-tight">
            {t.servicesTitle}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            {t.servicesIntro}
          </p>
        </div>

        {/* Three Distinct Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {cards.map((card) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.id}
                className="bg-white dark:bg-[#1C2420] border border-slate-200 dark:border-emerald-900/40 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1"
              >
                {/* Image Header with Badge */}
                <div className="relative h-52 sm:h-56 overflow-hidden bg-slate-800">
                  <img
                    src={card.img}
                    alt={card.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  
                  <span className="absolute top-3 left-3 bg-[#1E5128] text-white text-[11px] font-black px-2.5 py-1 rounded-md tracking-wider shadow-md">
                    {card.badge}
                  </span>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <h3 className="font-extrabold text-lg sm:text-xl font-header leading-snug drop-shadow-md">
                      {card.title}
                    </h3>
                  </div>
                </div>

                {/* Card Body & Bullet Points */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {card.desc}
                  </p>

                  <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-4">
                    <span className="text-xs font-bold text-[#1E5128] dark:text-emerald-400 uppercase tracking-wide block">
                      Incluye servicios de:
                    </span>
                    <ul className="space-y-2">
                      {card.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Action */}
                  <div className="pt-2">
                    <button
                      onClick={onOpenContact}
                      className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-[#1E5128] hover:text-white dark:hover:bg-emerald-700 text-slate-800 dark:text-slate-100 font-bold text-xs py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 group/btn"
                    >
                      <span>Solicitar Este Servicio</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Prominent Call to Action Button: Servicio urgente de retirada de escombros */}
        <div className="bg-[#1E5128] text-white rounded-2xl p-8 sm:p-10 text-center shadow-2xl relative overflow-hidden border-t-4 border-[#FF6B00]">
          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 bg-[#FF6B00] text-white text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider">
              <ShieldAlert className="w-4 h-4" />
              <span>ATENCIÓN INMEDIATA Y URGENTE 24H</span>
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-extrabold font-header">
              ¿Tienes una obra parada o necesitas limpiar un inmueble HOY MISMO?
            </h3>

            <p className="text-sm sm:text-base text-emerald-100 max-w-2xl mx-auto leading-relaxed">
              Desplazamos furgón o camión en cualquier punto de la Comunidad de Madrid. Ramón te da precio cerrado al instante por teléfono o WhatsApp.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                onClick={onOpenContact}
                className="w-full sm:w-auto bg-[#FF6B00] hover:bg-orange-600 text-white font-black text-base px-8 py-4 rounded-xl shadow-xl hover:shadow-orange-500/30 transition-all flex items-center justify-center gap-3"
              >
                <Truck className="w-5 h-5" />
                <span>{t.btnUrgentCTA}</span>
              </button>

              <button
                onClick={onOpenQuote}
                className="w-full sm:w-auto bg-emerald-900 hover:bg-emerald-950 text-emerald-100 font-bold text-sm px-6 py-4 rounded-xl border border-emerald-700 transition-colors"
              >
                {t.btnCalcQuote}
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
