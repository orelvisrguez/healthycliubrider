export type PaymentMethod = 'cash' | 'prepaid';
export type DeliveryStatus = 'pending' | 'delivered' | 'failed';
export type FailureReason = 
  | 'no_answer' 
  | 'wrong_address' 
  | 'rejected' 
  | 'rescheduled'
  | 'other';

export type DriverStatus = 'disponible' | 'en_ruta' | 'inactivo';
export type VehicleType = 'moto' | 'bici' | 'auto' | 'utilitario';

export interface MealItem {
  name: string;
  category?: string;
  calories?: number;
  tags?: string[];
}

export interface DeliveryStop {
  id: string;
  orderNumber: number;
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  address: string;
  floorApt?: string;
  neighborhood: string;
  city: string;
  postalCode: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  timeWindow: string;
  paymentMethod: PaymentMethod;
  amountToCollect: number; // in ARS
  status: DeliveryStatus;
  packageTitle: string; // e.g. "Pack 10 Viandas - Menú Semanal Fit"
  mealsCount: number;
  mealsList: MealItem[];
  thermalBagCode: string; // e.g. "BOLSA-04"
  clientNotes?: string;
  deliveredAt?: string;
  failedReason?: FailureReason;
  failureNote?: string;
  cashCollected?: boolean;
  receivedBy?: string;
  driverNotes?: string;
  assignedDriverId?: string;
  assignedDriverName?: string;
  assignedRouteId?: string;
}

export interface AdminDriver {
  id: string;
  name: string;
  email: string;
  phone: string;
  vehicle: VehicleType;
  licensePlate: string;
  zone: string;
  shift: string;
  status: DriverStatus;
  maxBagCapacity: number;
  currentRouteId?: string;
  currentRouteName?: string;
  avatarUrl?: string;
  completedTodayCount: number;
  rating: number;
  activeSince: string;
}

export interface DriverProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  vehicle: string;
  licensePlate: string;
  zone: string;
  shift: string;
  avatarUrl?: string;
}

export interface AdminRoute {
  id: string;
  routeCode: string; // e.g. "RUTA-NORTE-01"
  name: string;
  driverId: string;
  driverName: string;
  driverPhone: string;
  driverVehicle: VehicleType;
  driverAvatar?: string;
  status: 'draft' | 'in_progress' | 'completed';
  stops: DeliveryStop[];
  createdAt: string;
  zoneTag: string;
  totalViandas: number;
  totalCashToCollect: number;
  totalCashCollected: number;
}

export interface ActivityLogItem {
  id: string;
  timestamp: string;
  type: 'delivered' | 'failed' | 'route_assigned' | 'driver_created' | 'order_created' | 'payment_received';
  orderNumber?: number;
  clientName: string;
  driverName: string;
  neighborhood: string;
  amount?: number;
  status: DeliveryStatus | 'assigned' | 'registered' | 'created';
  notes?: string;
}

export interface RouteStats {
  totalStops: number;
  pendingStops: number;
  deliveredStops: number;
  failedStops: number;
  totalMeals: number;
  deliveredMeals: number;
  totalCashToCollect: number;
  totalCashCollected: number;
  totalPrepaidOrders: number;
  cashOrdersCount: number;
}

export interface AdminDashboardKPIs {
  totalShipmentsToday: number;
  activeDriversCount: number;
  totalDriversCount: number;
  completedDeliveries: number;
  pendingDeliveries: number;
  failedDeliveries: number;
  completionRate: number;
  totalCashExpected: number;
  totalCashCollected: number;
  totalViandasDispatched: number;
}

export type AdminNavigationTab = 'dashboard' | 'drivers' | 'routes' | 'live_monitor';

export type NotificationType = 
  | 'route_assignment' 
  | 'urgent_alert' 
  | 'route_update' 
  | 'base_broadcast' 
  | 'cash_reminder' 
  | 'payment_status';

export type NotificationPriority = 'urgent' | 'high' | 'normal';

export interface NotificationAction {
  type: 'view_stop' | 'add_stop' | 'update_payment' | 'open_summary' | 'dismiss';
  label: string;
  stopId?: string;
  newStopData?: DeliveryStop;
  updatedData?: Partial<DeliveryStop>;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  createdAt: number;
  type: NotificationType;
  priority: NotificationPriority;
  read: boolean;
  sender: string;
  action?: NotificationAction;
}

export type UserRole = 'admin' | 'driver';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  password?: string; // mock credential store
  role: UserRole;
  avatarUrl: string;
  phone: string;
  roleLabel: string;
  branch: string;
  driverId?: string; // links to AdminDriver if role === 'driver'
  vehicle?: VehicleType;
  licensePlate?: string;
  zone?: string;
  createdAt: string;
  lastLogin?: string;
}

export interface PasswordResetState {
  step: 'request' | 'verify' | 'new_password' | 'success';
  email: string;
  code: string;
}

