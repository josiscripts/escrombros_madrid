import React, { useState } from 'react';
import { X, Calculator, CheckCircle2, Phone, MessageCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { Language, QuoteRequest } from '../types';
import { translations } from '../translations';

interface QuoteEstimatorModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
}

export const QuoteEstimatorModal: React.FC<QuoteEstimatorModalProps> = ({
  lang,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const t = translations[lang];

  const [request, setRequest] = useState<QuoteRequest>({
    volumeM3: 3,
    floorLevel: 1,
    hasElevator: true,
    wasteType: 'escombros',
    urgency: 'normal',
  });

  const [estimate, setEstimate] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const calculateQuote = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      });
      const data = await res.json();
      if (data.success) {
        setEstimate(data.estimatedEUR);
      }
    } catch (e) {
      console.error(e);
      // Fallback local estimation calculation
      let base = request.volumeM3 * 35;
      if (!request.hasElevator) base += request.floorLevel * 15;
      if (request.urgency === 'immediato') base *= 1.15;
      setEstimate(Math.max(50, Math.round(base)));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-[#1C2420] border-2 border-[#16C416] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-full bg-slate-100 dark:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Calculator className="w-6 h-6 text-[#FF6B00]" />
            <h3 className="font-extrabold text-xl sm:text-2xl text-[#212529] dark:text-white font-header">
              {t.quoteTitle}
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {t.quoteDesc}
          </p>
        </div>

        {/* Controls */}
        <div className="space-y-4 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
          
          {/* Volume m3 slider / input */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center font-bold">
              <span>{t.lblVolume}</span>
              <span className="text-[#1E5128] dark:text-emerald-400 font-extrabold text-base">
                {request.volumeM3} m³ (~{request.volumeM3 * 20} sacos)
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={25}
              value={request.volumeM3}
              onChange={(e) => setRequest({ ...request, volumeM3: parseInt(e.target.value) })}
              className="w-full accent-[#1E5128] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>1 m³ (Pequeño)</span>
              <span>10 m³ (Piso entero)</span>
              <span>25 m³ (Nave/Obra grande)</span>
            </div>
          </div>

          {/* Waste Type */}
          <div className="space-y-1.5">
            <label className="block font-bold">{t.lblWasteType}</label>
            <select
              value={request.wasteType}
              onChange={(e) => setRequest({ ...request, wasteType: e.target.value as any })}
              className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl font-medium"
            >
              <option value="escombros">{t.wasteEscombros}</option>
              <option value="muebles">{t.wasteMuebles}</option>
              <option value="metal">{t.wasteMetal}</option>
              <option value="pesado">{t.wastePesado}</option>
            </select>
          </div>

          {/* Floor & Elevator */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block font-bold">{t.lblFloor}</label>
              <input
                type="number"
                min={0}
                max={15}
                value={request.floorLevel}
                onChange={(e) => setRequest({ ...request, floorLevel: parseInt(e.target.value) || 0 })}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-bold">{t.lblElevator}</label>
              <button
                type="button"
                onClick={() => setRequest({ ...request, hasElevator: !request.hasElevator })}
                className={`w-full py-2.5 px-3 rounded-xl border text-xs font-bold transition-colors ${
                  request.hasElevator
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                    : 'bg-amber-100 text-amber-900 border-amber-300'
                }`}
              >
                {request.hasElevator ? 'Sí, Hay Ascensor' : 'No, Solo Escaleras'}
              </button>
            </div>
          </div>

          {/* Urgency */}
          <div className="space-y-1.5">
            <label className="block font-bold">{t.lblUrgency}</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setRequest({ ...request, urgency: 'normal' })}
                className={`py-2 px-2 rounded-lg border text-xs font-bold ${
                  request.urgency === 'normal'
                    ? 'bg-[#1E5128] text-white border-[#1E5128]'
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                {t.urgencyNormal}
              </button>
              <button
                type="button"
                onClick={() => setRequest({ ...request, urgency: 'urgente' })}
                className={`py-2 px-2 rounded-lg border text-xs font-bold ${
                  request.urgency === 'urgente'
                    ? 'bg-[#FF6B00] text-white border-[#FF6B00]'
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                {t.urgencyUrgente}
              </button>
              <button
                type="button"
                onClick={() => setRequest({ ...request, urgency: 'immediato' })}
                className={`py-2 px-2 rounded-lg border text-xs font-bold ${
                  request.urgency === 'immediato'
                    ? 'bg-red-600 text-white border-red-600'
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                {t.urgencyImmediato}
              </button>
            </div>
          </div>

          <button
            onClick={calculateQuote}
            disabled={loading}
            className="w-full bg-[#16C416] hover:bg-emerald-400 text-black font-extrabold text-sm py-3 px-4 rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
          >
            <span>{loading ? 'Calculando...' : t.btnCalculate}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

        </div>

        {/* Calculation Result */}
        {estimate !== null && (
          <div className="bg-emerald-50 dark:bg-emerald-950/80 border-2 border-[#16C416] rounded-xl p-5 text-center space-y-3">
            <span className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider block">
              {t.quoteResultLabel}
            </span>
            <div className="text-4xl font-black text-[#1E5128] dark:text-emerald-400 font-header">
              ~{estimate} € <span className="text-sm font-normal text-slate-500">IVA incl.</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
              {t.quoteNote}
            </p>

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <a
                href={`https://wa.me/34722428888?text=Hola%20Ram%C3%B3n,%20he%20calculado%20un%20presupuesto%20de%20~${estimate}%E2%82%AC%20para%20${request.volumeM3}m3`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-[#FF6B00] hover:bg-orange-600 text-white font-extrabold text-xs py-2.5 px-3 rounded-lg flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
                <span>Confirmar por WhatsApp</span>
              </a>

              <a
                href="tel:+34722428888"
                className="flex-1 bg-[#1E5128] text-white font-extrabold text-xs py-2.5 px-3 rounded-lg flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Llamar a Ramón</span>
              </a>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
