import { 
  collection, 
  doc, 
  setDoc, 
  getDocs, 
  getDoc,
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  writeBatch,
  query, 
  orderBy,
  limit,
  serverTimestamp,
  Unsubscribe
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { 
  AdminDriver, 
  DeliveryStop, 
  AdminRoute, 
  ActivityLogItem, 
  DeliveryStatus, 
  DriverStatus,
  FailureReason,
  AuthUser 
} from '../types';
import { 
  INITIAL_ADMIN_DRIVERS, 
  INITIAL_UNASSIGNED_ORDERS, 
  INITIAL_ACTIVE_ROUTES, 
  INITIAL_ACTIVITY_LOG 
} from '../data/adminMockData';
import { ARGENTINA_MOCK_USERS } from '../data/mockUsers';

// Collection references
export const USERS_COLLECTION = 'users';
export const DRIVERS_COLLECTION = 'drivers';
export const UNASSIGNED_ORDERS_COLLECTION = 'unassigned_orders';
export const ROUTES_COLLECTION = 'routes';
export const ACTIVITY_LOG_COLLECTION = 'activity_log';

/**
 * Remove undefined values from an object to prevent Firestore errors
 */
function cleanFirestoreData<T extends Record<string, any>>(obj: T): T {
  const result: any = {};
  for (const key of Object.keys(obj)) {
    const val = obj[key];
    if (val !== undefined) {
      if (val !== null && typeof val === 'object' && !Array.isArray(val)) {
        result[key] = cleanFirestoreData(val);
      } else if (Array.isArray(val)) {
        result[key] = val.map((item) => (typeof item === 'object' && item !== null ? cleanFirestoreData(item) : item));
      } else {
        result[key] = val;
      }
    }
  }
  return result;
}

/**
 * Subscribe in real time to Users collection
 */
export function subscribeToUsers(callback: (users: AuthUser[]) => void): Unsubscribe {
  const colRef = collection(db, USERS_COLLECTION);
  return onSnapshot(
    colRef,
    (snapshot) => {
      const users: AuthUser[] = [];
      snapshot.forEach((docSnap) => {
        users.push(docSnap.data() as AuthUser);
      });
      callback(users);
    },
    (error) => {
      console.error('Error listening to users in Firestore:', error);
    }
  );
}

/**
 * Add or update user in Firestore
 */
export async function saveUserToFirestore(user: AuthUser): Promise<void> {
  const docRef = doc(db, USERS_COLLECTION, user.id);
  await setDoc(docRef, cleanFirestoreData(user), { merge: true });
}

/**
 * Delete user from Firestore
 */
export async function deleteUserFromFirestore(userId: string): Promise<void> {
  const docRef = doc(db, USERS_COLLECTION, userId);
  await deleteDoc(docRef);
}

/**
 * Subscribe in real time to Drivers collection
 */
export function subscribeToDrivers(callback: (drivers: AdminDriver[]) => void): Unsubscribe {
  const colRef = collection(db, DRIVERS_COLLECTION);
  return onSnapshot(
    colRef,
    (snapshot) => {
      const drivers: AdminDriver[] = [];
      snapshot.forEach((docSnap) => {
        drivers.push(docSnap.data() as AdminDriver);
      });
      callback(drivers);
    },
    (error) => {
      console.error('Error listening to drivers in Firestore:', error);
    }
  );
}

/**
 * Subscribe in real time to Unassigned Orders collection
 */
export function subscribeToUnassignedOrders(callback: (orders: DeliveryStop[]) => void): Unsubscribe {
  const colRef = collection(db, UNASSIGNED_ORDERS_COLLECTION);
  return onSnapshot(
    colRef,
    (snapshot) => {
      const orders: DeliveryStop[] = [];
      snapshot.forEach((docSnap) => {
        orders.push(docSnap.data() as DeliveryStop);
      });
      // Sort by orderNumber descending (newest first)
      orders.sort((a, b) => b.orderNumber - a.orderNumber);
      callback(orders);
    },
    (error) => {
      console.error('Error listening to unassigned orders in Firestore:', error);
    }
  );
}

/**
 * Subscribe in real time to Routes collection
 */
export function subscribeToRoutes(callback: (routes: AdminRoute[]) => void): Unsubscribe {
  const colRef = collection(db, ROUTES_COLLECTION);
  return onSnapshot(
    colRef,
    (snapshot) => {
      const routes: AdminRoute[] = [];
      snapshot.forEach((docSnap) => {
        routes.push(docSnap.data() as AdminRoute);
      });
      // Keep active routes on top
      routes.sort((a, b) => {
        if (a.status === 'in_progress' && b.status !== 'in_progress') return -1;
        if (a.status !== 'in_progress' && b.status === 'in_progress') return 1;
        return 0;
      });
      callback(routes);
    },
    (error) => {
      console.error('Error listening to routes in Firestore:', error);
    }
  );
}

/**
 * Subscribe in real time to Activity Log collection
 */
export function subscribeToActivityLog(callback: (logs: ActivityLogItem[]) => void): Unsubscribe {
  const colRef = collection(db, ACTIVITY_LOG_COLLECTION);
  return onSnapshot(
    colRef,
    (snapshot) => {
      const logs: ActivityLogItem[] = [];
      snapshot.forEach((docSnap) => {
        logs.push(docSnap.data() as ActivityLogItem);
      });
      // Sort newest first by timestamp or id
      logs.sort((a, b) => (b.id > a.id ? 1 : -1));
      callback(logs);
    },
    (error) => {
      console.error('Error listening to activity log in Firestore:', error);
    }
  );
}

/**
 * Check if the database is initialized, and seed default data if empty
 */
export async function initializeFirestoreDataIfEmpty(): Promise<boolean> {
  try {
    const driversSnap = await getDocs(collection(db, DRIVERS_COLLECTION));
    if (!driversSnap.empty) {
      return false; // already initialized
    }

    console.log('Seeding initial data into Firestore...');
    await resetDatabaseToDefaults();
    return true;
  } catch (error) {
    console.error('Error checking / seeding Firestore:', error);
    return false;
  }
}

/**
 * Seed or reset Firestore database with realistic default data
 */
export async function resetDatabaseToDefaults(): Promise<void> {
  const batch = writeBatch(db);

  // 1. Seed Users (Admins & Drivers)
  for (const user of ARGENTINA_MOCK_USERS) {
    const docRef = doc(db, USERS_COLLECTION, user.id);
    batch.set(docRef, cleanFirestoreData(user));
  }

  // 2. Seed Drivers
  for (const driver of INITIAL_ADMIN_DRIVERS) {
    const docRef = doc(db, DRIVERS_COLLECTION, driver.id);
    batch.set(docRef, cleanFirestoreData(driver));
  }

  // 3. Seed Unassigned Orders
  for (const order of INITIAL_UNASSIGNED_ORDERS) {
    const docRef = doc(db, UNASSIGNED_ORDERS_COLLECTION, order.id);
    batch.set(docRef, cleanFirestoreData(order));
  }

  // 4. Seed Routes
  for (const route of INITIAL_ACTIVE_ROUTES) {
    const docRef = doc(db, ROUTES_COLLECTION, route.id);
    batch.set(docRef, cleanFirestoreData(route));
  }

  // 5. Seed Activity Log
  for (const log of INITIAL_ACTIVITY_LOG) {
    const docRef = doc(db, ACTIVITY_LOG_COLLECTION, log.id);
    batch.set(docRef, cleanFirestoreData(log));
  }

  await batch.commit();
  console.log('Firestore successfully seeded with default data.');
}

/**
 * Add a new driver to Firestore and automatically create associated user login
 */
export async function addDriverToFirestore(driver: AdminDriver, password = 'healthy2026'): Promise<void> {
  const batch = writeBatch(db);

  // 1. Add Driver entity
  const driverRef = doc(db, DRIVERS_COLLECTION, driver.id);
  batch.set(driverRef, cleanFirestoreData(driver));

  // 2. Add Driver Auth User
  const userRef = doc(db, USERS_COLLECTION, `user-${driver.id}`);
  const authUser: AuthUser = {
    id: `user-${driver.id}`,
    name: driver.name,
    email: driver.email,
    password: password,
    role: 'driver',
    avatarUrl: driver.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    phone: driver.phone,
    roleLabel: `Repartidor Flota (${driver.vehicle.toUpperCase()})`,
    branch: `Zona ${driver.zone}`,
    driverId: driver.id,
    vehicle: driver.vehicle,
    licensePlate: driver.licensePlate,
    zone: driver.zone,
    createdAt: new Date().toISOString(),
  };
  batch.set(userRef, cleanFirestoreData(authUser));

  // 3. Log activity
  const timeNow = `${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')} hs`;
  const logItem: ActivityLogItem = {
    id: `act-${Date.now()}`,
    timestamp: timeNow,
    type: 'driver_created',
    clientName: 'Alta de Repartidor',
    driverName: driver.name,
    neighborhood: driver.zone,
    status: 'registered',
    notes: `Vehículo: ${driver.vehicle.toUpperCase()} (${driver.licensePlate}) • Capacidad: ${driver.maxBagCapacity} viandas • Usuario creado: ${driver.email}`,
  };
  const logRef = doc(db, ACTIVITY_LOG_COLLECTION, logItem.id);
  batch.set(logRef, cleanFirestoreData(logItem));

  await batch.commit();
}

/**
 * Update a driver's status or other fields
 */
export async function updateDriverInFirestore(driverId: string, updates: Partial<AdminDriver>): Promise<void> {
  const docRef = doc(db, DRIVERS_COLLECTION, driverId);
  await updateDoc(docRef, cleanFirestoreData(updates));
}

/**
 * Delete a driver and their associated user
 */
export async function deleteDriverFromFirestore(driverId: string): Promise<void> {
  const batch = writeBatch(db);
  const driverRef = doc(db, DRIVERS_COLLECTION, driverId);
  batch.delete(driverRef);

  const userRef = doc(db, USERS_COLLECTION, `user-${driverId}`);
  batch.delete(userRef);

  await batch.commit();
}

/**
 * Add a new real order created by the Administrator to Firestore
 */
export async function addUnassignedOrderToFirestore(order: DeliveryStop): Promise<void> {
  const batch = writeBatch(db);

  // 1. Create order
  const docRef = doc(db, UNASSIGNED_ORDERS_COLLECTION, order.id);
  batch.set(docRef, cleanFirestoreData(order));

  // 2. Log activity
  const timeNow = `${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')} hs`;
  const logItem: ActivityLogItem = {
    id: `act-${Date.now()}`,
    timestamp: timeNow,
    type: 'order_created',
    orderNumber: order.orderNumber,
    clientName: order.clientName,
    driverName: 'Despacho Central',
    neighborhood: order.neighborhood,
    amount: order.paymentMethod === 'cash' ? order.amountToCollect : 0,
    status: 'created',
    notes: `Nuevo pedido #${order.orderNumber} cargado (${order.packageTitle} - ${order.mealsCount} viandas) • ${order.address}`,
  };
  const logRef = doc(db, ACTIVITY_LOG_COLLECTION, logItem.id);
  batch.set(logRef, cleanFirestoreData(logItem));

  await batch.commit();
}

/**
 * Update an unassigned order in Firestore
 */
export async function updateUnassignedOrderInFirestore(orderId: string, updates: Partial<DeliveryStop>): Promise<void> {
  const docRef = doc(db, UNASSIGNED_ORDERS_COLLECTION, orderId);
  await updateDoc(docRef, cleanFirestoreData(updates));
}

/**
 * Delete an unassigned order from Firestore
 */
export async function deleteUnassignedOrderFromFirestore(orderId: string): Promise<void> {
  const docRef = doc(db, UNASSIGNED_ORDERS_COLLECTION, orderId);
  await deleteDoc(docRef);
}

/**
 * Atomically assign a route:
 * 1. Creates route in `routes`
 * 2. Deletes stops from `unassigned_orders`
 * 3. Updates driver to 'en_ruta'
 * 4. Logs activity in `activity_log`
 */
export async function assignRouteInFirestore(newRoute: AdminRoute): Promise<void> {
  const batch = writeBatch(db);

  // 1. Create Route
  const routeRef = doc(db, ROUTES_COLLECTION, newRoute.id);
  batch.set(routeRef, cleanFirestoreData(newRoute));

  // 2. Delete assigned stops from unassigned_orders
  for (const stop of newRoute.stops) {
    const orderRef = doc(db, UNASSIGNED_ORDERS_COLLECTION, stop.id);
    batch.delete(orderRef);
  }

  // 3. Update Driver
  const driverRef = doc(db, DRIVERS_COLLECTION, newRoute.driverId);
  batch.update(driverRef, {
    status: 'en_ruta' as DriverStatus,
    currentRouteId: newRoute.id,
    currentRouteName: newRoute.name,
  });

  // 4. Activity Log
  const logItem: ActivityLogItem = {
    id: `act-${Date.now()}`,
    timestamp: `${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')} hs`,
    type: 'route_assigned',
    clientName: `${newRoute.stops.length} Pedidos Asignados`,
    driverName: newRoute.driverName,
    neighborhood: newRoute.zoneTag,
    status: 'assigned',
    notes: `${newRoute.routeCode} creada con ${newRoute.totalViandas} viandas`,
  };
  const logRef = doc(db, ACTIVITY_LOG_COLLECTION, logItem.id);
  batch.set(logRef, cleanFirestoreData(logItem));

  await batch.commit();
}

/**
 * Update delivery status of a stop within a route (Delivered or Failed)
 */
export async function updateRouteStopStatusInFirestore(
  route: AdminRoute,
  stopId: string,
  newStatus: DeliveryStatus,
  reason?: string
): Promise<void> {
  const timeNow = `${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')} hs`;
  let targetedStop: DeliveryStop | null = null;
  let addedCash = 0;

  const updatedStops = route.stops.map((stop) => {
    if (stop.id !== stopId) return stop;
    targetedStop = stop;

    if (newStatus === 'delivered') {
      if (stop.paymentMethod === 'cash') {
        addedCash = stop.amountToCollect || 0;
      }
      return {
        ...stop,
        status: 'delivered' as DeliveryStatus,
        deliveredAt: timeNow,
        cashCollected: stop.paymentMethod === 'cash' ? true : false,
        failedReason: undefined,
        failureNote: undefined,
      };
    } else {
      return {
        ...stop,
        status: 'failed' as DeliveryStatus,
        failedReason: 'other' as FailureReason,
        failureNote: reason || 'Inconveniente en la entrega',
      };
    }
  });

  const allFinished = updatedStops.every((s) => s.status === 'delivered' || s.status === 'failed');
  const totalCashCollected = (route.totalCashCollected || 0) + addedCash;

  const updatedRoute: AdminRoute = {
    ...route,
    stops: updatedStops,
    totalCashCollected,
    status: allFinished ? 'completed' : 'in_progress',
  };

  const batch = writeBatch(db);

  // Update Route in Firestore
  const routeRef = doc(db, ROUTES_COLLECTION, route.id);
  batch.set(routeRef, cleanFirestoreData(updatedRoute));

  // If delivered, update driver's completed count
  if (newStatus === 'delivered' && route.driverId) {
    const driverRef = doc(db, DRIVERS_COLLECTION, route.driverId);
    const driverSnap = await getDoc(driverRef);
    if (driverSnap.exists()) {
      const currentCount = driverSnap.data().completedTodayCount || 0;
      batch.update(driverRef, { completedTodayCount: currentCount + 1 });
    }
  }

  // Add Log Item
  if (targetedStop) {
    const stop = targetedStop as DeliveryStop;
    const logItem: ActivityLogItem = {
      id: `act-${Date.now()}`,
      timestamp: timeNow,
      type: newStatus === 'delivered' ? 'delivered' : 'failed',
      orderNumber: stop.orderNumber,
      clientName: stop.clientName,
      driverName: route.driverName,
      neighborhood: stop.neighborhood,
      amount: stop.paymentMethod === 'cash' ? stop.amountToCollect : 0,
      status: newStatus,
      notes: newStatus === 'delivered'
        ? (stop.paymentMethod === 'cash' ? `Cobrado $${stop.amountToCollect?.toLocaleString('es-AR')} en efectivo` : 'Entrega pagada por Mercado Pago')
        : (reason || 'No respondió timbre ni celular'),
    };
    const logRef = doc(db, ACTIVITY_LOG_COLLECTION, logItem.id);
    batch.set(logRef, cleanFirestoreData(logItem));
  }

  await batch.commit();
}

/**
 * Add an item to Activity Log
 */
export async function addActivityLogToFirestore(item: ActivityLogItem): Promise<void> {
  const docRef = doc(db, ACTIVITY_LOG_COLLECTION, item.id);
  await setDoc(docRef, cleanFirestoreData(item));
}
