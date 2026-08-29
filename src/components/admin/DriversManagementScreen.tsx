import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  Bike, 
  Car, 
  Truck, 
  Phone, 
  MapPin, 
  Package, 
  Star, 
  CheckCircle2, 
  AlertCircle, 
  Search, 
  ExternalLink,
  MessageSquare,
  Trash2,
  Edit2,
  Radio,
  Clock
} from 'lucide-react';
import { AdminDriver, DriverStatus, VehicleType, AdminNavigationTab } from '../../types';

interface DriversManagementScreenProps {
  drivers: AdminDriver[];
  onOpenNewDriverModal: () => void;
  onUpdateDriverStatus: (driverId: string, newStatus: DriverStatus) => void;
  onDeleteDriver: (driverId: string) => void;
  onNavigate: (tab: AdminNavigationTab) => void;
}

export const DriversManagementScreen: React.FC<DriversManagementScreenProps> = ({
  drivers,
  onOpenNewDriverModal,
  onUpdateDriverStatus,
  onDeleteDriver,
  onNavigate,
}) => {
  const [filterStatus, setFilterStatus] = useState<'all' | DriverStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDrivers = drivers.filter((d) => {
    if (filterStatus !== 'all' && d.status !== filterStatus) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        d.name.toLowerCase().includes(q) ||
        d.phone.includes(q) ||
        d.zone.toLowerCase().includes(q) ||
        d.licensePlate.toLowerCase().includes(q)
      );
    }
    return true;
  });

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

  const getVehicleBadge = (v: VehicleType) => {
    switch (v) {
      case 'bici':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'moto':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'auto':
        return 'bg-indigo-50 text-indigo-800 border-indigo-200';
      case 'utilitario':
        return 'bg-purple-50 text-purple-800 border-purple-200';
    }
  };

  return (
    <div id="drivers-management-screen" className="space-y-6 pb-12">
      {/* Top Header Card */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-extrabold text-stone-900 tracking-tight">
              Plantel de Repartidores
            </h3>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
              {drivers.length} choferes registrados
            </span>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Gestión de turnos, vehículos asignados, capacidad de viandas y contacto directo vía WhatsApp
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            id="btn-new-driver"
            onClick={onOpenNewDriverModal}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs transition-all shadow-sm shadow-emerald-600/20 flex items-center gap-2"
          >
            <UserPlus className="w-4 h-4" />
            <span>+ Nuevo Repartidor</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Status Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
              filterStatus === 'all'
                ? 'bg-stone-900 text-white shadow-xs'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            Todos ({drivers.length})
          </button>
          <button
            onClick={() => setFilterStatus('disponible')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
              filterStatus === 'disponible'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200/50'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
            Disponibles ({drivers.filter((d) => d.status === 'disponible').length})
          </button>
          <button
            onClick={() => setFilterStatus('en_ruta')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
              filterStatus === 'en_ruta'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-blue-50 text-blue-800 hover:bg-blue-100 border border-blue-200/50'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-blue-400 inline-block animate-ping"></span>
            En Ruta ({drivers.filter((d) => d.status === 'en_ruta').length})
          </button>
          <button
            onClick={() => setFilterStatus('inactivo')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
              filterStatus === 'inactivo'
                ? 'bg-stone-600 text-white shadow-xs'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            Inactivos ({drivers.filter((d) => d.status === 'inactivo').length})
          </button>
        </div>

        {/* Local Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por nombre, zona o patente..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Drivers Data Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50/90 text-[11px] font-bold text-stone-500 uppercase tracking-wider border-b border-stone-200">
                <th className="py-4 px-6">Repartidor</th>
                <th className="py-4 px-6">Contacto / WhatsApp</th>
                <th className="py-4 px-6">Vehículo & Patente</th>
                <th className="py-4 px-6">Capacidad / Zona</th>
                <th className="py-4 px-6">Turno & Rendimiento</th>
                <th className="py-4 px-6">Estado</th>
                <th className="py-4 px-6 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs font-medium text-stone-700">
              {filteredDrivers.map((driver) => {
                const cleanPhone = driver.phone.replace(/[^0-9]/g, '');
                return (
                  <tr 
                    key={driver.id}
                    id={`driver-row-${driver.id}`}
                    className="hover:bg-stone-50/80 transition-colors group"
                  >
                    {/* Nombre y Avatar */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200 flex items-center justify-center font-extrabold text-sm shrink-0">
                          {driver.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-extrabold text-stone-900 text-sm flex items-center gap-1.5">
                            <span>{driver.name}</span>
                          </div>
                          <div className="text-[11px] text-stone-400">{driver.email}</div>
                        </div>
                      </div>
                    </td>

                    {/* Teléfono & WhatsApp */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      <a
                        href={`https://wa.me/${cleanPhone}?text=Hola%20${encodeURIComponent(driver.name)},%20te%20escribimos%20desde%20Despacho%20de%20The%20Healthy%20Club`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 hover:bg-emerald-100 font-bold text-xs border border-emerald-200/60 transition-colors"
                        title="Abrir chat de WhatsApp"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="font-mono">{driver.phone}</span>
                      </a>
                    </td>

                    {/* Vehículo & Patente */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold border uppercase ${getVehicleBadge(driver.vehicle)}`}>
                          {getVehicleIcon(driver.vehicle)}
                          {driver.vehicle}
                        </span>
                        <span className="font-mono text-stone-800 font-bold px-1.5 py-0.5 bg-stone-100 rounded text-[11px] border border-stone-200">
                          {driver.licensePlate}
                        </span>
                      </div>
                    </td>

                    {/* Capacidad / Zona */}
                    <td className="py-4 px-6">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-stone-800 font-bold">
                          <Package className="w-3.5 h-3.5 text-stone-400" />
                          <span>Hasta {driver.maxBagCapacity} viandas</span>
                        </div>
                        <div className="text-[11px] text-stone-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-stone-400 shrink-0" />
                          <span className="truncate max-w-[180px]">{driver.zone}</span>
                        </div>
                      </div>
                    </td>

                    {/* Turno & Rendimiento */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      <div className="space-y-1">
                        <div className="text-[11px] text-stone-600 font-semibold flex items-center gap-1">
                          <Clock className="w-3 h-3 text-stone-400" />
                          {driver.shift.split('(')[0]}
                        </div>
                        <div className="flex items-center gap-1 text-[11px] font-bold text-amber-700">
                          <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                          <span>{driver.rating}</span>
                          <span className="text-stone-400 font-normal">({driver.completedTodayCount} hoy)</span>
                        </div>
                      </div>
                    </td>

                    {/* Estado */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      <select
                        value={driver.status}
                        onChange={(e) => onUpdateDriverStatus(driver.id, e.target.value as DriverStatus)}
                        className={`text-xs font-bold rounded-lg px-2.5 py-1 border cursor-pointer transition-all ${
                          driver.status === 'en_ruta'
                            ? 'bg-blue-50 text-blue-800 border-blue-200'
                            : driver.status === 'disponible'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-stone-100 text-stone-600 border-stone-200'
                        }`}
                      >
                        <option value="disponible">🟢 Disponible</option>
                        <option value="en_ruta">🔵 En Ruta</option>
                        <option value="inactivo">⚪ Inactivo</option>
                      </select>
                    </td>

                    {/* Acciones */}
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        {driver.status === 'en_ruta' && (
                          <button
                            onClick={() => onNavigate('live_monitor')}
                            className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 font-bold text-[11px] border border-blue-200 transition-colors flex items-center gap-1"
                            title="Ver en Monitoreo en Vivo"
                          >
                            <Radio className="w-3 h-3 text-blue-600" />
                            <span>Monitorear</span>
                          </button>
                        )}
                        <button
                          onClick={() => onDeleteDriver(driver.id)}
                          className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Eliminar repartidor"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
