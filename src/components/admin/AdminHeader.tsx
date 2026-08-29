import React from 'react';
import { 
  Search, 
  PlusCircle, 
  UserPlus, 
  RefreshCw, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  Smartphone,
  Calendar,
  Database
} from 'lucide-react';
import { AdminNavigationTab } from '../../types';

interface AdminHeaderProps {
  currentTab: AdminNavigationTab;
  onOpenNewDriverModal: () => void;
  onOpenNewOrderModal: () => void;
  onSimulateNewOrder: () => void;
  onOpenDriverPreview: () => void;
  onResetData?: () => void;
  isSyncing?: boolean;
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  currentTab,
  onOpenNewDriverModal,
  onOpenNewOrderModal,
  onSimulateNewOrder,
  onOpenDriverPreview,
  onResetData,
  isSyncing,
  searchTerm,
  onSearchChange,
}) => {
  const getTabInfo = () => {
    switch (currentTab) {
      case 'dashboard':
        return {
          title: 'Dashboard General de Logística',
          subtitle: 'Métricas clave, recaudación de efectivo y actividad de entregas en tiempo real',
        };
      case 'drivers':
        return {
          title: 'Gestión de Repartidores',
          subtitle: 'Control de flota, vehículos, turnos y disponibilidad de repartidores en CABA',
        };
      case 'routes':
        return {
          title: 'Creador y Asignación de Rutas',
          subtitle: 'Distribuye pedidos sin asignar, optimiza el orden de paradas y asigna a repartidores',
        };
      case 'live_monitor':
        return {
          title: 'Monitoreo de Rutas en Vivo',
          subtitle: 'Seguimiento en directo del progreso de paradas y recaudaciones en calle',
        };
      default:
        return {
          title: 'Panel de Logística',
          subtitle: 'The Healthy Club',
        };
    }
  };

  const { title, subtitle } = getTabInfo();

  return (
    <header 
      id="admin-header"
      className="bg-white border-b border-stone-200 px-8 py-4 sticky top-0 z-20 flex items-center justify-between gap-6 shadow-xs"
    >
      {/* Title & Subtitle */}
      <div className="min-w-0">
        <h2 className="text-xl font-black text-stone-900 tracking-tight flex items-center gap-2">
          {title}
        </h2>
        <p className="text-xs text-stone-500 font-medium mt-0.5 truncate">
          {subtitle}
        </p>
      </div>

      {/* Center Search / Filter Bar */}
      <div className="flex-1 max-w-md hidden lg:block">
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="admin-global-search"
            type="text"
            placeholder="Buscar por cliente, dirección (ej. Cabildo), repartidor..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all placeholder:text-stone-400"
          />
          {searchTerm && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 text-xs font-bold"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Right Controls & Quick Actions */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Reset Database Button */}
        {onResetData && (
          <button
            id="btn-reset-db"
            onClick={onResetData}
            title="Restablecer datos de prueba en Firebase Firestore"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-600 text-xs font-semibold transition-all"
          >
            <Database className={`w-3.5 h-3.5 ${isSyncing ? 'text-emerald-600 animate-spin' : 'text-stone-500'}`} />
            <span className="hidden xl:inline">Reiniciar Datos</span>
          </button>
        )}

        {/* Date / City Badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-stone-50 border border-stone-200 text-xs text-stone-600">
          <Calendar className="w-3.5 h-3.5 text-emerald-600" />
          <span className="font-semibold text-stone-800">Hoy</span>
          <span className="text-stone-300">•</span>
          <span className="text-stone-500 font-medium">CABA</span>
        </div>

        {/* Create Real Order Button (Primary Action) */}
        <button
          id="btn-create-real-order-header"
          onClick={onOpenNewOrderModal}
          title="Crear un nuevo pedido real con datos de cliente y viandas en Firestore"
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs font-black transition-all shadow-sm shadow-emerald-600/30"
        >
          <PlusCircle className="w-4 h-4 text-emerald-100" />
          <span>+ Crear Pedido Real</span>
        </button>

        {/* New Driver Modal Trigger */}
        <button
          id="btn-new-driver-header"
          onClick={onOpenNewDriverModal}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition-all shadow-xs"
        >
          <UserPlus className="w-4 h-4 text-emerald-400" />
          <span className="hidden sm:inline">+ Nuevo Repartidor</span>
        </button>
      </div>
    </header>
  );
};
