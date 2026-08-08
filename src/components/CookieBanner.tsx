import React, { useState, useEffect } from 'react';
import { Cookie, X, Check, ShieldCheck, Settings } from 'lucide-react';
import { Language, CookiePreferences } from '../types';
import { translations } from '../translations';

interface CookieBannerProps {
  lang: Language;
  onOpenCookiesModal: () => void;
  onSavePreferences: (prefs: CookiePreferences) => void;
  initialPrefs?: CookiePreferences;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({
  lang,
  onOpenCookiesModal,
  onSavePreferences,
  initialPrefs,
}) => {
  const t = translations[lang];

  const [visible, setVisible] = useState<boolean>(false);
  const [preferencesModal, setPreferencesModal] = useState<boolean>(false);

  const [prefs, setPrefs] = useState<CookiePreferences>(
    initialPrefs || {
      essential: true,
      analytics: true,
      marketing: false,
      decided: false,
    }
  );

  useEffect(() => {
    // Check if user already decided
    if (!initialPrefs?.decided) {
      setVisible(true);
    }
  }, [initialPrefs]);

  const handleAcceptAll = () => {
    const newPrefs = { essential: true, analytics: true, marketing: true, decided: true };
    setPrefs(newPrefs);
    onSavePreferences(newPrefs);
    setVisible(false);
  };

  const handleRejectAll = () => {
    const newPrefs = { essential: true, analytics: false, marketing: false, decided: true };
    setPrefs(newPrefs);
    onSavePreferences(newPrefs);
    setVisible(false);
  };

  const handleSaveModalPrefs = () => {
    const newPrefs = { ...prefs, decided: true };
    onSavePreferences(newPrefs);
    setPreferencesModal(false);
    setVisible(false);
  };

  if (!visible) {
    return (
      <button
        onClick={() => setVisible(true)}
        className="fixed bottom-4 left-4 z-40 bg-[#1E5128] text-white p-2.5 rounded-full shadow-2xl hover:scale-110 transition-transform border-2 border-[#16C416]"
        title="Configuración de Cookies"
      >
        <Cookie className="w-5 h-5 text-amber-300" />
      </button>
    );
  }

  return (
    <>
      {/* Floating Bottom Cookie Banner */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6 bg-slate-900/95 text-white border-t-4 border-[#16C416] shadow-2xl backdrop-blur-md animate-slideUp font-sans">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-start gap-3 max-w-3xl">
            <Cookie className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
            <div className="space-y-1">
              <span className="text-xs font-black text-[#16C416] uppercase tracking-wider block">
                POLÍTICA Y GESTIÓN DE COOKIES
              </span>
              <p className="text-xs text-slate-200 leading-relaxed font-normal">
                {t.cookieBannerText}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 shrink-0 w-full md:w-auto">
            {/* Preferencias */}
            <button
              onClick={() => setPreferencesModal(true)}
              className="flex-1 sm:flex-none bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs py-2.5 px-4 rounded-lg border border-slate-700 transition-colors flex items-center justify-center gap-1.5"
            >
              <Settings className="w-3.5 h-3.5 text-amber-300" />
              <span>{t.btnPreferencias}</span>
            </button>

            {/* Rechazar */}
            <button
              onClick={handleRejectAll}
              className="flex-1 sm:flex-none bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs py-2.5 px-4 rounded-lg border border-slate-700 transition-colors"
            >
              {t.btnRechazar}
            </button>

            {/* Aceptar */}
            <button
              onClick={handleAcceptAll}
              className="flex-1 sm:flex-none bg-[#FF6B00] hover:bg-orange-600 text-white font-black text-xs py-2.5 px-5 rounded-lg shadow-md transition-colors"
            >
              {t.btnAceptar}
            </button>
          </div>

        </div>
      </div>

      {/* Preferences Detailed Modal */}
      {preferencesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-white dark:bg-[#1C2420] border-2 border-[#16C416] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6 relative max-h-[85vh] overflow-y-auto">
            
            <button
              onClick={() => setPreferencesModal(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-full bg-slate-100 dark:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-4">
              <h3 className="font-extrabold text-xl text-[#212529] dark:text-white font-header">
                {t.cookieModalTitle}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Guarda tus preferencias de cookies en la base de datos backend de manera segura:
              </p>
            </div>

            <div className="space-y-4 text-xs sm:text-sm">
              
              {/* Essential */}
              <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-100 block">
                    {t.cookieEssential}
                  </span>
                  <span className="text-[11px] text-slate-400">Puntuales para mantener la navegación activa.</span>
                </div>
                <input type="checkbox" disabled checked className="w-4 h-4 text-[#1E5128]" />
              </div>

              {/* Analytics */}
              <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between cursor-pointer">
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-100 block">
                    {t.cookieAnalytics}
                  </span>
                  <span className="text-[11px] text-slate-400">Estadísticas anónimas de visitas.</span>
                </div>
                <input
                  type="checkbox"
                  checked={prefs.analytics}
                  onChange={(e) => setPrefs({ ...prefs, analytics: e.target.checked })}
                  className="w-4 h-4 text-[#1E5128] rounded"
                />
              </div>

              {/* Marketing */}
              <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between cursor-pointer">
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-100 block">
                    {t.cookieMarketing}
                  </span>
                  <span className="text-[11px] text-slate-400">Promociones personalizadas.</span>
                </div>
                <input
                  type="checkbox"
                  checked={prefs.marketing}
                  onChange={(e) => setPrefs({ ...prefs, marketing: e.target.checked })}
                  className="w-4 h-4 text-[#1E5128] rounded"
                />
              </div>

            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-right">
              <button
                onClick={handleSaveModalPrefs}
                className="bg-[#1E5128] text-white font-extrabold text-xs px-6 py-3 rounded-xl shadow-lg hover:bg-emerald-800 transition-colors"
              >
                {t.btnSavePrefs}
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
