/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { 
  AdminNavigationTab, 
  AdminDriver, 
  AdminRoute, 
  DeliveryStop, 
  ActivityLogItem, 
  DeliveryStatus, 
  DriverStatus,
  FailureReason 
} from './types';
import { 
  INITIAL_ADMIN_DRIVERS, 
  INITIAL_UNASSIGNED_ORDERS, 
  INITIAL_ACTIVE_ROUTES, 
  INITIAL_ACTIVITY_LOG,
  calculateAdminKPIs 
} from './data/adminMockData';
import { INITIAL_STOPS } from './data/mockData';
import { 
  subscribeToDrivers, 
  subscribeToUnassignedOrders, 
  subscribeToRoutes, 
  subscribeToActivityLog, 
  initializeFirestoreDataIfEmpty, 
  resetDatabaseToDefaults, 
  addDriverToFirestore, 
  updateDriverInFirestore, 
  deleteDriverFromFirestore, 
  addUnassignedOrderToFirestore, 
  assignRouteInFirestore, 
  updateRouteStopStatusInFirestore 
} from './services/firebaseService';
import { AdminSidebar } from './components/admin/AdminSidebar';
import { AdminHeader } from './components/admin/AdminHeader';
import { DashboardOverviewScreen } from './components/admin/DashboardOverviewScreen';
import { DriversManagementScreen } from './components/admin/DriversManagementScreen';
import { RouteCreatorScreen } from './components/admin/RouteCreatorScreen';
import { LiveMonitoringScreen } from './components/admin/LiveMonitoringScreen';
import { NewDriverModal } from './components/admin/NewDriverModal';
import { NewOrderModal } from './components/admin/NewOrderModal';
import { DriverAppModal } from './components/admin/DriverAppModal';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AuthScreen } from './components/auth/AuthScreen';
import { DriverFullApp } from './components/driver/DriverFullApp';

