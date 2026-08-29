import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Route as RouteIcon, 
  Radio, 
  Smartphone, 
  LogOut,
  MapPin,
  TrendingUp,
  ShieldCheck,
  ArrowRightLeft
} from 'lucide-react';
import { AdminNavigationTab } from '../../types';
import { BrandLogo } from '../BrandLogo';
import { useAuth } from '../../context/AuthContext';

interface AdminSidebarProps {
  currentTab: AdminNavigationTab;
  onSelectTab: (tab: AdminNavigationTab) => void;
  unassignedCount: number;
  activeDriversCount: number;
  totalDriversCount: number;
  onOpenDriverPreview: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  currentTab,
  onSelectTab,
  unassignedCount,
  activeDriversCount,
  onOpenDriverPreview,
}) => {
  const { currentUser, logout, switchRole } = useAuth();
  const navItems = [
    {
      id: 'dashboard' as AdminNavigationTab,
      label: 'Dashboard General',
      icon: LayoutDashboard,
      badge: null,
      description: 'KPIs y actividad reciente',
    },
    {
      id: 'drivers' as AdminNavigationTab,
      label: 'Gestión de Repartidores',
      icon: Users,
      badge: `${activeDriversCount} activos`,
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      description: 'Plantel, vehículos y turnos',
    },
    {
      id: 'routes' as AdminNavigationTab,
      label: 'Creador de Rutas',
      icon: RouteIcon,
      badge: unassignedCount > 0 ? `${unassignedCount} pendientes` : null,
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
      description: 'Asignación y orden de paradas',
    },
    {
      id: 'live_monitor' as AdminNavigationTab,
      label: 'Monitoreo en Vivo',
      icon: Radio,
      badge: 'LIVE',
      badgeColor: 'bg-red-100 text-red-700 border-red-200 animate-pulse',
      description: 'Tracking de rutas en calle',
    },
  ];

  return (
    <aside 
      id="admin-sidebar"
      className="w-72 bg-white border-r border-stone-200 flex flex-col h-screen shrink-0 select-none transition-all"
    >
      {/* Brand Header */}
      <div className="p-5 border-b border-stone-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 shrink-0">
            <span className="text-xl font-black tracking-tighter">TH</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="font-extrabold text-stone-900 text-base tracking-tight">The Healthy Club</h1>
            </div>
            <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
              Panel de Logística CABA
            </p>
          </div>
        </div>

        {/* Operational Status Pill */}
        <div className="mt-4 p-2.5 rounded-lg bg-stone-50 border border-stone-200/80 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
            <span className="font-medium text-stone-700">Turno Mañana en curso</span>
          </div>
          <span className="text-stone-400 font-mono text-[11px]">10:30 - 15:30</span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 py-4 px-3 space-y-1.5 overflow-y-auto">
        <div className="px-3 pb-2">
          <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Menú Principal</span>
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-link-${item.id}`}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all group ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                  : 'text-stone-600 hover:bg-stone-100/80 hover:text-stone-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-5 h-5 transition-colors ${
                    isActive ? 'text-white' : 'text-stone-400 group-hover:text-emerald-600'
                  }`}
                />
                <div className="text-left">
                  <div className="leading-tight">{item.label}</div>
                  <div className={`text-[11px] font-normal leading-tight mt-0.5 ${isActive ? 'text-emerald-100' : 'text-stone-400'}`}>
                    {item.description}
                  </div>
                </div>
              </div>

              {item.badge && (
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wide border shrink-0 ${
                    isActive
                      ? 'bg-white/20 text-white border-white/30'
                      : item.badgeColor
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {/* Live Simulator Shortcut */}
        <div className="pt-4 px-1">
          <div className="p-3 rounded-xl bg-emerald-50/80 border border-emerald-200/70 text-emerald-950">
            <div className="flex items-center gap-2 mb-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-700 shrink-0" />
              <span className="text-xs font-bold text-emerald-900">Operaciones CABA</span>
            </div>
            <p className="text-[12px] text-emerald-800 leading-snug">
              Zonas activas: Palermo, Belgrano, Recoleta, Colegiales y Núñez.
            </p>
          </div>
        </div>
      </div>

      {/* Driver App Preview & Admin User Profile */}
      <div className="p-3 border-t border-stone-200 bg-stone-50/70 space-y-2">
        {/* Firebase Cloud Live Badge */}
        <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-emerald-50/90 border border-emerald-200 text-[11px] text-emerald-900 font-semibold">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Firestore Cloud DB</span>
          </div>
          <span className="text-[10px] font-bold text-emerald-700 bg-white/80 px-1.5 py-0.2 rounded border border-emerald-200">
            En vivo
          </span>
        </div>

        {/* Switch to Driver Role Full PWA */}
        <button
          id="btn-switch-to-driver"
          onClick={() => switchRole('driver')}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold hover:bg-emerald-100 hover:border-emerald-300 transition-all cursor-pointer shadow-2xs"
          title="Ingresar a la experiencia completa de Repartidor"
        >
          <ArrowRightLeft className="w-3.5 h-3.5 text-emerald-600" />
          <span>Cambiar a Rol Repartidor</span>
        </button>

        {/* Mobile preview toggle button */}
        <button
          id="btn-open-driver-preview"
          onClick={onOpenDriverPreview}
          className="w-full flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-stone-300 text-stone-700 text-xs font-bold hover:bg-stone-100 hover:text-stone-900 hover:border-stone-400 transition-all shadow-2xs cursor-pointer"
        >
          <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
          <span>Simulador Celular</span>
        </button>

        {/* Admin Profile Details */}
        <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-stone-200/80">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src={currentUser?.avatarUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'}
              alt={currentUser?.name || 'Administrador'}
              className="w-8 h-8 rounded-full object-cover border border-stone-200 shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0">
              <div className="text-xs font-bold text-stone-900 truncate flex items-center gap-1">
                <span>{currentUser?.name || 'Florencia Pérez'}</span>
                <ShieldCheck className="w-3 h-3 text-emerald-600 inline shrink-0" />
              </div>
              <div className="text-[10px] text-stone-500 truncate">{currentUser?.email || 'admin@thehealthyclub.com.ar'}</div>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-7 h-7 rounded-lg hover:bg-rose-50 text-stone-400 hover:text-rose-600 flex items-center justify-center transition-colors cursor-pointer shrink-0 ml-1"
            title="Cerrar Sesión"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
};
