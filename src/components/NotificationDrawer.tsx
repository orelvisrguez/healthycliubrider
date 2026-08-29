import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  AlertTriangle, 
  PlusCircle, 
  CheckCircle2, 
  X, 
  ArrowRight, 
  Trash2, 
  CheckCheck,
  CreditCard,
  Radio,
  Sparkles,
  Send
} from 'lucide-react';
import { AppNotification } from '../types';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: AppNotification[];
  onMarkAllRead: () => void;
  onClearAll: () => void;
  onNotificationAction: (notification: AppNotification) => void;
  onOpenSimulator: () => void;
}

type FilterTab = 'all' | 'unread' | 'urgent' | 'assignments';

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead,
  onClearAll,
  onNotificationAction,
  onOpenSimulator,
}) => {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  if (!isOpen) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;
  const urgentCount = notifications.filter((n) => n.priority === 'urgent').length;
  const assignmentsCount = notifications.filter((n) => n.type === 'route_assignment').length;

  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === 'unread') return !n.read;
    if (activeTab === 'urgent') return n.priority === 'urgent' || n.priority === 'high';
    if (activeTab === 'assignments') return n.type === 'route_assignment';
    return true;
  });

  const getIcon = (notification: AppNotification) => {
    if (notification.type === 'route_assignment') {
      return <PlusCircle className="w-4 h-4 text-emerald-600" />;
    }
    if (notification.type === 'payment_status') {
      return <CreditCard className="w-4 h-4 text-amber-600" />;
    }
    if (notification.priority === 'urgent') {
      return <AlertTriangle className="w-4 h-4 text-rose-600 animate-pulse" />;
    }
    if (notification.priority === 'high') {
      return <Radio className="w-4 h-4 text-amber-600" />;
    }
    return <Bell className="w-4 h-4 text-stone-700" />;
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-3 bg-black/75 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="w-full max-w-lg bg-[#F0F2EF] rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden border border-stone-300 max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="bg-stone-900 px-4 py-3 text-white flex items-center justify-between border-b border-stone-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center relative">
                <Bell className="w-4 h-4 text-emerald-400" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-rose-500 text-white font-black text-[9px] flex items-center justify-center border-2 border-stone-900">
                    {unreadCount}
                  </span>
                )}
              </div>
              <div>
                <span className="text-[10px] uppercase font-black tracking-wider text-emerald-400 block">
                  The Healthy Club • Logística
                </span>
                <h3 className="text-sm font-black leading-tight">
                  Centro de Notificaciones Push
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={onOpenSimulator}
                title="Abrir simulador de base"
                className="px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-black flex items-center gap-1 transition-all cursor-pointer"
              >
                <Sparkles className="w-3 h-3" />
                <span>Simulador</span>
              </button>
              <button
                onClick={onClose}
                className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Action Toolbar & Tabs */}
          <div className="p-3 bg-white border-b border-stone-200 space-y-2">
            <div className="flex items-center justify-between gap-1 text-[11px]">
              <div className="flex items-center gap-1">
                <button
                  onClick={onMarkAllRead}
                  disabled={unreadCount === 0}
                  className="px-2 py-1 rounded-md bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold flex items-center gap-1 transition-colors disabled:opacity-40 cursor-pointer"
                >
                  <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Marcar todas leídas</span>
                </button>
                <button
                  onClick={onClearAll}
                  disabled={notifications.length === 0}
                  className="px-2 py-1 rounded-md bg-stone-100 hover:bg-stone-200 text-stone-600 font-medium flex items-center gap-1 transition-colors disabled:opacity-40 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3 text-stone-400" />
                  <span>Borrar</span>
                </button>
              </div>

              <span className="text-[10px] text-stone-400 font-semibold">
                Total: {notifications.length} avisos
              </span>
            </div>

            {/* Filter Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-black transition-all shrink-0 cursor-pointer border ${
                  activeTab === 'all'
                    ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                    : 'bg-stone-100 text-stone-600 border-stone-200 hover:bg-stone-200'
                }`}
              >
                Todas ({notifications.length})
              </button>
              <button
                onClick={() => setActiveTab('unread')}
                className={`px-2.5 py-1 rounded-lg text-xs font-black transition-all shrink-0 cursor-pointer border ${
                  activeTab === 'unread'
                    ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                    : 'bg-stone-100 text-stone-600 border-stone-200 hover:bg-stone-200'
                }`}
              >
                Sin leer ({unreadCount})
              </button>
              <button
                onClick={() => setActiveTab('urgent')}
                className={`px-2.5 py-1 rounded-lg text-xs font-black transition-all shrink-0 cursor-pointer border ${
                  activeTab === 'urgent'
                    ? 'bg-rose-700 text-white border-rose-800 shadow-xs'
                    : 'bg-stone-100 text-rose-800 border-stone-200 hover:bg-rose-50'
                }`}
              >
                Urgentes ({urgentCount})
              </button>
              <button
                onClick={() => setActiveTab('assignments')}
                className={`px-2.5 py-1 rounded-lg text-xs font-black transition-all shrink-0 cursor-pointer border ${
                  activeTab === 'assignments'
                    ? 'bg-emerald-700 text-white border-emerald-800 shadow-xs'
                    : 'bg-stone-100 text-emerald-800 border-stone-200 hover:bg-emerald-50'
                }`}
              >
                Rutas ({assignmentsCount})
              </button>
            </div>
          </div>

          {/* List of Notifications */}
          <div className="p-3 space-y-2 overflow-y-auto no-scrollbar flex-1">
            {filteredNotifications.length === 0 ? (
              <div className="py-12 px-4 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-stone-200/80 text-stone-400 flex items-center justify-center mx-auto">
                  <Bell className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-stone-700">
                    No hay notificaciones en esta categoría
                  </h4>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    Las alertas de despacho, cambios de horario o nuevas paradas aparecerán aquí.
                  </p>
                </div>
                <button
                  onClick={onOpenSimulator}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black shadow-xs transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Simular Notificación de Prueba</span>
                </button>
              </div>
            ) : (
              filteredNotifications.map((notif) => {
                const isUrgent = notif.priority === 'urgent';
                const isHigh = notif.priority === 'high';
                const isUnread = !notif.read;

                return (
                  <motion.div
                    key={notif.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-xl p-3 border transition-all ${
                      isUnread
                        ? isUrgent
                          ? 'bg-rose-50/80 border-rose-300 shadow-xs ring-1 ring-rose-300'
                          : isHigh
                          ? 'bg-amber-50/80 border-amber-300 shadow-xs ring-1 ring-amber-300'
                          : 'bg-emerald-50/70 border-emerald-300 shadow-xs ring-1 ring-emerald-300'
                        : 'bg-white border-stone-200/90 shadow-xs opacity-90'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                            isUrgent
                              ? 'bg-rose-100 border-rose-200'
                              : isHigh
                              ? 'bg-amber-100 border-amber-200'
                              : 'bg-emerald-100 border-emerald-200'
                          }`}
                        >
                          {getIcon(notif)}
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-black uppercase tracking-wider text-stone-600 truncate">
                              {notif.sender}
                            </span>
                            {isUnread && (
                              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                            )}
                          </div>
                          <span className="text-[10px] text-stone-400 font-medium">
                            {notif.timestamp}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        {isUrgent && (
                          <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-rose-600 text-white uppercase tracking-wider">
                            URGENTE
                          </span>
                        )}
                        {notif.type === 'route_assignment' && (
                          <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-emerald-600 text-white uppercase tracking-wider">
                            NUEVA PARADA
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-1.5">
                      <h4 className="text-xs font-black text-stone-900 leading-snug">
                        {notif.title}
                      </h4>
                      <p className="text-[11px] text-stone-700 leading-relaxed mt-0.5">
                        {notif.message}
                      </p>
                    </div>

                    {/* Action button if present */}
                    {notif.action && (
                      <div className="mt-2.5 pt-2 border-t border-stone-200/80 flex items-center justify-between">
                        <button
                          onClick={() => onNotificationAction(notif)}
                          className={`py-1.5 px-3 rounded-lg text-xs font-black flex items-center gap-1.5 shadow-xs transition-transform active:scale-95 cursor-pointer ${
                            isUrgent
                              ? 'bg-rose-700 hover:bg-rose-600 text-white'
                              : isHigh
                              ? 'bg-amber-500 hover:bg-amber-400 text-stone-950'
                              : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                          }`}
                        >
                          <span>{notif.action.label}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                        <span className="text-[10px] text-stone-400 font-semibold">
                          Tocar para aplicar
                        </span>
                      </div>
                    )}
                  </motion.div>
                );
              })
            )}
          </div>

          {/* Footer bar */}
          <div className="p-3 bg-white border-t border-stone-200 flex items-center justify-between">
            <button
              onClick={onOpenSimulator}
              className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-xs font-black flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            >
              <Send className="w-3.5 h-3.5 text-emerald-400" />
              <span>Simulador de Despacho</span>
            </button>

            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold transition-colors cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
