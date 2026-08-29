import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Truck, 
  Banknote, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  MapPin, 
  Package, 
  LogOut, 
  BarChart3, 
  Sparkles, 
  ShieldCheck, 
  Smartphone, 
  Monitor, 
  User, 
  Bell, 
  ArrowLeft,
  ArrowRight,
  Zap,
  Phone
} from 'lucide-react';
import { DeliveryStop, DriverProfile, RouteStats, FailureReason, AppNotification, AdminRoute } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { DashboardScreen } from '../DashboardScreen';
import { DeliveryDetailScreen } from '../DeliveryDetailScreen';
import { ShiftSummaryScreen } from '../ShiftSummaryScreen';
import { NotificationDrawer } from '../NotificationDrawer';
import { DispatcherSimulatorModal } from '../DispatcherSimulatorModal';
import { MobileFrame } from '../MobileFrame';
import { BrandLogo } from '../BrandLogo';
import { PWAInstallBanner } from '../pwa/PWAInstallBanner';

interface DriverFullAppProps {
  stops: DeliveryStop[];
  routes: AdminRoute[];
  onDeliverStop: (stopId: string, receivedBy: string, cashCollected: boolean, notes?: string) => void;
  onFailStop: (stopId: string, reason: FailureReason, note?: string) => void;
  onResetData: () => void;
}

