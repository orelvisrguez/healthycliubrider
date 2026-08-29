import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Truck, 
  Banknote, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  ChevronRight, 
  MapPin, 
  Navigation, 
  Package, 
  LogOut, 
  BarChart3, 
  Filter, 
  RotateCcw,
  Sparkles,
  Phone,
  ShieldAlert,
  Flame,
  Check,
  Bell,
  Radio,
  Send,
  Zap
} from 'lucide-react';
import { AppNotification, DeliveryStop, DriverProfile, RouteStats } from '../types';
import { formatARS, getCurrentArgentineDate } from '../utils/formatters';
import { BrandLogo } from './BrandLogo';

interface DashboardScreenProps {
  driver: DriverProfile;
  stops: DeliveryStop[];
  stats: RouteStats;
  unreadNotificationsCount: number;
  urgentNotificationsCount: number;
  latestUrgentNotification?: AppNotification | null;
  onOpenNotifications: () => void;
  onOpenSimulator: () => void;
  onNotificationAction: (notification: AppNotification) => void;
  onSelectStop: (stop: DeliveryStop) => void;
  onViewSummary: () => void;
  onLogout: () => void;
  onResetData: () => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  driver,
  stops,
  stats,
  unreadNotificationsCount,
  urgentNotificationsCount,
  latestUrgentNotification,
  onOpenNotifications,
  onOpenSimulator,
  onNotificationAction,
  onSelectStop,
  onViewSummary,
  onLogout,
  onResetData,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'pending' | 'cash' | 'delivered' | 'failed'>('all');

  const filteredStops = stops.filter((stop) => {
    if (activeFilter === 'pending') return stop.status === 'pending';
    if (activeFilter === 'cash') return stop.paymentMethod === 'cash';
    if (activeFilter === 'delivered') return stop.status === 'delivered';
    if (activeFilter === 'failed') return stop.status === 'failed';
    return true;
  });

  const nextPendingStop = stops.find((s) => s.status === 'pending');
  const currentDate = getCurrentArgentineDate();

