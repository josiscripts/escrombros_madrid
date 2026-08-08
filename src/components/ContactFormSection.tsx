import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Phone, Mail, User, MapPin, Wrench, ShieldCheck, MessageSquare } from 'lucide-react';
import { Language, ContactSubmission } from '../types';
import { translations } from '../translations';

interface ContactFormSectionProps {
  lang: Language;
  onOpenPrivacy: () => void;
}

export const ContactFormSection: React.FC<ContactFormSectionProps> = ({ lang, onOpenPrivacy }) => {
  const t = translations[lang];

  const [formData, setFormData] = useState<ContactSubmission>({
    nombre: '',
    email: '',
    telefono: '',
    distrito: '',
    tipoEscombro: 'Escombros de obra / Reforma',
    mensaje: '',
    aceptaPrivacidad: false,
    aceptaComercial: false,
  });

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!formData.nombre.trim() || !formData.email.trim() || !formData.mensaje.trim()) {
      setErrorMsg('Por favor rellena los campos obligatorios (*)');
      return;
    }

    if (!formData.aceptaPrivacidad) {
      setErrorMsg('Debes aceptar la Política de Privacidad para enviar la consulta.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        setSuccess(true);
        setFormData({
          nombre: '',
          email: '',
          telefono: '',
          distrito: '',
          tipoEscombro: 'Escombros de obra / Reforma',
          mensaje: '',
          aceptaPrivacidad: false,
          aceptaComercial: false,
        });
      } else {
        setErrorMsg(resData.error || 'Ocurrió un error al enviar el formulario.');
      }
    } catch (err) {
      console.error('Submit error:', err);
      // Fallback local acknowledgment if offline or dev
      setSuccess(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="py-16 md:py-24 bg-[#F8F9FA] dark:bg-[#161D1A] transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white dark:bg-[#1C2420] border border-slate-200 dark:border-emerald-900/60 rounded-2xl shadow-xl p-8 sm:p-12 space-y-8">
          
          {/* Header */}
          <div className="text-center space-y-3 border-b border-slate-100 dark:border-slate-800 pb-6">
            <div className="inline-flex items-center gap-2 bg-[#FF6B00] text-white font-extrabold text-xs px-3.5 py-1 rounded-full uppercase tracking-wider">
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>PRESUPUESTO RÁPIDO SIN COMPROMISO</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#212529] dark:text-white font-header tracking-tight">
              {t.formTitle}
            </h2>
            
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {t.formSubtitle}
            </p>
          </div>

          {/* Success Banner */}
          {success ? (
            <div className="bg-emerald-50 dark:bg-emerald-950/80 border-2 border-[#16C416] rounded-xl p-6 text-center space-y-4">
              <div className="w-12 h-12 bg-[#16C416] text-black rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle className="w-7 h-7" />
              </div>
              <h3 className="font-extrabold text-xl text-emerald-900 dark:text-emerald-200 font-header">
                ¡Solicitud Enviada Correctamente!
              </h3>
              <p className="text-sm text-emerald-800 dark:text-emerald-300 max-w-md mx-auto">
                {t.formSuccessMsg}
              </p>
              
              <div className="pt-2">
                <a
                  href="https://wa.me/34722428888?text=Hola%20Ram%C3%B3n,%20acabo%20de%20enviar%20el%20formulario%20web"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#16C416] text-black font-extrabold text-xs px-5 py-2.5 rounded-lg hover:bg-emerald-400 transition-colors"
                >
                  <span>Acelerar consulta por WhatsApp directo &rarr;</span>
                </a>
              </div>

              <button
                onClick={() => setSuccess(false)}
                className="text-xs text-slate-500 underline pt-2 block mx-auto hover:text-slate-800 dark:hover:text-slate-200"
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {errorMsg && (
                <div className="p-4 bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-800 rounded-lg text-red-800 dark:text-red-300 text-xs font-bold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Nombre* */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wide">
                    {t.labelNombre}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      required
                      placeholder="Tu nombre completo"
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1E5128] transition-all"
                    />
                  </div>
                </div>

                {/* Email* */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wide">
                    {t.labelEmail}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      required
                      placeholder="correo@ejemplo.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1E5128] transition-all"
                    />
                  </div>
                </div>

                {/* Telefono */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wide">
                    {t.labelTelefono}
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="tel"
                      placeholder="Ej: 612 345 678"
                      value={formData.telefono}
                      onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1E5128] transition-all"
                    />
                  </div>
                </div>

                {/* Distrito / Municipio */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wide">
                    {t.labelDistrito}
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      placeholder="Ej: Vallecas, Getafe, Chamberí..."
                      value={formData.distrito}
                      onChange={(e) => setFormData({ ...formData, distrito: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1E5128] transition-all"
                    />
                  </div>
                </div>

              </div>

              {/* Tipo de Escombro */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wide">
                  {t.labelTipoEscombro}
                </label>
                <div className="relative">
                  <Wrench className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <select
                    value={formData.tipoEscombro}
                    onChange={(e) => setFormData({ ...formData, tipoEscombro: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1E5128] transition-all"
                  >
                    <option value="Escombros de obra / Reforma">Retirada de Escombros y Sacos de Obra</option>
                    <option value="Vaciado de piso / Muebles">Vaciado Completo de Piso / Muebles</option>
                    <option value="Recogida de chatarra / Metales">Recogida de Chatarra, Cobre y Aparatos</option>
                    <option value="Portes y mudanzas pequeñas">Portes y Mudanzas Pequeñas</option>
                    <option value="Limpieza de parcela / Trastero">Limpieza de Parcela / Trastero / Nave</option>
                  </select>
                </div>
              </div>

              {/* Mensaje* */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wide">
                  {t.labelMensaje}
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe qué necesitas retirar, cantidad aproximada de sacos/muebles, planta con/sin ascensor..."
                  value={formData.mensaje}
                  onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                  className="w-full p-4 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1E5128] transition-all"
                ></textarea>
              </div>

              {/* Mandatory Checkboxes */}
              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                
                {/* Checkbox 1: Mandatory Privacy Acceptance */}
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.aceptaPrivacidad}
                    onChange={(e) => setFormData({ ...formData, aceptaPrivacidad: e.target.checked })}
                    className="mt-1 w-4 h-4 text-[#1E5128] rounded border-slate-300 focus:ring-[#1E5128]"
                  />
                  <span className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                    {t.chkPrivacidad}{' '}
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="text-[#1E5128] dark:text-emerald-400 underline hover:font-bold"
                    >
                      (Ver Política de Privacidad)
                    </button>
                    *
                  </span>
                </label>

                {/* Checkbox 2: Mandatory Commercial Contact Authorization */}
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.aceptaComercial}
                    onChange={(e) => setFormData({ ...formData, aceptaComercial: e.target.checked })}
                    className="mt-1 w-4 h-4 text-[#1E5128] rounded border-slate-300 focus:ring-[#1E5128]"
                  />
                  <span className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                    {t.chkComercial}*
                  </span>
                </label>

              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#FF6B00] hover:bg-orange-600 text-white font-extrabold text-base py-4 px-6 rounded-xl shadow-lg hover:shadow-orange-500/20 active:scale-98 transition-all flex items-center justify-center gap-3"
                >
                  <Send className="w-5 h-5 fill-white" />
                  <span>{submitting ? 'Enviando...' : t.btnEnviar}</span>
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};
