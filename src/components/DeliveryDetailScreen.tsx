import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  MapPin, 
  Navigation, 
  Phone, 
  MessageCircle, 
  Package, 
  Banknote, 
  CheckCircle2, 
  AlertTriangle, 
  Check, 
  ShieldCheck, 
  Info, 
  ExternalLink,
  Flame,
  ChevronDown,
  Clock,
  Sparkles,
  RefreshCw,
  Copy
} from 'lucide-react';
import { DeliveryStop, FailureReason } from '../types';
import { 
  formatARS, 
  getMapsUrl, 
  getWazeUrl, 
  getWhatsAppUrl 
} from '../utils/formatters';
import { CashConfirmModal } from './CashConfirmModal';
import { DeliveryIssueModal } from './DeliveryIssueModal';
import confetti from 'canvas-confetti';

interface DeliveryDetailScreenProps {
  stop: DeliveryStop;
  onBack: () => void;
  onMarkDelivered: (stopId: string, details?: { receivedBy?: string; notes?: string }) => void;
  onMarkFailed: (stopId: string, reason: FailureReason, note: string) => void;
  onResetStopStatus: (stopId: string) => void;
}

export const DeliveryDetailScreen: React.FC<DeliveryDetailScreenProps> = ({
  stop,
  onBack,
  onMarkDelivered,
  onMarkFailed,
  onResetStopStatus,
}) => {
  const [isCashModalOpen, setIsCashModalOpen] = useState(false);
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [isMealsExpanded, setIsMealsExpanded] = useState(true);

  const isDelivered = stop.status === 'delivered';
  const isFailed = stop.status === 'failed';
  const isCash = stop.paymentMethod === 'cash';

  const handleDeliveryClick = () => {
    if (isCash) {
      setIsCashModalOpen(true);
    } else {
      // Direct completion for prepaid
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
      });
      onMarkDelivered(stop.id, { receivedBy: stop.clientName, notes: 'Pago online verificado' });
    }
  };

  const handleConfirmCash = (data: { receivedBy?: string; notes?: string }) => {
    setIsCashModalOpen(false);
    onMarkDelivered(stop.id, data);
  };

  const handleConfirmIssue = (reason: FailureReason, note: string) => {
    setIsIssueModalOpen(false);
    onMarkFailed(stop.id, reason, note);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(stop.clientPhone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const fullAddress = `${stop.address}${stop.floorApt ? ` (${stop.floorApt})` : ''}, ${stop.neighborhood}, ${stop.city}`;

  return (
    <div className="min-h-screen bg-[#F0F2EF] flex flex-col pb-28">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-200 px-3 py-2.5 flex items-center justify-between shadow-xs">
        <button
          onClick={onBack}
          className="px-2.5 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 transition-colors flex items-center gap-1 font-bold text-xs cursor-pointer border border-stone-200"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Volver</span>
        </button>

        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-black px-2 py-0.5 rounded-md bg-stone-900 text-white">
            Parada #{stop.orderNumber}
          </span>
          {isDelivered && (
            <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 flex items-center gap-1">
              <Check className="w-3 h-3" /> Entregado
            </span>
          )}
          {isFailed && (
            <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" /> No entregado
            </span>
          )}
        </div>
      </header>

      {/* Main Details Body */}
      <main className="p-3 space-y-3 max-w-lg mx-auto w-full">
        {/* Status Completed / Failed Banner if already executed */}
        {isDelivered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-3 rounded-xl bg-emerald-700 text-white shadow-sm flex items-center justify-between border border-emerald-600"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-black text-sm leading-tight">
                  ¡Pedido Entregado con Éxito!
                </h3>
                <p className="text-[11px] text-emerald-100 mt-0.5">
                  {stop.deliveredAt ? `A las ${stop.deliveredAt}` : 'Registrado'}
                  {stop.receivedBy && ` • Recibió: ${stop.receivedBy}`}
                </p>
              </div>
            </div>
            <button
              onClick={() => onResetStopStatus(stop.id)}
              title="Cambiar estado"
              className="p-1.5 rounded-lg bg-emerald-900 hover:bg-emerald-950 text-emerald-200 transition-colors text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}

        {isFailed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-3 rounded-xl bg-rose-700 text-white shadow-sm flex items-center justify-between border border-rose-600"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-black text-sm leading-tight">
                  Entrega con Incidencia
                </h3>
                <p className="text-[11px] text-rose-100 mt-0.5">
                  Motivo: {stop.failedReason || 'No respondieron'} {stop.failureNote && `(${stop.failureNote})`}
                </p>
              </div>
            </div>
            <button
              onClick={() => onResetStopStatus(stop.id)}
              title="Cambiar estado"
              className="p-1.5 rounded-lg bg-rose-900 hover:bg-rose-950 text-rose-200 transition-colors text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}

        {/* 1. SECCIÓN DE COBRO (CRUCIAL & HIGH CONTRAST) */}
        <div
          className={`rounded-xl p-3.5 border transition-all ${
            isCash
              ? 'bg-amber-500 border-amber-600 text-stone-950 shadow-sm'
              : 'bg-emerald-800 border-emerald-700 text-white shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className={`w-6 h-6 rounded-lg flex items-center justify-center ${isCash ? 'bg-stone-950/15' : 'bg-white/20'}`}>
                {isCash ? (
                  <Banknote className="w-3.5 h-3.5 text-stone-950" />
                ) : (
                  <ShieldCheck className="w-3.5 h-3.5 text-white" />
                )}
              </span>
              <span className={`text-[10px] uppercase font-black tracking-wider ${isCash ? 'text-stone-900' : 'text-emerald-100'}`}>
                {isCash ? 'Cobranza Requerida en Mano' : 'Estado de Pago Online'}
              </span>
            </div>
            <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${isCash ? 'bg-stone-950 text-amber-300' : 'bg-emerald-950 text-emerald-300 border border-emerald-600/50'}`}>
              {isCash ? '💵 EFECTIVO' : '💳 MERCADO PAGO'}
            </span>
          </div>

          <div className="mt-2">
            {isCash ? (
              <div>
                <span className="text-[10px] font-extrabold text-stone-900 uppercase tracking-wider block">
                  COBRAR AL CLIENTE EN PUERTA:
                </span>
                <div className="text-3xl font-black tracking-tight text-stone-950 mt-0.5">
                  {formatARS(stop.amountToCollect)} ARS
                </div>
                <p className="text-[11px] text-stone-900/90 font-semibold mt-0.5">
                  ⚠️ Verificar los billetes antes de entregar la bolsa térmica.
                </p>
              </div>
            ) : (
              <div>
                <span className="text-[10px] font-extrabold text-emerald-200 uppercase tracking-wider block">
                  PAGO YA ACREDITADO:
                </span>
                <div className="text-xl font-black tracking-tight text-white mt-0.5 flex items-center gap-1.5">
                  <span>$ 0 (Ya Pagado)</span>
                  <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                </div>
                <p className="text-[11px] text-emerald-100/90 font-medium mt-0.5">
                  ✓ El cliente ya abonó electrónicamente. No solicitar dinero.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 2. Client & Contact Card */}
        <div className="bg-white rounded-xl p-3.5 border border-stone-200/90 shadow-xs space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[10px] font-black uppercase text-emerald-700 tracking-wider">
                Cliente Receptor
              </span>
              <h2 className="text-base font-black text-stone-900 leading-tight mt-0.5">
                {stop.clientName}
              </h2>
              <p className="text-[11px] text-stone-500 font-medium mt-0.5 flex items-center gap-1">
                <span>Ventana:</span>
                <strong className="text-stone-800">{stop.timeWindow}</strong>
              </p>
            </div>
            
            <button
              onClick={handleCopyPhone}
              className="px-2 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-600 text-[11px] font-bold flex items-center gap-1 border border-stone-200 transition-colors"
            >
              <Copy className="w-3 h-3" />
              <span>{copiedPhone ? 'Copiado' : 'Copiar'}</span>
            </button>
          </div>

          {/* Contact Action Buttons (Compact high density) */}
          <div className="grid grid-cols-2 gap-2">
            {/* WhatsApp Direct */}
            <a
              href={getWhatsAppUrl(stop.clientPhone, stop.clientName, stop.orderNumber, stop.address)}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-xs active:scale-[0.98] transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>WhatsApp</span>
            </a>

            {/* Direct Phone Call */}
            <a
              href={`tel:${stop.clientPhone}`}
              className="py-2.5 px-3 rounded-lg bg-stone-900 hover:bg-stone-800 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-xs active:scale-[0.98] transition-all"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Llamar</span>
            </a>
          </div>

          {/* Client Notes / Apartment Delivery instructions */}
          {stop.clientNotes && (
            <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200/80 flex items-start gap-2">
              <Info className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-black text-amber-900 uppercase tracking-wider block">
                  Instrucciones:
                </span>
                <p className="text-[11px] text-amber-900/90 font-semibold mt-0.5">
                  "{stop.clientNotes}"
                </p>
              </div>
            </div>
          )}
        </div>

        {/* 3. Address & GPS Navigation Card */}
        <div className="bg-white rounded-xl p-3.5 border border-stone-200/90 shadow-xs space-y-3">
          <div>
            <span className="text-[10px] font-black uppercase text-emerald-700 tracking-wider">
              Dirección de Entrega
            </span>
            <div className="flex items-start gap-1.5 mt-0.5">
              <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-black text-stone-900 leading-snug">
                  {stop.address} {stop.floorApt && <span className="text-emerald-800 font-extrabold">({stop.floorApt})</span>}
                </h3>
                <p className="text-[11px] text-stone-500 font-medium">
                  {stop.neighborhood}, {stop.city} (CP {stop.postalCode})
                </p>
              </div>
            </div>
          </div>

          {/* GPS Navigation Buttons */}
          <div className="grid grid-cols-2 gap-2">
            {/* Google Maps */}
            <a
              href={getMapsUrl(stop.address, `${stop.neighborhood}, CABA`)}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-xs active:scale-[0.98] transition-all"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Google Maps</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>

            {/* Waze */}
            <a
              href={getWazeUrl(stop.address, `${stop.neighborhood}, CABA`)}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-lg bg-cyan-700 hover:bg-cyan-600 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-xs active:scale-[0.98] transition-all"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Waze</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          </div>
        </div>

        {/* 4. Order Detail & Meal Items */}
        <div className="bg-white rounded-xl p-3.5 border border-stone-200/90 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-emerald-600" />
              <div>
                <h3 className="text-xs font-black text-stone-900">
                  {stop.packageTitle}
                </h3>
                <span className="text-[11px] font-bold text-emerald-700">
                  {stop.mealsCount} Viandas Frescas
                </span>
              </div>
            </div>
            <div className="px-2.5 py-0.5 rounded-lg bg-stone-900 text-white text-[11px] font-black">
              {stop.thermalBagCode}
            </div>
          </div>

          <div className="pt-2 border-t border-stone-100">
            <div className="flex items-center justify-between text-[11px] font-bold text-stone-500 mb-1.5">
              <span>Menú incluido:</span>
              <button
                onClick={() => setIsMealsExpanded(!isMealsExpanded)}
                className="text-emerald-700 hover:underline flex items-center gap-0.5"
              >
                <span>{isMealsExpanded ? 'Colapsar' : 'Ver todas'}</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${isMealsExpanded ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {isMealsExpanded && (
              <div className="space-y-1.5">
                {stop.mealsList.map((meal, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-lg bg-[#F0F2EF]/70 border border-stone-200 flex items-center justify-between text-[11px]"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 font-black text-[9px] flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="font-semibold text-stone-800">
                        {meal.name}
                      </span>
                    </div>
                    {meal.category && (
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 shrink-0">
                        {meal.category}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* FIXED ACTION FOOTER (High density, accessible) */}
      <div className="fixed bottom-0 inset-x-0 p-3 bg-white/95 backdrop-blur-md border-t border-stone-200 z-30 max-w-lg mx-auto shadow-lg space-y-2">
        {/* Big Green Button: Marcar como Entregado */}
        <button
          onClick={handleDeliveryClick}
          className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white font-black text-sm shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <CheckCircle2 className="w-5 h-5" />
          <span>
            {isDelivered 
              ? 'ENTREGA REGISTRADA (ACTUALIZAR)' 
              : isCash 
              ? `MARCAR ENTREGADO (${formatARS(stop.amountToCollect)})`
              : 'MARCAR COMO ENTREGADO'}
          </span>
        </button>

        {/* Issue Button */}
        <button
          onClick={() => setIsIssueModalOpen(true)}
          className="w-full py-2.5 px-4 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
        >
          <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
          <span>Problema con la entrega (No atiende / Dirección)</span>
        </button>
      </div>

      {/* Cash confirmation Modal */}
      <CashConfirmModal
        isOpen={isCashModalOpen}
        stop={stop}
        onClose={() => setIsCashModalOpen(false)}
        onConfirm={handleConfirmCash}
      />

      {/* Delivery Issue Modal */}
      <DeliveryIssueModal
        isOpen={isIssueModalOpen}
        stop={stop}
        onClose={() => setIsIssueModalOpen(false)}
        onConfirm={handleConfirmIssue}
      />
    </div>
  );
};