export const DriverFullApp: React.FC<DriverFullAppProps> = ({
  stops,
  routes,
  onDeliverStop,
  onFailStop,
  onResetData
}) => {
  const { currentUser, logout, switchRole } = useAuth();

  const [currentScreen, setCurrentScreen] = useState<'dashboard' | 'detail' | 'summary'>('dashboard');
  const [selectedStopId, setSelectedStopId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'mobile_frame' | 'full_screen'>('full_screen');
  const [isNotificationDrawerOpen, setIsNotificationDrawerOpen] = useState(false);
  const [isSimulatorModalOpen, setIsSimulatorModalOpen] = useState(false);
  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: 'notif-1',
      title: 'Hoja de Ruta Asignada',
      message: 'Tu hoja de ruta de hoy cuenta con viandas refrigeradas en CABA.',
      timestamp: '11:00 hs',
      createdAt: Date.now() - 3600000,
      type: 'route_assignment',
      priority: 'high',
      read: false,
      sender: 'Despacho Central'
    }
  ]);

  // Construct Driver Profile from authenticated user
  const driverProfile: DriverProfile = useMemo(() => {
    return {
      id: currentUser?.driverId || currentUser?.id || 'drv-1',
      name: currentUser?.name || 'Marcos Benítez',
      email: currentUser?.email || 'marcos.benitez@thehealthyclub.com.ar',
      phone: currentUser?.phone || '+54 9 11 3456-7890',
      vehicle: currentUser?.vehicle || 'moto',
      licensePlate: currentUser?.licensePlate || 'A123BCD',
      zone: currentUser?.zone || 'CABA Norte (Palermo, Belgrano, Colegiales)',
      shift: currentUser?.branch || 'Turno Mañana (11:00 - 15:00 hs)',
      status: 'en_ruta',
      completedCount: stops.filter((s) => s.status === 'delivered').length,
      rating: 4.9,
      maxBagCapacity: 25,
      avatarUrl: currentUser?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    };
  }, [currentUser, stops]);

  const activeStop = stops.find((s) => s.id === selectedStopId) || null;

  // Calculate stats
  const stats: RouteStats = useMemo(() => {
    return {
      totalStops: stops.length,
      pendingStops: stops.filter((s) => s.status === 'pending').length,
      deliveredStops: stops.filter((s) => s.status === 'delivered').length,
      failedStops: stops.filter((s) => s.status === 'failed').length,
      totalMeals: stops.reduce((acc, s) => acc + (s.mealsCount || 0), 0),
      deliveredMeals: stops
        .filter((s) => s.status === 'delivered')
        .reduce((acc, s) => acc + (s.mealsCount || 0), 0),
      totalCashToCollect: stops
        .filter((s) => s.paymentMethod === 'cash')
        .reduce((acc, s) => acc + (s.amountToCollect || 0), 0),
      totalCashCollected: stops
        .filter((s) => s.status === 'delivered' && s.paymentMethod === 'cash')
        .reduce((acc, s) => acc + (s.amountToCollect || 0), 0),
      totalPrepaidOrders: stops.filter((s) => s.paymentMethod === 'prepaid').length,
      cashOrdersCount: stops.filter((s) => s.paymentMethod === 'cash').length,
    };
  }, [stops]);

  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;
  const urgentNotificationsCount = notifications.filter((n) => !n.read && n.priority === 'urgent').length;

  const handleSendSimulatorNotification = (newNotif: AppNotification) => {
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  return (
    <div className="min-h-screen bg-stone-900 flex flex-col justify-between select-none">
      {/* Top Universal App Bar (Session & Navigation Controls) */}
      <header className="bg-stone-950/90 border-b border-stone-800 text-stone-200 px-4 py-2.5 flex items-center justify-between sticky top-0 z-40 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <BrandLogo size="sm" variant="white" showSubtitle={false} />
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            <Truck className="w-3 h-3" />
            <span>PWA Repartidor</span>
          </div>
        </div>

        {/* User profile & Quick actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Switch View (Mobile Frame vs Full Width) */}
          <div className="hidden md:flex items-center gap-1 p-0.5 rounded-lg bg-stone-800 border border-stone-700 text-xs">
            <button
              onClick={() => setViewMode('full_screen')}
              className={`px-2 py-1 rounded-md flex items-center gap-1 font-bold transition-colors cursor-pointer ${
                viewMode === 'full_screen' ? 'bg-emerald-600 text-white' : 'text-stone-400 hover:text-white'
              }`}
              title="Vista Completa"
            >
              <Monitor className="w-3 h-3" />
              <span>Pantalla Completa</span>
            </button>
            <button
              onClick={() => setViewMode('mobile_frame')}
              className={`px-2 py-1 rounded-md flex items-center gap-1 font-bold transition-colors cursor-pointer ${
                viewMode === 'mobile_frame' ? 'bg-emerald-600 text-white' : 'text-stone-400 hover:text-white'
              }`}
              title="Marco Móvil Smartphone"
            >
              <Smartphone className="w-3 h-3" />
              <span>Marco Móvil</span>
            </button>
          </div>

          {/* Quick Switch to Admin Role */}
          <button
            onClick={() => switchRole('admin')}
            className="px-2.5 py-1 rounded-lg bg-purple-900/40 hover:bg-purple-900/60 border border-purple-500/40 text-purple-300 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            title="Cambiar al rol de Administrador Central"
          >
            <Sparkles className="w-3 h-3 text-purple-400" />
            <span className="hidden sm:inline">Ver como Admin</span>
          </button>

          {/* Driver User Tag */}
          <div className="flex items-center gap-2 pl-2 border-l border-stone-800">
            <img
              src={driverProfile.avatarUrl}
              alt={driverProfile.name}
              className="w-7 h-7 rounded-full object-cover border border-emerald-500/50"
              referrerPolicy="no-referrer"
            />
            <div className="hidden sm:block text-left">
              <p className="text-xs font-bold text-white leading-none">{driverProfile.name}</p>
              <p className="text-[10px] text-emerald-400 font-medium leading-tight">En Ruta Activa</p>
            </div>
            <button
              onClick={logout}
              className="w-7 h-7 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-400 hover:text-rose-400 flex items-center justify-center transition-colors cursor-pointer ml-1"
              title="Cerrar Sesión"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* PWA Mobile Installation Prompt Banner */}
      <PWAInstallBanner variant="driver" />

      {/* Main Content Area */}
      <main className="flex-1 flex items-center justify-center p-0 sm:p-4 overflow-y-auto">
        {viewMode === 'mobile_frame' ? (
          <div className="my-4 max-w-sm w-full">
            <MobileFrame>
              {currentScreen === 'dashboard' && (
                <DashboardScreen
                  driver={driverProfile}
                  stops={stops}
                  stats={stats}
                  unreadNotificationsCount={unreadNotificationsCount}
                  urgentNotificationsCount={urgentNotificationsCount}
                  latestUrgentNotification={null}
                  onOpenNotifications={() => setIsNotificationDrawerOpen(true)}
                  onOpenSimulator={() => setIsSimulatorModalOpen(true)}
                  onNotificationAction={() => {}}
                  onSelectStop={(stop) => {
                    setSelectedStopId(stop.id);
                    setCurrentScreen('detail');
                  }}
                  onViewSummary={() => setCurrentScreen('summary')}
                  onLogout={logout}
                  onResetData={onResetData}
                />
              )}

              {currentScreen === 'detail' && activeStop && (
                <DeliveryDetailScreen
                  stop={activeStop}
                  onBack={() => {
                    setSelectedStopId(null);
                    setCurrentScreen('dashboard');
                  }}
                  onDeliver={(stopId, receivedBy, cashCollected, notes) => {
                    onDeliverStop(stopId, receivedBy, cashCollected, notes);
                    setSelectedStopId(null);
                    setCurrentScreen('dashboard');
                  }}
                  onReportIssue={(stopId, reason, note) => {
                    onFailStop(stopId, reason, note);
                    setSelectedStopId(null);
                    setCurrentScreen('dashboard');
                  }}
                />
              )}

              {currentScreen === 'summary' && (
                <ShiftSummaryScreen
                  driver={driverProfile}
                  stops={stops}
                  stats={stats}
                  onBack={() => setCurrentScreen('dashboard')}
                />
              )}
            </MobileFrame>
          </div>
        ) : (
          /* Full Responsive View Container (Max 680px for optimal delivery app usability) */
          <div className="w-full max-w-xl min-h-[calc(100vh-60px)] bg-[#F4F6F4] shadow-2xl overflow-hidden flex flex-col">
            {currentScreen === 'dashboard' && (
              <DashboardScreen
                driver={driverProfile}
                stops={stops}
                stats={stats}
                unreadNotificationsCount={unreadNotificationsCount}
                urgentNotificationsCount={urgentNotificationsCount}
                latestUrgentNotification={null}
                onOpenNotifications={() => setIsNotificationDrawerOpen(true)}
                onOpenSimulator={() => setIsSimulatorModalOpen(true)}
                onNotificationAction={() => {}}
                onSelectStop={(stop) => {
                  setSelectedStopId(stop.id);
                  setCurrentScreen('detail');
                }}
                onViewSummary={() => setCurrentScreen('summary')}
                onLogout={logout}
                onResetData={onResetData}
              />
            )}

            {currentScreen === 'detail' && activeStop && (
              <DeliveryDetailScreen
                stop={activeStop}
                onBack={() => {
                  setSelectedStopId(null);
                  setCurrentScreen('dashboard');
                }}
                onDeliver={(stopId, receivedBy, cashCollected, notes) => {
                  onDeliverStop(stopId, receivedBy, cashCollected, notes);
                  setSelectedStopId(null);
                  setCurrentScreen('dashboard');
                }}
                onReportIssue={(stopId, reason, note) => {
                  onFailStop(stopId, reason, note);
                  setSelectedStopId(null);
                  setCurrentScreen('dashboard');
                }}
              />
            )}

            {currentScreen === 'summary' && (
              <ShiftSummaryScreen
                driver={driverProfile}
                stops={stops}
                stats={stats}
                onBack={() => setCurrentScreen('dashboard')}
              />
            )}
          </div>
        )}
      </main>

      {/* Notifications Drawer */}
      <NotificationDrawer
        isOpen={isNotificationDrawerOpen}
        onClose={() => setIsNotificationDrawerOpen(false)}
        notifications={notifications}
        onMarkAsRead={handleMarkAsRead}
        onClearAll={handleClearAll}
        onActionClick={(notif) => {
          setIsNotificationDrawerOpen(false);
        }}
      />

      {/* Simulator Modal for testing real-time events */}
      <DispatcherSimulatorModal
        isOpen={isSimulatorModalOpen}
        onClose={() => setIsSimulatorModalOpen(false)}
        onSendNotification={handleSendSimulatorNotification}
        stops={stops}
      />
    </div>
  );
};