  return (
    <div className="min-h-screen bg-[#F0F2EF] flex flex-col pb-24">
      {/* Top Mobile App Header */}
      <header className="bg-stone-900 text-white px-4 pt-5 pb-4 rounded-b-2xl shadow-md border-b border-stone-800 relative z-10">
        <div className="flex items-center justify-between mb-3">
          <BrandLogo size="sm" variant="white" showSubtitle={false} />
          
          <div className="flex items-center gap-1.5">
            {/* Notification Bell with Badge */}
            <button
              onClick={onOpenNotifications}
              title="Centro de notificaciones"
              className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 transition-colors relative cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {unreadNotificationsCount > 0 && (
                <span className={`absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full text-[9px] font-black flex items-center justify-center border-2 border-stone-900 text-white ${
                  urgentNotificationsCount > 0 ? 'bg-rose-500 animate-pulse' : 'bg-emerald-500'
                }`}>
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            {/* Base Dispatch Simulator Button */}
            <button
              onClick={onOpenSimulator}
              title="Simulador de Despacho & Base"
              className="px-2 py-1 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white text-[11px] font-black flex items-center gap-1 border border-emerald-500/50 shadow-xs transition-all cursor-pointer"
            >
              <Radio className="w-3 h-3 text-emerald-200" />
              <span>Base</span>
            </button>

            <button
              onClick={onResetData}
              title="Reiniciar datos de prueba"
              className="px-2 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 text-[11px] font-semibold flex items-center gap-1 border border-stone-700 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3 text-stone-400" />
              <span>Reset</span>
            </button>
            <button
              onClick={onLogout}
              title="Cerrar sesión"
              className="p-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-800/50 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Driver greeting & Date */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                {driver.shift} • {driver.zone}
              </span>
            </div>
            <h1 className="text-lg font-black tracking-tight text-white mt-0.5">
              {driver.name}
            </h1>
          </div>
          <span className="text-[11px] text-stone-400 font-medium bg-stone-800/80 px-2.5 py-1 rounded-md border border-stone-700/60">
            {currentDate}
          </span>
        </div>

        {/* Quick KPI Summary Cards */}
        <div className="grid grid-cols-2 gap-2 mt-3.5">
          {/* Card 1: Entregas Pendientes */}
          <div className="bg-stone-800/90 rounded-xl p-2.5 border border-stone-700/80 flex flex-col justify-between">
            <div className="flex items-center justify-between text-stone-400">
              <span className="text-[10px] font-extrabold uppercase tracking-wider">
                Entregas
              </span>
              <Package className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-xl font-black text-white">
                {stats.pendingStops}
              </span>
              <span className="text-[11px] font-semibold text-stone-400">
                / {stats.totalStops} pend.
              </span>
            </div>
            <div className="w-full bg-stone-700 h-1.5 rounded-full mt-1.5 overflow-hidden">
              <div
                className="bg-emerald-400 h-full rounded-full transition-all duration-500"
                style={{
                  width: `${(stats.deliveredStops / stats.totalStops) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Card 2: Efectivo a Rendir */}
          <div className="bg-amber-950/40 rounded-xl p-2.5 border border-amber-500/40 flex flex-col justify-between">
            <div className="flex items-center justify-between text-amber-300">
              <span className="text-[10px] font-extrabold uppercase tracking-wider">
                Efectivo en mano
              </span>
              <Banknote className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <div className="mt-1">
              <span className="text-xl font-black text-amber-300 tracking-tight block">
                {formatARS(stats.totalCashCollected)}
              </span>
              <span className="text-[9px] font-semibold text-amber-200/80 block truncate">
                Meta turno: {formatARS(stats.totalCashToCollect)}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="px-3 -mt-1 space-y-3 relative z-20">
        {/* Urgent Live Dispatch Alert Banner (if any unread urgent exists) */}
        {latestUrgentNotification && !latestUrgentNotification.read && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-rose-900 text-white rounded-xl p-3 shadow-md border border-rose-700 flex items-start justify-between gap-2.5"
          >
            <div className="flex items-start gap-2 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-rose-950 flex items-center justify-center shrink-0 border border-rose-600/50">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-300 animate-pulse" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] font-black uppercase tracking-wider bg-rose-950 px-1.5 py-0.5 rounded text-rose-200 border border-rose-700">
                    AVISO DE BASE
                  </span>
                  <span className="text-[10px] text-rose-200">
                    {latestUrgentNotification.timestamp}
                  </span>
                </div>
                <h4 className="text-xs font-black text-white leading-snug mt-0.5">
                  {latestUrgentNotification.title}
                </h4>
                <p className="text-[11px] text-rose-100 leading-tight mt-0.5 line-clamp-2">
                  {latestUrgentNotification.message}
                </p>
              </div>
            </div>

            <div className="shrink-0 flex flex-col items-end gap-1">
              {latestUrgentNotification.action ? (
                <button
                  onClick={() => onNotificationAction(latestUrgentNotification)}
                  className="py-1 px-2 rounded-lg bg-white text-rose-950 font-black text-[11px] shadow-xs active:scale-95 transition-transform cursor-pointer"
                >
                  {latestUrgentNotification.action.label}
                </button>
              ) : (
                <button
                  onClick={onOpenNotifications}
                  className="py-1 px-2 rounded-lg bg-rose-800 text-white font-bold text-[11px] cursor-pointer"
                >
                  Ver
                </button>
              )}
            </div>
          </motion.div>
        )}
        {/* Next Stop Callout Banner (if any pending) */}
        {nextPendingStop && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => onSelectStop(nextPendingStop)}
            className="bg-emerald-800 text-white rounded-xl p-3 shadow-md border border-emerald-700 cursor-pointer active:scale-[0.99] transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                </span>
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-200">
                  Siguiente Parada
                </span>
              </div>
              <span className="text-[11px] font-black bg-emerald-950 px-2 py-0.5 rounded-md text-emerald-300 border border-emerald-600/50">
                Parada #{nextPendingStop.orderNumber}
              </span>
            </div>

            <div className="mt-2 flex items-center justify-between">
              <div className="min-w-0 pr-2">
                <h3 className="text-sm font-black text-white leading-snug truncate">
                  {nextPendingStop.address} {nextPendingStop.floorApt && `• ${nextPendingStop.floorApt}`}
                </h3>
                <p className="text-[11px] text-emerald-100/90 font-medium truncate">
                  {nextPendingStop.clientName} • {nextPendingStop.neighborhood}
                </p>
              </div>
              <div className="shrink-0">
                <div className="w-8 h-8 rounded-lg bg-white text-emerald-900 flex items-center justify-center shadow-xs">
                  <Navigation className="w-4 h-4" />
                </div>
              </div>
            </div>

            <div className="mt-2.5 pt-2 border-t border-emerald-700/80 flex items-center justify-between text-[11px]">
              <span className="font-semibold text-emerald-100 flex items-center gap-1">
                <Package className="w-3 h-3" />
                {nextPendingStop.mealsCount} viandas ({nextPendingStop.thermalBagCode})
              </span>
              {nextPendingStop.paymentMethod === 'cash' ? (
                <span className="font-extrabold bg-amber-400 text-stone-950 px-2 py-0.5 rounded text-[10px]">
                  Cobrar: {formatARS(nextPendingStop.amountToCollect)}
                </span>
              ) : (
                <span className="font-bold text-emerald-200 text-[10px]">
                  ✓ Ya Pagado
                </span>
              )}
            </div>
          </motion.div>
        )}

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          {[
            { key: 'all', label: `Todas (${stops.length})` },
            { key: 'pending', label: `Pendientes (${stats.pendingStops})` },
            { key: 'cash', label: `Efectivo (${stats.cashOrdersCount})` },
            { key: 'delivered', label: `Entregadas (${stats.deliveredStops})` },
            { key: 'failed', label: `Fallidas (${stats.failedStops})` },
          ].map((filter) => {
            const isActive = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key as any)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Section title */}
        <div className="flex items-center justify-between pt-0.5">
          <h2 className="text-xs font-black uppercase tracking-wider text-stone-600">
            Hoja de Ruta ({filteredStops.length})
          </h2>
          <span className="text-[11px] text-stone-500 font-medium">
            Tocá para gestionar
          </span>
        </div>

        {/* Stops List */}
        <div className="space-y-2">
          {filteredStops.length === 0 ? (
            <div className="bg-white rounded-xl p-6 text-center border border-stone-200 shadow-xs space-y-1.5">
              <Package className="w-8 h-8 text-stone-300 mx-auto" />
              <h4 className="text-xs font-bold text-stone-700">No hay paradas en esta categoría</h4>
              <p className="text-[11px] text-stone-400">Selecciona otro filtro para ver el resto de tu ruta.</p>
            </div>
          ) : (
            filteredStops.map((stop, idx) => {
              const isDelivered = stop.status === 'delivered';
              const isFailed = stop.status === 'failed';
              const isPending = stop.status === 'pending';
              const isCash = stop.paymentMethod === 'cash';

              return (
                <motion.div
                  key={stop.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.03 }}
                  onClick={() => onSelectStop(stop)}
                  className={`bg-white rounded-xl p-3 border transition-all cursor-pointer shadow-xs hover:shadow-sm active:scale-[0.99] ${
                    isDelivered
                      ? 'border-emerald-200 bg-emerald-50/20'
                      : isFailed
                      ? 'border-rose-200 bg-rose-50/30'
                      : 'border-stone-200/90 hover:border-emerald-600'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2.5">
                    {/* Order Number Badge */}
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-black text-xs shrink-0 ${
                          isDelivered
                            ? 'bg-emerald-600 text-white'
                            : isFailed
                            ? 'bg-red-600 text-white'
                            : 'bg-stone-900 text-white'
                        }`}
                      >
                        {isDelivered ? <Check className="w-4 h-4" /> : isFailed ? <AlertTriangle className="w-4 h-4" /> : `#${stop.orderNumber}`}
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-xs font-black text-stone-900 leading-snug truncate">
                          {stop.address}
                        </h3>
                        <p className="text-[11px] text-stone-500 font-medium truncate">
                          {stop.floorApt ? `${stop.floorApt} • ` : ''}{stop.neighborhood}
                        </p>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div className="shrink-0">
                      {isDelivered && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          Entregado
                        </span>
                      )}
                      {isFailed && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 text-[10px] font-extrabold">
                          <AlertTriangle className="w-3 h-3 text-rose-600" />
                          Fallido
                        </span>
                      )}
                      {isPending && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 text-[10px] font-bold border border-stone-200">
                          <Clock className="w-2.5 h-2.5 text-stone-500" />
                          {stop.timeWindow}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Client & Bag Info */}
                  <div className="mt-2 pt-2 border-t border-stone-100 flex items-center justify-between text-[11px]">
                    <div className="text-stone-600 font-medium truncate max-w-[55%]">
                      👤 {stop.clientName}
                    </div>
                    <div className="text-stone-500 font-semibold">
                      🥗 {stop.mealsCount} viandas ({stop.thermalBagCode})
                    </div>
                  </div>

                  {/* Crucial Payment Tag Line */}
                  <div className="mt-2 flex items-center justify-between">
                    {isCash ? (
                      <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500 text-stone-950 font-black text-[11px] shadow-xs border border-amber-600/30">
                        <Banknote className="w-3 h-3 text-stone-900" />
                        <span>COBRAR: {formatARS(stop.amountToCollect)}</span>
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 font-extrabold text-[11px]">
                        <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                        <span>Ya Pagado (Mercado Pago)</span>
                      </div>
                    )}

                    <div className="flex items-center gap-0.5 text-[11px] font-bold text-stone-400 group-hover:text-stone-700">
                      <span>Ver</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </main>

      {/* Floating Bottom Shift Summary Button */}
      <div className="fixed bottom-0 inset-x-0 p-3 bg-white/95 backdrop-blur-md border-t border-stone-200 z-30 max-w-lg mx-auto shadow-lg">
        <button
          onClick={onViewSummary}
          className="w-full py-3 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 active:scale-[0.98] text-white font-black text-xs flex items-center justify-between shadow-md cursor-pointer transition-all"
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-500 text-white flex items-center justify-center">
              <BarChart3 className="w-3.5 h-3.5" />
            </div>
            <div className="text-left">
              <span className="text-[10px] font-medium text-stone-400 block leading-tight">
                Cierre de Turno
              </span>
              <span className="text-xs font-black text-white leading-tight">
                Ver Rendición y Resumen
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-right">
            <div>
              <span className="text-[9px] uppercase font-bold text-emerald-400 block">
                Total Cobrado
              </span>
              <span className="text-xs font-black text-amber-300">
                {formatARS(stats.totalCashCollected)}
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-stone-400" />
          </div>
        </button>
      </div>
    </div>
  );
};
