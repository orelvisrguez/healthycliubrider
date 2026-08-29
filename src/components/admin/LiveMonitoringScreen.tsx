import React, { useState } from 'react';
import { 
  Radio, 
  Users, 
  MapPin, 
  Package, 
  DollarSign, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Phone, 
  MessageSquare, 
  Bike, 
  Car, 
  Truck, 
  Play, 
  RotateCcw, 
  Check, 
  X, 
  ArrowRight,
  TrendingUp,
  Banknote,
  CreditCard,
  Sparkles
} from 'lucide-react';
import { 
  AdminRoute, 
  DeliveryStop, 
  VehicleType, 
  DeliveryStatus 
} from '../../types';

interface LiveMonitoringScreenProps {
  routes: AdminRoute[];
  onSimulateStepDelivery: (routeId: string, stopId: string, status: DeliveryStatus, reason?: string) => void;
  onNavigateToRouteCreator: () => void;
}

export const LiveMonitoringScreen: React.FC<LiveMonitoringScreenProps> = ({
  routes,
  onSimulateStepDelivery,
  onNavigateToRouteCreator,
}) => {
  const [filterView, setFilterView] = useState<'all' | 'in_progress' | 'completed'>('in_progress');
  const [expandedStopId, setExpandedStopId] = useState<string | null>(null);

  const filteredRoutes = routes.filter((r) => {
    if (filterView === 'all') return true;
    return r.status === filterView;
  });

  const formatCurrency = (val: number) => {
    return `$${val.toLocaleString('es-AR')}`;
  };

  const getVehicleIcon = (v: VehicleType) => {
    switch (v) {
      case 'bici':
        return <Bike className="w-4 h-4 text-emerald-600" />;
      case 'moto':
        return <Bike className="w-4 h-4 text-blue-600" />;
      case 'auto':
        return <Car className="w-4 h-4 text-indigo-600" />;
      case 'utilitario':
        return <Truck className="w-4 h-4 text-purple-600" />;
    }
  };

  return (
    <div id="live-monitoring-screen" className="space-y-6 pb-12">
      {/* Top Section Header */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h3 className="text-xl font-extrabold text-stone-900 tracking-tight">
              Monitoreo de Rutas en Vivo
            </h3>
            <span className="px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 text-xs font-bold border border-red-200/80 inline-flex items-center gap-1.5 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              EN VIVO
            </span>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Visualiza el avance de cada chofer en calle, sus paradas pendientes y simula cambios de estado en tiempo real.
          </p>
        </div>

        {/* Filter View Selector */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl">
            <button
              onClick={() => setFilterView('in_progress')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                filterView === 'in_progress'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              En Ruta ({routes.filter((r) => r.status === 'in_progress').length})
            </button>
            <button
              onClick={() => setFilterView('all')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                filterView === 'all'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Todas ({routes.length})
            </button>
          </div>
        </div>
      </div>

      {/* Big Cards Grid for Drivers In Route */}
      {filteredRoutes.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center">
          <Radio className="w-12 h-12 text-stone-300 mx-auto mb-3" />
          <h4 className="font-extrabold text-stone-800 text-base">No hay rutas activas en este momento</h4>
          <p className="text-xs text-stone-500 mt-1 max-w-sm mx-auto">
            Puedes armar una nueva ruta y asignársela a un repartidor disponible desde el creador de rutas.
          </p>
          <button
            onClick={onNavigateToRouteCreator}
            className="mt-4 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm shadow-emerald-600/20"
          >
            Ir al Creador de Rutas ➔
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredRoutes.map((route) => {
            const totalStops = route.stops.length;
            const deliveredStops = route.stops.filter((s) => s.status === 'delivered').length;
            const failedStops = route.stops.filter((s) => s.status === 'failed').length;
            const pendingStops = route.stops.filter((s) => s.status === 'pending').length;
            const pct = totalStops > 0 ? Math.round((deliveredStops / totalStops) * 100) : 0;
            const cleanPhone = route.driverPhone.replace(/[^0-9]/g, '');

            // Next pending stop in queue
            const nextPendingStop = route.stops.find((s) => s.status === 'pending');

            return (
              <div
                key={route.id}
                id={`live-driver-card-${route.id}`}
                className="bg-white rounded-2xl border border-stone-200 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
              >
                {/* Driver Card Header */}
                <div className="p-6 border-b border-stone-100 bg-stone-50/50">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-700 text-white font-black text-base flex items-center justify-center shadow-md shadow-emerald-700/20 shrink-0">
                        {route.driverName.split(' ').map((n) => n[0]).join('')}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-base font-extrabold text-stone-900 tracking-tight">
                            {route.driverName}
                          </h4>
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-blue-100 text-blue-800 border border-blue-200 inline-flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping"></span>
                            En Calle
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-stone-500 mt-0.5">
                          <span className="font-bold text-stone-700 flex items-center gap-1">
                            {getVehicleIcon(route.driverVehicle)}
                            {route.driverVehicle.toUpperCase()}
                          </span>
                          <span>•</span>
                          <span>{route.zoneTag}</span>
                          <span>•</span>
                          <span className="font-mono text-stone-400">Inicio: {route.createdAt}</span>
                        </div>
                      </div>
                    </div>

                    {/* Direct Contact WhatsApp */}
                    <a
                      href={`https://wa.me/${cleanPhone}?text=Hola%20${encodeURIComponent(route.driverName)},%20te%20consulto%20por%20la%20${encodeURIComponent(route.name)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200/80 text-xs font-bold transition-all flex items-center gap-1.5 shrink-0"
                      title="Escribir al WhatsApp del Repartidor"
                    >
                      <MessageSquare className="w-4 h-4 text-emerald-600" />
                      <span className="hidden sm:inline">WhatsApp</span>
                    </a>
                  </div>

                  {/* Route Code and Financial Overview */}
                  <div className="mt-4 pt-3 border-t border-stone-200/70 flex items-center justify-between text-xs">
                    <div className="font-mono font-bold text-stone-600 bg-stone-200/60 px-2 py-0.5 rounded">
                      {route.routeCode}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-stone-500">Recaudado:</span>
                      <span className="font-extrabold text-emerald-700">
                        {formatCurrency(route.totalCashCollected)} / {formatCurrency(route.totalCashToCollect)}
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar (e.g. 4/10 entregas) */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                      <span className="text-stone-700">
                        Progreso: <strong className="text-emerald-700">{deliveredStops} de {totalStops} entregas</strong> ({pct}%)
                      </span>
                      {failedStops > 0 && (
                        <span className="text-rose-600 font-bold">
                          {failedStops} fallida(s)
                        </span>
                      )}
                    </div>
                    <div className="w-full bg-stone-200 rounded-full h-3 overflow-hidden flex">
                      <div
                        className="bg-emerald-600 h-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                      {failedStops > 0 && (
                        <div
                          className="bg-rose-500 h-full transition-all duration-500"
                          style={{ width: `${(failedStops / totalStops) * 100}%` }}
                        />
                      )}
                    </div>
                  </div>
                </div>

                {/* Real-Time Stops Accordion / List */}
                <div className="p-4 flex-1 overflow-y-auto max-h-[300px] space-y-2">
                  <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-2">
                    Hoja de Ruta ({totalStops} Paradas)
                  </div>

                  {route.stops.map((stop, idx) => {
                    const isExpanded = expandedStopId === stop.id;
                    return (
                      <div
                        key={stop.id}
                        id={`stop-monitor-item-${stop.id}`}
                        className={`p-3 rounded-xl border transition-all text-xs ${
                          stop.status === 'delivered'
                            ? 'bg-emerald-50/40 border-emerald-200/70 text-stone-800'
                            : stop.status === 'failed'
                            ? 'bg-rose-50/40 border-rose-200 text-stone-800'
                            : 'bg-white border-stone-200 text-stone-700 hover:border-stone-300'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2.5 min-w-0">
                            {/* Status Icon Marker */}
                            <div className="mt-0.5 shrink-0">
                              {stop.status === 'delivered' ? (
                                <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                                  <Check className="w-3 h-3 stroke-[3]" />
                                </div>
                              ) : stop.status === 'failed' ? (
                                <div className="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center">
                                  <X className="w-3 h-3 stroke-[3]" />
                                </div>
                              ) : (
                                <div className="w-5 h-5 rounded-full bg-stone-100 border border-stone-300 text-stone-600 font-bold text-[10px] flex items-center justify-center">
                                  {idx + 1}
                                </div>
                              )}
                            </div>

                            {/* Client & Address Info */}
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-extrabold text-stone-900 truncate">
                                  {stop.clientName}
                                </span>
                                <span className="text-[10px] text-stone-400 font-mono">
                                  ({stop.timeWindow})
                                </span>
                              </div>
                              <div className="text-stone-600 font-medium truncate flex items-center gap-1 mt-0.5">
                                <MapPin className="w-3 h-3 text-stone-400 shrink-0" />
                                <span>{stop.address} {stop.floorApt && `• ${stop.floorApt}`}</span>
                              </div>

                              {/* Amount & Items details */}
                              <div className="flex items-center gap-2 mt-1 text-[11px]">
                                <span className="font-bold text-stone-700">
                                  {stop.mealsCount} viandas
                                </span>
                                <span>•</span>
                                {stop.paymentMethod === 'cash' ? (
                                  <span className="text-amber-800 font-bold">
                                    Cobrar {formatCurrency(stop.amountToCollect)}
                                  </span>
                                ) : (
                                  <span className="text-emerald-700 font-medium">
                                    Pagado MP ($0)
                                  </span>
                                )}
                              </div>

                              {/* Status Details Note */}
                              {stop.deliveredAt && (
                                <div className="text-[10px] text-emerald-700 font-medium mt-1">
                                  ✓ Entregado a las {stop.deliveredAt}
                                </div>
                              )}
                              {stop.failureNote && (
                                <div className="text-[10px] text-rose-700 font-bold mt-1">
                                  ⚠ Incidencia: {stop.failureNote}
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Quick Stop Status Indicator Badge */}
                          <div className="shrink-0">
                            {stop.status === 'delivered' ? (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                                Entregado
                              </span>
                            ) : stop.status === 'failed' ? (
                              <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold text-[10px]">
                                Fallido
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 font-bold text-[10px] border border-amber-200/50">
                                ⏳ Pendiente
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Card Simulator Controls Footer */}
                <div className="p-4 border-t border-stone-100 bg-stone-50/80 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="text-xs text-stone-500 font-medium text-center sm:text-left">
                    {nextPendingStop ? (
                      <span>Próxima parada: <strong className="text-stone-900">{nextPendingStop.clientName}</strong></span>
                    ) : (
                      <span className="text-emerald-700 font-bold">✓ Todas las paradas completadas</span>
                    )}
                  </div>

                  {nextPendingStop && (
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <button
                        id={`btn-simulate-fail-${route.id}`}
                        onClick={() => onSimulateStepDelivery(
                          route.id, 
                          nextPendingStop.id, 
                          'failed', 
                          'Cliente no responde timbre ni celular'
                        )}
                        className="flex-1 sm:flex-none px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 text-xs font-bold transition-all flex items-center justify-center gap-1"
                        title="Simular que no atendió el cliente"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Simular Incidencia</span>
                      </button>

                      <button
                        id={`btn-simulate-deliver-${route.id}`}
                        onClick={() => onSimulateStepDelivery(
                          route.id, 
                          nextPendingStop.id, 
                          'delivered'
                        )}
                        className="flex-1 sm:flex-none px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1"
                        title="Simular entrega confirmada por el repartidor"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Simular Entrega</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
