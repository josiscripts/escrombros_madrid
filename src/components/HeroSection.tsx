import React from 'react';
import { Phone, MessageCircle, Clock, ShieldCheck, Calculator, Truck, CheckCircle2, MapPin } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';
import heroTruckImg from '../assets/images/hero_truck_madrid_1786216443970.jpg';

interface HeroSectionProps {
  lang: Language;
  onOpenQuote: () => void;
  onOpenContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onOpenQuote, onOpenContact }) => {
  const t = translations[lang];

  return (
    <section id="hero" className="relative bg-slate-900 text-white overflow-hidden py-16 md:py-24 border-b-4 border-[#FF6B00]">
      {/* Blurred/Gaussian Night Delivery Truck Background Image */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-luminosity scale-105 filter blur-[3px]">
        <img
          src={heroTruckImg}
          alt="Camión de recogida de escombros en Madrid de noche"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Dark Overlay gradient for maximum contrast */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-black via-slate-950/80 to-emerald-950/70"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: H1 Headline & Key Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Urgent Status Pill */}
            <div className="inline-flex items-center gap-2 bg-[#16C416]/20 border border-[#16C416] text-[#16C416] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold backdrop-blur-md">
              <span className="w-2.5 h-2.5 rounded-full bg-[#16C416] animate-pulse"></span>
              <span>SERVICIOS ACTIVOS 24H HOY EN TODO MADRID Y ALREDEDORES</span>
            </div>

            {/* Main Heading H1 */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white font-header leading-[1.15]">
              {t.heroH1}
            </h1>

            {/* Sub-headline mentioning owner Ramón and his team */}
            <p className="text-base sm:text-lg text-slate-200 font-normal leading-relaxed max-w-2xl">
              {t.heroSubhead}
            </p>

            {/* Value Proposition Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-lg border border-white/10 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#FF6B00] shrink-0" />
                <span className="text-xs font-bold text-white">{t.badgeResponse}</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-lg border border-white/10 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#16C416] shrink-0" />
                <span className="text-xs font-bold text-white">{t.badgeFreeQuote}</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-lg border border-white/10 flex items-center gap-2">
                <Truck className="w-5 h-5 text-amber-400 shrink-0" />
                <span className="text-xs font-bold text-white">{t.badge247}</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-lg border border-white/10 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-sky-400 shrink-0" />
                <span className="text-xs font-bold text-white">{t.badgeCoverage}</span>
              </div>
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-4">
              
              {/* Primary Call Ramón Direct */}
              <a
                href="tel:+34722428888"
                className="bg-[#FF6B00] hover:bg-orange-600 text-white font-black text-base px-6 py-3.5 rounded-xl shadow-xl hover:shadow-orange-500/30 transition-all flex items-center justify-center gap-3 group"
              >
                <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>{t.btnCallRamon}</span>
              </a>

              {/* WhatsApp Direct */}
              <a
                href="https://wa.me/34722428888?text=Hola%20Ram%C3%B3n,%20necesito%20presupuesto%20para%20retirada%20de%20escombros/vaciado%20en%20Madrid"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base px-5 py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 border border-emerald-400/30"
              >
                <MessageCircle className="w-5 h-5 text-emerald-200 fill-emerald-200" />
                <span>{t.btnWhatsApp}</span>
              </a>

              {/* Instant Quote Express Button */}
              <button
                onClick={onOpenQuote}
                className="bg-white/15 hover:bg-white/25 text-white font-bold text-sm px-5 py-3.5 rounded-xl border border-white/30 backdrop-blur-md transition-all flex items-center justify-center gap-2"
              >
                <Calculator className="w-4 h-4 text-amber-300" />
                <span>{t.btnCalcQuote}</span>
              </button>

            </div>

            {/* Office Telephone Alternative */}
            <div className="text-xs text-slate-300 flex items-center gap-2 pt-1 font-medium">
              <span>{t.phoneMain}</span>
              <a href="tel:+34722426888" className="text-amber-400 hover:underline font-bold text-sm">
                +34 722 426 888
              </a>
            </div>

          </div>

          {/* Right Column: High Conversion Fast Quote Card */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900/90 dark:bg-slate-900/95 border-2 border-[#16C416] rounded-2xl p-6 sm:p-7 shadow-2xl backdrop-blur-xl relative space-y-4">
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="p-2 bg-[#1E5128] text-white rounded-lg font-bold text-xs">
                    RAMÓN 24H
                  </span>
                  <h3 className="font-extrabold text-lg text-white font-header">
                    Presupuesto Inmediato
                  </h3>
                </div>
                <span className="text-xs font-bold text-[#16C416] bg-emerald-950/60 px-2.5 py-1 rounded-md border border-emerald-800">
                  SIN COMPROMISO
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                ¿Necesitas vaciar un piso o retirar sacos de escombro urgentemente? Enviamos camión o furgoneta adaptada en menos de 1 hora.
              </p>

              <div className="space-y-2.5 text-xs text-slate-200">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16C416] shrink-0 mt-0.5" />
                  <span><strong>Sacos de obra, ladrillo, azulejo y yeso:</strong> Carga rápida directa.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16C416] shrink-0 mt-0.5" />
                  <span><strong>Vaciado de muebles, electrodomésticos y trasteros:</strong> Todo incluido.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16C416] shrink-0 mt-0.5" />
                  <span><strong>Chatarra, aluminio, cobre y acondicionadores:</strong> Recogida profesional.</span>
                </div>
              </div>

              {/* Direct WhatsApp Callout in card */}
              <div className="bg-emerald-950/60 border border-emerald-700/50 rounded-xl p-3.5 text-center space-y-2">
                <span className="text-xs font-bold text-emerald-300 block">
                  📸 ¡Envíanos una foto por WhatsApp para precio exacto!
                </span>
                <a
                  href="https://wa.me/34722428888?text=Hola%20Ram%C3%B3n,%20te%20env%C3%ADo%20esta%20foto%20para%20presupuesto"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#16C416] hover:bg-emerald-500 text-black font-extrabold text-sm py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 fill-black" />
                  <span>Enviar Foto a Ramón (+34 722 428 888)</span>
                </a>
              </div>

              <div className="text-center pt-1">
                <button
                  onClick={onOpenContact}
                  className="text-xs font-semibold text-slate-400 hover:text-white underline transition-colors"
                >
                  O prefiere rellenar el formulario de contacto web &rarr;
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
