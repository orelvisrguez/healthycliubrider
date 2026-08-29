import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AlertTriangle, 
  PhoneOff, 
  MapPinOff, 
  XCircle, 
  Clock, 
  HelpCircle, 
  X, 
  Send,
  MessageSquare
} from 'lucide-react';
import { DeliveryStop, FailureReason } from '../types';
import { FAILURE_REASONS } from '../data/mockData';

interface DeliveryIssueModalProps {
  isOpen: boolean;
  stop: DeliveryStop;
  onClose: () => void;
  onConfirm: (reason: FailureReason, note: string) => void;
}

export const DeliveryIssueModal: React.FC<DeliveryIssueModalProps> = ({
  isOpen,
  stop,
  onClose,
  onConfirm,
}) => {
  const [selectedReason, setSelectedReason] = useState<FailureReason>('no_answer');
  const [note, setNote] = useState('');

  if (!isOpen) return null;

  const getReasonIcon = (reasonKey: FailureReason) => {
    switch (reasonKey) {
      case 'no_answer':
        return <PhoneOff className="w-5 h-5 text-rose-600" />;
      case 'wrong_address':
        return <MapPinOff className="w-5 h-5 text-amber-600" />;
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'rescheduled':
        return <Clock className="w-5 h-5 text-blue-600" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-stone-600" />;
    }
  };

  const handleConfirm = () => {
    onConfirm(selectedReason, note.trim());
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
          <div className="bg-rose-700 border-b border-rose-800 px-4 py-3 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-black tracking-wider text-rose-200 block">
                  Reportar Incidencia
                </span>
                <h3 className="text-sm font-black leading-tight">
                  Problema con la Entrega
                </h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-lg bg-black/15 hover:bg-black/25 flex items-center justify-center transition-colors text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-3 overflow-y-auto no-scrollbar">
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-3">
              <p className="text-[11px] font-semibold text-rose-900 leading-relaxed">
                Parada <strong className="font-black">#{stop.orderNumber}</strong> • Cliente: <strong className="font-black">{stop.clientName}</strong>
              </p>
              <p className="text-[11px] text-rose-700 mt-0.5">
                {stop.address}, {stop.neighborhood}
              </p>
            </div>

            {/* Reasons list */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-black text-stone-700 uppercase tracking-wider">
                Selecciona el motivo del inconveniente:
              </label>
              
              <div className="space-y-1.5">
                {FAILURE_REASONS.map((item) => {
                  const isSelected = selectedReason === item.key;
                  return (
                    <div
                      key={item.key}
                      onClick={() => setSelectedReason(item.key)}
                      className={`p-2.5 rounded-xl border cursor-pointer transition-all flex items-start gap-2.5 ${
                        isSelected
                          ? 'border-rose-600 bg-rose-50/70 shadow-xs'
                          : 'border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50'
                      }`}
                    >
                      <div className="mt-0.5 shrink-0">
                        {getReasonIcon(item.key)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className={`text-xs font-black ${isSelected ? 'text-rose-950' : 'text-stone-900'}`}>
                            {item.label}
                          </h4>
                          <span
                            className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                              isSelected ? 'border-rose-600 bg-rose-600' : 'border-stone-300 bg-white'
                            }`}
                          >
                            {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </span>
                        </div>
                        <p className="text-[11px] text-stone-500 mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Optional Note */}
            <div>
              <label className="block text-[10px] font-black text-stone-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                <MessageSquare className="w-3 h-3 text-stone-500" />
                Detalle adicional para el equipo de Logística:
              </label>
              <textarea
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ej: Toqué timbre 4B por 10 min y llamé 2 veces al celular sin éxito..."
                className="w-full bg-[#F0F2EF]/70 border border-stone-300 rounded-xl p-2.5 text-xs text-stone-900 focus:bg-white focus:outline-rose-600 transition-colors"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-3 bg-stone-50 border-t border-stone-200 flex flex-col gap-1.5">
            <button
              onClick={handleConfirm}
              className="w-full py-3 px-4 rounded-xl bg-rose-700 hover:bg-rose-600 active:scale-[0.98] text-white font-black text-sm shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <XCircle className="w-4 h-4" />
              <span>REGISTRAR ENTREGA NO REALIZADA</span>
            </button>
            <button
              onClick={onClose}
              className="w-full py-2 px-3 rounded-lg bg-transparent hover:bg-stone-200 text-stone-600 font-bold text-xs transition-colors cursor-pointer"
            >
              Volver al pedido
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
