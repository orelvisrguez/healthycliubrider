import React, { useState, useMemo } from 'react';
import { 
  Route as RouteIcon, 
  Users, 
  MapPin, 
  Package, 
  DollarSign, 
  ArrowUp, 
  ArrowDown, 
  X, 
  CheckCircle2, 
  Plus, 
  Trash2, 
  Sparkles, 
  Check, 
  AlertCircle, 
  ChevronRight, 
  Banknote, 
  CreditCard,
  Layers,
  Search,
  Filter,
  Car,
  Bike,
  Truck
} from 'lucide-react';
import { 
  DeliveryStop, 
  AdminDriver, 
  AdminRoute, 
  AdminNavigationTab 
} from '../../types';

interface RouteCreatorScreenProps {
  unassignedOrders: DeliveryStop[];
  drivers: AdminDriver[];
  onAssignRoute: (newRoute: AdminRoute) => void;
  onNavigate: (tab: AdminNavigationTab) => void;
  onOpenNewOrderModal?: () => void;
}

export const RouteCreatorScreen: React.FC<RouteCreatorScreenProps> = ({
  unassignedOrders,
  drivers,
  onAssignRoute,
  onNavigate,
  onOpenNewOrderModal,
}) => {
  // Selected driver ID for route assignment
  const availableDrivers = useMemo(() => {
    return drivers.filter((d) => d.status === 'disponible');
  }, [drivers]);

  const [selectedDriverId, setSelectedDriverId] = useState<string>(
    availableDrivers.length > 0 ? availableDrivers[0].id : ''
  );

  // Route Name / Code
  const [routeName, setRouteName] = useState<string>('Ruta CABA 05: Palermo - Recoleta');

  // Selected orders currently in the right column builder
  const [routeStops, setRouteStops] = useState<DeliveryStop[]>([]);

  // Filter for unassigned column
  const [zoneFilter, setZoneFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Success modal state
  const [successModalData, setSuccessModalData] = useState<{
    routeCode: string;
    driverName: string;
    stopsCount: number;
    viandasCount: number;
  } | null>(null);

  const selectedDriver = useMemo(() => {
    return drivers.find((d) => d.id === selectedDriverId) || null;
  }, [drivers, selectedDriverId]);

  // Orders available in left column (those not yet added to right column)
  const availableUnassignedOrders = useMemo(() => {
    const assignedIds = new Set(routeStops.map((s) => s.id));
    return unassignedOrders.filter((ord) => !assignedIds.has(ord.id));
  }, [unassignedOrders, routeStops]);

  // Filtered left column orders
  const filteredUnassignedOrders = useMemo(() => {
    return availableUnassignedOrders.filter((ord) => {
      if (zoneFilter !== 'all' && !ord.neighborhood.toLowerCase().includes(zoneFilter.toLowerCase())) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          ord.clientName.toLowerCase().includes(q) ||
          ord.address.toLowerCase().includes(q) ||
          ord.neighborhood.toLowerCase().includes(q) ||
          ord.orderNumber.toString().includes(q)
        );
      }
      return true;
    });
  }, [availableUnassignedOrders, zoneFilter, searchQuery]);

  // Calculated stats for route being built
  const routeStats = useMemo(() => {
    const totalStops = routeStops.length;
    let totalViandas = 0;
    let totalCashToCollect = 0;

    routeStops.forEach((s) => {
      totalViandas += s.mealsCount || 0;
      if (s.paymentMethod === 'cash') {
        totalCashToCollect += s.amountToCollect || 0;
      }
    });

    const isOverCapacity = selectedDriver 
      ? totalViandas > selectedDriver.maxBagCapacity 
      : false;

    return {
      totalStops,
      totalViandas,
      totalCashToCollect,
      isOverCapacity,
    };
  }, [routeStops, selectedDriver]);

  // Add order to route
  const handleAddStopToRoute = (stop: DeliveryStop) => {
    setRouteStops((prev) => [...prev, stop]);
  };

  // Add all filtered orders to route
  const handleAddAllFiltered = () => {
    setRouteStops((prev) => {
      const existingIds = new Set(prev.map((s) => s.id));
      const toAdd = filteredUnassignedOrders.filter((o) => !existingIds.has(o.id));
      return [...prev, ...toAdd];
    });
  };

  // Remove stop from route
  const handleRemoveStop = (stopId: string) => {
    setRouteStops((prev) => prev.filter((s) => s.id !== stopId));
  };

  // Clear all stops
  const handleClearRoute = () => {
    setRouteStops([]);
  };

  // Reorder stop up
  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    setRouteStops((prev) => {
      const copy = [...prev];
      const temp = copy[index - 1];
      copy[index - 1] = copy[index];
      copy[index] = temp;
      return copy;
    });
  };

  // Reorder stop down
  const handleMoveDown = (index: number) => {
    if (index === routeStops.length - 1) return;
    setRouteStops((prev) => {
      const copy = [...prev];
      const temp = copy[index + 1];
      copy[index + 1] = copy[index];
      copy[index] = temp;
      return copy;
    });
  };

  // Confirm and assign route
  const handleConfirmAssignment = () => {
    if (!selectedDriver) {
      alert('Por favor selecciona un repartidor para asignar la ruta.');
      return;
    }
    if (routeStops.length === 0) {
      alert('Por favor agrega al menos un pedido a la ruta.');
      return;
    }

    const routeCode = `RUTA-${selectedDriver.name.split(' ')[0].toUpperCase()}-${Math.floor(10 + Math.random() * 90)}`;

    const newRoute: AdminRoute = {
      id: `route-${Date.now()}`,
      routeCode,
      name: routeName || `Ruta ${selectedDriver.name}`,
      driverId: selectedDriver.id,
      driverName: selectedDriver.name,
      driverPhone: selectedDriver.phone,
      driverVehicle: selectedDriver.vehicle,
      driverAvatar: selectedDriver.avatarUrl,
      status: 'in_progress',
      createdAt: `${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')} hs`,
      zoneTag: selectedDriver.zone,
      totalViandas: routeStats.totalViandas,
      totalCashToCollect: routeStats.totalCashToCollect,
      totalCashCollected: 0,
      stops: routeStops.map((s, idx) => ({
        ...s,
        orderNumber: idx + 1,
        status: 'pending',
        assignedDriverId: selectedDriver.id,
        assignedDriverName: selectedDriver.name,
      })),
    };

    onAssignRoute(newRoute);

    // Show Success Modal
    setSuccessModalData({
      routeCode,
      driverName: selectedDriver.name,
      stopsCount: routeStops.length,
      viandasCount: routeStats.totalViandas,
    });

    // Clear builder state
    setRouteStops([]);
  };

  const formatCurrency = (val: number) => {
    return `$${val.toLocaleString('es-AR')}`;
  };

  return (
    <div id="route-creator-screen" className="space-y-6 pb-12">
      {/* Top Explanation Header */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-extrabold text-stone-900 tracking-tight">
              Creador y Asignación de Rutas
            </h3>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
              {availableUnassignedOrders.length} pedidos sin asignar
            </span>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Selecciona los pedidos de la columna izquierda para armar la ruta en la derecha, ordénalos según cercanía y asígnalos al repartidor disponible.
          </p>
        </div>

        {availableDrivers.length === 0 && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>No hay choferes en estado "Disponible". Puedes cambiar el estado de uno en Gestión de Repartidores.</span>
          </div>
        )}
      </div>

      {/* Two-Column Core Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        
        {/* ========================================================= */}
        {/* LEFT COLUMN: Pedidos sin asignar (5 cols on xl)           */}
        {/* ========================================================= */}
        <div 
          id="col-unassigned-orders"
          className="xl:col-span-5 bg-white rounded-2xl border border-stone-200 shadow-xs flex flex-col h-[760px] overflow-hidden"
        >
          {/* Column Header */}
          <div className="p-4 border-b border-stone-100 bg-stone-50/70 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-amber-600" />
                <h4 className="font-extrabold text-stone-900 text-sm">
                  Pedidos sin Asignar ({availableUnassignedOrders.length})
                </h4>
              </div>

              <div className="flex items-center gap-1.5">
                {onOpenNewOrderModal && (
                  <button
                    onClick={onOpenNewOrderModal}
                    title="Cargar nuevo pedido real en la base de datos"
                    className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center gap-1 shadow-2xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>+ Pedido</span>
                  </button>
                )}

                {filteredUnassignedOrders.length > 0 && (
                  <button
                    onClick={handleAddAllFiltered}
                    className="px-2 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs border border-stone-300/80 transition-colors flex items-center gap-1"
                  >
                    <span>Sumar ({filteredUnassignedOrders.length})</span>
                  </button>
                )}
              </div>
            </div>

            {/* Filter and Search */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filtrar por cliente o calle..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl bg-white border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              {/* Zone Filter */}
              <select
                value={zoneFilter}
                onChange={(e) => setZoneFilter(e.target.value)}
                className="px-2.5 py-1.5 text-xs rounded-xl bg-white border border-stone-200 font-semibold text-stone-700 focus:outline-none"
              >
                <option value="all">Todas las Zonas</option>
                <option value="Palermo">Palermo</option>
                <option value="Belgrano">Belgrano</option>
                <option value="Recoleta">Recoleta</option>
                <option value="Caballito">Caballito</option>
                <option value="Almagro">Almagro</option>
                <option value="Coghlan">Coghlan</option>
              </select>
            </div>
          </div>

          {/* Orders Scrollable List */}
          <div className="flex-1 p-3 overflow-y-auto space-y-2.5 divide-y divide-stone-100">
            {filteredUnassignedOrders.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center p-8 text-center text-stone-400">
                <Package className="w-12 h-12 text-stone-300 mb-2 stroke-1" />
                <p className="text-sm font-bold text-stone-600">No hay pedidos pendientes en esta vista</p>
                <p className="text-xs text-stone-400 mt-1 max-w-xs">
                  {availableUnassignedOrders.length === 0
                    ? '¡Todos los pedidos han sido cargados en la ruta o ya están asignados!'
                    : 'Prueba cambiando los filtros de barrio o búsqueda.'}
                </p>
                {onOpenNewOrderModal && (
                  <button
                    onClick={onOpenNewOrderModal}
                    className="mt-4 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center gap-1.5 shadow-sm shadow-emerald-600/20"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Crear Nuevo Pedido</span>
                  </button>
                )}
              </div>
            ) : (
              filteredUnassignedOrders.map((order) => (
                <div
                  key={order.id}
                  id={`card-unassigned-${order.id}`}
                  className="pt-2.5 first:pt-0"
                >
                  <div className="p-3.5 rounded-xl border border-stone-200 hover:border-emerald-400 bg-stone-50/40 hover:bg-stone-50 transition-all group relative">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        {/* Client & Order # */}
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-stone-200 text-stone-700">
                            #00{order.orderNumber}
                          </span>
                          <h5 className="font-extrabold text-stone-900 text-sm truncate">
                            {order.clientName}
                          </h5>
                        </div>

                        {/* Address & Neighborhood */}
                        <div className="flex items-center gap-1.5 text-xs text-stone-700 font-semibold mt-1">
                          <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="truncate">{order.address}</span>
                          {order.floorApt && (
                            <span className="text-stone-400 font-normal">({order.floorApt})</span>
                          )}
                        </div>
                        <div className="text-[11px] font-medium text-stone-500 pl-5">
                          {order.neighborhood} • <span className="font-mono text-stone-400">{order.timeWindow}</span>
                        </div>

                        {/* Viandas & Payment Badge */}
                        <div className="flex items-center gap-2 mt-2.5">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-stone-200/80 text-stone-800 text-[11px] font-bold">
                            <Package className="w-3 h-3 text-stone-500" />
                            {order.mealsCount} viandas
                          </span>

                          {order.paymentMethod === 'cash' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-bold">
                              <Banknote className="w-3 h-3 text-amber-600" />
                              Efectivo: {formatCurrency(order.amountToCollect)}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold">
                              <CreditCard className="w-3 h-3 text-emerald-600" />
                              Mercado Pago ($0)
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Add Button */}
                      <button
                        id={`btn-add-${order.id}`}
                        onClick={() => handleAddStopToRoute(order)}
                        className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-1 shrink-0 group-hover:scale-105"
                        title="Sumar a la ruta"
                      >
                        <Plus className="w-4 h-4" />
                        <span className="hidden sm:inline">Agregar</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ========================================================= */}
        {/* RIGHT COLUMN: Armar Ruta (7 cols on xl)                   */}
        {/* ========================================================= */}
        <div 
          id="col-route-builder"
          className="xl:col-span-7 bg-white rounded-2xl border border-stone-200 shadow-xs flex flex-col h-[760px] overflow-hidden"
        >
          {/* Builder Top Settings */}
          <div className="p-4 border-b border-stone-100 bg-stone-50/70 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <RouteIcon className="w-5 h-5 text-emerald-600" />
                <h4 className="font-extrabold text-stone-900 text-sm">
                  Armar Ruta & Asignación
                </h4>
              </div>

              {routeStops.length > 0 && (
                <button
                  onClick={handleClearRoute}
                  className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Vaciar ({routeStops.length})</span>
                </button>
              )}
            </div>

            {/* Driver Selector & Route Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Repartidor Dropdown */}
              <div>
                <label className="block text-[11px] font-bold text-stone-600 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-stone-400" />
                  Repartidor Asignado *
                </label>
                <select
                  id="select-route-driver"
                  value={selectedDriverId}
                  onChange={(e) => setSelectedDriverId(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-stone-200 font-bold text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                >
                  {drivers.map((drv) => (
                    <option key={drv.id} value={drv.id}>
                      {drv.status === 'disponible' ? '🟢 ' : '⚪ '}
                      {drv.name} ({drv.vehicle.toUpperCase()} • Capacidad {drv.maxBagCapacity} viandas)
                    </option>
                  ))}
                </select>
              </div>

              {/* Route Name Input */}
              <div>
                <label className="block text-[11px] font-bold text-stone-600 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-stone-400" />
                  Nombre / Código de Ruta
                </label>
                <input
                  type="text"
                  value={routeName}
                  onChange={(e) => setRouteName(e.target.value)}
                  placeholder="Ej. Ruta Palermo Express"
                  className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-stone-200 font-bold text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>

            {/* Selected Driver Info Banner */}
            {selectedDriver && (
              <div className="p-2.5 rounded-xl bg-emerald-50/80 border border-emerald-200/80 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-emerald-950">{selectedDriver.name}</span>
                  <span className="text-emerald-700 font-mono text-[11px]">({selectedDriver.phone})</span>
                  <span className="text-stone-300">•</span>
                  <span className="text-emerald-800">{selectedDriver.zone}</span>
                </div>
                <div className="font-bold text-emerald-900">
                  Capacidad: {selectedDriver.maxBagCapacity} viandas
                </div>
              </div>
            )}
          </div>

          {/* Ordered Stops List */}
          <div className="flex-1 p-3 overflow-y-auto space-y-2">
            {routeStops.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center p-8 text-center text-stone-400 border-2 border-dashed border-stone-200 rounded-xl">
                <RouteIcon className="w-12 h-12 text-stone-300 mb-2 stroke-1" />
                <p className="text-sm font-bold text-stone-600">Ruta vacía</p>
                <p className="text-xs text-stone-400 mt-1 max-w-sm">
                  Haz clic en el botón <strong className="text-emerald-600">+ Agregar</strong> de los pedidos de la izquierda para comenzar a ordenar la secuencia de entregas.
                </p>
              </div>
            ) : (
              routeStops.map((stop, index) => (
                <div
                  key={stop.id}
                  id={`route-stop-item-${stop.id}`}
                  className="p-3 rounded-xl border border-stone-200 bg-white hover:border-emerald-300 transition-all shadow-2xs flex items-center justify-between gap-3 group"
                >
                  {/* Left: Sequence Number & Stop Details */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-black text-xs flex items-center justify-center shrink-0 shadow-xs">
                      #{index + 1}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-stone-900 text-xs truncate">
                          {stop.clientName}
                        </span>
                        <span className="text-[10px] font-mono text-stone-400">
                          ({stop.timeWindow})
                        </span>
                      </div>
                      <div className="text-xs text-stone-600 font-medium truncate flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-stone-400 shrink-0" />
                        <span>{stop.address} {stop.floorApt && `• ${stop.floorApt}`}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] font-semibold mt-1">
                        <span className="text-emerald-800 bg-emerald-50 px-1.5 py-0.2 rounded font-bold">
                          {stop.mealsCount} viandas
                        </span>
                        {stop.paymentMethod === 'cash' ? (
                          <span className="text-amber-800 font-bold">
                            Cobrar: {formatCurrency(stop.amountToCollect)}
                          </span>
                        ) : (
                          <span className="text-stone-400 font-normal">
                            Prepagado (MP)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Reorder Up / Down & Remove Buttons */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleMoveUp(index)}
                      disabled={index === 0}
                      className="p-1.5 rounded-lg border border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                      title="Subir orden"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleMoveDown(index)}
                      disabled={index === routeStops.length - 1}
                      className="p-1.5 rounded-lg border border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                      title="Bajar orden"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleRemoveStop(stop.id)}
                      className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors ml-1"
                      title="Quitar de la ruta"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Route Summary & Big Confirmation Action Footer */}
          <div className="p-4 border-t border-stone-200 bg-stone-50/90 space-y-3">
            {/* Live Stats Row */}
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 rounded-xl bg-white border border-stone-200">
                <div className="text-[11px] font-bold text-stone-400 uppercase">Paradas</div>
                <div className="text-lg font-black text-stone-900">{routeStats.totalStops}</div>
              </div>
              <div className={`p-2 rounded-xl border ${routeStats.isOverCapacity ? 'bg-rose-50 border-rose-300' : 'bg-white border-stone-200'}`}>
                <div className="text-[11px] font-bold text-stone-400 uppercase">Total Viandas</div>
                <div className={`text-lg font-black ${routeStats.isOverCapacity ? 'text-rose-700' : 'text-stone-900'}`}>
                  {routeStats.totalViandas}
                  {selectedDriver && (
                    <span className="text-xs font-normal text-stone-400"> / {selectedDriver.maxBagCapacity}</span>
                  )}
                </div>
              </div>
              <div className="p-2 rounded-xl bg-white border border-stone-200">
                <div className="text-[11px] font-bold text-stone-400 uppercase">A Recaudar</div>
                <div className="text-base font-black text-amber-800 truncate">
                  {formatCurrency(routeStats.totalCashToCollect)}
                </div>
              </div>
            </div>

            {/* Warning if over capacity */}
            {routeStats.isOverCapacity && (
              <div className="p-2.5 rounded-xl bg-rose-100 text-rose-900 text-xs font-bold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>¡Atención! La cantidad de viandas ({routeStats.totalViandas}) supera la capacidad del vehículo ({selectedDriver?.maxBagCapacity}).</span>
              </div>
            )}

            {/* Big Prominent Confirmation Button */}
            <button
              id="btn-confirm-assign-route"
              onClick={handleConfirmAssignment}
              disabled={routeStops.length === 0 || !selectedDriver}
              className="w-full py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 disabled:opacity-40 disabled:pointer-events-none text-white font-extrabold text-sm shadow-md shadow-emerald-600/30 transition-all flex items-center justify-center gap-2"
            >
              <Check className="w-5 h-5" />
              <span>Confirmar y Asignar Ruta ({routeStops.length} entregas)</span>
            </button>
          </div>
        </div>

      </div>

      {/* Success Modal Notification */}
      {successModalData && (
        <div 
          id="modal-route-success-overlay"
          className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in"
        >
          <div 
            id="modal-route-success-card"
            className="bg-white rounded-2xl border border-stone-200 shadow-2xl max-w-md w-full p-6 text-center space-y-4"
          >
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>

            <div>
              <h3 className="text-xl font-black text-stone-900 tracking-tight">
                ¡Ruta Asignada con Éxito!
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                La ruta ha sido transferida al teléfono del repartidor y está lista para despacho.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 text-left space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-stone-500 font-medium">Código de Ruta:</span>
                <span className="font-bold text-stone-900 font-mono">{successModalData.routeCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500 font-medium">Repartidor Asignado:</span>
                <span className="font-bold text-stone-900">{successModalData.driverName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500 font-medium">Paradas / Viandas:</span>
                <span className="font-bold text-emerald-700">
                  {successModalData.stopsCount} entregas ({successModalData.viandasCount} viandas)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setSuccessModalData(null)}
                className="flex-1 py-2.5 rounded-xl border border-stone-200 text-xs font-bold text-stone-700 hover:bg-stone-50 transition-colors"
              >
                Seguir Armando
              </button>
              <button
                onClick={() => {
                  setSuccessModalData(null);
                  onNavigate('live_monitor');
                }}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm shadow-emerald-600/20"
              >
                Ir a Monitoreo en Vivo ➔
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
