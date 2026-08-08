import React from 'react';
import { X, ShieldCheck, FileText, Cookie } from 'lucide-react';
import { Language } from '../types';

interface LegalModalsProps {
  activeType: 'privacy' | 'legal' | 'cookies' | null;
  onClose: () => void;
  lang: Language;
}

export const LegalModals: React.FC<LegalModalsProps> = ({ activeType, onClose, lang }) => {
  if (!activeType) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-white dark:bg-[#1C2420] border-2 border-[#16C416] rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 relative max-h-[85vh] overflow-y-auto">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-full bg-slate-100 dark:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {activeType === 'privacy' && (
          <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <ShieldCheck className="w-6 h-6 text-[#16C416]" />
              <h3 className="font-extrabold text-xl text-[#212529] dark:text-white font-header">
                Política de Privacidad
              </h3>
            </div>

            <p className="font-bold text-[#1E5128] dark:text-emerald-400">
              Cumplimiento RGPD (Reglamento General de Protección de Datos - UE 2016/679) y LOPDGDD 3/2018.
            </p>

            <div className="space-y-3">
              <p><strong>1. Responsable del tratamiento:</strong> Ramón ("EL CHATARRERO"), con correo oficial <code>ramon.elchatarrero@hotmail.es</code> y teléfono de contacto <code>+34 722 428 888</code>, registrado en la Comunidad de Madrid.</p>

              <p><strong>2. Finalidad de los datos:</strong> Los datos personales facilitados a través de formularios de contacto (nombre, email, teléfono, dirección de obra, tipo de residuos) se utilizarán exclusivamente para elaborar presupuestos de recogida de escombros, gestión de contenedores y vaciado de inmuebles.</p>

              <p><strong>3. Legitimación:</strong> Consentimiento explícito del usuario al marcar la casilla obligatoria de aceptación previa al envío.</p>

              <p><strong>4. Conservación de datos:</strong> Los datos se conservarán durante el tiempo estrictamente necesario para la prestación del servicio y cumplimiento de obligaciones fiscales asociadas a la gestión de residuos.</p>

              <p><strong>5. Derechos del usuario:</strong> Puede ejercer sus derechos de acceso, rectificación, supresión, limitación y oposición mediante escrito a <code>ramon.elchatarrero@hotmail.es</code> adjuntando fotocopia de documento identificativo.</p>
            </div>
          </div>
        )}

        {activeType === 'legal' && (
          <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <FileText className="w-6 h-6 text-[#FF6B00]" />
              <h3 className="font-extrabold text-xl text-[#212529] dark:text-white font-header">
                Aviso Legal
              </h3>
            </div>

            <p className="font-bold text-[#1E5128] dark:text-emerald-400">
              Información general del sitio web oficial de EL CHATARRERO Madrid.
            </p>

            <div className="space-y-3">
              <p><strong>1. Titularidad:</strong> El presente sitio web es operado por Ramón, titular de los servicios de recogida de chatarra, escombros, vaciados y portes en la Comunidad de Madrid.</p>

              <p><strong>2. Contacto directo:</strong> Teléfonos de atención <code>+34 722 426 888</code> y <code>+34 722 428 888</code>. Correo oficial: <code>ramon.elchatarrero@hotmail.es</code> / <code>k.g.f@hotmail.es</code>.</p>

              <p><strong>3. Propiedad Intelectual:</strong> Todos los contenidos, marcas, logos ("EL CHATARRERO"), fotografías e ilustraciones del sitio web pertenecen a su titular o cuentan con licencias correspondientes. Queda prohibida su reproducción sin autorización explícita.</p>

              <p><strong>4. Responsabilidad de Contenidos:</strong> La información contenida en la web se ofrece a título orientativo. Los presupuestos definitivos se confirman telefónicamente o in situ por Ramón tras inspección del volumen de residuos.</p>
            </div>
          </div>
        )}

        {activeType === 'cookies' && (
          <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Cookie className="w-6 h-6 text-amber-500" />
              <h3 className="font-extrabold text-xl text-[#212529] dark:text-white font-header">
                Política de Cookies
              </h3>
            </div>

            <p className="font-bold text-[#1E5128] dark:text-emerald-400">
              Explicación técnica sobre el uso de cookies en nuestro sitio web.
            </p>

            <div className="space-y-3">
              <p><strong>1. ¿Qué es una cookie?</strong> Una cookie es un pequeño archivo almacenado en el navegador del usuario para recordar sus preferencias de navegación (modo día/noche, idioma seleccionado, consentimiento de privacidad).</p>

              <p><strong>2. Tipos de cookies utilizadas:</strong>
                <br />• <strong>Cookies Técnicas / Esenciales:</strong> Necesarias para la navegación y guardar sus preferencias guardadas en la base de datos backend.
                <br />• <strong>Cookies Analíticas (Opcionales):</strong> Permiten medir el volumen de visitas a las secciones de la web.
              </p>

              <p><strong>3. Control de preferencias:</strong> Puede modificar sus opciones en cualquier momento pulsando el botón "Preferencias" del banner inferior.</p>
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-right">
          <button
            onClick={onClose}
            className="bg-[#1E5128] text-white font-bold text-xs px-5 py-2.5 rounded-lg hover:bg-emerald-800 transition-colors"
          >
            Aceptar y Cerrar
          </button>
        </div>

      </div>
    </div>
  );
};
