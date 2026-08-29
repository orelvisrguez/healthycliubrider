import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Banknote, CheckCircle2, AlertCircle, Calculator, X, Sparkles, UserCheck } from 'lucide-react';
import { DeliveryStop } from '../types';
import { formatARS } from '../utils/formatters';
import confetti from 'canvas-confetti';

interface CashConfirmModalProps {
  isOpen: boolean;
  stop: DeliveryStop;
  onClose: () => void;
  onConfirm: (data: { receivedBy?: string; notes?: string }) => void;
}

export const CashConfirmModal: React.FC<CashConfirmModalProps> = ({
  isOpen,
  stop,
  onClose,
  onConfirm,
}) => {
  const [receivedBy, setReceivedBy] = useState('');
  const [customPaidAmount, setCustomPaidAmount] = useState<string>('');
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);

  if (!isOpen) return null;

  const paidAmountNumber = parseFloat(customPaidAmount.replace(/[^0-9]/g, '')) || 0;
  const changeToGive = paidAmountNumber > stop.amountToCollect ? paidAmountNumber - stop.amountToCollect : 0;

  const quickBillPresets = [
    stop.amountToCollect,
    Math.ceil(stop.amountToCollect / 10000) * 10000,
    (Math.ceil(stop.amountToCollect / 10000) + 1) * 10000,
    50000,
  ].filter((v, i, a) => v >= stop.amountToCollect && a.indexOf(v) === i);

  const handleConfirm = () => {
    // Trigger celebratory confetti
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#10b981', '#059669', '#34d399', '#f59e0b'],
    });

    onConfirm({
      receivedBy: receivedBy.trim() || stop.clientName,
      notes: changeToGive > 0 ? `Pagó con ${formatARS(paidAmountNumber)} (Vuelto ${formatARS(changeToGive)})` : 'Pago exacto',
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-3 bg-black/70 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="w-full max-w-lg bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden border border-stone-200 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="bg-amber-500 border-b border-amber-600 px-4 py-3 text-stone-950 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-stone-950/15 flex items-center justify-center">
                <Banknote className="w-4 h-4 text-stone-950" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-black tracking-wider text-stone-900 block">
                  Cobranza Requerida
                </span>
                <h3 className="text-sm font-black leading-tight">
                  Confirmación de Efectivo
                </h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-lg bg-stone-950/10 hover:bg-stone-950/20 flex items-center justify-center transition-colors text-stone-950 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-3 overflow-y-auto no-scrollbar">
            {/* Amount Alert Box */}
            <div className="bg-amber-50 border border-amber-300 rounded-xl p-3.5 text-center shadow-xs">
              <span className="text-[10px] font-black text-amber-900 uppercase tracking-wider block">
                ¿Confirmas que recibiste el monto total?
              </span>
              <div className="text-2xl font-black text-stone-950 tracking-tight my-0.5">
                {formatARS(stop.amountToCollect)} ARS
              </div>
              <p className="text-[11px] text-amber-900/90 font-medium">
                Cliente: <strong className="text-stone-900">{stop.clientName}</strong> • Parada #{stop.orderNumber}
              </p>
            </div>

            {/* Change helper calculator */}
            <div className="bg-[#F0F2EF]/70 border border-stone-200 rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-stone-800">
                  <Calculator className="w-3.5 h-3.5 text-emerald-700" />
                  <span className="text-[10px] font-black uppercase tracking-wider">
                    Calculadora de Vuelto (Opcional)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCalculatorOpen(!isCalculatorOpen)}
                  className="text-[11px] font-bold text-emerald-700 hover:text-emerald-800 underline cursor-pointer"
                >
                  {isCalculatorOpen ? 'Ocultar' : 'Calcular Vuelto'}
                </button>
              </div>

              {isCalculatorOpen && (
                <div className="space-y-2 pt-1 border-t border-stone-200">
                  <p className="text-[11px] text-stone-500 font-medium">¿Con qué billete te pagaron?</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {quickBillPresets.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setCustomPaidAmount(preset.toString())}
                        className={`py-1.5 px-2 rounded-lg text-[11px] font-bold transition-all border cursor-pointer ${
                          paidAmountNumber === preset
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                            : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
                        }`}
                      >
                        Paga con {formatARS(preset)}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-medium text-stone-500 whitespace-nowrap">Otro billete:</span>
                    <input
                      type="number"
                      placeholder="Monto recibido"
                      value={customPaidAmount}
                      onChange={(e) => setCustomPaidAmount(e.target.value)}
                      className="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1 text-xs font-bold text-stone-800 focus:outline-emerald-600"
                    />
                  </div>

                  {paidAmountNumber > 0 && (
                    <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-between text-xs">
                      <span className="font-semibold text-emerald-800 text-[11px]">Vuelto a entregar:</span>
                      <span className="font-black text-emerald-700 text-xs">
                        {changeToGive > 0 ? formatARS(changeToGive) : '$0 (Pago Exacto)'}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Recipient note */}
            <div>
              <label className="block text-[10px] font-black text-stone-700 uppercase tracking-wider mb-1">
                <span className="flex items-center gap-1">
                  <UserCheck className="w-3 h-3 text-stone-500" />
                  ¿Quién recibió el pedido?
                </span>
              </label>
              <input
                type="text"
                value={receivedBy}
                onChange={(e) => setReceivedBy(e.target.value)}
                placeholder={`Titular (${stop.clientName}) / Encargado / Familiar`}
                className="w-full bg-[#F0F2EF]/70 border border-stone-300 rounded-xl px-3 py-2.5 text-xs text-stone-900 focus:bg-white focus:outline-emerald-600 transition-colors"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-3 bg-stone-50 border-t border-stone-200 flex flex-col gap-1.5">
            <button
              onClick={handleConfirm}
              className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white font-black text-sm shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>SÍ, RECIBÍ {formatARS(stop.amountToCollect)}</span>
            </button>
            <button
              onClick={onClose}
              className="w-full py-2 px-3 rounded-lg bg-transparent hover:bg-stone-200 text-stone-600 font-bold text-xs transition-colors cursor-pointer"
            >
              Cancelar y volver atrás
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
