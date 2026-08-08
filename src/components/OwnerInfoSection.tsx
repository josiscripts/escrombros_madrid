import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Clock, ShieldCheck, UserCheck, Star, Award, ChevronRight } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';
import ramonPhotoImg from '../assets/images/ramon_owner_1786216499120.jpg';

interface OwnerInfoSectionProps {
  lang: Language;
}

export const OwnerInfoSection: React.FC<OwnerInfoSectionProps> = ({ lang }) => {
  const t = translations[lang];

  const districtsAndTowns = [
    'Madrid Centro', 'Chamberí', 'Moncloa-Aravaca', 'Carabanchel', 'Puente de Vallecas',
    'Usera', 'Tetúan', 'Salamanca', 'Chamartín', 'Fuencarral-El Pardo', 'Villaverde',
    'Alcobendas', 'San Sebastián de los Reyes', 'Getafe', 'Leganés', 'Fuenlabrada',
    'Móstoles', 'Alcorcón', 'Alcalá de Henares', 'Torrejón de Ardoz', 'Rivas-Vaciamadrid',
    'Pozuelo de Alarcón', 'Las Rozas', 'Majadahonda', 'Parla', 'Collado Villalba'
  ];

  const [selectedZone, setSelectedZone] = useState<string>('Madrid Centro');

  return (
    <section className="py-16 md:py-24 bg-white dark:bg-[#121614] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro text header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 bg-[#FF6B00]/10 text-[#FF6B00] font-black text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            <UserCheck className="w-4 h-4" />
            <span>SIN INTERMEDIARIOS • TRATO DIRECTO CON EL DUENO</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#212529] dark:text-white font-header tracking-tight">
            {t.ownerSectionTitle}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.ownerIntro}
          </p>
        </div>

        {/* Owner Ramón Profile Card + Contact Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-14">
          
          {/* Ramón's Profile Banner (5 cols) */}
          <div className="lg:col-span-5 bg-[#1E5128] text-white rounded-2xl p-6 sm:p-8 shadow-xl border-t-4 border-[#FF6B00] space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-4 border-[#16C416] shadow-lg shrink-0 bg-slate-800">
                <img
                  src={ramonPhotoImg}
                  alt="Ramón El Chatarrero - Dueño y Encargado"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="font-extrabold text-xl sm:text-2xl font-header leading-tight">
                  {t.ramonTitle}
                </h3>
                <p className="text-xs sm:text-sm text-emerald-200 font-medium pt-1">
                  {t.ramonSubtitle}
                </p>
                <div className="flex items-center gap-1 text-amber-400 text-xs font-bold pt-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span className="text-white ml-1">(4.9/5 reseña clientes)</span>
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed border-t border-emerald-800/80 pt-4">
              {t.ramonExperience}
            </p>

            <div className="bg-black/20 rounded-xl p-4 space-y-3 text-xs">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#16C416]" />
                <span className="font-bold">Horario: 24 Horas / 365 Días al Año</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#FF6B00]" />
                <span className="font-bold">Licencia de transporte de residuos autorizada</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
                <span className="font-bold">Factura oficial y gestión con punto limpio</span>
              </div>
            </div>

            <a
              href="https://wa.me/34722428888?text=Hola%20Ram%C3%B3n,%20quisiera%20consultar%20sobre..."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#FF6B00] hover:bg-orange-600 text-white font-extrabold text-sm py-3 px-4 rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Hablar con Ramón por WhatsApp Ahora</span>
            </a>
          </div>

          {/* Direct Contact Numbers & Official Emails (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Direct Phone Numbers Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Phone 1: 722 426 888 */}
              <div className="bg-[#F8F9FA] dark:bg-[#1C2420] border-2 border-slate-200 dark:border-emerald-900/60 rounded-xl p-5 shadow-md space-y-2 hover:border-[#16C416] transition-colors">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 block">
                  {t.phoneMain}
                </span>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#16C416] text-black rounded-lg shrink-0">
                    <Phone className="w-5 h-5 fill-black" />
                  </div>
                  <div>
                    <a
                      href="tel:+34722426888"
                      className="font-black text-xl text-[#212529] dark:text-white hover:text-[#FF6B00] transition-colors font-header"
                    >
                      +34 722 426 888
                    </a>
                    <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 block">
                      Atención al cliente y citas
                    </span>
                  </div>
                </div>
              </div>

              {/* Phone 2: Ramón Direct 722 428 888 */}
              <div className="bg-[#F8F9FA] dark:bg-[#1C2420] border-2 border-[#FF6B00] rounded-xl p-5 shadow-md space-y-2 relative">
                <span className="absolute -top-3 right-3 bg-[#FF6B00] text-white text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                  DIRECTO RAMÓN 24H
                </span>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 block">
                  {t.phoneRamon}
                </span>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#FF6B00] text-white rounded-lg shrink-0">
                    <Phone className="w-5 h-5 fill-white" />
                  </div>
                  <div>
                    <a
                      href="tel:+34722428888"
                      className="font-black text-xl text-[#212529] dark:text-white hover:text-[#FF6B00] transition-colors font-header"
                    >
                      +34 722 428 888
                    </a>
                    <span className="text-[11px] font-semibold text-orange-600 dark:text-orange-400 block">
                      Móvil personal y Urgencias
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Official Emails Card */}
            <div className="bg-[#F8F9FA] dark:bg-[#1C2420] border-2 border-slate-200 dark:border-emerald-900/60 rounded-xl p-6 shadow-md space-y-3">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 block uppercase tracking-wider">
                {t.emailOfficial}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-bold">
                <a
                  href="mailto:ramon.elchatarrero@hotmail.es"
                  className="flex items-center gap-2 text-[#1E5128] dark:text-emerald-400 hover:underline p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800"
                >
                  <Mail className="w-4 h-4 text-[#FF6B00]" />
                  <span className="truncate">ramon.elchatarrero@hotmail.es</span>
                </a>

                <a
                  href="mailto:k.g.f@hotmail.es"
                  className="flex items-center gap-2 text-[#1E5128] dark:text-emerald-400 hover:underline p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800"
                >
                  <Mail className="w-4 h-4 text-[#FF6B00]" />
                  <span className="truncate">k.g.f@hotmail.es</span>
                </a>
              </div>
            </div>

            {/* Coverage Zones Badges Selector */}
            <div className="bg-[#F8F9FA] dark:bg-[#1C2420] border border-slate-200 dark:border-emerald-900/60 rounded-xl p-6 shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-sm text-[#212529] dark:text-white font-header flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FF6B00]" />
                  <span>{t.coverageTitle}</span>
                </h4>
                <span className="text-xs text-emerald-700 dark:text-emerald-400 font-bold">
                  Seleccionado: {selectedZone}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                {districtsAndTowns.map((zone) => (
                  <button
                    key={zone}
                    onClick={() => setSelectedZone(zone)}
                    className={`text-xs px-2.5 py-1 rounded-md transition-colors font-medium border ${
                      selectedZone === zone
                        ? 'bg-[#1E5128] text-white border-[#1E5128] font-bold'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-[#16C416]'
                    }`}
                  >
                    {zone}
                  </button>
                ))}
              </div>

              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-lg text-xs text-emerald-800 dark:text-emerald-300 font-medium flex items-center justify-between">
                <span>¿Tu municipio no aparece? Desplazamiento garantizado a <strong>TODA LA COMUNIDAD DE MADRID</strong>.</span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
