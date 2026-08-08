import React from 'react';
import { Truck, Phone, Mail, MapPin, ArrowUpRight, ShieldCheck, Heart } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface FooterSectionProps {
  lang: Language;
  onOpenPrivacy: () => void;
  onOpenLegal: () => void;
  onOpenCookies: () => void;
  onOpenBlog: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  lang,
  onOpenPrivacy,
  onOpenLegal,
  onOpenCookies,
  onOpenBlog,
}) => {
  const t = translations[lang];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="w-full font-sans">
      {/* Bright Green Top Band (#16C416) repeating logo and owner contact lines */}
      <div className="bg-[#16C416] text-black py-6 px-4 border-t-4 border-[#1E5128]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-black text-white rounded-lg">
              <Truck className="w-6 h-6 text-[#FF6B00]" />
            </div>
            <div>
              <span className="font-extrabold text-xl font-header tracking-wider uppercase block">
                EL CHATARRERO
              </span>
              <span className="text-xs font-bold text-slate-900 block">
                Atención Directa de Ramón 24h: 722 428 888 | 722 426 888
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-black">
            <a
              href="mailto:ramon.elchatarrero@hotmail.es"
              className="bg-black text-white px-3.5 py-1.5 rounded-lg hover:bg-slate-900 transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>ramon.elchatarrero@hotmail.es</span>
            </a>

            <a
              href="tel:+34722428888"
              className="bg-[#1E5128] text-white px-3.5 py-1.5 rounded-lg hover:bg-emerald-900 transition-colors flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-amber-300" />
              <span>Llamar Directo (+34 722 428 888)</span>
            </a>
          </div>

        </div>
      </div>

      {/* Main Dark Footer Area (#1E5128) */}
      <div className="bg-[#1E5128] text-white pt-12 pb-8 px-4 border-b border-emerald-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Col 1: About Ramón */}
          <div className="space-y-4 md:col-span-1">
            <h4 className="font-extrabold text-lg font-header text-amber-400">
              EL CHATARRERO MADRID
            </h4>
            <p className="text-xs text-emerald-100 leading-relaxed">
              {t.footerTagline}
            </p>
            <div className="text-xs text-emerald-200 space-y-1">
              <p className="flex items-center gap-1.5 font-bold">
                <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" />
                Comunidad de Madrid y alrededores
              </p>
              <p className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#16C416]" />
                Certificado de vertido limpio autorizado
              </p>
            </div>
          </div>

          {/* Col 2: Directory links */}
          <div className="space-y-3">
            <h5 className="font-extrabold text-sm font-header text-white uppercase tracking-wider border-b border-emerald-800 pb-2">
              Navegación
            </h5>
            <ul className="space-y-2 text-xs font-semibold text-emerald-100">
              <li>
                <button onClick={() => scrollToSection('hero')} className="hover:text-amber-300 transition-colors">
                  {t.navInicio}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('servicios')} className="hover:text-amber-300 transition-colors">
                  {t.navServicios}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contacto')} className="hover:text-amber-300 transition-colors">
                  {t.navContacto}
                </button>
              </li>
              <li>
                <button onClick={onOpenBlog} className="hover:text-amber-300 transition-colors">
                  {t.navBlog}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Services Summary */}
          <div className="space-y-3">
            <h5 className="font-extrabold text-sm font-header text-white uppercase tracking-wider border-b border-emerald-800 pb-2">
              Servicios Destacados
            </h5>
            <ul className="space-y-2 text-xs text-emerald-100 font-medium">
              <li>• Retirada de escombros de obra</li>
              <li>• Vaciado de pisos y locales</li>
              <li>• Recogida de chatarra y metales</li>
              <li>• Servicio de contenedor urgente</li>
              <li>• Mudanzas y portes 24/7</li>
            </ul>
          </div>

          {/* Col 4: Legal Links & Direct Call */}
          <div className="space-y-3">
            <h5 className="font-extrabold text-sm font-header text-white uppercase tracking-wider border-b border-emerald-800 pb-2">
              Legal y Contacto
            </h5>
            <ul className="space-y-2 text-xs text-emerald-100 font-semibold">
              <li>
                <button onClick={onOpenPrivacy} className="hover:text-amber-300 transition-colors flex items-center gap-1">
                  <span>{t.linkPrivacidad}</span>
                  <ArrowUpRight className="w-3 h-3 text-[#FF6B00]" />
                </button>
              </li>
              <li>
                <button onClick={onOpenLegal} className="hover:text-amber-300 transition-colors flex items-center gap-1">
                  <span>{t.linkAvisoLegal}</span>
                  <ArrowUpRight className="w-3 h-3 text-[#FF6B00]" />
                </button>
              </li>
              <li>
                <button onClick={onOpenCookies} className="hover:text-amber-300 transition-colors flex items-center gap-1">
                  <span>{t.linkCookies}</span>
                  <ArrowUpRight className="w-3 h-3 text-[#FF6B00]" />
                </button>
              </li>
            </ul>

            <div className="pt-2">
              <span className="text-[11px] text-emerald-200 block font-bold">
                Atención Telefónica 24 horas:
              </span>
              <a href="tel:+34722428888" className="text-amber-300 font-black text-sm hover:underline">
                722 428 888 / 722 426 888
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="max-w-7xl mx-auto pt-6 border-t border-emerald-900 flex flex-col sm:flex-row items-center justify-between text-xs text-emerald-300 gap-2">
          <p>{t.footerCopy}</p>
          <p className="flex items-center gap-1 text-emerald-400">
            <span>Atención profesional en Madrid</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
