import React, { useState } from 'react';
import { 
  Package, 
  Users, 
  CheckCircle2, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  MapPin, 
  AlertCircle, 
  ChevronRight, 
  ArrowUpRight,
  Filter,
  CreditCard,
  Banknote,
  Bike,
  Car,
  Truck,
  Sparkles
} from 'lucide-react';
import { 
  AdminDashboardKPIs, 
  ActivityLogItem, 
  AdminRoute, 
  AdminDriver,
  DeliveryStop,
  AdminNavigationTab 
} from '../../types';

interface DashboardOverviewScreenProps {
  kpis: AdminDashboardKPIs;
  activityLog: ActivityLogItem[];
  routes: AdminRoute[];
  drivers: AdminDriver[];
  unassignedOrders: DeliveryStop[];
  onNavigate: (tab: AdminNavigationTab) => void;
  onOpenDriverPreview: () => void;
}

export const DashboardOverviewScreen: React.FC<DashboardOverviewScreenProps> = ({
  kpis,
  activityLog,
  routes,
  drivers,
  unassignedOrders,
  onNavigate,
  onOpenDriverPreview,
}) => {
  const [activityFilter, setActivityFilter] = useState<'all' | 'delivered' | 'failed' | 'route_assigned'>('all');

  const filteredActivity = activityLog.filter((act) => {
    if (activityFilter === 'all') return true;
    return act.type === activityFilter;
  });

  const formatCurrency = (val: number) => {
    return `$${val.toLocaleString('es-AR')}`;
  };

  return (
    <div id="dashboard-overview-screen" className="space-y-6 pb-12">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-full opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/15 text-white text-xs font-semibold backdrop-blur-xs mb-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              <span>Despacho Logístico Central • The Healthy Club CABA</span>
            </div>
            <h3 className="text-xl md:text-2xl font-black tracking-tight">
              Control de Entregas y Viandas Saludables
            </h3>
            <p className="text-emerald-100 text-xs md:text-sm mt-1 max-w-2xl leading-relaxed">
              Monitorea en tiempo real las cobranzas en efectivo, asignación de rutas y paradas activas en Palermo, Belgrano, Recoleta y barrios aledaños.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              id="btn-quick-create-route"
              onClick={() => onNavigate('routes')}
              className="px-4 py-2.5 rounded-xl bg-white text-emerald-900 font-bold text-xs hover:bg-emerald-50 transition-all shadow-sm flex items-center gap-2"
            >
              <span>Armar Rutas ({unassignedOrders.length} pendientes)</span>
              <ChevronRight className="w-4 h-4 text-emerald-700" />
            </button>
            <button
              id="btn-quick-live-monitor"
              onClick={() => onNavigate('live_monitor')}
              className="px-4 py-2.5 rounded-xl bg-emerald-950/40 hover:bg-emerald-950/60 border border-white/20 text-white font-bold text-xs transition-all flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></div>
              <span>Ver Monitoreo en Vivo</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Main Summary Cards (KPIs) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {/* KPI 1: Total Envíos Hoy */}
        <div 
          id="kpi-total-shipments"
          className="bg-white rounded-2xl p-5 border border-stone-200 shadow-xs hover:border-emerald-300 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Total de Envíos Hoy</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-black text-stone-900 tracking-tight">
              {kpis.totalShipmentsToday} <span className="text-sm font-semibold text-stone-400">pedidos</span>
            </div>
            <div className="flex items-center gap-2 mt-2 text-xs">
              <span className="inline-flex items-center text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md">
                {kpis.totalViandasDispatched} viandas
              </span>
              <span className="text-stone-400">•</span>
              <span className="text-stone-500 font-medium">{unassignedOrders.length} sin asignar</span>
            </div>
          </div>
        </div>

        {/* KPI 2: Repartidores Activos */}
        <div 
          id="kpi-active-drivers"
          className="bg-white rounded-2xl p-5 border border-stone-200 shadow-xs hover:border-blue-300 transition-all group cursor-pointer"
          onClick={() => onNavigate('drivers')}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Repartidores Activos</span>
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-black text-stone-900 tracking-tight">
              {kpis.activeDriversCount} <span className="text-sm font-semibold text-stone-400">/ {kpis.totalDriversCount} en flota</span>
            </div>
            <div className="flex items-center gap-2 mt-2 text-xs">
              <span className="inline-flex items-center text-blue-700 font-bold bg-blue-50 px-2 py-0.5 rounded-md">
                {routes.length} rutas en curso
              </span>
              <span className="text-stone-400">•</span>
              <span className="text-stone-500 font-medium">
                {drivers.filter((d) => d.status === 'disponible').length} disponibles
              </span>
            </div>
          </div>
        </div>

        {/* KPI 3: Entregas Completadas */}
        <div 
          id="kpi-completed-deliveries"
          className="bg-white rounded-2xl p-5 border border-stone-200 shadow-xs hover:border-emerald-300 transition-all group cursor-pointer"
          onClick={() => onNavigate('live_monitor')}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Entregas Completadas</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:scale-105 transition-transform">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-black text-stone-900 tracking-tight">
              {kpis.completedDeliveries} <span className="text-sm font-semibold text-stone-400">entregas</span>
            </div>
            <div className="flex items-center gap-2 mt-2 text-xs">
              <span className="inline-flex items-center text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md">
                {kpis.completionRate}% efectividad
              </span>
              {kpis.failedDeliveries > 0 && (
                <>
                  <span className="text-stone-400">•</span>
                  <span className="text-rose-600 font-bold">{kpis.failedDeliveries} incidencias</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* KPI 4: Total Efectivo a Recaudar Hoy */}
        <div 
          id="kpi-cash-collection"
          className="bg-white rounded-2xl p-5 border border-stone-200 shadow-xs hover:border-amber-300 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Efectivo a Recaudar Hoy</span>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center group-hover:scale-105 transition-transform">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-stone-900 tracking-tight">
              {formatCurrency(kpis.totalCashExpected)}
            </div>
            <div className="flex items-center justify-between mt-2 text-xs">
              <span className="text-emerald-700 font-bold">
                Cobrado: {formatCurrency(kpis.totalCashCollected)}
              </span>
              <span className="text-stone-400 text-[11px]">
                {kpis.totalCashExpected > 0 
                  ? Math.round((kpis.totalCashCollected / kpis.totalCashExpected) * 100)
                  : 0}%
              </span>
            </div>
            {/* Mini Progress Bar */}
            <div className="w-full bg-stone-100 rounded-full h-1.5 mt-1.5 overflow-hidden">
              <div 
                className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                style={{ 
                  width: `${kpis.totalCashExpected > 0 ? (kpis.totalCashCollected / kpis.totalCashExpected) * 100 : 0}%` 
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Middle Grid: Operational Zones & Fleet Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Active Routes Summary */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-stone-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-extrabold text-stone-900 tracking-tight">
                Rutas Activas en Tránsito
              </h3>
              <p className="text-xs text-stone-500">
                Progreso y paradas en tiempo real por cada repartidor asignado
              </p>
            </div>
            <button
              onClick={() => onNavigate('live_monitor')}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
            >
              <span>Ver todas en mapa</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {routes.map((route) => {
              const totalStops = route.stops.length;
              const delivered = route.stops.filter((s) => s.status === 'delivered').length;
              const failed = route.stops.filter((s) => s.status === 'failed').length;
              const pct = totalStops > 0 ? Math.round((delivered / totalStops) * 100) : 0;

              return (
                <div
                  key={route.id}
                  id={`route-card-${route.id}`}
                  className="p-4 rounded-xl border border-stone-200/90 bg-stone-50/50 hover:bg-stone-50 hover:border-emerald-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                        {route.routeCode}
                      </span>
                      <h4 className="text-sm font-bold text-stone-900 truncate">
                        {route.name}
                      </h4>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-stone-500 mt-1">
                      <span className="font-semibold text-stone-700 flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-stone-400" />
                        {route.driverName}
                      </span>
                      <span>•</span>
                      <span>{route.zoneTag}</span>
                      <span>•</span>
                      <span>{route.totalViandas} viandas</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    {/* Progress */}
                    <div className="w-36 text-right">
                      <div className="flex items-center justify-between text-xs font-bold mb-1">
                        <span className="text-emerald-700">{delivered}/{totalStops}</span>
                        <span className="text-stone-600">{pct}%</span>
                      </div>
                      <div className="w-full bg-stone-200 rounded-full h-2 overflow-hidden flex">
                        <div 
                          className="bg-emerald-600 h-full transition-all"
                          style={{ width: `${pct}%` }}
                        />
                        {failed > 0 && (
                          <div 
                            className="bg-rose-500 h-full transition-all"
                            style={{ width: `${(failed / totalStops) * 100}%` }}
                          />
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => onNavigate('live_monitor')}
                      className="px-3 py-1.5 rounded-lg bg-white border border-stone-200 text-xs font-bold text-stone-700 hover:bg-stone-100 transition-all"
                    >
                      Monitorear
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 1 Col: Quick Fleet Status */}
        <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-extrabold text-stone-900 tracking-tight">
                Estado del Plantel
              </h3>
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-stone-100 text-stone-600">
                {drivers.length} choferes
              </span>
            </div>

            <div className="space-y-3">
              {drivers.slice(0, 4).map((drv) => (
                <div 
                  key={drv.id}
                  className="flex items-center justify-between p-2.5 rounded-xl border border-stone-100 hover:bg-stone-50 transition-all"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-stone-100 text-stone-700 font-bold text-xs flex items-center justify-center shrink-0 border border-stone-200">
                      {drv.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-stone-900 truncate">
                        {drv.name}
                      </div>
                      <div className="text-[11px] text-stone-400 truncate">
                        {drv.vehicle.toUpperCase()} • {drv.zone}
                      </div>
                    </div>
                  </div>

                  <div>
                    {drv.status === 'en_ruta' ? (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-blue-50 text-blue-700 border border-blue-200 inline-flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                        En Ruta
                      </span>
                    ) : drv.status === 'disponible' ? (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Disponible
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-stone-100 text-stone-500">
                        Inactivo
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-stone-100">
            <button
              onClick={() => onNavigate('drivers')}
              className="w-full py-2 text-center text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50/70 hover:bg-emerald-50 rounded-xl transition-all"
            >
              Administrar Todos los Repartidores ➔
            </button>
          </div>
        </div>
      </div>

      {/* Actividad Reciente Data Table */}
      <div 
        id="recent-activity-section"
        className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden"
      >
        <div className="p-6 border-b border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-extrabold text-stone-900 tracking-tight">
                Actividad Reciente
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                Últimas entregas marcadas
              </span>
            </div>
            <p className="text-xs text-stone-500 mt-0.5">
              Eventos confirmados por los repartidores desde sus teléfonos móviles en tiempo real
            </p>
          </div>

          {/* Filter Chips */}
          <div className="flex items-center gap-1.5 bg-stone-100 p-1 rounded-xl">
            <button
              onClick={() => setActivityFilter('all')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                activityFilter === 'all'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Todas ({activityLog.length})
            </button>
            <button
              onClick={() => setActivityFilter('delivered')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                activityFilter === 'delivered'
                  ? 'bg-white text-emerald-800 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Entregadas
            </button>
            <button
              onClick={() => setActivityFilter('failed')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                activityFilter === 'failed'
                  ? 'bg-white text-rose-800 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Incidencias
            </button>
            <button
              onClick={() => setActivityFilter('route_assigned')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                activityFilter === 'route_assigned'
                  ? 'bg-white text-blue-800 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Asignaciones
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50/80 text-[11px] font-bold text-stone-500 uppercase tracking-wider border-b border-stone-200">
                <th className="py-3.5 px-6">Hora</th>
                <th className="py-3.5 px-6">Pedido</th>
                <th className="py-3.5 px-6">Cliente</th>
                <th className="py-3.5 px-6">Repartidor</th>
                <th className="py-3.5 px-6">Zona / Barrio</th>
                <th className="py-3.5 px-6">Pago</th>
                <th className="py-3.5 px-6">Estado</th>
                <th className="py-3.5 px-6">Detalles / Notas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs font-medium text-stone-700">
              {filteredActivity.map((act) => (
                <tr 
                  key={act.id}
                  className="hover:bg-stone-50/80 transition-colors group"
                >
                  {/* Timestamp */}
                  <td className="py-3.5 px-6 font-mono text-stone-500 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-stone-400" />
                      <span>{act.timestamp}</span>
                    </div>
                  </td>

                  {/* Order number */}
                  <td className="py-3.5 px-6 whitespace-nowrap font-bold text-stone-900">
                    {act.orderNumber ? `#00${act.orderNumber}` : '—'}
                  </td>

                  {/* Client */}
                  <td className="py-3.5 px-6 font-semibold text-stone-900">
                    {act.clientName}
                  </td>

                  {/* Driver */}
                  <td className="py-3.5 px-6">
                    <span className="font-semibold text-stone-800 bg-stone-100 px-2 py-0.5 rounded-md">
                      {act.driverName}
                    </span>
                  </td>

                  {/* Neighborhood */}
                  <td className="py-3.5 px-6 text-stone-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                      <span>{act.neighborhood}</span>
                    </div>
                  </td>

                  {/* Payment */}
                  <td className="py-3.5 px-6 whitespace-nowrap">
                    {act.amount !== undefined && act.amount > 0 ? (
                      <span className="inline-flex items-center gap-1 text-amber-800 font-bold bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/60">
                        <Banknote className="w-3 h-3 text-amber-600" />
                        {formatCurrency(act.amount)}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
                        <CreditCard className="w-3 h-3 text-emerald-600" />
                        Mercado Pago ($0)
                      </span>
                    )}
                  </td>

                  {/* Status Badge */}
                  <td className="py-3.5 px-6 whitespace-nowrap">
                    {act.status === 'delivered' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Entregado
                      </span>
                    ) : act.status === 'failed' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-rose-100 text-rose-800 border border-rose-200">
                        <AlertCircle className="w-3 h-3 text-rose-600" />
                        Incidencia
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-blue-100 text-blue-800 border border-blue-200">
                        Asignado
                      </span>
                    )}
                  </td>

                  {/* Notes */}
                  <td className="py-3.5 px-6 text-stone-500 max-w-xs truncate">
                    {act.notes || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
