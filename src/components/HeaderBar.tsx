import React, { useState } from 'react';
import { Sun, Moon, PhoneCall, MessageSquare, Globe, ChevronDown, Menu, X, Truck, ShieldAlert } from 'lucide-react';
import { Language, Theme } from '../types';
import { translations } from '../translations';

interface HeaderBarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  onOpenContact: () => void;
  onOpenBlog: () => void;
  onOpenQuote: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  lang,
  setLang,
  theme,
  toggleTheme,
  onOpenContact,
  onOpenBlog,
  onOpenQuote,
}) => {
  const t = translations[lang];
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'ca', name: 'Català', flag: '🇦🇩' },
  ];

  const currentLangObj = languages.find((l) => l.code === lang) || languages[0];

  return (
    <header className="sticky top-0 z-50 w-full shadow-lg font-sans">
      {/* Bright Green Top Bar (#16C416) */}
      <div className="bg-[#16C416] text-black px-3 py-2 text-xs md:text-sm font-semibold border-b border-black/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          
          {/* Logo & Running Subtext */}
          <div className="flex items-center gap-3 overflow-hidden w-full md:w-auto">
            <div className="flex items-center gap-1.5 bg-black text-white px-2.5 py-1 rounded font-black tracking-wider text-xs md:text-sm shrink-0 uppercase shadow-sm">
              <Truck className="w-4 h-4 text-[#FF6B00]" />
              <span>EL CHATARRERO</span>
            </div>
            
            {/* Ticker / Running details */}
            <div className="relative overflow-hidden w-full md:max-w-xl text-black font-bold whitespace-nowrap">
              <div className="animate-marquee inline-block">
                <span>{t.topSubtext}</span>
                <span className="ml-8">{t.topSubtext}</span>
              </div>
            </div>
          </div>

          {/* Controls: Theme Switch, Language Selector, Urgent Direct Call */}
          <div className="flex items-center justify-end gap-3 shrink-0 w-full md:w-auto">
            
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="flex items-center gap-1.5 bg-black/10 hover:bg-black/20 text-black px-2.5 py-1 rounded-full text-xs font-bold transition-all"
              title={theme === 'dark' ? 'Modo Día' : 'Modo Noche'}
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                  <span className="hidden sm:inline">Día</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-slate-800 fill-slate-800" />
                  <span className="hidden sm:inline">Noche</span>
                </>
              )}
            </button>

            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1 bg-black text-white px-2.5 py-1 rounded-md text-xs font-bold hover:bg-slate-900 transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-[#FF6B00]" />
                <span>{currentLangObj.flag} {currentLangObj.code.toUpperCase()}</span>
                <ChevronDown className="w-3 h-3 ml-0.5" />
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 mt-1 w-36 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-md shadow-xl border border-slate-200 dark:border-slate-800 py-1 z-50">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs font-medium flex items-center gap-2 hover:bg-emerald-50 dark:hover:bg-slate-800 ${
                        lang === l.code ? 'font-bold text-[#1E5128] dark:text-emerald-400' : ''
                      }`}
                    >
                      <span>{l.flag}</span>
                      <span>{l.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Direct Call Quick Link */}
            <a
              href="tel:+34722428888"
              className="flex items-center gap-1 bg-[#1E5128] text-white px-2.5 py-1 rounded-md text-xs font-bold hover:bg-emerald-900 transition-colors shadow-sm"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span className="tracking-tight">722 428 888</span>
            </a>

          </div>
        </div>
      </div>

      {/* Main Navigation Bar (#1E5128 Primary) */}
      <nav className="bg-[#1E5128] text-white px-4 py-3 shadow-md border-b border-emerald-950">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => scrollToSection('hero')}
              className="text-left group focus:outline-none"
            >
              <span className="font-extrabold text-xl md:text-2xl tracking-tight text-white group-hover:text-amber-400 transition-colors block font-header">
                EL CHATARRERO
              </span>
              <span className="text-[11px] font-semibold text-emerald-200 block tracking-wide">
                MADRID • RETIRADA DE ESCOMBROS Y VACIADOS 24/7
              </span>
            </button>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6 text-sm font-bold tracking-wide">
            <button
              onClick={() => scrollToSection('hero')}
              className="hover:text-[#FF6B00] transition-colors py-1"
            >
              {t.navInicio}
            </button>
            <button
              onClick={() => scrollToSection('servicios')}
              className="hover:text-[#FF6B00] transition-colors py-1"
            >
              {t.navServicios}
            </button>
            <button
              onClick={() => scrollToSection('contacto')}
              className="hover:text-[#FF6B00] transition-colors py-1"
            >
              {t.navContacto}
            </button>
            <button
              onClick={onOpenBlog}
              className="hover:text-[#FF6B00] transition-colors py-1"
            >
              {t.navBlog}
            </button>
          </div>

          {/* Action Button: ¿Hablamos? + Mobile Menu Button */}
          <div className="flex items-center gap-3">
            {/* ¿Hablamos? Security Orange Button (#FF6B00) */}
            <button
              onClick={onOpenContact}
              className="bg-[#FF6B00] hover:bg-orange-600 text-white font-extrabold text-sm px-4 py-2 rounded-lg shadow-md hover:shadow-orange-500/20 active:scale-95 transition-all flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>{t.btnHablamos}</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 text-white hover:text-emerald-200 focus:outline-none"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-emerald-800 flex flex-col gap-3 font-semibold text-sm">
            <button
              onClick={() => scrollToSection('hero')}
              className="text-left py-2 px-3 rounded hover:bg-emerald-800 transition-colors"
            >
              {t.navInicio}
            </button>
            <button
              onClick={() => scrollToSection('servicios')}
              className="text-left py-2 px-3 rounded hover:bg-emerald-800 transition-colors"
            >
              {t.navServicios}
            </button>
            <button
              onClick={() => scrollToSection('contacto')}
              className="text-left py-2 px-3 rounded hover:bg-emerald-800 transition-colors"
            >
              {t.navContacto}
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBlog();
              }}
              className="text-left py-2 px-3 rounded hover:bg-emerald-800 transition-colors"
            >
              {t.navBlog}
            </button>
            
            <div className="flex gap-2 pt-2 border-t border-emerald-800">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full bg-emerald-900 text-emerald-100 py-2 rounded text-center text-xs font-bold"
              >
                {t.btnCalcQuote}
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