function LogisticsAppContent() {
  const { currentUser, isAuthenticated } = useAuth();

  // Navigation State
  const [currentTab, setCurrentTab] = useState<AdminNavigationTab>('dashboard');

  // Core Logistics Data State (synced with Firebase Firestore)
  const [drivers, setDrivers] = useState<AdminDriver[]>(INITIAL_ADMIN_DRIVERS);
  const [unassignedOrders, setUnassignedOrders] = useState<DeliveryStop[]>(INITIAL_UNASSIGNED_ORDERS);
  const [routes, setRoutes] = useState<AdminRoute[]>(INITIAL_ACTIVE_ROUTES);
  const [activityLog, setActivityLog] = useState<ActivityLogItem[]>(INITIAL_ACTIVITY_LOG);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  // Search filter
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Modals state
  const [isNewDriverModalOpen, setIsNewDriverModalOpen] = useState<boolean>(false);
  const [isNewOrderModalOpen, setIsNewOrderModalOpen] = useState<boolean>(false);
  const [isDriverPreviewOpen, setIsDriverPreviewOpen] = useState<boolean>(false);

  // Driver App preview stops state (mirrors first active route)
  const [driverAppStops, setDriverAppStops] = useState<DeliveryStop[]>(
    INITIAL_ACTIVE_ROUTES[0]?.stops || INITIAL_STOPS
  );

  // Initialize Firestore listeners
  useEffect(() => {
    // 1. Check & seed default data if collection is empty
    initializeFirestoreDataIfEmpty();

    // 2. Real-time Firestore subscriptions
    const unsubDrivers = subscribeToDrivers((fetchedDrivers) => {
      if (fetchedDrivers && fetchedDrivers.length > 0) {
        setDrivers(fetchedDrivers);
      }
    });

    const unsubOrders = subscribeToUnassignedOrders((fetchedOrders) => {
      setUnassignedOrders(fetchedOrders);
    });

    const unsubRoutes = subscribeToRoutes((fetchedRoutes) => {
      if (fetchedRoutes && fetchedRoutes.length > 0) {
        setRoutes(fetchedRoutes);
        // Sync driver preview stops with active route for current driver or default
        const driverRoute = currentUser?.driverId 
          ? fetchedRoutes.find((r) => r.driverId === currentUser.driverId) || fetchedRoutes[0]
          : fetchedRoutes.find((r) => r.status === 'in_progress') || fetchedRoutes[0];
          
        if (driverRoute && driverRoute.stops) {
          setDriverAppStops(driverRoute.stops);
        }
      }
    });

    const unsubActivity = subscribeToActivityLog((fetchedLogs) => {
      if (fetchedLogs && fetchedLogs.length > 0) {
        setActivityLog(fetchedLogs);
      }
    });

    return () => {
      unsubDrivers();
      unsubOrders();
      unsubRoutes();
      unsubActivity();
    };
  }, [currentUser?.driverId]);

  // Computed KPIs
  const kpis = useMemo(() => {
    return calculateAdminKPIs(routes, unassignedOrders, drivers);
  }, [routes, unassignedOrders, drivers]);

  // Handler: Assign a newly constructed route (saves directly in Firestore)
  const handleAssignRoute = useCallback(async (newRoute: AdminRoute) => {
    setIsSyncing(true);
    try {
      await assignRouteInFirestore(newRoute);
    } catch (err) {
      console.error('Error assigning route to Firestore:', err);
      // Fallback local update
      setRoutes((prev) => [newRoute, ...prev]);
      const assignedStopIds = new Set(newRoute.stops.map((s) => s.id));
      setUnassignedOrders((prev) => prev.filter((ord) => !assignedStopIds.has(ord.id)));
      setDrivers((prev) =>
        prev.map((d) =>
          d.id === newRoute.driverId
            ? { ...d, status: 'en_ruta', currentRouteId: newRoute.id, currentRouteName: newRoute.name }
            : d
        )
      );
    } finally {
      setIsSyncing(false);
    }
  }, []);

  // Handler: Step delivery in Live Monitoring (updates Firestore)
  const handleSimulateStepDelivery = useCallback(async (
    routeId: string, 
    stopId: string, 
    status: DeliveryStatus, 
    reason?: string
  ) => {
    const route = routes.find((r) => r.id === routeId);
    if (!route) return;

    setIsSyncing(true);
    try {
      await updateRouteStopStatusInFirestore(route, stopId, status, reason);
    } catch (err) {
      console.error('Error updating stop status in Firestore:', err);
    } finally {
      setIsSyncing(false);
    }
  }, [routes]);

  // Handler: Add new driver (persists to Firestore)
  const handleAddDriver = useCallback(async (newDriver: AdminDriver) => {
    setIsSyncing(true);
    try {
      await addDriverToFirestore(newDriver);
    } catch (err) {
      console.error('Error adding driver to Firestore:', err);
      setDrivers((prev) => [newDriver, ...prev]);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  // Handler: Update driver status (persists to Firestore)
  const handleUpdateDriverStatus = useCallback(async (driverId: string, newStatus: DriverStatus) => {
    setIsSyncing(true);
    try {
      await updateDriverInFirestore(driverId, { status: newStatus });
    } catch (err) {
      console.error('Error updating driver status in Firestore:', err);
      setDrivers((prev) =>
        prev.map((d) => (d.id === driverId ? { ...d, status: newStatus } : d))
      );
    } finally {
      setIsSyncing(false);
    }
  }, []);

  // Handler: Delete driver (persists to Firestore)
  const handleDeleteDriver = useCallback(async (driverId: string) => {
    const drv = drivers.find((d) => d.id === driverId);
    if (!drv) return;
    if (window.confirm(`¿Estás seguro de eliminar a ${drv.name} del plantel?`)) {
      setIsSyncing(true);
      try {
        await deleteDriverFromFirestore(driverId);
      } catch (err) {
        console.error('Error deleting driver from Firestore:', err);
        setDrivers((prev) => prev.filter((d) => d.id !== driverId));
      } finally {
        setIsSyncing(false);
      }
    }
  }, [drivers]);

  // Handler: Simulate a new incoming customer order (persists to Firestore)
  const handleSimulateNewOrder = useCallback(async () => {
    const CABA_NEIGHBORHOODS = [
      { name: 'Palermo Soho', address: 'Thames 1740, Piso 3 Depto A', lat: -34.5878, lng: -58.4289 },
      { name: 'Belgrano R', address: 'Zapiola 1950, PB Casa', lat: -34.5688, lng: -58.4688 },
      { name: 'Recoleta', address: 'Junín 1420, Piso 5 Depto C', lat: -34.5912, lng: -58.3945 },
      { name: 'Caballito', address: 'Pedro Goyena 1200, Piso 1', lat: -34.6245, lng: -58.4412 },
      { name: 'Colegiales', address: 'Federico Lacroze 2600', lat: -34.5765, lng: -58.4521 },
      { name: 'Villa Urquiza', address: 'Bauness 2100, Piso 4', lat: -34.5745, lng: -58.4891 },
    ];

    const CLIENT_NAMES = [
      'Esteban Benítez', 'Lucía Casares', 'Joaquín Navarro', 
      'Romina D’Agostino', 'Santiago Villar', 'Macarena Peña'
    ];

    const randomLoc = CABA_NEIGHBORHOODS[Math.floor(Math.random() * CABA_NEIGHBORHOODS.length)];
    const randomName = CLIENT_NAMES[Math.floor(Math.random() * CLIENT_NAMES.length)];
    const isCash = Math.random() > 0.4;
    const mealsCount = [5, 7, 10, 14][Math.floor(Math.random() * 4)];
    const amount = isCash ? mealsCount * 3200 : 0;
    const orderNum = Math.floor(120 + Math.random() * 880);

    const newOrder: DeliveryStop = {
      id: `ord-sim-${Date.now()}`,
      orderNumber: orderNum,
      clientName: randomName,
      clientPhone: '+54911' + Math.floor(10000000 + Math.random() * 90000000),
      clientEmail: `${randomName.toLowerCase().replace(/\s+/g, '.')}@gmail.com`,
      address: randomLoc.address,
      neighborhood: randomLoc.name,
      city: 'CABA',
      postalCode: 'C1425',
      coordinates: { lat: randomLoc.lat, lng: randomLoc.lng },
      timeWindow: '12:30 - 13:00 hs',
      paymentMethod: isCash ? 'cash' : 'prepaid',
      amountToCollect: amount,
      status: 'pending',
      packageTitle: `Pack ${mealsCount} Viandas Saludables Fit`,
      mealsCount,
      thermalBagCode: `BOLSA-S${orderNum % 90}`,
      clientNotes: isCash ? `Cobrar $${amount.toLocaleString('es-AR')} en efectivo exacto.` : 'Abonado vía Mercado Pago.',
      mealsList: [
        { name: 'Pechuga a la mostaza dijon con quínoa', calories: 420 },
        { name: 'Salmón rosado con batatas asadas', calories: 510 }
      ]
    };

    setIsSyncing(true);
    try {
      await addUnassignedOrderToFirestore(newOrder);
    } catch (err) {
      console.error('Error adding order to Firestore:', err);
      setUnassignedOrders((prev) => [newOrder, ...prev]);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  // Handler: Create real customer order from Administrator form (persists to Firestore)
  const handleCreateRealOrder = useCallback(async (newOrder: DeliveryStop) => {
    setIsSyncing(true);
    try {
      await addUnassignedOrderToFirestore(newOrder);
    } catch (err) {
      console.error('Error adding real order to Firestore:', err);
      setUnassignedOrders((prev) => [newOrder, ...prev]);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  // Reset database handler
  const handleResetDatabase = useCallback(async () => {
    if (window.confirm('¿Deseas restablecer todos los datos de prueba en la base de datos Firestore?')) {
      setIsSyncing(true);
      try {
        await resetDatabaseToDefaults();
      } catch (err) {
        console.error('Error resetting database:', err);
      } finally {
        setIsSyncing(false);
      }
    }
  }, []);

  // Handlers for driver mobile preview & full driver app (syncs to Firestore)
  const handleDriverDeliver = useCallback(async (stopId: string, receivedBy: string, cashCollected: boolean) => {
    // 1. Optimistic state update for instant UI feedback
    setDriverAppStops((prev) =>
      prev.map((s) =>
        s.id === stopId
          ? {
              ...s,
              status: 'delivered',
              receivedBy,
              cashCollected,
              deliveredAt: `${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')} hs`,
            }
          : s
      )
    );

    // 2. Persist to Firestore route
    const targetRoute = routes.find((r) => r.stops.some((s) => s.id === stopId));
    if (targetRoute) {
      try {
        await updateRouteStopStatusInFirestore(targetRoute, stopId, 'delivered');
      } catch (e) {
        console.error('Error persisting driver delivery to Firestore:', e);
      }
    }
  }, [routes]);

  const handleDriverFail = useCallback(async (stopId: string, reason: FailureReason, note?: string) => {
    // 1. Optimistic state update
    setDriverAppStops((prev) =>
      prev.map((s) =>
        s.id === stopId
          ? {
              ...s,
              status: 'failed',
              failedReason: reason,
              failureNote: note,
            }
          : s
      )
    );

    // 2. Persist to Firestore route
    const targetRoute = routes.find((r) => r.stops.some((s) => s.id === stopId));
    if (targetRoute) {
      try {
        await updateRouteStopStatusInFirestore(targetRoute, stopId, 'failed', note);
      } catch (e) {
        console.error('Error persisting driver failure to Firestore:', e);
      }
    }
  }, [routes]);

  // If not authenticated, show modern Auth Screen
  if (!isAuthenticated || !currentUser) {
    return <AuthScreen />;
  }

  // If authenticated as Driver, show Full PWA Driver App
  if (currentUser.role === 'driver') {
    return (
      <DriverFullApp
        stops={driverAppStops}
        routes={routes}
        onDeliverStop={handleDriverDeliver}
        onFailStop={handleDriverFail}
        onResetData={handleResetDatabase}
      />
    );
  }

  // If authenticated as Admin, show Central Logistics Management Dashboard
  return (
    <div className="flex h-screen bg-[#f4f4f5] text-stone-900 overflow-hidden font-sans select-none">
      {/* 1. Main Navigation Sidebar */}
      <AdminSidebar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        unassignedCount={unassignedOrders.length}
        activeDriversCount={kpis.activeDriversCount}
        totalDriversCount={kpis.totalDriversCount}
        onOpenDriverPreview={() => setIsDriverPreviewOpen(true)}
      />

      {/* 2. Main Content Workspace */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Sticky Header */}
        <AdminHeader
          currentTab={currentTab}
          onOpenNewDriverModal={() => setIsNewDriverModalOpen(true)}
          onOpenNewOrderModal={() => setIsNewOrderModalOpen(true)}
          onSimulateNewOrder={handleSimulateNewOrder}
          onOpenDriverPreview={() => setIsDriverPreviewOpen(true)}
          onResetData={handleResetDatabase}
          isSyncing={isSyncing}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        {/* Scrollable View Container */}
        <main className="flex-1 overflow-y-auto px-8 py-6">
          {currentTab === 'dashboard' && (
            <DashboardOverviewScreen
              kpis={kpis}
              activityLog={activityLog}
              routes={routes}
              drivers={drivers}
              unassignedOrders={unassignedOrders}
              onNavigate={setCurrentTab}
              onOpenDriverPreview={() => setIsDriverPreviewOpen(true)}
            />
          )}

          {currentTab === 'drivers' && (
            <DriversManagementScreen
              drivers={drivers}
              onOpenNewDriverModal={() => setIsNewDriverModalOpen(true)}
              onUpdateDriverStatus={handleUpdateDriverStatus}
              onDeleteDriver={handleDeleteDriver}
              onNavigate={setCurrentTab}
            />
          )}

          {currentTab === 'routes' && (
            <RouteCreatorScreen
              unassignedOrders={unassignedOrders}
              drivers={drivers}
              onAssignRoute={handleAssignRoute}
              onNavigate={setCurrentTab}
              onOpenNewOrderModal={() => setIsNewOrderModalOpen(true)}
            />
          )}

          {currentTab === 'live_monitor' && (
            <LiveMonitoringScreen
              routes={routes}
              onSimulateStepDelivery={handleSimulateStepDelivery}
              onNavigateToRouteCreator={() => setCurrentTab('routes')}
            />
          )}
        </main>
      </div>

      {/* New Driver Modal */}
      <NewDriverModal
        isOpen={isNewDriverModalOpen}
        onClose={() => setIsNewDriverModalOpen(false)}
        onAddDriver={handleAddDriver}
      />

      {/* New Order Modal (Real Firestore Order Creator) */}
      <NewOrderModal
        isOpen={isNewOrderModalOpen}
        onClose={() => setIsNewOrderModalOpen(false)}
        onSaveOrder={handleCreateRealOrder}
        existingOrdersCount={unassignedOrders.length}
      />

      {/* Interactive Mobile Driver Preview Modal for Admin inspection */}
      <DriverAppModal
        isOpen={isDriverPreviewOpen}
        onClose={() => setIsDriverPreviewOpen(false)}
        stops={driverAppStops}
        onDeliverStop={handleDriverDeliver}
        onFailStop={handleDriverFail}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <LogisticsAppContent />
    </AuthProvider>
  );
}
