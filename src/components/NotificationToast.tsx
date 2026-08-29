import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  AlertTriangle, 
  PlusCircle, 
  CheckCircle2, 
  X, 
  ArrowRight, 
  Sparkles,
  CreditCard,
  Radio,
  MapPin
} from 'lucide-react';
import { AppNotification } from '../types';

interface NotificationToastProps {
  notification: AppNotification | null;
  onDismiss: () => void;
  onActionClick: (notification: AppNotification) => void;
  onOpenCenter: () => void;
}

export const NotificationToast: React.FC<NotificationToastProps> = ({
  notification,
  onDismiss,
  onActionClick,
  onOpenCenter,
}) => {
  useEffect(() => {
    if (!notification) return;

    // Auto dismiss: 8 seconds for normal, 12 seconds for urgent
    const timeoutDuration = notification.priority === 'urgent' ? 12000 : 8000;
    const timer = setTimeout(() => {
      onDismiss();
    }, timeoutDuration);

    return () => clearTimeout(timer);
  }, [notification, onDismiss]);

  if (!notification) return null;

  const isUrgent = notification.priority === 'urgent';
  const isHigh = notification.priority === 'high';
  const isAssignment = notification.type === 'route_assignment';
  const isPayment = notification.type === 'payment_status';

  const getIcon = () => {
    if (isAssignment) return <PlusCircle className="w-4 h-4 text-emerald-400" />;
    if (isPayment) return <CreditCard className="w-4 h-4 text-amber-400" />;
    if (isUrgent) return <AlertTriangle className="w-4 h-4 text-rose-400 animate-pulse" />;
    if (isHigh) return <Radio className="w-4 h-4 text-amber-400" />;
    return <Bell className="w-4 h-4 text-emerald-400" />;
  };

  return (
    <AnimatePresence>
      <div className="fixed top-2 inset-x-0 z-50 px-3 max-w-lg mx-auto pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: -40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -30, scale: 0.95 }}
          transition={{ type: 'spring', damping: 22, stiffness: 350 }}
          className={`pointer-events-auto rounded-xl p-3.5 shadow-2xl backdrop-blur-md border text-white relative overflow-hidden transition-all ${
            isUrgent
              ? 'bg-stone-950/95 border-rose-600/80 shadow-rose-950/40 ring-1 ring-rose-500/50'
              : isHigh
              ? 'bg-stone-950/95 border-amber-500/80 shadow-amber-950/40'
              : 'bg-stone-900/95 border-emerald-500/80 shadow-stone-950/50'
          }`}
        >
          {/* Subtle glowing beacon on top for urgent */}
          {isUrgent && (
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-rose-500 via-amber-500 to-rose-500 animate-pulse" />
          )}

          <div className="flex items-start justify-between gap-2.5">
            {/* Icon Avatar */}
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                isUrgent
                  ? 'bg-rose-950/80 border-rose-700/60'
                  : isHigh
                  ? 'bg-amber-950/80 border-amber-700/60'
                  : 'bg-emerald-950/80 border-emerald-700/60'
              }`}
            >
              {getIcon()}
            </div>

            {/* Content Body */}
            <div className="flex-1 min-w-0 pr-1">
              <div className="flex items-center justify-between gap-1.5 mb-0.5">
                <span className="text-[10px] font-black uppercase tracking-wider text-stone-300 truncate">
                  {notification.sender}
                </span>
                <div className="flex items-center gap-1 shrink-0">
                  {isUrgent && (
                    <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-rose-600 text-white uppercase tracking-wider animate-pulse">
                      URGENTE
                    </span>
                  )}
                  <span className="text-[10px] font-medium text-stone-400">
                    {notification.timestamp}
                  </span>
                </div>
              </div>

              <h4 className="text-xs font-black text-white leading-snug">
                {notification.title}
              </h4>

              <p className="text-[11px] text-stone-300 leading-tight mt-1 line-clamp-2">
                {notification.message}
              </p>

              {/* Action Button Row */}
              <div className="flex items-center gap-2 mt-2 pt-1.5 border-t border-stone-800">
                {notification.action ? (
                  <button
                    onClick={() => onActionClick(notification)}
                    className={`py-1 px-2.5 rounded-lg text-xs font-black flex items-center gap-1 shadow-xs transition-transform active:scale-95 cursor-pointer ${
                      isUrgent
                        ? 'bg-rose-600 hover:bg-rose-500 text-white'
                        : isHigh
                        ? 'bg-amber-500 hover:bg-amber-400 text-stone-950'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                    }`}
                  >
                    <span>{notification.action.label}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                ) : (
                  <button
                    onClick={onOpenCenter}
                    className="py-1 px-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer border border-stone-700"
                  >
                    <span>Ver en Notificaciones</span>
                  </button>
                )}

                <button
                  onClick={onDismiss}
                  className="text-[10px] text-stone-400 hover:text-white px-1.5 py-1 font-semibold transition-colors cursor-pointer ml-auto"
                >
                  Ocultar
                </button>
              </div>
            </div>

            {/* Close Cross Button */}
            <button
              onClick={onDismiss}
              className="p-1 rounded-md text-stone-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              title="Cerrar notificación"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
